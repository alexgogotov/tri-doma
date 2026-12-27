var uh=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};function vd(i,t){var e=a_(i),n=i.length-e-8,r=o_(i);return(n<0||r>n*1032)&&Mi(6,"invalid gzip data"),r_(i.subarray(e,-8),{i:2},t&&t.out||new $n(r),t&&t.dictionary)}var $n,bs,Zx,ud,hd,Jx,fd,dd,pd,Kx,md,jx,_1,Nu,Ki,Te,Ta,Aa,Te,Te,Te,Te,gd,Te,Qx,t_,Lu,yi,Du,e_,n_,i_,Mi,r_,s_,a_,o_,l_,c_,xd=uh(()=>{$n=Uint8Array,bs=Uint16Array,Zx=Int32Array,ud=new $n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),hd=new $n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Jx=new $n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fd=function(i,t){for(var e=new bs(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new Zx(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},dd=fd(ud,2),pd=dd.b,Kx=dd.r;pd[28]=258,Kx[258]=28;md=fd(hd,0),jx=md.b,_1=md.r,Nu=new bs(32768);for(Te=0;Te<32768;++Te)Ki=(Te&43690)>>1|(Te&21845)<<1,Ki=(Ki&52428)>>2|(Ki&13107)<<2,Ki=(Ki&61680)>>4|(Ki&3855)<<4,Nu[Te]=((Ki&65280)>>8|(Ki&255)<<8)>>1;Ta=(function(i,t,e){for(var n=i.length,r=0,s=new bs(t);r<n;++r)i[r]&&++s[i[r]-1];var a=new bs(t);for(r=1;r<t;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(e){o=new bs(1<<t);var l=15-t;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=t-i[r],f=a[i[r]-1]++<<h,p=f|(1<<h)-1;f<=p;++f)o[Nu[f]>>l]=c}else for(o=new bs(n),r=0;r<n;++r)i[r]&&(o[r]=Nu[a[i[r]-1]++]>>15-i[r]);return o}),Aa=new $n(288);for(Te=0;Te<144;++Te)Aa[Te]=8;for(Te=144;Te<256;++Te)Aa[Te]=9;for(Te=256;Te<280;++Te)Aa[Te]=7;for(Te=280;Te<288;++Te)Aa[Te]=8;gd=new $n(32);for(Te=0;Te<32;++Te)gd[Te]=5;Qx=Ta(Aa,9,1),t_=Ta(gd,5,1),Lu=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},yi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Du=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},e_=function(i){return(i+7)/8|0},n_=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new $n(i.subarray(t,e))},i_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Mi=function(i,t,e){var n=new Error(t||i_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Mi),!e)throw n;return n},r_=function(i,t,e,n){var r=i.length,s=n?n.length:0,a=r*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,f=t.p||0,p=t.b||0,v=t.l,x=t.d,w=t.m,m=t.n;if(!r||h&&!v)return o?new $n(0):e.subarray(0,t.b||0);o&&(e=new $n(r*3));var u=function(Z){var st=e.length;if(Z>st){var gt=new $n(Math.max(st*2,Z));gt.set(e),e=gt}};do{if(!v){h=yi(i,f,1);var M=yi(i,f+1,3);if(f+=3,M)if(M==1)v=Qx,x=t_,w=9,m=5;else if(M==2){var b=yi(i,f,31)+257,d=yi(i,f+10,15)+4,S=b+yi(i,f+5,31)+1;f+=14;for(var L=new $n(S),R=new $n(19),D=0;D<d;++D)R[Jx[D]]=yi(i,f+D*3,7);f+=d*3;for(var F=Lu(R),N=(1<<F)-1,V=Ta(R,F,1),D=0;D<S;){var J=V[yi(i,f,N)];f+=J&15;var A=J>>4;if(A<16)L[D++]=A;else{var j=0,$=0;for(A==16?($=3+yi(i,f,3),f+=2,j=L[D-1]):A==17?($=3+yi(i,f,7),f+=3):A==18&&($=11+yi(i,f,127),f+=7);$--;)L[D++]=j}}var it=L.subarray(0,b),Q=L.subarray(b);w=Lu(it),m=Lu(Q),v=Ta(it,w,1),x=Ta(Q,m,1)}else Mi(1);else{var A=e_(f)+4,T=i[A-4]|i[A-3]<<8,E=A+T;if(E>r){l&&Mi(0);break}c&&u(p+T),e.set(i.subarray(A,Math.min(E,A+e.length-p)),p),t.b=p+=T,t.p=f=E*8,t.f=h;continue}if(f>a){l&&Mi(0);break}}c&&u(p+131072);for(var at=(1<<w)-1,wt=(1<<m)-1,It=f;;It=f){var j=v[Du(i,f)&at],Yt=j>>4;if(f+=j&15,f>a){l&&Mi(0);break}if(j||Mi(2),Yt<256)e[p++]=Yt;else if(Yt==256){It=f,v=null;break}else{var nt=Yt-254;if(Yt>264){var D=Yt-257,yt=ud[D];nt=yi(i,f,(1<<yt)-1)+pd[D],f+=yt}var lt=x[Du(i,f)&wt],zt=lt>>4;lt||Mi(3),f+=lt&15;var Q=jx[zt];if(zt>3){var yt=hd[zt];Q+=Du(i,f)&(1<<yt)-1,f+=yt}if(f>a){l&&Mi(0);break}c&&u(p+131072);var Mt=p+nt;if(p<Q){var qt=s-Q,Le=Math.min(Q,Mt);for(qt+p<0&&Mi(3);p<Le;++p)e[p]=n[qt+p]}for(;p<Mt;++p)e[p]=e[p-Q]}}t.l=v,t.p=It,t.b=p,t.f=h,v&&(h=1,t.m=w,t.d=x,t.n=m)}while(!h&&(c||p<e.length));return p!=e.length&&o?n_(e,0,p):e.subarray(0,p)},s_=new $n(0),a_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Mi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},o_=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};l_=typeof TextDecoder<"u"&&new TextDecoder,c_=0;try{l_.decode(s_,{stream:!0}),c_=1}catch{}});var u_={};var _d=uh(()=>{xd();globalThis.UNZIP=vd});var Vh=0,Xc=1,Wh=2;var Nr=1,Xh=2,gs=3,xr=0,yn=1,we=2,Ur=0,vs=1,qc=2,Yc=3,$c=4,qh=5;var Fr=100,Yh=101,$h=102,Zh=103,Jh=104,Kh=200,jh=201,Qh=202,tf=203,Zc=204,Jc=205,ef=206,nf=207,rf=208,sf=209,af=210,of=211,lf=212,cf=213,uf=214,yo=0,Mo=1,So=2,os=3,bo=4,wo=5,Eo=6,To=7,Ko=0,hf=1,ff=2,ai=0,Kc=1,jc=2,Qc=3,tu=4,eu=5,nu=6,fa=7;var iu=300,$i=301,_r=302,da=303,pa=304,or=1e3,Ai=1001,Ao=1002,Oe=1003,jo=1004;var ru=1005;var Ye=1006,df=1007;var Zi=1008;var Un=1009,su=1010,au=1011,xs=1012,Qo=1013,qn=1014,Yn=1015,Pn=1016,tl=1017,el=1018,Or=1020,ou=35902,lu=35899,cu=1021,uu=1022,_i=1023,Ri=1026,Di=1027,Ji=1028,nl=1029,yr=1030,il=1031;var rl=1033,ma=33776,ga=33777,va=33778,xa=33779,sl=35840,al=35841,ol=35842,ll=35843,cl=36196,ul=37492,hl=37496,fl=37488,dl=37489,_a=37490,pl=37491,ml=37808,gl=37809,vl=37810,xl=37811,_l=37812,yl=37813,Ml=37814,Sl=37815,bl=37816,wl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Il=36494,Pl=36495,Ll=36283,Dl=36284,ya=36285,Nl=36286;var Xs=2300,Ro=2301,xo=2302,Bc=2303,zc=2400,kc=2401,Hc=2402;var pf=3200,hu=3201;var Ma=0,mf=1,Fn="",xn="srgb",qs="srgb-linear",Ys="linear",Ce="srgb";var _o=7680;var gf=519,vf=512,xf=513,_f=514,Sa=515,yf=516,Mf=517,fu=518,du=519,Sf=35044;var pu="300 es",ii=2e3,ls=2001;function yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mp.Float16Array=Float16Array);function Sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=$s("canvas");return i.style.display="block",i}var hh={},cs=null;function mu(...i){let t="THREE."+i.shift();cs?cs("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=wf(i);let t="THREE."+i.shift();if(cs)cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=wf(i);let t="THREE."+i.shift();if(cs)cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ri(...i){let t=i.join(" ");t in hh||(hh[t]=!0,$t(...i))}function Ef(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Tf={[yo]:yo,[So]:Eo,[bo]:bo,[os]:wo,[Mo]:Mo,[Eo]:So,[To]:To,[wo]:os},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,Co=180/Math.PI;function ba(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function bp(i,t){return(i%t+t)%t}function pc(i,t,e){return(1-e)*i+e*t}function Ul(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ep(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},si=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],p=s[a+0],v=s[a+1],x=s[a+2],w=s[a+3];if(f!==w||l!==p||c!==v||h!==x){let m=l*p+c*v+h*x+f*w;m<0&&(p=-p,v=-v,x=-x,w=-w,m=-m);let u=1-o;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);u=Math.sin(u*M)/A,o=Math.sin(o*M)/A,l=l*u+p*o,c=c*u+v*o,h=h*u+x*o,f=f*u+w*o}else{l=l*u+p*o,c=c*u+v*o,h=h*u+x*o,f=f*u+w*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[a],p=s[a+1],v=s[a+2],x=s[a+3];return t[e]=o*x+h*f+l*v-c*p,t[e+1]=l*x+h*p+c*f-o*v,t[e+2]=c*x+h*v+o*p-l*f,t[e+3]=h*x-o*f-l*p-c*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),f=o(s/2),p=l(n/2),v=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=p*h*f+c*v*x,this._y=c*v*f-p*h*x,this._z=c*h*x+p*v*f,this._w=c*h*f-p*v*x;break;case"YXZ":this._x=p*h*f+c*v*x,this._y=c*v*f-p*h*x,this._z=c*h*x-p*v*f,this._w=c*h*f+p*v*x;break;case"ZXY":this._x=p*h*f-c*v*x,this._y=c*v*f+p*h*x,this._z=c*h*x+p*v*f,this._w=c*h*f-p*v*x;break;case"ZYX":this._x=p*h*f-c*v*x,this._y=c*v*f+p*h*x,this._z=c*h*x-p*v*f,this._w=c*h*f+p*v*x;break;case"YZX":this._x=p*h*f+c*v*x,this._y=c*v*f+p*h*x,this._z=c*h*x-p*v*f,this._w=c*h*f-p*v*x;break;case"XZY":this._x=p*h*f-c*v*x,this._y=c*v*f-p*h*x,this._z=c*h*x+p*v*f,this._w=c*h*f+p*v*x;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let v=.5/Math.sqrt(p+1);this._w=.25/v,this._x=(h-l)*v,this._y=(s-c)*v,this._z=(a-r)*v}else if(n>o&&n>f){let v=2*Math.sqrt(1+n-o-f);this._w=(h-l)/v,this._x=.25*v,this._y=(r+a)/v,this._z=(s+c)/v}else if(o>f){let v=2*Math.sqrt(1+o-n-f);this._w=(s-c)/v,this._x=(r+a)/v,this._y=.25*v,this._z=(l+h)/v}else{let v=2*Math.sqrt(1+f-n-o);this._w=(a-r)/v,this._x=(s+c)/v,this._y=(l+h)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new Y,fh=new si,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],v=n[5],x=n[8],w=r[0],m=r[3],u=r[6],M=r[1],A=r[4],T=r[7],E=r[2],b=r[5],d=r[8];return s[0]=a*w+o*M+l*E,s[3]=a*m+o*A+l*b,s[6]=a*u+o*T+l*d,s[1]=c*w+h*M+f*E,s[4]=c*m+h*A+f*b,s[7]=c*u+h*T+f*d,s[2]=p*w+v*M+x*E,s[5]=p*m+v*A+x*b,s[8]=p*u+v*T+x*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*s,v=c*s-a*l,x=e*f+n*p+r*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return t[0]=f*w,t[1]=(r*c-h*n)*w,t[2]=(o*n-r*a)*w,t[3]=p*w,t[4]=(h*e-r*l)*w,t[5]=(r*s-o*e)*w,t[6]=v*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*s)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Kt,dh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tp(){let i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ce&&(r.r=Xi(r.r),r.g=Xi(r.g),r.b=Xi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fn?Ys:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:t,whitePoint:n,transfer:Ys,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var _e=Tp();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,Io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qr===void 0&&(qr=$s("canvas")),qr.width=t.width,qr.height=t.height;let r=qr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=qr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ap=0,us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ba(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vc(r[a].image)):s.push(vc(r[a]))}else s=vc(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Rp=0,xc=new Y,un=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,r=Ai,s=Ye,a=Zi,o=_i,l=Un,c=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ba(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=iu;un.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],v=l[5],x=l[9],w=l[2],m=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-w)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+w)<.1&&Math.abs(x+m)<.1&&Math.abs(c+v+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,T=(v+1)/2,E=(u+1)/2,b=(h+p)/4,d=(f+w)/4,S=(x+m)/4;return A>T&&A>E?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=b/n,s=d/n):T>E?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=b/r,s=S/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=d/s,r=S/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-w)*(f-w)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-w)/M,this.z=(p-h)/M,this.w=Math.acos((c+v+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new un({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new us(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zs=class extends un{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends un{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,f,p,v,x,w,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,f,p,v,x,w,m)}set(t,e,n,r,s,a,o,l,c,h,f,p,v,x,w,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=v,u[7]=x,u[11]=w,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Yr.setFromMatrixColumn(t,0).length(),s=1/Yr.setFromMatrixColumn(t,1).length(),a=1/Yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=a*h,v=a*f,x=o*h,w=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=v+x*c,e[5]=p-w*c,e[9]=-o*l,e[2]=w-p*c,e[6]=x+v*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,v=l*f,x=c*h,w=c*f;e[0]=p+w*o,e[4]=x*o-v,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=v*o-x,e[6]=w+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,v=l*f,x=c*h,w=c*f;e[0]=p-w*o,e[4]=-a*f,e[8]=x+v*o,e[1]=v+x*o,e[5]=a*h,e[9]=w-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,v=a*f,x=o*h,w=o*f;e[0]=l*h,e[4]=x*c-v,e[8]=p*c+w,e[1]=l*f,e[5]=w*c+p,e[9]=v*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,v=a*c,x=o*l,w=o*c;e[0]=l*h,e[4]=w-p*f,e[8]=x*f+v,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=v*f+x,e[10]=p-w*f}else if(t.order==="XZY"){let p=a*l,v=a*c,x=o*l,w=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+w,e[5]=a*h,e[9]=v*f-x,e[2]=x*f-v,e[6]=o*h,e[10]=w*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Ip)}lookAt(t,e,n){let r=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ir.crossVectors(n,Gn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ir.crossVectors(n,Gn)),ir.normalize(),Va.crossVectors(Gn,ir),r[0]=ir.x,r[4]=Va.x,r[8]=Gn.x,r[1]=ir.y,r[5]=Va.y,r[9]=Gn.y,r[2]=ir.z,r[6]=Va.z,r[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],v=n[13],x=n[2],w=n[6],m=n[10],u=n[14],M=n[3],A=n[7],T=n[11],E=n[15],b=r[0],d=r[4],S=r[8],L=r[12],R=r[1],D=r[5],F=r[9],N=r[13],V=r[2],J=r[6],j=r[10],$=r[14],it=r[3],Q=r[7],at=r[11],wt=r[15];return s[0]=a*b+o*R+l*V+c*it,s[4]=a*d+o*D+l*J+c*Q,s[8]=a*S+o*F+l*j+c*at,s[12]=a*L+o*N+l*$+c*wt,s[1]=h*b+f*R+p*V+v*it,s[5]=h*d+f*D+p*J+v*Q,s[9]=h*S+f*F+p*j+v*at,s[13]=h*L+f*N+p*$+v*wt,s[2]=x*b+w*R+m*V+u*it,s[6]=x*d+w*D+m*J+u*Q,s[10]=x*S+w*F+m*j+u*at,s[14]=x*L+w*N+m*$+u*wt,s[3]=M*b+A*R+T*V+E*it,s[7]=M*d+A*D+T*J+E*Q,s[11]=M*S+A*F+T*j+E*at,s[15]=M*L+A*N+T*$+E*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],v=t[14],x=t[3],w=t[7],m=t[11],u=t[15],M=l*v-c*p,A=o*v-c*f,T=o*p-l*f,E=a*v-c*h,b=a*p-l*h,d=a*f-o*h;return e*(w*M-m*A+u*T)-n*(x*M-m*E+u*b)+r*(x*A-w*E+u*d)-s*(x*T-w*b+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],v=t[11],x=t[12],w=t[13],m=t[14],u=t[15],M=e*o-n*a,A=e*l-r*a,T=e*c-s*a,E=n*l-r*o,b=n*c-s*o,d=r*c-s*l,S=h*w-f*x,L=h*m-p*x,R=h*u-v*x,D=f*m-p*w,F=f*u-v*w,N=p*u-v*m,V=M*N-A*F+T*D+E*R-b*L+d*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return t[0]=(o*N-l*F+c*D)*J,t[1]=(r*F-n*N-s*D)*J,t[2]=(w*d-m*b+u*E)*J,t[3]=(p*b-f*d-v*E)*J,t[4]=(l*R-a*N-c*L)*J,t[5]=(e*N-r*R+s*L)*J,t[6]=(m*T-x*d-u*A)*J,t[7]=(h*d-p*T+v*A)*J,t[8]=(a*F-o*R+c*S)*J,t[9]=(n*R-e*F-s*S)*J,t[10]=(x*b-w*T+u*M)*J,t[11]=(f*T-h*b-v*M)*J,t[12]=(o*L-a*D-l*S)*J,t[13]=(e*D-n*L+r*S)*J,t[14]=(w*A-x*E-m*M)*J,t[15]=(h*E-f*A+p*M)*J,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,f=o+o,p=s*c,v=s*h,x=s*f,w=a*h,m=a*f,u=o*f,M=l*c,A=l*h,T=l*f,E=n.x,b=n.y,d=n.z;return r[0]=(1-(w+u))*E,r[1]=(v+T)*E,r[2]=(x-A)*E,r[3]=0,r[4]=(v-T)*b,r[5]=(1-(p+u))*b,r[6]=(m+M)*b,r[7]=0,r[8]=(x+A)*d,r[9]=(m-M)*d,r[10]=(1-(p+w))*d,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Yr.set(r[0],r[1],r[2]).length(),o=Yr.set(r[4],r[5],r[6]).length(),l=Yr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),fi.copy(this);let c=1/a,h=1/o,f=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=ii,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-r),p=(e+t)/(e-t),v=(n+r)/(n-r),x,w;if(l)x=s/(a-s),w=a*s/(a-s);else if(o===ii)x=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===ls)x=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=ii,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-r),p=-(e+t)/(e-t),v=-(n+r)/(n-r),x,w;if(l)x=1/(a-s),w=a/(a-s);else if(o===ii)x=-2/(a-s),w=-(a+s)/(a-s);else if(o===ls)x=-1/(a-s),w=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Yr=new Y,fi=new me,Cp=new Y(0,0,0),Ip=new Y(1,1,1),ir=new Y,Va=new Y,Gn=new Y,mh=new me,gh=new si,Ii=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],p=r[6],v=r[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,v),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ge(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,v),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,v),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,vh=new Y,$r=new si,ki=new me,Wa=new Y,Bs=new Y,Lp=new Y,Dp=new si,xh=new Y(1,0,0),_h=new Y(0,1,0),yh=new Y(0,0,1),Mh={type:"added"},Np={type:"removed"},Zr={type:"childadded",child:null},_c={type:"childremoved",child:null},yc=!0,Mc=!0,je=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Ii,n=new si,r=new Y(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new Kt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Bs,Wa,this.up):ki.lookAt(Wa,Bs,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(ki),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),v=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};je.DEFAULT_UP=new Y(0,1,0);var Cn=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let m=e.getJointPose(w,n),u=this._getHandJoint(c,w);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),v=.02,x=.005;c.inputState.pinching&&p>v+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=v-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=_e.workingColorSpace){if(t=bp(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Sc(a,s,t+1/3),this.g=Sc(a,s,t),this.b=Sc(a,s,t-1/3)}return _e.colorSpaceToWorking(this,r),this}setStyle(t,e=xn){function n(s){s!==void 0&&parseFloat(s)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return _e.workingToColorSpace(En.copy(this),t),Math.round(ge(En.r*255,0,255))*65536+Math.round(ge(En.g*255,0,255))*256+Math.round(ge(En.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(En.copy(this),e);let n=En.r,r=En.g,s=En.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=xn){_e.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,r=En.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Cr),di.s===0&&(di.h=Cr.h),Cr.s===0&&(Cr.h=di.h);let n=pc(di.h,Cr.h,e),r=pc(di.s,Cr.s,e),s=pc(di.l,Cr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Qt;Qt.NAMES=Af;var gi=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new Y,Hi=new Y,bc=new Y,Gi=new Y,Jr=new Y,Kr=new Y,Sh=new Y,wc=new Y,Ec=new Y,Tc=new Y,Ac=new ye,Rc=new ye,Cc=new ye,Ks=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),pi.subVectors(t,e),r.cross(pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){pi.subVectors(r,e),Hi.subVectors(n,e),bc.subVectors(t,e);let a=pi.dot(pi),o=pi.dot(Hi),l=pi.dot(bc),c=Hi.dot(Hi),h=Hi.dot(bc),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let p=1/f,v=(c*l-o*h)*p,x=(a*h-o*l)*p;return s.set(1-v-x,x,v)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ac,s.x),a.addScaledVector(Rc,s.y),a.addScaledVector(Cc,s.z),a}static isFrontFacing(t,e,n,r){return pi.subVectors(n,e),Hi.subVectors(t,e),pi.cross(Hi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),pi.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Jr.subVectors(r,n),Kr.subVectors(s,n),wc.subVectors(t,n);let l=Jr.dot(wc),c=Kr.dot(wc);if(l<=0&&c<=0)return e.copy(n);Ec.subVectors(t,r);let h=Jr.dot(Ec),f=Kr.dot(Ec);if(h>=0&&f<=h)return e.copy(r);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Jr,a);Tc.subVectors(t,s);let v=Jr.dot(Tc),x=Kr.dot(Tc);if(x>=0&&v<=x)return e.copy(s);let w=v*c-l*x;if(w<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Kr,o);let m=h*x-v*f;if(m<=0&&f-h>=0&&v-x>=0)return Sh.subVectors(s,r),o=(f-h)/(f-h+(v-x)),e.copy(r).addScaledVector(Sh,o);let u=1/(m+w+p);return a=w*u,o=p*u,e.copy(n).addScaledVector(Jr,a).addScaledVector(Kr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zs),qa.subVectors(this.max,zs),jr.subVectors(t.a,zs),Qr.subVectors(t.b,zs),ts.subVectors(t.c,zs),!Ic(Fp,jr,Qr,ts,qa)))return!1;rr.subVectors(Qr,jr),sr.subVectors(ts,Qr),Ir.subVectors(jr,ts);let e=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Ir.z,Ir.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Ir.z,0,-Ir.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Ir.y,Ir.x,0];return Ic(e,jr,Qr,ts,qa)?(Ya.crossVectors(rr,sr),e=[Ya.x,Ya.y,Ya.z],Ic(e,jr,Qr,ts,qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],mi=new Y,Xa=new In,jr=new Y,Qr=new Y,ts=new Y,rr=new Y,sr=new Y,Ir=new Y,zs=new Y,qa=new Y,Ya=new Y,Pr=new Y,Fp=[1,0,0,0,1,0,0,0,1];function Ic(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Pr.fromArray(i,s);let o=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),l=t.dot(Pr),c=e.dot(Pr),h=n.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new Y,$a=new Jt,Op=0,he=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?gu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ep(t,this.array)}};var js=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qs=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $e=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=new In,ks=new Y,Pc=new Y,vi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ks,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Pc)),this.expandByPoint(ks.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zp=0,ni=new me,Lc=new je,es=new Y,Vn=new In,Hs=new In,Ei=new Y,Za=new Y,Ja=new Y,Ze=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?Qs:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,Vn.min),Ja.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(Vn.min,Hs.min),Ja.addVectors(Vn.max,Hs.max),Vn.expandByPoint(Za),Vn.expandByPoint(Ja)):(Vn.expandByPoint(Hs.min),Vn.expandByPoint(Hs.max))}Vn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ei.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ei));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ei.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Ei.add(es)),r=Math.max(r,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new Y,l[L]=new Y;let h=new Y,f=new Y,p=new Y,v=new Jt,x=new Jt,w=new Jt,m=new Y,u=new Y;function M(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,R),p.fromBufferAttribute(n,D),v.fromBufferAttribute(s,L),x.fromBufferAttribute(s,R),w.fromBufferAttribute(s,D),f.sub(h),p.sub(h),x.sub(v),w.sub(v);let F=1/(x.x*w.y-w.x*x.y);isFinite(F)&&(m.copy(f).multiplyScalar(w.y).addScaledVector(p,-x.y).multiplyScalar(F),u.copy(p).multiplyScalar(x.x).addScaledVector(f,-w.x).multiplyScalar(F),o[L].add(m),o[R].add(m),o[D].add(m),l[L].add(u),l[R].add(u),l[D].add(u))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,R=A.length;L<R;++L){let D=A[L],F=D.start,N=D.count;for(let V=F,J=Math.min(t.count,F+N);V<J;V+=3)M(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let T=new Y,E=new Y,b=new Y,d=new Y;function S(L){b.fromBufferAttribute(r,L),d.copy(b);let R=o[L];T.copy(R),T.sub(b.multiplyScalar(b.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),E.crossVectors(d,R);let F=E.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,F)}for(let L=0,R=n.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,v=n.count;p<v;p++)n.setXYZ(p,0,0,0);let r=new Y,s=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let p=0,v=t.count;p<v;p+=3){let x=t.getX(p+0),w=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,w),a.fromBufferAttribute(e,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,v=e.count;p<v;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ei.fromBufferAttribute(t,e),Ei.normalize(),t.setXYZ(e,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),v=0,x=0;for(let w=0,m=l.length;w<m;w++){o.isInterleavedBufferAttribute?v=l[w]*o.data.stride+o.offset:v=l[w]*h;for(let u=0;u<h;u++)p[x++]=c[v++]}return new he(p,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],v=t(p,n);l.push(v)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let v=c[f];h.push(v.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let p=0,v=f.length;p<v;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new Y,kp=new Y,Hp=new Kt,Wn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Dc.subVectors(n,e).cross(kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Dc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hp.getNormalMatrix(t),r=this.coplanarPoint(Dc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gp=0,Pi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ba(),this.name="",this.type="Material",this.blending=vs,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new Y,Nc=new Y,Ka=new Y,ja=new Y,ta=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Nc.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),ja.copy(this.origin).sub(Nc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Ka),o=ja.dot(this.direction),l=-ja.dot(Ka),c=ja.lengthSq(),h=Math.abs(1-a*a),f,p,v,x;if(h>0)if(f=a*l-o,p=a*o-l,x=s*h,f>=0)if(p>=-x)if(p<=x){let w=1/h;f*=w,p*=w,v=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=s,f=Math.max(0,-(a*p+o)),v=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(a*p+o)),v=-f*f+p*(p+2*l)+c;else p<=-x?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-l),s),v=-f*f+p*(p+2*l)+c):p<=x?(f=0,p=Math.min(Math.max(-s,-l),s),v=p*(p+2*l)+c):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-l),s),v=-f*f+p*(p+2*l)+c);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),v=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Nc).addScaledVector(Ka,p),v}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),r=Wi.dot(Wi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,v=t.z-a.z,x=e.x-a.x,w=e.y-a.y,m=e.z-a.z,u=n.x-a.x,M=n.y-a.y,A=n.z-a.z,T=Math.abs(l),E=Math.abs(c),b=Math.abs(h),d,S,L,R,D,F,N,V,J,j,$,it;if(T>=E&&T>=b?(L=l,F=f,J=x,it=u,l>=0?(d=c,S=h,R=p,D=v,N=w,V=m,j=M,$=A):(d=h,S=c,R=v,D=p,N=m,V=w,j=A,$=M)):E>=b?(L=c,F=p,J=w,it=M,c>=0?(d=h,S=l,R=v,D=f,N=m,V=x,j=A,$=u):(d=l,S=h,R=f,D=v,N=x,V=m,j=u,$=A)):(L=h,F=v,J=m,it=A,h>=0?(d=l,S=c,R=f,D=p,N=x,V=w,j=u,$=M):(d=c,S=l,R=p,D=f,N=w,V=x,j=M,$=u)),L===0)return null;let Q=d/L,at=S/L,wt=1/L,It=R-Q*F,Yt=D-at*F,nt=N-Q*J,yt=V-at*J,lt=j-Q*it,zt=$-at*it,Mt=lt*yt-zt*nt,qt=It*zt-Yt*lt,Le=nt*Yt-yt*It;if(r){if(Mt<0||qt<0||Le<0)return null}else if((Mt<0||qt<0||Le<0)&&(Mt>0||qt>0||Le>0))return null;let Z=Mt+qt+Le;if(Z===0)return null;let st=wt*(Mt*F+qt*J+Le*it);return(Z>0?st<0:st>0)?null:this.at(st/Z,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bh=new me,Lr=new ta,Qa=new vi,wh=new Y,to=new Y,eo=new Y,no=new Y,Eh=new Y,Th=new Y,Ah=new Y,io=new Jt,ro=new Jt,so=new Jt,Uc=new ye,ao=new ye,Rh=new Y,oo=new Y,Pe=class extends je{constructor(t=new Ze,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],a=r.morphAttributes[t],o=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){ao.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Uc.fromBufferAttribute(a[c],e),o?ao.addScaledVector(Uc,f):ao.addScaledVector(Uc.sub(n),f))}n.add(ao)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Lr.copy(t.ray).recast(t.near),!(Qa.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Qa,wh)===null||Lr.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(bh.copy(s).invert(),Lr.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Lr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,p=s.groups,v=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,w=p.length;x<w;x++){let m=p[x],u=a[m.materialIndex],M=Math.max(m.start,v.start),A=Math.min(o.count,Math.min(m.start+m.count,v.start+v.count));for(let T=M,E=A;T<E;T+=3){let b=o.getX(T),d=o.getX(T+1),S=o.getX(T+2);r=lo(this,u,t,n,c,h,f,b,d,S),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,v.start),w=Math.min(o.count,v.start+v.count);for(let m=x,u=w;m<u;m+=3){let M=o.getX(m),A=o.getX(m+1),T=o.getX(m+2);r=lo(this,a,t,n,c,h,f,M,A,T),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,w=p.length;x<w;x++){let m=p[x],u=a[m.materialIndex],M=Math.max(m.start,v.start),A=Math.min(l.count,Math.min(m.start+m.count,v.start+v.count));for(let T=M,E=A;T<E;T+=3){let b=T,d=T+1,S=T+2;r=lo(this,u,t,n,c,h,f,b,d,S),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,v.start),w=Math.min(l.count,v.start+v.count);for(let m=x,u=w;m<u;m+=3){let M=m,A=m+1,T=m+2;r=lo(this,a,t,n,c,h,f,M,A,T),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Vp(i,t,e,n,r,s,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===xr,o),l===null)return null;oo.copy(o),oo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:i}}function lo(i,t,e,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,to),i.getVertexAttribute("position",l,eo),i.getVertexAttribute("position",c,no);let h=Vp(i,t,e,n,to,eo,no,Rh);if(h){let f=new Y;Ks.getBarycoord(Rh,to,eo,no,f),r&&(i.getVertexAttribute("uv",o,io),i.getVertexAttribute("uv",l,ro),i.getVertexAttribute("uv",c,so),h.uv=new Jt().addScaledVector(io,f.x).addScaledVector(ro,f.y).addScaledVector(so,f.z)),s&&(i.getVertexAttribute("uv1",o,io),i.getVertexAttribute("uv1",l,ro),i.getVertexAttribute("uv1",c,so),h.uv1=new Jt().addScaledVector(io,f.x).addScaledVector(ro,f.y).addScaledVector(so,f.z)),a&&(i.getVertexAttribute("normal",o,Eh),i.getVertexAttribute("normal",l,Th),i.getVertexAttribute("normal",c,Ah),h.normal=new Y().addScaledVector(Eh,f.x).addScaledVector(Th,f.y).addScaledVector(Ah,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new Y,materialIndex:0};Ks.getNormal(to,eo,no,p.normal),h.face=p,h.barycoord=f}return h}var lr=class extends un{constructor(t=null,e=1,n=1,r,s,a,o,l,c=Oe,h=Oe,f,p){super(null,a,o,l,c,h,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends he{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new me,Ch=new me,co=[],Ih=new In,Wp=new me,Gs=new Pe,Vs=new vi,ur=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Ih.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Ih)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Vs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ns),Ch.multiplyMatrices(n,ns),Gs.matrixWorld=Ch,Gs.raycast(t,co);for(let a=0,o=co.length;a<o;a++){let l=co[a];l.instanceId=s,l.object=this,e.push(l)}co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(r*this.count),r,this.count,Ji,Yn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new vi,Xp=new Jt(.5,.5),uo=new Y,Li=class{constructor(t=new Wn,e=new Wn,n=new Wn,r=new Wn,s=new Wn,a=new Wn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],p=s[6],v=s[7],x=s[8],w=s[9],m=s[10],u=s[11],M=s[12],A=s[13],T=s[14],E=s[15];if(r[0].setComponents(c-a,v-h,u-x,E-M).normalize(),r[1].setComponents(c+a,v+h,u+x,E+M).normalize(),r[2].setComponents(c+o,v+f,u+w,E+A).normalize(),r[3].setComponents(c-o,v-f,u-w,E-A).normalize(),n)r[4].setComponents(l,p,m,T).normalize(),r[5].setComponents(c-l,v-p,u-m,E-T).normalize();else if(r[4].setComponents(c-l,v-p,u-m,E-T).normalize(),e===ii)r[5].setComponents(c+l,v+p,u+m,E+T).normalize();else if(e===ls)r[5].setComponents(l,p,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){Dr.center.set(0,0,0);let e=Xp.distanceTo(t.center);return Dr.radius=.7071067811865476+e,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(uo.x=r.normal.x>0?t.max.x:t.min.x,uo.y=r.normal.y>0?t.max.y:t.min.y,uo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ph=new me,Do=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Ph.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Li),n[r].setFromProjectionMatrix(Ph,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Li),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fs=class extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},No=new Y,Uo=new Y,Lh=new me,Ws=new ta,ho=new vi,Fc=new Y,Dh=new Y,Fo=class extends je{constructor(t=new Ze,e=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)No.fromBufferAttribute(e,r-1),Uo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=No.distanceTo(Uo);t.setAttribute("lineDistance",new $e(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ho.radius+=s,t.ray.intersectsSphere(ho)===!1)return;Lh.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(Lh);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let v=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let w=v,m=x-1;w<m;w+=c){let u=h.getX(w),M=h.getX(w+1),A=fo(this,t,Ws,l,u,M,w);A&&e.push(A)}if(this.isLineLoop){let w=h.getX(x-1),m=h.getX(v),u=fo(this,t,Ws,l,w,m,x-1);u&&e.push(u)}}else{let v=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let w=v,m=x-1;w<m;w+=c){let u=fo(this,t,Ws,l,w,w+1,w);u&&e.push(u)}if(this.isLineLoop){let w=fo(this,t,Ws,l,x-1,v,x-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function fo(i,t,e,n,r,s,a){let o=i.geometry.attributes.position;if(No.fromBufferAttribute(o,r),Uo.fromBufferAttribute(o,s),e.distanceSqToSegment(No,Uo,Fc,Dh)>n)return;Fc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fc);if(!(c<t.near||c>t.far))return{distance:c,point:Dh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Nh=new Y,Uh=new Y,ea=class extends Fo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Nh.fromBufferAttribute(e,r),Uh.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Nh.distanceTo(Uh);t.setAttribute("lineDistance",new $e(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var na=class extends un{constructor(t=[],e=$i,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var xi=class extends un{constructor(t,e,n=qn,r,s,a,o=Oe,l=Oe,c,h=Ri,f=1){if(h!==Ri&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ia=class extends xi{constructor(t,e=qn,n=$i,r,s,a=Oe,o=Oe,l,c=Ri){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hr=class i extends Ze{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,v=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,r,a,2),x("x","z","y",1,-1,t,n,-e,r,a,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2));function x(w,m,u,M,A,T,E,b,d,S,L){let R=T/d,D=E/S,F=T/2,N=E/2,V=b/2,J=d+1,j=S+1,$=0,it=0,Q=new Y;for(let at=0;at<j;at++){let wt=at*D-N;for(let It=0;It<J;It++){let Yt=It*R-F;Q[w]=Yt*M,Q[m]=wt*A,Q[u]=V,c.push(Q.x,Q.y,Q.z),Q[w]=0,Q[m]=0,Q[u]=b>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(It/d),f.push(1-at/S),$+=1}}for(let at=0;at<S;at++)for(let wt=0;wt<d;wt++){let It=p+wt+J*at,Yt=p+wt+J*(at+1),nt=p+(wt+1)+J*(at+1),yt=p+(wt+1)+J*at;l.push(It,Yt,yt),l.push(Yt,nt,yt),it+=6}o.addGroup(v,it,L),v+=it,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sa=class i extends Ze{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],p=[],v=[],x=0,w=[],m=n/2,u=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(p,3)),this.setAttribute("uv",new $e(v,2));function M(){let T=new Y,E=new Y,b=0,d=(e-t)/n;for(let S=0;S<=s;S++){let L=[],R=S/s,D=R*(e-t)+t;for(let F=0;F<=r;F++){let N=F/r,V=N*l+o,J=Math.sin(V),j=Math.cos(V);E.x=D*J,E.y=-R*n+m,E.z=D*j,f.push(E.x,E.y,E.z),T.set(J,d,j).normalize(),p.push(T.x,T.y,T.z),v.push(N,1-R),L.push(x++)}w.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){let R=w[L][S],D=w[L+1][S],F=w[L+1][S+1],N=w[L][S+1];(t>0||L!==0)&&(h.push(R,D,N),b+=3),(e>0||L!==s-1)&&(h.push(D,F,N),b+=3)}c.addGroup(u,b,0),u+=b}function A(T){let E=x,b=new Jt,d=new Y,S=0,L=T===!0?t:e,R=T===!0?1:-1;for(let F=1;F<=r;F++)f.push(0,m*R,0),p.push(0,R,0),v.push(.5,.5),x++;let D=x;for(let F=0;F<=r;F++){let V=F/r*l+o,J=Math.cos(V),j=Math.sin(V);d.x=L*j,d.y=m*R,d.z=L*J,f.push(d.x,d.y,d.z),p.push(0,R,0),b.x=J*.5+.5,b.y=j*.5*R+.5,v.push(b.x,b.y),x++}for(let F=0;F<r;F++){let N=E+F,V=D+F;T===!0?h.push(V,V+1,N):h.push(V+1,V,N),S+=3}c.addGroup(u,S,T===!0?1:2),u+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fr=class i extends Ze{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,f=t/o,p=e/l,v=[],x=[],w=[],m=[];for(let u=0;u<h;u++){let M=u*p-a;for(let A=0;A<c;A++){let T=A*f-s;x.push(T,-M,0),w.push(0,0,1),m.push(A/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<o;M++){let A=M+c*u,T=M+c*(u+1),E=M+1+c*(u+1),b=M+1+c*u;v.push(A,T,b),v.push(T,E,b)}this.setIndex(v),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(w,3)),this.setAttribute("uv",new $e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var aa=class i extends Ze{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Y,p=new Y,v=[],x=[],w=[],m=[];for(let u=0;u<=n;u++){let M=[],A=u/n,T=a+A*o,E=t*Math.cos(T),b=Math.sqrt(t*t-E*E),d=0;u===0&&a===0?d=.5/e:u===n&&l===Math.PI&&(d=-.5/e);for(let S=0;S<=e;S++){let L=S/e,R=r+L*s;f.x=-b*Math.cos(R),f.y=E,f.z=b*Math.sin(R),x.push(f.x,f.y,f.z),p.copy(f).normalize(),w.push(p.x,p.y,p.z),m.push(L+d,1-A),M.push(c++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<e;M++){let A=h[u][M+1],T=h[u][M],E=h[u+1][M],b=h[u+1][M+1];(u!==0||a>0)&&v.push(A,T,b),(u!==n-1||l<Math.PI)&&v.push(T,E,b)}this.setIndex(v),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(w,3)),this.setAttribute("uv",new $e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Fh(r))r.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Fh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Br(i[e]);for(let r in n)t[r]=n[r]}return t}function Fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Rf={clone:Br,merge:An},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new me().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yi=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oa=class extends Yi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Tn=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ds=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var dr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends dr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:s=t,o=2*e-n;break;case Hc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:a=t,l=2*n-e;break;case Hc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,v=this._weightNext,x=(n-e)/(r-e),w=x*x,m=w*x,u=-p*m+2*p*w-p*x,M=(1+p)*m+(-1.5-2*p)*w+(-.5+p)*x+1,A=(-1-v)*m+(1.5+v)*w+.5*x,T=v*m-v*w;for(let E=0;E!==o;++E)s[E]=u*a[h+E]+M*a[c+E]+A*a[l+E]+T*a[f+E];return s}},ko=class extends dr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),f=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*f+a[l+p]*h;return s}},Ho=class extends dr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Go=class extends dr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(r-e),w=1-x;for(let m=0;m!==o;++m)s[m]=a[c+m]*w+a[l+m]*x;return s}let p=o*2,v=t-1;for(let x=0;x!==o;++x){let w=a[c+x],m=a[l+x],u=v*p+x*2,M=f[u],A=f[u+1],T=t*p+x*2,E=h[T],b=h[T+1],d=Jp(n,e,M,E,r);s[x]=Cf(d,w,A,b,m)}return s}};function Cf(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Zp(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Jp(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=Cf(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Zp(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Xn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=is(e,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:is(t.times,Array),values:is(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),po(t.settings)&&(n.settings={inTangents:is(t.settings.inTangents,Array),outTangents:is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break;case Bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;po(this.settings)&&(Oh(this.settings.inTangents,t),Oh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;po(this.settings)&&(Bh(this.settings.inTangents,t),Bh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Sp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let f=o*n,p=f-n,v=f+n;for(let x=0;x!==n;++x){let w=e[f+x];if(w!==e[p+x]||w!==e[v+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let v=0;v!==n;++v)e[p+v]=e[f+v]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,po(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Oh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Ro;var pr=class extends Xn{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Xs;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Xn{constructor(t,e,n,r){super(t,e,n,r)}};Vo.prototype.ValueTypeName="color";var Wo=class extends Xn{constructor(t,e,n,r){super(t,e,n,r)}};Wo.prototype.ValueTypeName="number";var Xo=class extends dr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(s,0,a,c-o,a,c,l);return s}},la=class extends Xn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Xn{constructor(t,e,n){super(t,e,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Xs;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Xn{constructor(t,e,n,r){super(t,e,n,r)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let v=c[f],x=c[f+1];if(v.global&&(v.lastIndex=0),v.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new Yo,$o=class{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ps=class extends ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oc=new me,zh=new Y,kh=new Y,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(zh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mo=new Y,go=new si,Ti=new Y,ua=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mo,go,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mo,go,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,Ti.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ar=new Y,Hh=new Jt,Gh=new Jt,cn=class extends ua{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ar.x,ar.y).multiplyScalar(-t/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-t/ar.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Gh),e.subVectors(Gh,Hh)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dc*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends ua{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gc=class extends Zo{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ha=class extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rs=-90,ss=1,vr=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(rs,ss,t,e);r.layers=this.layers,this.add(r);let s=new cn(rs,ss,t,e);s.layers=this.layers,this.add(s);let a=new cn(rs,ss,t,e);a.layers=this.layers,this.add(a);let o=new cn(rs,ss,t,e);o.layers=this.layers,this.add(o);let l=new cn(rs,ss,t,e);l.layers=this.layers,this.add(l);let c=new cn(rs,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,v),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Jo=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",Kp=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",jp="[^"+xu.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",_u),tm=/(WCOD+)?/.source.replace("WCOD",jp),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),im=new RegExp("^"+Qp+tm+em+nm+"$"),rm=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],Vc=class{constructor(t,e,n){let r=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(t){let e=im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);rm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(e.objectIndex)||vo.includes(r)||vo.includes(s)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Vc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X_=new Float32Array(1);var Wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};function yu(i,t,e,n){let r=sm(n);switch(e){case cu:return i*t;case Ji:return i*t/r.components*r.byteLength;case nl:return i*t/r.components*r.byteLength;case yr:return i*t*2/r.components*r.byteLength;case il:return i*t*2/r.components*r.byteLength;case uu:return i*t*3/r.components*r.byteLength;case _i:return i*t*4/r.components*r.byteLength;case rl:return i*t*4/r.components*r.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case cl:case ul:case fl:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:case _a:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Il:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(i){switch(i){case Un:case su:return{byteLength:1,components:1};case xs:case au:case Pn:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case qn:case Qo:case Yn:return{byteLength:4,components:1};case ou:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jf(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function om(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,v=i.createBuffer();i.bindBuffer(c,v),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let f=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,f);else{p.sort(r);let v=0;for(let x=1;x<p.length;x++){let w=p[v],m=p[x];m.start<=w.start+w.count+1?w.count=Math.max(w.count,m.start+m.count-w.start):(++v,p[v]=m)}p.length=v+1;for(let x=0,w=p.length;x<w;x++){let m=p[x];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ANISOTROPY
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform float backgroundBlurriness;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,E0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,N0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,k0=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:um,alphamap_pars_fragment:hm,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:vm,begin_vertex:xm,beginnormal_vertex:_m,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Im,common:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Nm,emissivemap_fragment:Um,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:rg,lights_physical_pars_fragment:sg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:vg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:bg,morphtarget_vertex:wg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:$g,skinning_vertex:Zg,skinnormal_vertex:Jg,specularmap_fragment:Kg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:t0,transmission_fragment:e0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:r0,uv_vertex:s0,worldpos_vertex:a0,background_vert:o0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:u0,cube_vert:h0,cube_frag:f0,depth_vert:d0,depth_frag:p0,distance_vert:m0,distance_frag:g0,equirect_vert:v0,equirect_frag:x0,linedashed_vert:_0,linedashed_frag:y0,meshbasic_vert:M0,meshbasic_frag:S0,meshlambert_vert:b0,meshlambert_frag:w0,meshmatcap_vert:E0,meshmatcap_frag:T0,meshnormal_vert:A0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:I0,meshphysical_vert:P0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:N0,points_vert:U0,points_frag:F0,shadow_vert:O0,shadow_frag:B0,sprite_vert:z0,sprite_frag:k0},Mr=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new na(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hr(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Ur});s.uniforms.tEquirect.value=e;let a=new Pe(r,s),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Ye),new vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new Pe(new hr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$i||t.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,t,e){return new Mr(i,{minFilter:Zi,generateMipmaps:t,type:Pn,colorSpace:qs,depthBuffer:e})}function Ms(i,t,e){return new hn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:yn,blending:Ur,depthTest:!1,depthWrite:!1})}function Pf(i){return Ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lf(i){return Ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H0=256,Df=256,G0=512,bu=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Ul(6/s),16),H0),o=Math.min(2*a,Df),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=Ye);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=V0());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===$i||t.mapping===_r?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ul(r),Df),G0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function V0(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Ui={basic:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:An([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:An([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:An([Rt.points,Rt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:An([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:An([Rt.common,Rt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:An([Rt.sprite,Rt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:An([Rt.common,Rt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:An([Rt.lights,Rt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ui.physical={uniforms:An([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Fl={r:0,b:0,g:0},W0=new me,Qf=new Kt;Qf.set(-1,0,0,0,1,0,0,0,1);function X0(i,t,e,n,r,s){let a=new Qt(0),o=r===!0?0:1,l,c,h=null,f=0,p=null,v=new WeakMap,x=null;function w(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let d=b.mapping;(d===$i||d===_r||d===da||d===pa)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,d=v.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},v.set(E,d));let S=E.backgroundBlurriness;if(d.texture!==b||d.version!==b.pmremVersion||d.blurriness!==S){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new bu(i)),d.renderTarget=x.fromTexture(b,S,d.renderTarget),d.texture!==b&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),b.addEventListener("dispose",d.onTextureDispose),d.texture=b),d.version=b.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function u(E){let b=!1,d=w(E);d===null?A(a,o):d&&d.isColor&&(A(d,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,b){let d=w(b);d&&d.isCubeTexture?(c===void 0&&(c=new Pe(new hr(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Br(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(b.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qf),c.material.toneMapped=_e.getTransfer(d.colorSpace)!==Ce,(h!==d||f!==d.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Pe(new fr(2,2),new hn({name:"BackgroundMaterial",uniforms:Br(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_e.getTransfer(d.colorSpace)!==Ce,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,b){E.getRGB(Fl,vu(i)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,b,s)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),v=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:u,addToRenderList:M,dispose:T}}function q0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,a=!1;function o(D,F,N,V,J){let j=!1,$=f(D,V,N,F);s!==$&&(s=$,c(s.object)),j=v(D,V,N,J),j&&x(D,V,N,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,T(D,F,N,V),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,F,N,V){let J=V.wireframe===!0,j=n[F.id];j===void 0&&(j={},n[F.id]=j);let $=D.isInstancedMesh===!0?D.id:0,it=j[$];it===void 0&&(it={},j[$]=it);let Q=it[N.id];Q===void 0&&(Q={},it[N.id]=Q);let at=Q[J];return at===void 0&&(at=p(l()),Q[J]=at),at}function p(D){let F=[],N=[],V=[];for(let J=0;J<e;J++)F[J]=0,N[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:V,object:D,attributes:{},index:null}}function v(D,F,N,V){let J=s.attributes,j=F.attributes,$=0,it=N.getAttributes();for(let Q in it)if(it[Q].location>=0){let wt=J[Q],It=j[Q];if(It===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(It=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(It=D.instanceColor)),wt===void 0||wt.attribute!==It||It&&wt.data!==It.data)return!0;$++}return s.attributesNum!==$||s.index!==V}function x(D,F,N,V){let J={},j=F.attributes,$=0,it=N.getAttributes();for(let Q in it)if(it[Q].location>=0){let wt=j[Q];wt===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor));let It={};It.attribute=wt,wt&&wt.data&&(It.data=wt.data),J[Q]=It,$++}s.attributes=J,s.attributesNum=$,s.index=V}function w(){let D=s.newAttributes;for(let F=0,N=D.length;F<N;F++)D[F]=0}function m(D){u(D,0)}function u(D,F){let N=s.newAttributes,V=s.enabledAttributes,J=s.attributeDivisors;N[D]=1,V[D]===0&&(i.enableVertexAttribArray(D),V[D]=1),J[D]!==F&&(i.vertexAttribDivisor(D,F),J[D]=F)}function M(){let D=s.newAttributes,F=s.enabledAttributes;for(let N=0,V=F.length;N<V;N++)F[N]!==D[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function A(D,F,N,V,J,j,$){$===!0?i.vertexAttribIPointer(D,F,N,J,j):i.vertexAttribPointer(D,F,N,V,J,j)}function T(D,F,N,V){w();let J=V.attributes,j=N.getAttributes(),$=F.defaultAttributeValues;for(let it in j){let Q=j[it];if(Q.location>=0){let at=J[it];if(at===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(at=D.instanceColor)),at!==void 0){let wt=at.normalized,It=at.itemSize,Yt=t.get(at);if(Yt===void 0)continue;let nt=Yt.buffer,yt=Yt.type,lt=Yt.bytesPerElement,zt=yt===i.INT||yt===i.UNSIGNED_INT||at.gpuType===Qo;if(at.isInterleavedBufferAttribute){let Mt=at.data,qt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Le=at.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Z=0;Z<Q.locationSize;Z++)u(Q.location+Z,Mt.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Z=0;Z<Q.locationSize;Z++)m(Q.location+Z);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Z=0;Z<Q.locationSize;Z++)A(Q.location+Z,It/Q.locationSize,yt,wt,qt*lt,(Le+It/Q.locationSize*Z)*lt,zt)}else{if(at.isInstancedBufferAttribute){for(let Mt=0;Mt<Q.locationSize;Mt++)u(Q.location+Mt,at.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Mt=0;Mt<Q.locationSize;Mt++)m(Q.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Mt=0;Mt<Q.locationSize;Mt++)A(Q.location+Mt,It/Q.locationSize,yt,wt,It*lt,It/Q.locationSize*Mt*lt,zt)}}else if($!==void 0){let wt=$[it];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(Q.location,wt);break;case 3:i.vertexAttrib3fv(Q.location,wt);break;case 4:i.vertexAttrib4fv(Q.location,wt);break;default:i.vertexAttrib1fv(Q.location,wt)}}}}M()}function E(){L();for(let D in n){let F=n[D];for(let N in F){let V=F[N];for(let J in V){let j=V[J];for(let $ in j)h(j[$].object),delete j[$];delete V[J]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let N in F){let V=F[N];for(let J in V){let j=V[J];for(let $ in j)h(j[$].object),delete j[$];delete V[J]}}delete n[D.id]}function d(D){for(let F in n){let N=n[F];for(let V in N){let J=N[V];if(J[D.id]===void 0)continue;let j=J[D.id];for(let $ in j)h(j[$].object),delete j[$];delete J[D.id]}}}function S(D){for(let F in n){let N=n[F],V=D.isInstancedMesh===!0?D.id:0,J=N[V];if(J!==void 0){for(let j in J){let $=J[j];for(let it in $)h($[it].object),delete $[it];delete J[j]}delete N[V],Object.keys(N).length===0&&delete n[F]}}}function L(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:w,enableAttribute:m,disableUnusedAttributes:M}}function Y0(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let v=0;v<h;v++)p+=c[v];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function $0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(d){return!(d!==_i&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let S=d===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Un&&d!==Yn&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:v,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:T,maxSamples:E,samples:b}}function Z0(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Wn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let v=f.length!==0||p||n!==0||r;return r=p,n=f.length,v},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,v){let x=f.clippingPlanes,w=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!r||x===null||x.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,A=M*4,T=u.clippingState||null;l.value=T,T=h(x,p,A,v);for(let E=0;E!==A;++E)T[E]=e[E];u.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,v,x){let w=f!==null?f.length:0,m=null;if(w!==0){if(m=l.value,x!==!0||m===null){let u=v+w*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<u)&&(m=new Float32Array(u));for(let A=0,T=v;A!==w;++A,T+=4)a.copy(f[A]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,m}}var Nf=256,J0=3,K0=20,td=256,ed=16,j0=3,Q0=new Y,tv=new Qt,ys=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=Q0}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,v=l.autoClearDepth,x=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(tv));let m=new vr(n,r,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=v,l.autoClearStencil=x,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nf,Ul(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===_r?this._setSize(t.image.length===0?Nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),n=Math.log2(t)-J0;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ev(),this._integrationMaterial=nv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-j0)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(td*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iv());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function ev(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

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
	`)}function nv(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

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
	`)}function iv(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K0}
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
	`)}function rv(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,v=!1){return p==null?null:v?a(p):s(p)}function s(p){if(p&&p.isTexture){let v=p.mapping;if(v===da||v===pa)if(t.has(p)){let x=t.get(p).texture;return o(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let w=new Mr(x.height);return w.fromEquirectangularTexture(i,p),t.set(p,w),p.addEventListener("dispose",c),o(w.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let v=p.mapping,x=v===da||v===pa,w=v===$i||v===_r;if(x||w){let m=e.get(p),u=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==u)return n===null&&(n=new ys(i)),m=x?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let M=p.image;return x&&M&&M.height>0||w&&M&&l(M)?(n===null&&(n=new ys(i)),m=x?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function o(p,v){return v===da?p.mapping=$i:v===pa&&(p.mapping=_r),p}function l(p){let v=0,x=6;for(let w=0;w<x;w++)p[w]!==void 0&&v++;return v===x}function c(p){let v=p.target;v.removeEventListener("dispose",c);let x=t.get(v);x!==void 0&&(t.delete(v),x.dispose())}function h(p){let v=p.target;v.removeEventListener("dispose",h);let x=e.get(v);x!==void 0&&(e.delete(v),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function sv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&ri("WebGLRenderer: "+n+" extension not supported."),r}}}function av(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(x=>delete r[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete r[x.id],a.unregister(x);let w=s.get(x);w&&(t.remove(w),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function h(x){let w=x.attributes;for(let m in w)t.update(w[m],i.ARRAY_BUFFER)}function f(x){let w=x.index,m=x.attributes.position,u=0;if(m===void 0)return;let M=w!==null?w.count:m.count-1,A=m.count>=65535?Qs:js,T=new A(Math.ceil(M/3)*6,1),E=T.array;if(w!==null){let d=w.array;u=w.version;for(let S=0,L=0;S<M;S+=3){let R=d[S+0],D=d[S+1],F=d[S+2];E[L++]=R,E[L++]=D,E[L++]=D,E[L++]=F,E[L++]=F,E[L++]=R}}else{u=m.version;for(let d=0,S=0;d<M;d+=3){let L=d+0,R=d+1,D=d+2;E[S++]=L,E[S++]=R,E[S++]=R,E[S++]=D,E[S++]=D,E[S++]=L}}T.version=u;let b=s.get(x);b&&t.remove(b),s.set(x,T)}function p(x){let w=s.get(x);if(w){let m=x.index;m!==null&&w.version<m.version&&f(x)}else f(x);return s.get(x)}function v(){for(let x in r){let w=r[x].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:p,dispose:v}}function ov(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*a),e.update(p,n,1)}function c(f,p,v){v!==0&&(i.drawElementsInstanced(n,p,s,f*a,v),e.update(p,n,v))}function h(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,v);let w=0;for(let m=0;m<v;m++)w+=p[m];e.update(w,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function cv(i,t,e){let n=new WeakMap,r=new ye;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let L=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;v===!0&&(A=1),x===!0&&(A=2),w===!0&&(A=3);let T=o.attributes.position.count*A,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*E*4*f),d=new Zs(b,T,E,f);d.type=Yn,d.needsUpdate=!0;let S=A*4;for(let R=0;R<f;R++){let D=m[R],F=u[R],N=M[R],V=T*E*4*R;for(let J=0;J<D.count;J++){let j=J*S;v===!0&&(r.fromBufferAttribute(D,J),b[V+j+0]=r.x,b[V+j+1]=r.y,b[V+j+2]=r.z,b[V+j+3]=0),x===!0&&(r.fromBufferAttribute(F,J),b[V+j+4]=r.x,b[V+j+5]=r.y,b[V+j+6]=r.z,b[V+j+7]=0),w===!0&&(r.fromBufferAttribute(N,J),b[V+j+8]=r.x,b[V+j+9]=r.y,b[V+j+10]=r.z,b[V+j+11]=N.itemSize===4?r.w:1)}}p={count:f,texture:d,size:new Jt(T,E)},n.set(o,p),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let w=0;w<c.length;w++)v+=c[w];let x=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function uv(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,f=c.geometry,p=t.get(c,f);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let v=c.skeleton;s.get(v)!==h&&(v.update(),s.set(v,h))}return p}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hv={[Kc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[fa]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function fv(i,t,e,n,r,s){let a=new _n(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ze;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let f=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Pe(h,f),v=new gr(-1,1,1,-1,0,1),x=null,w=null,m=!1,u,M=null,A=[],T=!1,E=performance.now();this.setSize=function(b,d){a.setSize(b,d),o!==null&&o.setSize(b,d),l!==null&&l.setSize(b,d);for(let S=0;S<A.length;S++){let L=A[S];L.setSize&&L.setSize(b,d)}},this.setEffects=function(b){A=b,T=A.length>0&&A[0].isRenderPass===!0;let d=a.width,S=a.height;A.length>0&&o===null&&(o=new _n(d,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(d,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let L=r===!0&&A.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new xi(d,S),s===!0&&(c.format=Di,c.type=Or)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<A.length;R++){let D=A[R];D.setSize&&D.setSize(d,S),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,d){if(m||b.toneMapping===ai&&A.length===0)return!1;if(M=d,d!==null){let S=d.width,L=d.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return T===!1&&b.setRenderTarget(a),u=b.toneMapping,b.toneMapping=ai,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=u,m=!0;let d=performance.now(),S=(d-E)/1e3;E=d;let L=a,R=o;for(let D=0;D<A.length;D++){let F=A[D];F.enabled!==!1&&(F.render(b,R,L,S),F.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(x!==b.outputColorSpace||w!==b.toneMapping){x=b.outputColorSpace,w=b.toneMapping,f.defines={},_e.getTransfer(x)===Ce&&(f.defines.SRGB_TRANSFER="");let D=hv[w];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(p,v),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var nd=new un,id=new xi(1,1),rd=new ia(1),sd=new Zs,ad=new Lo,od=new na,Uf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function Ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Uf[r];if(s===void 0&&(s=new Float32Array(r),Uf[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hl(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),an(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),an(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),an(e,n)}}function yv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Gl(i){return i.version===0&&(i.compareFunction=du,i.needsUpdate=!0),i}function Rv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Gl(id):s=nd,e.setTexture2D(t||s,r)}function Cv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ad,r)}function Iv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Gl(rd):s=od,e.setTextureCube(t||s,r)}function Pv(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||sd,r)}function Lv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return vv;case 35675:return xv;case 35676:return _v;case 5124:case 35670:return yv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return bv;case 5125:return wv;case 36294:return Ev;case 36295:return Tv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(i,t){i.uniform1fv(this.addr,t)}function Nv(i,t){let e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function Uv(i,t){let e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function Fv(i,t){let e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function Ov(i,t){let e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bv(i,t){let e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zv(i,t){let e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kv(i,t){i.uniform1iv(this.addr,t)}function Hv(i,t){i.uniform2iv(this.addr,t)}function Gv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Wv(i,t){i.uniform1uiv(this.addr,t)}function Xv(i,t){i.uniform2uiv(this.addr,t)}function qv(i,t){i.uniform3uiv(this.addr,t)}function Yv(i,t){i.uniform4uiv(this.addr,t)}function $v(i,t,e){let n=this.cache,r=t.length,s=Hl(e,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gl(id):a=nd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function Zv(i,t,e){let n=this.cache,r=t.length,s=Hl(e,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||ad,s[a])}function Jv(i,t,e){let n=this.cache,r=t.length,s=Hl(e,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gl(rd):a=od;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function Kv(i,t,e){let n=this.cache,r=t.length,s=Hl(e,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||sd,s[a])}function jv(i){switch(i){case 5126:return Dv;case 35664:return Nv;case 35665:return Uv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return kv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Kv}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lv(e.type)}},Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jv(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function Qv(i,t,e){let n=i.name,r=n.length;for(Mu.lastIndex=0;;){let s=Mu.exec(n),a=Mu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){kf(e,c===void 0?new wu(o,i,t):new Eu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Tu(o),kf(e,f)),e=f}}}var _s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Qv(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tx=37297,ex=0;function nx(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gf=new Kt;function ix(i){_e._getMatrix(Gf,_e.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Ys:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+nx(i.getShaderSource(t),o)}else return s}function rx(i,t){let e=ix(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sx={[Kc]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[tu]:"ACESFilmic",[nu]:"AgX",[fa]:"Neutral",[eu]:"Custom"};function ax(i,t){let e=sx[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new Y;function ox(){_e.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function cx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ea(i){return i!==""}function Wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(hx,fx)}function fx(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(dx,px)}function px(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mx={[Nr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function gx(i){return mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vx={[_r]:"ENVMAP_MODE_REFRACTION"};function xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _x={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_x[i.combine]||"ENVMAP_BLENDING_NONE"}function Mx(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xx(e),f=yx(e),p=lx(e),v=cx(s),x=r.createProgram(),w,m,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ea).join(`
`),w.length>0&&(w+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(w=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?le.tonemapping_pars_fragment:"",e.toneMapping!==ai?ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,rx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Au(a),a=Wf(a,e),a=Xf(a,e),o=Au(o),o=Wf(o,e),o=Xf(o,e),a=qf(a),o=qf(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,w=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=u+w+a,A=u+m+o,T=Hf(r,r.VERTEX_SHADER,M),E=Hf(r,r.FRAGMENT_SHADER,A);r.attachShader(x,T),r.attachShader(x,E),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function b(R){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(T)||"",N=r.getShaderInfoLog(E)||"",V=D.trim(),J=F.trim(),j=N.trim(),$=!0,it=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,E);else{let Q=Vf(r,T,"vertex"),at=Vf(r,E,"fragment");Zt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Q+`
`+at)}else V!==""?$t("WebGLProgram: Program Info Log:",V):(J===""||j==="")&&(it=!1);it&&(R.diagnostics={runnable:$,programLog:V,vertexShader:{log:J,prefix:w},fragmentShader:{log:j,prefix:m}})}r.deleteShader(T),r.deleteShader(E),d=new _s(r,x),S=ux(r,x)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(x,tx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ex++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var Sx=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=Sx++,this.code=t,this.usedTimes=0}};function bx(i){return i===yr||i===_a||i===ya}function wx(i,t,e,n,r,s){let a=new Js,o=new Ru,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(d){return l.add(d),d===0?"uv":`uv${d}`}function x(d,S,L,R,D,F){let N=R.fog,V=D.geometry,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,j=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,$=t.get(d.envMap||J,j),it=p[d.type],Q=n.precision;d.precision!==null&&(Q=n.getMaxPrecision(d.precision),Q!==d.precision&&$t("WebGLProgram.getParameters:",d.precision,"not supported, using",Q,"instead."));let at=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,wt=at!==void 0?at.length:0,It=0;V.morphAttributes.position!==void 0&&(It=1),V.morphAttributes.normal!==void 0&&(It=2),V.morphAttributes.color!==void 0&&(It=3);let Yt,nt,yt,lt;if(it){let bt=Ui[it];Yt=bt.vertexShader,nt=bt.fragmentShader}else{Yt=d.vertexShader,nt=d.fragmentShader;let bt=o.getVertexShaderStage(d),se=o.getFragmentShaderStage(d);o.update(d,bt,se),yt=bt.id,lt=se.id}let zt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),qt=D.isInstancedMesh===!0,Le=D.isBatchedMesh===!0,Z=!!d.map,st=!!d.matcap,gt=!!$,Et=gt&&$.isPMREMTexture===!0,ie=!!d.aoMap,ne=!!d.lightMap,Ae=!!d.bumpMap&&d.wireframe===!1,ce=!!d.normalMap,De=!!d.displacementMap,Ee=!!d.emissiveMap,Be=!!d.metalnessMap,Ie=!!d.roughnessMap,Re=d.anisotropy>0,O=d.clearcoat>0,Nn=d.diffuseRoughness>0,Ne=d.dispersion>0,ze=d.retroreflectivity>0,St=d.iridescence>0,qe=d.sheen>0,Wt=d.transmission>0,ee=Re&&!!d.anisotropyMap,_=O&&!!d.clearcoatMap,g=O&&!!d.clearcoatNormalMap,P=O&&!!d.clearcoatRoughnessMap,G=Nn&&!!d.diffuseRoughnessMap,z=St&&!!d.iridescenceMap,et=St&&!!d.iridescenceThicknessMap,ct=qe&&!!d.sheenColorMap,k=qe&&!!d.sheenRoughnessMap,q=!!d.specularMap,ut=!!d.specularColorMap,xt=!!d.specularIntensityMap,C=Wt&&!!d.transmissionMap,W=Wt&&!!d.thicknessMap,tt=!!d.gradientMap,K=!!d.alphaMap,rt=d.alphaTest>0,pt=!!d.alphaHash,Ft=!!d.extensions,ot=ai;d.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Vt=Et?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Lt={shaderID:it,shaderType:d.type,shaderName:d.name,vertexShader:Yt,fragmentShader:nt,defines:d.defines,customVertexShaderID:yt,customFragmentShaderID:lt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Q,batching:Le,batchingColor:Le&&D._colorsTexture!==null,instancing:qt,instancingColor:qt&&D.instanceColor!==null,instancingMorph:qt&&D.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Z,matcap:st,envMap:gt,envMapMode:gt&&$.mapping,envMapPMREM:Et,envMapMaxLod:Et?Vt.length-1:null,envMapSize:Et?Vt[0].width:null,aoMap:ie,lightMap:ne,bumpMap:Ae,normalMap:ce,displacementMap:De,emissiveMap:Ee,normalMapObjectSpace:ce&&d.normalMapType===mf,normalMapTangentSpace:ce&&d.normalMapType===Ma,packedNormalMap:ce&&d.normalMapType===Ma&&bx(d.normalMap.format),metalnessMap:Be,roughnessMap:Ie,anisotropy:Re,anisotropyMap:ee,clearcoat:O,clearcoatMap:_,clearcoatNormalMap:g,clearcoatRoughnessMap:P,diffuseRoughness:Nn,diffuseRoughnessMap:G,dispersion:Ne,retroreflection:ze,iridescence:St,iridescenceMap:z,iridescenceThicknessMap:et,sheen:qe,sheenColorMap:ct,sheenRoughnessMap:k,specularMap:q,specularColorMap:ut,specularIntensityMap:xt,transmission:Wt,transmissionMap:C,thicknessMap:W,gradientMap:tt,opaque:d.transparent===!1&&d.blending===vs&&d.alphaToCoverage===!1,alphaMap:K,alphaTest:rt,alphaHash:pt,combine:d.combine,mapUv:Z&&v(d.map.channel),aoMapUv:ie&&v(d.aoMap.channel),lightMapUv:ne&&v(d.lightMap.channel),bumpMapUv:Ae&&v(d.bumpMap.channel),normalMapUv:ce&&v(d.normalMap.channel),displacementMapUv:De&&v(d.displacementMap.channel),emissiveMapUv:Ee&&v(d.emissiveMap.channel),metalnessMapUv:Be&&v(d.metalnessMap.channel),roughnessMapUv:Ie&&v(d.roughnessMap.channel),anisotropyMapUv:ee&&v(d.anisotropyMap.channel),clearcoatMapUv:_&&v(d.clearcoatMap.channel),clearcoatNormalMapUv:g&&v(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&v(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&v(d.diffuseRoughnessMap.channel),iridescenceMapUv:z&&v(d.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(d.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&v(d.sheenColorMap.channel),sheenRoughnessMapUv:k&&v(d.sheenRoughnessMap.channel),specularMapUv:q&&v(d.specularMap.channel),specularColorMapUv:ut&&v(d.specularColorMap.channel),specularIntensityMapUv:xt&&v(d.specularIntensityMap.channel),transmissionMapUv:C&&v(d.transmissionMap.channel),thicknessMapUv:W&&v(d.thicknessMap.channel),alphaMapUv:K&&v(d.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ce||Re),vertexNormals:!!V.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Z||K),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||V.attributes.normal===void 0&&ce===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:It,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Z&&d.map.isVideoTexture===!0&&_e.getTransfer(d.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ee&&d.emissiveMap.isVideoTexture===!0&&_e.getTransfer(d.emissiveMap.colorSpace)===Ce,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===we,flipSided:d.side===yn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ft&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&d.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function w(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let L in d.defines)S.push(L),S.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(m(S,d),u(S,d)),S.push(d.customProgramCacheKey),S.join()}function m(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function u(d,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function M(d){let S=p[d.type],L;if(S){let R=Ui[S];L=Rf.clone(R.uniforms)}else L=d.uniforms;return L}function A(d,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new Mx(i,S,d,r),c.push(L),h.set(S,L)),L}function T(d){if(--d.usedTimes===0){let S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:b}}function Ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(p){let v=0;return p.isInstancedMesh&&(v+=2),p.isSkinnedMesh&&(v+=1),v}function o(p,v,x,w,m,u){let M=i[t];return M===void 0?(M={id:p.id,object:p,geometry:v,material:x,materialVariant:a(p),groupOrder:w,renderOrder:p.renderOrder,z:m,group:u},i[t]=M):(M.id=p.id,M.object=p,M.geometry=v,M.material=x,M.materialVariant=a(p),M.groupOrder=w,M.renderOrder=p.renderOrder,M.z=m,M.group=u),t++,M}function l(p,v,x,w,m,u,M){M.reversedDepth===!0&&(m=-m);let A=o(p,v,x,w,m,u);x.transmission>0?n.push(A):x.transparent===!0?r.push(A):e.push(A)}function c(p,v,x,w,m,u){let M=o(p,v,x,w,m,u);x.transmission>0?n.unshift(M):x.transparent===!0?r.unshift(M):e.unshift(M)}function h(p,v){e.length>1&&e.sort(p||Tx),n.length>1&&n.sort(v||$f),r.length>1&&r.sort(v||$f)}function f(){for(let p=t,v=i.length;p<v;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function Ax(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new Zf,i.set(n,[a])):r>=s.length?(a=new Zf,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Qt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ix=0;function Px(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lx(i){let t=new Rx,e=Cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Y,s=new me,a=new me;function o(c){let h=0,f=0,p=0,v=0,x=0,w=0,m=0,u=0,M=0,A=0,T=0,E=0,b=0,d=0,S=0,L=0;c.sort(Px);for(let D=0,F=c.length;D<F;D++){let N=c[D],V=N.color,J=N.intensity,j=N.distance,$=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===yr?$=N.shadow.map.texture:$=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*J,f+=V.g*J,p+=V.b*J;else if(N.isSunLight){let it=t.get(N);if(it.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,at=e.get(N);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[x]=at,n.sunShadowMap[x]=$;let wt=Q.getViewportCount();for(let It=0;It<wt;It++)n.sunShadowMatrix[w+It]=Q.getMatrix(It),n.sunShadowCascade[w+It]=Q._cascadeData[It];w+=wt,x++}n.sun[v]=it,v++}else if(N.isDirectionalLight){let it=t.get(N);if(it.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,at=e.get(N);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,n.directionalShadow[m]=at,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=it,m++}else if(N.isSpotLight){let it=t.get(N);it.position.setFromMatrixPosition(N.matrixWorld),it.color.copy(V).multiplyScalar(J),it.distance=j,it.coneCos=Math.cos(N.angle),it.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),it.decay=N.decay,n.spot[M]=it;let Q=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,Q.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[M]=Q.matrix,N.castShadow){let at=e.get(N);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,n.spotShadow[M]=at,n.spotShadowMap[M]=$,d++}M++}else if(N.isRectAreaLight){let it=t.get(N);it.color.copy(V).multiplyScalar(J),it.halfWidth.set(N.width*.5,0,0),it.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=it,A++}else if(N.isPointLight){let it=t.get(N);if(it.color.copy(N.color).multiplyScalar(N.intensity),it.distance=N.distance,it.decay=N.decay,N.castShadow){let Q=N.shadow,at=e.get(N);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,at.shadowCameraNear=Q.camera.near,at.shadowCameraFar=Q.camera.far,n.pointShadow[u]=at,n.pointShadowMap[u]=$,n.pointShadowMatrix[u]=N.shadow.matrix,b++}n.point[u]=it,u++}else if(N.isHemisphereLight){let it=t.get(N);it.skyColor.copy(N.color).multiplyScalar(J),it.groundColor.copy(N.groundColor).multiplyScalar(J),n.hemi[T]=it,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let R=n.hash;(R.sunLength!==v||R.directionalLength!==m||R.pointLength!==u||R.spotLength!==M||R.rectAreaLength!==A||R.hemiLength!==T||R.numSunShadows!==x||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==d||R.numSpotMaps!==S)&&(n.sun.length=v,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=u,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,R.sunLength=v,R.directionalLength=m,R.pointLength=u,R.spotLength=M,R.rectAreaLength=A,R.hemiLength=T,R.numSunShadows=x,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=d,R.numSpotMaps=S,n.version=Ix++)}function l(c,h){let f=0,p=0,v=0,x=0,w=0,m=0,u=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let T=c[M];if(T.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(u),f++}else if(T.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(u),p++}else if(T.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(u),x++}else if(T.isRectAreaLight){let E=n.rectArea[w];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(u),a.identity(),s.copy(T.matrixWorld),s.premultiply(u),a.extractRotation(s),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),w++}else if(T.isPointLight){let E=n.point[v];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(u),v++}else if(T.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(u),m++}}}return{setup:o,setupView:l,state:n}}function Jf(i){let t=new Lx(i),e=[],n=[],r=[];function s(f){h.camera=f,e.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),r.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dx(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Jf(i),t.set(r,[o])):s>=a.length?(o=new Jf(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`,Fx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Ox=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Kf=new me,wa=new Y,Su=new Y;function Bx(i,t,e){let n=new Li,r=new Jt,s=new Jt,a=new ye,o=new ds,l=new Bo,c={},h=e.maxTextureSize,f={[xr]:yn,[yn]:xr,[we]:we},p=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Nx,fragmentShader:Ux}),v=p.clone();v.defines.HORIZONTAL_PASS=1;let x=new Ze;x.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Pe(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let u=this.type;this.render=function(b,d,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Xh&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ur),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=u!==this.type;N&&d.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=b.length;V<J;V++){let j=b[V],$=j.shadow;if($===void 0){$t("WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let it=$.getFrameExtents();r.multiply(it),s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/it.x),r.x=s.x*it.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/it.y),r.y=s.y*it.y,$.mapSize.y=s.y));let Q=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Q,$.map===null||N===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===gs){if(j.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new _n(r.x,r.y,{format:yr,type:Pn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),$.map.texture.name=j.name+".shadowMap",$.map.depthTexture=new xi(r.x,r.y,Yn),$.map.depthTexture.name=j.name+".shadowMapDepth",$.map.depthTexture.format=Ri,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Oe,$.map.depthTexture.magFilter=Oe}else j.isPointLight?($.map=new Mr(r.x),$.map.depthTexture=new ia(r.x,qn)):($.map=new _n(r.x,r.y),$.map.depthTexture=new xi(r.x,r.y,qn)),$.map.depthTexture.name=j.name+".shadowMap",$.map.depthTexture.format=Ri,this.type===Nr?($.map.depthTexture.compareFunction=Q?fu:Sa,$.map.depthTexture.minFilter=Ye,$.map.depthTexture.magFilter=Ye):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Oe,$.map.depthTexture.magFilter=Oe);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let at=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();j.isPointLight!==!0&&$.updateMatrices(j,S);let wt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let It=0;It<at;It++){let Yt=$.getCamera(It);if(j.isPointLight){let nt=$.camera,yt=$.matrix,lt=j.distance||nt.far;lt!==nt.far&&(nt.far=lt,nt.updateProjectionMatrix()),wa.setFromMatrixPosition(j.matrixWorld),nt.position.copy(wa),Su.copy(nt.position),Su.add(Fx[It]),nt.up.copy(Ox[It]),nt.lookAt(Su),nt.updateMatrixWorld(),yt.makeTranslation(-wa.x,-wa.y,-wa.z),Kf.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Kf,nt.coordinateSystem,nt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,It),i.clear();else{It===0&&(i.setRenderTarget($.map),i.clear());let nt=$.getViewport(It);a.set(s.x*nt.x,s.y*nt.y,s.x*nt.z,s.y*nt.w),F.viewport(a)}n=$.getFrustum(It),T(d,S,Yt,j,wt,this.type)}$.isPointLightShadow!==!0&&this.type===gs&&M($,S),$.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,D)};function M(b,d){let S=t.update(w);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,v.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,v.needsUpdate=!0),b.mapPass===null?b.mapPass=new _n(r.x,r.y,{format:yr,type:Pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,S,p,w,null),v.uniforms.shadow_pass.value=b.mapPass.texture,v.uniforms.resolution.value.set(b.map.width,b.map.height),v.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,S,v,w,null)}function A(b,d,S,L){let R=null,D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let F=R.uuid,N=d.uuid,V=c[F];V===void 0&&(V={},c[F]=V);let J=V[N];J===void 0&&(J=R.clone(),V[N]=J,d.addEventListener("dispose",E)),R=J}if(R.visible=d.visible,R.wireframe=d.wireframe,L===gs?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:f[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=S}return R}function T(b,d,S,L,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===gs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let V=t.update(b),J=b.material;if(Array.isArray(J)){let j=V.groups;for(let $=0,it=j.length;$<it;$++){let Q=j[$],at=J[Q.materialIndex];if(at&&at.visible){let wt=A(b,at,L,D);b.onBeforeShadow(i,b,d,S,V,wt,Q),i.renderBufferDirect(S,null,V,wt,b,Q),b.onAfterShadow(i,b,d,S,V,wt,Q)}}}else if(J.visible){let j=A(b,J,L,D);b.onBeforeShadow(i,b,d,S,V,j,null),i.renderBufferDirect(S,null,V,j,b,null),b.onAfterShadow(i,b,d,S,V,j,null)}}let N=b.children;for(let V=0,J=N.length;V<J;V++)T(N[V],d,S,L,R,D)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let L=c[S],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function zx(i,t){function e(){let C=!1,W=new ye,tt=null,K=new ye(0,0,0,0);return{setMask:function(rt){tt!==rt&&!C&&(i.colorMask(rt,rt,rt,rt),tt=rt)},setLocked:function(rt){C=rt},setClear:function(rt,pt,Ft,ot,Vt){Vt===!0&&(rt*=ot,pt*=ot,Ft*=ot),W.set(rt,pt,Ft,ot),K.equals(W)===!1&&(i.clearColor(rt,pt,Ft,ot),K.copy(W))},reset:function(){C=!1,tt=null,K.set(-1,0,0,0)}}}function n(){let C=!1,W=!1,tt=null,K=null,rt=null;return{setReversed:function(pt){if(W!==pt){let Ft=t.get("EXT_clip_control");pt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),W=pt;let ot=rt;rt=null,this.setClear(ot)}},getReversed:function(){return W},setTest:function(pt){pt?Mt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(pt){tt!==pt&&!C&&(i.depthMask(pt),tt=pt)},setFunc:function(pt){if(W&&(pt=Tf[pt]),K!==pt){switch(pt){case yo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=pt}},setLocked:function(pt){C=pt},setClear:function(pt){rt!==pt&&(rt=pt,W&&(pt=1-pt),i.clearDepth(pt))},reset:function(){C=!1,tt=null,K=null,rt=null,W=!1}}}function r(){let C=!1,W=null,tt=null,K=null,rt=null,pt=null,Ft=null,ot=null,Vt=null;return{setTest:function(Lt){C||(Lt?Mt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Lt){W!==Lt&&!C&&(i.stencilMask(Lt),W=Lt)},setFunc:function(Lt,bt,se){(tt!==Lt||K!==bt||rt!==se)&&(i.stencilFunc(Lt,bt,se),tt=Lt,K=bt,rt=se)},setOp:function(Lt,bt,se){(pt!==Lt||Ft!==bt||ot!==se)&&(i.stencilOp(Lt,bt,se),pt=Lt,Ft=bt,ot=se)},setLocked:function(Lt){C=Lt},setClear:function(Lt){Vt!==Lt&&(i.clearStencil(Lt),Vt=Lt)},reset:function(){C=!1,W=null,tt=null,K=null,rt=null,pt=null,Ft=null,ot=null,Vt=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},f={},p={},v=new WeakMap,x=[],w=null,m=!1,u=null,M=null,A=null,T=null,E=null,b=null,d=null,S=new Qt(0,0,0),L=0,R=!1,D=null,F=null,N=null,V=null,J=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,it=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Q)[1]),$=it>=1):Q.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),$=it>=2);let at=null,wt={},It=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),nt=new ye().fromArray(It),yt=new ye().fromArray(Yt);function lt(C,W,tt,K){let rt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(C,pt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<tt;Ft++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(W+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return pt}let zt={};zt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(os),ce(!1),De(Xc),Mt(i.CULL_FACE),ne(Ur);function Mt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function qt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Le(C,W){return C===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===W&&p[i.READ_FRAMEBUFFER]===W?!1:(i.bindFramebuffer(i.FRAMEBUFFER,W),p[i.DRAW_FRAMEBUFFER]=W,p[i.READ_FRAMEBUFFER]=W,!0):p[C]===W?!1:(i.bindFramebuffer(C,W),p[C]=W,!0)}function Z(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),p[C]||null}function st(C,W){let tt=x,K=!1;if(C){tt=v.get(W),tt===void 0&&(tt=[],v.set(W,tt));let rt=C.textures;if(tt.length!==rt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Ft=rt.length;pt<Ft;pt++)tt[pt]=i.COLOR_ATTACHMENT0+pt;tt.length=rt.length,K=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,K=!0);K&&i.drawBuffers(tt)}function gt(C){return w!==C?(i.useProgram(C),w=C,!0):!1}let Et={[Fr]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};Et[Zh]=i.MIN,Et[Jh]=i.MAX;let ie={[Kh]:i.ZERO,[jh]:i.ONE,[Qh]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(C,W,tt,K,rt,pt,Ft,ot,Vt,Lt){if(C===Ur){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),C!==qh){if(C!==u||Lt!==R){if((M!==Fr||E!==Fr)&&(i.blendEquation(i.FUNC_ADD),M=Fr,E=Fr),Lt)switch(C){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",C);break}else switch(C){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",C);break}A=null,T=null,b=null,d=null,S.set(0,0,0),L=0,u=C,R=Lt}return}rt=rt||W,pt=pt||tt,Ft=Ft||K,(W!==M||rt!==E)&&(i.blendEquationSeparate(Et[W],Et[rt]),M=W,E=rt),(tt!==A||K!==T||pt!==b||Ft!==d)&&(i.blendFuncSeparate(ie[tt],ie[K],ie[pt],ie[Ft]),A=tt,T=K,b=pt,d=Ft),(ot.equals(S)===!1||Vt!==L)&&(i.blendColor(ot.r,ot.g,ot.b,Vt),S.copy(ot),L=Vt),u=C,R=!1}function Ae(C,W){C.side===we?qt(i.CULL_FACE):Mt(i.CULL_FACE);let tt=C.side===yn;W&&(tt=!tt),ce(tt),C.blending===vs&&C.transparent===!1?ne(Ur):ne(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let K=C.stencilWrite;o.setTest(K),K&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Be(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function De(C){C!==Vh?(Mt(i.CULL_FACE),C!==F&&(C===Xc?i.cullFace(i.BACK):C===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),F=C}function Ee(C){C!==N&&($&&i.lineWidth(C),N=C)}function Be(C,W,tt){C?(Mt(i.POLYGON_OFFSET_FILL),(V!==W||J!==tt)&&(V=W,J=tt,a.getReversed()&&(W=-W,tt=-tt),i.polygonOffset(W,tt))):qt(i.POLYGON_OFFSET_FILL)}function Ie(C){C?Mt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function Re(C){C===void 0&&(C=i.TEXTURE0+j-1),at!==C&&(i.activeTexture(C),at=C)}function O(C,W,tt){tt===void 0&&(at===null?tt=i.TEXTURE0+j-1:tt=at);let K=wt[tt];K===void 0&&(K={type:void 0,texture:void 0},wt[tt]=K),(K.type!==C||K.texture!==W)&&(at!==tt&&(i.activeTexture(tt),at=tt),i.bindTexture(C,W||zt[C]),K.type=C,K.texture=W)}function Nn(){let C=wt[at];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ne(){try{i.compressedTexImage2D(...arguments)}catch(C){Zt("WebGLState:",C)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(C){Zt("WebGLState:",C)}}function St(){try{i.texSubImage2D(...arguments)}catch(C){Zt("WebGLState:",C)}}function qe(){try{i.texSubImage3D(...arguments)}catch(C){Zt("WebGLState:",C)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Zt("WebGLState:",C)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Zt("WebGLState:",C)}}function _(){try{i.texStorage2D(...arguments)}catch(C){Zt("WebGLState:",C)}}function g(){try{i.texStorage3D(...arguments)}catch(C){Zt("WebGLState:",C)}}function P(){try{i.texImage2D(...arguments)}catch(C){Zt("WebGLState:",C)}}function G(){try{i.texImage3D(...arguments)}catch(C){Zt("WebGLState:",C)}}function z(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function et(C,W){f[C]!==W&&(i.pixelStorei(C,W),f[C]=W)}function ct(C){nt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),nt.copy(C))}function k(C){yt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),yt.copy(C))}function q(C,W){let tt=c.get(W);tt===void 0&&(tt=new WeakMap,c.set(W,tt));let K=tt.get(C);K===void 0&&(K=i.getUniformBlockIndex(W,C.name),i.uniformBlockBinding(W,K,K),tt.set(C,K))}function ut(C,W,tt){let rt=c.get(W).get(C);l[rt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,rt,tt),l[rt]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},at=null,wt={},p={},l={},v=new WeakMap,x=[],w=null,m=!1,u=null,M=null,A=null,T=null,E=null,b=null,d=null,S=new Qt(0,0,0),L=0,R=!1,D=null,F=null,N=null,V=null,J=null,nt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Mt,disable:qt,bindFramebuffer:Le,getBoundFramebuffer:Z,drawBuffers:st,useProgram:gt,setBlending:ne,setMaterial:Ae,setFlipSided:ce,setCullFace:De,setLineWidth:Ee,setPolygonOffset:Be,setScissorTest:Ie,activeTexture:Re,bindTexture:O,unbindTexture:Nn,compressedTexImage2D:Ne,compressedTexImage3D:ze,texImage2D:P,texImage3D:G,pixelStorei:et,getParameter:z,updateUBOMapping:q,uniformBlockBinding:ut,texStorage2D:_,texStorage3D:g,texSubImage2D:St,texSubImage3D:qe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:ee,scissor:ct,viewport:k,reset:xt}}function kx(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,f=new Set,p,v=new WeakMap,x=new Set,w=new FinalizationRegistry(_=>x.delete(_)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(_,g){return m?new OffscreenCanvas(_,g):$s("canvas")}function M(_,g,P){let G=1,z=ee(_);if((z.width>P||z.height>P)&&(G=P/Math.max(z.width,z.height)),G<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let et=Math.floor(G*z.width),ct=Math.floor(G*z.height);p===void 0&&(p=u(et,ct));let k=g?u(et,ct):p;return k.width=et,k.height=ct,k.getContext("2d").drawImage(_,0,0,et,ct),$t("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+et+"x"+ct+")."),k}else return"data"in _&&$t("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),_;return _}function A(_){return _.type===Yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function T(_){i.generateMipmap(_)}function E(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(_,g,P,G,z,et=!1){if(_!==null){if(i[_]!==void 0)return i[_];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let ct;G&&(ct=t.get("EXT_texture_norm16"),ct||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=g;if(g===i.RED&&(P===i.FLOAT&&(k=i.R32F),P===i.HALF_FLOAT&&(k=i.R16F),P===i.UNSIGNED_BYTE&&(k=i.R8),P===i.UNSIGNED_SHORT&&ct&&(k=ct.R16_EXT),P===i.SHORT&&ct&&(k=ct.R16_SNORM_EXT)),g===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(k=i.R8UI),P===i.UNSIGNED_SHORT&&(k=i.R16UI),P===i.UNSIGNED_INT&&(k=i.R32UI),P===i.BYTE&&(k=i.R8I),P===i.SHORT&&(k=i.R16I),P===i.INT&&(k=i.R32I)),g===i.RG&&(P===i.FLOAT&&(k=i.RG32F),P===i.HALF_FLOAT&&(k=i.RG16F),P===i.UNSIGNED_BYTE&&(k=i.RG8),P===i.UNSIGNED_SHORT&&ct&&(k=ct.RG16_EXT),P===i.SHORT&&ct&&(k=ct.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(k=i.RG8UI),P===i.UNSIGNED_SHORT&&(k=i.RG16UI),P===i.UNSIGNED_INT&&(k=i.RG32UI),P===i.BYTE&&(k=i.RG8I),P===i.SHORT&&(k=i.RG16I),P===i.INT&&(k=i.RG32I)),g===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(k=i.RGB8UI),P===i.UNSIGNED_SHORT&&(k=i.RGB16UI),P===i.UNSIGNED_INT&&(k=i.RGB32UI),P===i.BYTE&&(k=i.RGB8I),P===i.SHORT&&(k=i.RGB16I),P===i.INT&&(k=i.RGB32I)),g===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),P===i.UNSIGNED_INT&&(k=i.RGBA32UI),P===i.BYTE&&(k=i.RGBA8I),P===i.SHORT&&(k=i.RGBA16I),P===i.INT&&(k=i.RGBA32I)),g===i.RGB&&(P===i.UNSIGNED_SHORT&&ct&&(k=ct.RGB16_EXT),P===i.SHORT&&ct&&(k=ct.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),g===i.RGBA){let q=et?Ys:_e.getTransfer(z);P===i.FLOAT&&(k=i.RGBA32F),P===i.HALF_FLOAT&&(k=i.RGBA16F),P===i.UNSIGNED_BYTE&&(k=q===Ce?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&ct&&(k=ct.RGBA16_EXT),P===i.SHORT&&ct&&(k=ct.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function d(_,g){let P;return _?g===null||g===qn||g===Or?P=i.DEPTH24_STENCIL8:g===Yn?P=i.DEPTH32F_STENCIL8:g===xs&&(P=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===qn||g===Or?P=i.DEPTH_COMPONENT24:g===Yn?P=i.DEPTH_COMPONENT32F:g===xs&&(P=i.DEPTH_COMPONENT16),P}function S(_,g){return A(_)===!0||_.isFramebufferTexture&&_.minFilter!==Oe&&_.minFilter!==Ye?Math.log2(Math.max(g.width,g.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?g.mipmaps.length:1}function L(_){let g=new WeakRef(_);n.get(_).__ref=g,x.add(g),w.register(_,g,g)}function R(_){let g=n.get(_).__ref;g!==void 0&&(x.delete(g),w.unregister(g))}function D(_){N(_.target)}function F(_){V(_.target)}function N(_){_.removeEventListener("dispose",D),R(_),j(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&f.delete(_)}function V(_){_.removeEventListener("dispose",F),R(_),it(_)}function J(){for(let _ of x){let g=_.deref();g!==void 0&&(g.isRenderTarget===!0?V(g):N(g))}x.clear(),f.clear()}function j(_){let g=n.get(_);if(g.__webglInit===void 0)return;let P=_.source,G=v.get(P);if(G){let z=G[g.__cacheKey];z.usedTimes--,z.usedTimes===0&&$(_),Object.keys(G).length===0&&v.delete(P)}n.remove(_)}function $(_){let g=n.get(_);i.deleteTexture(g.__webglTexture);let P=_.source,G=v.get(P);delete G[g.__cacheKey],a.memory.textures--}function it(_){let g=n.get(_);g.__depthDisposeCallback&&g.__depthDisposeCallback();let P=_.depthTexture;if(P&&P.renderTarget===_&&N(P),_.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(g.__webglFramebuffer[z]))for(let et=0;et<g.__webglFramebuffer[z].length;et++)i.deleteFramebuffer(g.__webglFramebuffer[z][et]);else i.deleteFramebuffer(g.__webglFramebuffer[z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[z])}else{if(Array.isArray(g.__webglFramebuffer))for(let z=0;z<g.__webglFramebuffer.length;z++)i.deleteFramebuffer(g.__webglFramebuffer[z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let z=0;z<g.__webglColorRenderbuffer.length;z++)g.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let G=_.textures;for(let z=0,et=G.length;z<et;z++){let ct=n.get(G[z]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(G[z])}n.remove(_)}let Q=0;function at(){Q=0}function wt(){return Q}function It(_){Q=_}function Yt(){let _=Q;return _>=r.maxTextures&&$t("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,_}function nt(_){let g=[];return g.push(_.wrapS),g.push(_.wrapT),g.push(_.wrapR||0),g.push(_.magFilter),g.push(_.minFilter),g.push(_.anisotropy),g.push(_.internalFormat),g.push(_.format),g.push(_.type),g.push(_.generateMipmaps),g.push(_.mipmapsAutoUpdate),g.push(_.premultiplyAlpha),g.push(_.flipY),g.push(_.unpackAlignment),g.push(_.colorSpace),g.join()}function yt(_,g){let P=n.get(_);if(_.isVideoTexture&&qe(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&P.__version!==_.version){let G=_.image;if(G===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(P,_,g);return}}else _.isExternalTexture&&(P.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+g)}function lt(_,g){let P=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&P.__version!==_.version){ne(P,_,g);return}else _.isExternalTexture&&(P.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+g)}function zt(_,g){let P=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&P.__version!==_.version){ne(P,_,g);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+g)}function Mt(_,g){let P=n.get(_);if(_.version>0&&P.__version!==_.version){Ae(P,_,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+g)}let qt={[or]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},Le={[Oe]:i.NEAREST,[jo]:i.NEAREST_MIPMAP_NEAREST,[ru]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[df]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},Z={[vf]:i.NEVER,[du]:i.ALWAYS,[xf]:i.LESS,[Sa]:i.LEQUAL,[_f]:i.EQUAL,[fu]:i.GEQUAL,[yf]:i.GREATER,[Mf]:i.NOTEQUAL};function st(_,g){let P=g.magFilter,G=g.minFilter;if(g.type===Yn&&g.format!==Ri&&g.format!==Di&&t.has("OES_texture_float_linear")===!1&&((P!==Oe||G!==Oe&&G!==jo)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Oe,G=G!==Oe&&G!==Ye&&g.mipmaps.length>0?jo:Oe),i.texParameteri(_,i.TEXTURE_WRAP_S,qt[g.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,qt[g.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,qt[g.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,Le[P]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,Le[G]),g.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,Z[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Oe||g.minFilter!==ru&&g.minFilter!==Zi||g.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function gt(_,g){let P=!1;_.__webglInit===void 0&&(_.__webglInit=!0,g.addEventListener("dispose",D),L(g));let G=g.source,z=v.get(G);z===void 0&&(z={},v.set(G,z));let et=nt(g);if(et!==_.__cacheKey){z[et]===void 0&&(z[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),z[et].usedTimes++;let ct=z[_.__cacheKey];ct!==void 0&&(z[_.__cacheKey].usedTimes--,ct.usedTimes===0&&$(g)),_.__cacheKey=et,_.__webglTexture=z[et].texture}return P}function Et(_,g,P){return Math.floor(Math.floor(_/P)/g)}function ie(_,g,P,G){let et=_.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,P,G,g.data);else{et.sort((xt,C)=>xt.start-C.start);let ct=0;for(let xt=1;xt<et.length;xt++){let C=et[ct],W=et[xt],tt=C.start+C.count,K=Et(W.start,g.width,4),rt=Et(C.start,g.width,4);W.start<=tt+1&&K===rt&&Et(W.start+W.count-1,g.width,4)===K?C.count=Math.max(C.count,W.start+W.count-C.start):(++ct,et[ct]=W)}et.length=ct+1;let k=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let xt=0,C=et.length;xt<C;xt++){let W=et[xt],tt=Math.floor(W.start/4),K=Math.ceil(W.count/4),rt=tt%g.width,pt=Math.floor(tt/g.width),Ft=K,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,rt,pt,Ft,ot,P,G,g.data)}_.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,k),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function ne(_,g,P){let G=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(G=i.TEXTURE_3D);let z=gt(_,g),et=g.source;e.bindTexture(G,_.__webglTexture,i.TEXTURE0+P);let ct=n.get(et);if(et.version!==ct.__version||z===!0){if(e.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let ot=_e.getPrimaries(_e.workingColorSpace),Vt=g.colorSpace===Fn?null:_e.getPrimaries(g.colorSpace),Lt=g.colorSpace===Fn||ot===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let q=M(g.image,!1,r.maxTextureSize);q=Wt(g,q);let ut=s.convert(g.format,g.colorSpace),xt=s.convert(g.type),C=b(g.internalFormat,ut,xt,g.normalized,g.colorSpace,g.isVideoTexture);st(G,g);let W,tt=g.mipmaps,K=g.isVideoTexture!==!0,rt=ct.__version===void 0||z===!0,pt=et.dataReady,Ft=S(g,q);if(g.isDepthTexture)C=d(g.format===Di,g.type),rt&&(K?e.texStorage2D(i.TEXTURE_2D,1,C,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,C,q.width,q.height,0,ut,xt,null));else if(g.isDataTexture)if(tt.length>0){K&&rt&&e.texStorage2D(i.TEXTURE_2D,Ft,C,tt[0].width,tt[0].height);for(let ot=0,Vt=tt.length;ot<Vt;ot++)W=tt[ot],K?pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,W.width,W.height,ut,xt,W.data):e.texImage2D(i.TEXTURE_2D,ot,C,W.width,W.height,0,ut,xt,W.data);g.generateMipmaps=!1}else K?(rt&&e.texStorage2D(i.TEXTURE_2D,Ft,C,q.width,q.height),pt&&ie(g,q,ut,xt)):e.texImage2D(i.TEXTURE_2D,0,C,q.width,q.height,0,ut,xt,q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){K&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,C,tt[0].width,tt[0].height,q.depth);for(let ot=0,Vt=tt.length;ot<Vt;ot++)if(W=tt[ot],g.format!==_i)if(ut!==null)if(K){if(pt)if(g.layerUpdates.size>0){let Lt=yu(W.width,W.height,g.format,g.type);for(let bt of g.layerUpdates){let se=W.data.subarray(bt*Lt/W.data.BYTES_PER_ELEMENT,(bt+1)*Lt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,bt,W.width,W.height,1,ut,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,W.width,W.height,q.depth,ut,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,C,W.width,W.height,q.depth,0,W.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,W.width,W.height,q.depth,ut,xt,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,C,W.width,W.height,q.depth,0,ut,xt,W.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{K&&rt&&e.texStorage2D(i.TEXTURE_2D,Ft,C,tt[0].width,tt[0].height);for(let ot=0,Vt=tt.length;ot<Vt;ot++)W=tt[ot],g.format!==_i?ut!==null?K?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,W.width,W.height,ut,W.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,C,W.width,W.height,0,W.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,W.width,W.height,ut,xt,W.data):e.texImage2D(i.TEXTURE_2D,ot,C,W.width,W.height,0,ut,xt,W.data)}else if(g.isDataArrayTexture)if(K){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,C,q.width,q.height,q.depth),pt)if(g.layerUpdates.size>0){let ot=yu(q.width,q.height,g.format,g.type);for(let Vt of g.layerUpdates){let Lt=q.data.subarray(Vt*ot/q.data.BYTES_PER_ELEMENT,(Vt+1)*ot/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,q.width,q.height,1,ut,xt,Lt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ut,xt,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,q.width,q.height,q.depth,0,ut,xt,q.data);else if(g.isData3DTexture)K?(rt&&e.texStorage3D(i.TEXTURE_3D,Ft,C,q.width,q.height,q.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ut,xt,q.data)):e.texImage3D(i.TEXTURE_3D,0,C,q.width,q.height,q.depth,0,ut,xt,q.data);else if(g.isFramebufferTexture){if(rt)if(K)e.texStorage2D(i.TEXTURE_2D,Ft,C,q.width,q.height);else{let ot=q.width,Vt=q.height;for(let Lt=0;Lt<Ft;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,C,ot,Vt,0,ut,xt,null),ot>>=1,Vt>>=1}}else if(g.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==ot){ot.appendChild(q),f.add(g),ot.onpaint=se=>{let ke=se.changedElements;for(let vn of f)ke.includes(vn.image)&&(vn.needsUpdate=!0)},ot.requestPaint();return}let Vt;try{Vt=ot.getElementImageDefaultSize(q)}catch(se){if(se.name!=="InvalidStateError")throw se;ot.requestPaint();return}let Lt=Math.ceil(Vt.width),bt=Math.ceil(Vt.height);if(Lt===0||bt===0)return;(rt||_.__width!==Lt||_.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=Lt,_.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:Lt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(K&&rt){let ot=ee(tt[0]);e.texStorage2D(i.TEXTURE_2D,Ft,C,ot.width,ot.height)}for(let ot=0,Vt=tt.length;ot<Vt;ot++)W=tt[ot],K?pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ut,xt,W):e.texImage2D(i.TEXTURE_2D,ot,C,ut,xt,W);g.generateMipmaps=!1}else if(K){if(rt){let ot=ee(q);e.texStorage2D(i.TEXTURE_2D,Ft,C,ot.width,ot.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,xt,q)}else e.texImage2D(i.TEXTURE_2D,0,C,ut,xt,q);A(g)&&g.mipmapsAutoUpdate===!0&&T(G),ct.__version=et.version,g.onUpdate&&g.onUpdate(g)}_.__version=g.version}function Ae(_,g,P){if(g.image.length!==6)return;let G=gt(_,g),z=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+P);let et=n.get(z);if(z.version!==et.__version||G===!0){e.activeTexture(i.TEXTURE0+P);let ct=_e.getPrimaries(_e.workingColorSpace),k=g.colorSpace===Fn?null:_e.getPrimaries(g.colorSpace),q=g.colorSpace===Fn||ct===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ut=g.isCompressedTexture||g.image[0].isCompressedTexture,xt=g.image[0]&&g.image[0].isDataTexture,C=[];for(let bt=0;bt<6;bt++)!ut&&!xt?C[bt]=M(g.image[bt],!0,r.maxCubemapSize):C[bt]=xt?g.image[bt].image:g.image[bt],C[bt]=Wt(g,C[bt]);let W=C[0],tt=s.convert(g.format,g.colorSpace),K=s.convert(g.type),rt=b(g.internalFormat,tt,K,g.normalized,g.colorSpace),pt=g.isVideoTexture!==!0,Ft=et.__version===void 0||G===!0,ot=z.dataReady,Vt=S(g,W);st(i.TEXTURE_CUBE_MAP,g);let Lt;if(g.isDepthTexture){if(rt=d(g.format===Di,g.type),Ft)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,W.width,W.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,rt,W.width,W.height,0,tt,K,null)}else if(ut){pt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,rt,W.width,W.height);for(let bt=0;bt<6;bt++){Lt=C[bt].mipmaps;for(let se=0;se<Lt.length;se++){let ke=Lt[se];g.format!==_i?tt!==null?pt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,0,0,ke.width,ke.height,tt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,rt,ke.width,ke.height,0,ke.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,0,0,ke.width,ke.height,tt,K,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,rt,ke.width,ke.height,0,tt,K,ke.data)}}}else{if(Lt=g.mipmaps,pt&&Ft){Lt.length>0&&Vt++;let bt=ee(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,rt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(xt){pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,C[bt].width,C[bt].height,tt,K,C[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,rt,C[bt].width,C[bt].height,0,tt,K,C[bt].data);for(let se=0;se<Lt.length;se++){let vn=Lt[se].image[bt].image;pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,0,0,vn.width,vn.height,tt,K,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,rt,vn.width,vn.height,0,tt,K,vn.data)}}else{pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,tt,K,C[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,rt,tt,K,C[bt]);for(let se=0;se<Lt.length;se++){let ke=Lt[se];pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,0,0,tt,K,ke.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,rt,tt,K,ke.image[bt])}}}A(g)&&g.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),et.__version=z.version,g.onUpdate&&g.onUpdate(g)}_.__version=g.version}function ce(_,g,P,G,z,et){let ct=s.convert(P.format,P.colorSpace),k=s.convert(P.type),q=b(P.internalFormat,ct,k,P.normalized,P.colorSpace),ut=n.get(g),xt=n.get(P);if(xt.__renderTarget=g,!ut.__hasExternalTextures){let C=Math.max(1,g.width>>et),W=Math.max(1,g.height>>et);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,et,q,C,W,g.depth,0,ct,k,null):e.texImage2D(z,et,q,C,W,0,ct,k,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),St(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,z,xt.__webglTexture,0,ze(g)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,z,xt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(_,g,P){if(i.bindRenderbuffer(i.RENDERBUFFER,_),g.depthBuffer){let G=g.depthTexture,z=G&&G.isDepthTexture?G.type:null,et=d(g.stencilBuffer,z),ct=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(g),et,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(g),et,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,et,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,_)}else{let G=g.textures;for(let z=0;z<G.length;z++){let et=G[z],ct=s.convert(et.format,et.colorSpace),k=s.convert(et.type),q=b(et.internalFormat,ct,k,et.normalized,et.colorSpace);St(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(g),q,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(g),q,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,q,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(_,g,P){let G=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(g.depthTexture);z.__renderTarget=g;let et=G?g.depthTexture.image[0]:g.depthTexture.image;(!z.__webglTexture||et.width!==g.width||et.height!==g.height)&&(et.width=g.width,et.height=g.height,g.depthTexture.needsUpdate=!0),G?Mt(g.depthTexture,0):yt(g.depthTexture,0);let ct=z.__webglTexture,k=ze(g),q=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,ut=g.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===Ri)St(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,q,ct,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,ut,q,ct,0);else if(g.depthTexture.format===Di)St(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,q,ct,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,ut,q,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(_){let g=n.get(_),P=_.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==_.depthTexture){let G=_.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),G){let z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,G.removeEventListener("dispose",z)};G.addEventListener("dispose",z),g.__depthDisposeCallback=z}g.__boundDepthTexture=G}if(_.depthTexture&&!g.__autoAllocateDepthBuffer)if(P)for(let G=0;G<6;G++)Ee(g.__webglFramebuffer[G],_,G);else _.texture.mipmaps.length>0?Ee(g.__webglFramebuffer[0],_,0):Ee(g.__webglFramebuffer,_,0);else if(P){g.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[G]),g.__webglDepthbuffer[G]===void 0)g.__webglDepthbuffer[G]=i.createRenderbuffer(),De(g.__webglDepthbuffer[G],_,!1);else{let z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=g.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,et)}}else if(_.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),De(g.__webglDepthbuffer,_,!1);else{let z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(_,g,P){let G=n.get(_);g!==void 0&&ce(G.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&Be(_)}function Re(_){let g=_.texture,P=n.get(_),G=n.get(g);_.addEventListener("dispose",F),L(_);let z=_.textures,et=_.isWebGLCubeRenderTarget===!0,ct=z.length>1;if(ct||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=g.version,a.memory.textures++),et){P.__webglFramebuffer=[];for(let k=0;k<6;k++)if(g.mipmaps.length>0){P.__webglFramebuffer[k]=[];for(let q=0;q<g.mipmaps.length;q++)P.__webglFramebuffer[k][q]=i.createFramebuffer()}else P.__webglFramebuffer[k]=i.createFramebuffer()}else{if(g.mipmaps.length>0){P.__webglFramebuffer=[];for(let k=0;k<g.mipmaps.length;k++)P.__webglFramebuffer[k]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(ct)for(let k=0,q=z.length;k<q;k++){let ut=n.get(z[k]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&St(_)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let k=0;k<z.length;k++){let q=z[k];P.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[k]);let ut=s.convert(q.format,q.colorSpace),xt=s.convert(q.type),C=b(q.internalFormat,ut,xt,q.normalized,q.colorSpace,_.isXRRenderTarget===!0),W=ze(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,C,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,P.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),De(P.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),st(i.TEXTURE_CUBE_MAP,g);for(let k=0;k<6;k++)if(g.mipmaps.length>0)for(let q=0;q<g.mipmaps.length;q++)ce(P.__webglFramebuffer[k][q],_,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,q);else ce(P.__webglFramebuffer[k],_,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);A(g)?T(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let k=0,q=z.length;k<q;k++){let ut=z[k],xt=n.get(ut),C=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(C=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,xt.__webglTexture),st(C,ut),ce(P.__webglFramebuffer,_,ut,i.COLOR_ATTACHMENT0+k,C,0),A(ut)&&T(C)}e.unbindTexture()}else{let k=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(k=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,G.__webglTexture),st(k,g),g.mipmaps.length>0)for(let q=0;q<g.mipmaps.length;q++)ce(P.__webglFramebuffer[q],_,g,i.COLOR_ATTACHMENT0,k,q);else ce(P.__webglFramebuffer,_,g,i.COLOR_ATTACHMENT0,k,0);A(g)?T(k):g.mipmaps.length>0&&i.texParameteri(k,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}_.depthBuffer&&Be(_)}function O(_){let g=_.textures;for(let P=0,G=g.length;P<G;P++){let z=g[P];if(A(z)&&z.mipmapsAutoUpdate===!0){let et=E(_),ct=n.get(z).__webglTexture;e.bindTexture(et,ct),T(et),e.unbindTexture()}}}let Nn=[];function Ne(_){if(_.samples>0){if(St(_)===!1){let g=_.textures,P=_.width,G=_.height,z=i.COLOR_BUFFER_BIT,et=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(_),k=g.length>1;if(k)for(let ut=0;ut<g.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ut=0;ut<g.length;ut++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let xt=n.get(g[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,P,G,0,0,P,G,z,i.NEAREST),l===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+ut),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Nn.push(et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let ut=0;ut<g.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let xt=n.get(g[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&l){let g=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ze(_){return Math.min(r.maxSamples,_.samples)}function St(_){let g=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function qe(_){let g=a.render.frame;h.get(_)!==g&&(h.set(_,g),_.update())}function Wt(_,g){let P=_.colorSpace,G=_.format,z=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||P!==qs&&P!==Fn&&(_e.getTransfer(P)===Ce?(G!==_i||z!==Un)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",P)),g}function ee(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=at,this.getTextureUnits=wt,this.setTextureUnits=It,this.setTexture2D=yt,this.setTexture2DArray=lt,this.setTexture3D=zt,this.setTextureCube=Mt,this.rebindTextures=Ie,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=St,this.dispose=J}function Hx(i,t){function e(n,r=Fn){let s,a=_e.getTransfer(r);if(n===Un)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===au)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===uu)return i.RGB;if(n===_i)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Ji)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===yr)return i.RG;if(n===il)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===ma||n===ga||n===va||n===xa)if(a===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===al||n===ol||n===ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ul||n===hl||n===fl||n===dl||n===_a||n===pl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cl||n===ul)return a===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return s.COMPRESSED_R11_EAC;if(n===dl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return s.COMPRESSED_RG11_EAC;if(n===pl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ml)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Il||n===Pl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Cl)return a===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===ya||n===Nl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ll)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Ci{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,v=null,x=null,w=typeof XRWebGLBinding<"u",m=new Iu,u={},M=e.getContextAttributes(),A=null,T=null,E=[],b=[],d=new Jt,S=null,L=null,R=new cn;R.viewport=new ye;let D=new cn;D.viewport=new ye;let F=[R,D],N=new Jo,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let yt=E[nt];return yt===void 0&&(yt=new hs,E[nt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(nt){let yt=E[nt];return yt===void 0&&(yt=new hs,E[nt]=yt),yt.getGripSpace()},this.getHand=function(nt){let yt=E[nt];return yt===void 0&&(yt=new hs,E[nt]=yt),yt.getHandSpace()};function j(nt){let yt=b.indexOf(nt.inputSource);if(yt===-1)return;let lt=E[yt];lt!==void 0&&(lt.update(nt.inputSource,nt.frame,c||a),lt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function $(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",it);for(let nt=0;nt<E.length;nt++){let yt=b[nt];yt!==null&&(b[nt]=null,E[nt].disconnect(yt))}V=null,J=null,m.reset();for(let nt in u)delete u[nt];if(t.setRenderTarget(A),v=null,p=null,f=null,r=null,T=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(d.width,d.height,!1),L!==null){let nt=L.camera;nt.fov=L.fov,nt.zoom=L.zoom,nt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return p!==null?p:v},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(nt){if(r=nt,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",$),r.addEventListener("inputsourceschange",it),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(d),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,zt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=M.stencil?Di:Ri,zt=M.stencil?Or:qn);let qt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(qt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),T=new _n(p.textureWidth,p.textureHeight,{format:_i,type:Un,depthTexture:new xi(p.textureWidth,p.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,e,lt),r.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new _n(v.framebufferWidth,v.framebufferHeight,{format:_i,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Yt.setContext(r),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(nt){for(let yt=0;yt<nt.removed.length;yt++){let lt=nt.removed[yt],zt=b.indexOf(lt);zt>=0&&(b[zt]=null,E[zt].disconnect(lt))}for(let yt=0;yt<nt.added.length;yt++){let lt=nt.added[yt],zt=b.indexOf(lt);if(zt===-1){for(let qt=0;qt<E.length;qt++)if(qt>=b.length){b.push(lt),zt=qt;break}else if(b[qt]===null){b[qt]=lt,zt=qt;break}if(zt===-1)break}let Mt=E[zt];Mt&&Mt.connect(lt)}}function Q(nt,yt){yt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(yt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(r===null)return;let yt=nt.near,lt=nt.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),N.near=D.near=R.near=yt,N.far=D.far=R.far=lt,(V!==N.near||J!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,J=N.far),N.layers.mask=nt.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let zt=nt.parent,Mt=N.cameras;Q(N,zt);for(let qt=0;qt<Mt.length;qt++)Q(Mt[qt],zt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&nt.isPerspectiveCamera&&(L={camera:nt,fov:nt.fov,zoom:nt.zoom}),at(nt,N,zt)};function at(nt,yt,lt){lt===null?nt.matrix.copy(yt.matrixWorld):(nt.matrix.copy(lt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(yt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(yt.projectionMatrix),nt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Co*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&v===null))return l},this.setFoveation=function(nt){l=nt,p!==null&&(p.fixedFoveation=nt),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(nt){return u[nt]};let wt=null;function It(nt,yt){if(h=yt.getViewerPose(c||a),x=yt,h!==null){let lt=h.views;v!==null&&(t.setRenderTargetFramebuffer(T,v.framebuffer),t.setRenderTarget(T));let zt=!1;lt.length!==N.cameras.length&&(N.cameras.length=0,zt=!0);for(let Z=0;Z<lt.length;Z++){let st=lt[Z],gt=null;if(v!==null)gt=v.getViewport(st);else{let ie=f.getViewSubImage(p,st);gt=ie.viewport,Z===0&&(t.setRenderTargetTextures(T,ie.colorTexture,ie.depthStencilTexture),t.setRenderTarget(T))}let Et=F[Z];Et===void 0&&(Et=new cn,Et.layers.enable(Z),Et.viewport=new ye,F[Z]=Et),Et.matrix.fromArray(st.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(st.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(gt.x,gt.y,gt.width,gt.height),Z===0&&(N.matrix.copy(Et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),zt===!0&&N.cameras.push(Et)}let Mt=r.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let Z=f.getDepthInformation(lt[0]);Z&&Z.isValid&&Z.texture&&m.init(Z,r.renderState)}if(Mt&&Mt.includes("camera-access")&&w){t.state.unbindTexture(),f=n.getBinding();for(let Z=0;Z<lt.length;Z++){let st=lt[Z].camera;if(st){let gt=u[st];gt||(gt=new ra,u[st]=gt);let Et=f.getCameraImage(st);gt.sourceTexture=Et}}}}for(let lt=0;lt<E.length;lt++){let zt=b[lt],Mt=E[lt];zt!==null&&Mt!==void 0&&Mt.update(zt,yt,c||a)}wt&&wt(nt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),x=null}let Yt=new jf;Yt.setAnimationLoop(It),this.setAnimationLoop=function(nt){wt=nt},this.dispose=function(){}}},Wx=new me,ld=new Kt;ld.set(-1,0,0,0,1,0,0,0,1);function Xx(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,vu(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,M,A,T){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(m,u):u.isMeshLambertMaterial?(s(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(m,u),f(m,u)):u.isMeshPhongMaterial?(s(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(m,u),p(m,u),u.isMeshPhysicalMaterial&&v(m,u,T)):u.isMeshMatcapMaterial?(s(m,u),x(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),w(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,M,A):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===yn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===yn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let M=t.get(u),A=M.envMap,T=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ld),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,M,A){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*M,m.scale.value=A*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function v(m,u,M){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===yn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function w(m,u){let M=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function qx(i,t,e,n){let r={},s={};function a(M,A){let T=A.program;n.uniformBlockBinding(M,T,r[M.id])}function o(M,A){let T=r[M.id];T===void 0&&(x(M),T=l(M),r[M.id]=T,M.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(M,E);let b=t.render.frame;s[M.id]!==b&&(c(M),s[M.id]=b)}function l(M){let A=i.createBuffer(),T=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=r[M.id],T=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,d=T.length;b<d;b++){let S=T[b];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],b,L,E);else h(S,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,T,E){if(p(M,A,T,E)===!0){let b=M.__offset,d=M.value;if(Array.isArray(d)){let S=0;for(let L=0;L<d.length;L++){let R=d[L],D=w(R,!0);f(R,M.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function f(M,A,T){typeof M=="number"||typeof M=="boolean"?A[T]=M:M.isMatrix3?(A[T]=M.elements[0],A[T+1]=M.elements[1],A[T+2]=M.elements[2],A[T+3]=0,A[T+4]=M.elements[3],A[T+5]=M.elements[4],A[T+6]=M.elements[5],A[T+7]=0,A[T+8]=M.elements[6],A[T+9]=M.elements[7],A[T+10]=M.elements[8],A[T+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-T),T):M.toArray(A,T)}function p(M,A,T,E){let b=M.value,d=A+"_"+T;if(Array.isArray(b)){E[d]===void 0&&(E[d]=[]);let S=E[d],L=!1;for(let R=0;R<b.length;R++)v(b[R],S,R)===!0&&(L=!0);return L}return v(b,E,d)}function v(M,A,T){if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:ArrayBuffer.isView(M)?A[T]=M.slice():A[T]=M.clone(),!0;{let E=A[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function x(M){let A=M.uniforms,T=0,E=16;for(let d=0,S=A.length;d<S;d++){let L=Array.isArray(A[d])?A[d]:[A[d]];for(let R=0,D=L.length;R<D;R++){let F=L[R],N=Array.isArray(F.value)?F.value:[F.value],V=Array.isArray(A[d])||Array.isArray(F.value),J=T;for(let $=0,it=N.length;$<it;$++){let Q=N[$],at=w(Q,V),wt=T%E,It=wt%at.boundary,Yt=wt+It;T+=It,Yt!==0&&E-Yt<at.storage&&(T+=E-Yt),$===0&&(J=T),T+=at.storage}let j=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new j((T-J)/Float32Array.BYTES_PER_ELEMENT),F.__offset=J}}let b=T%E;return b>0&&(T+=E-b),M.__size=T,M.__cache={},this}function w(M,A){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(M){let A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function u(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:u}}var Yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function $x(){return Ni===null&&(Ni=new lr(Yx,16,16,yr,Pn),Ni.name="DFG_LUT",Ni.minFilter=Ye,Ni.magFilter=Ye,Ni.wrapS=Ai,Ni.wrapT=Ai,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var kl=class{constructor(t={}){let{canvas:e=bf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:v=Un}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let w=v,m=new Set([rl,il,nl]),u=new Set([Un,qn,xs,Or,tl,el]),M=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,d=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,N=null,V=null,J=null;this._outputColorSpace=xn;let j=0,$=0,it=null,Q=-1,at=null,wt=new ye,It=new ye,Yt=null,nt=new Qt(0),yt=0,lt=e.width,zt=e.height,Mt=1,qt=null,Le=null,Z=new ye(0,0,lt,zt),st=new ye(0,0,lt,zt),gt=!1,Et=new Li,ie=new Do,ne=!1,Ae=!1,ce=new me,De=new Y,Ee=new ye,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Re(){return it===null?Mt:1}let O=n;function Nn(y,I){return e.getContext(y,I)}let Ne,ze,St,qe,Wt,ee,_,g,P,G,z,et,ct,k,q,ut,xt,C,W,tt,K,rt,pt;try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),O===null){let I="webgl2";if(O=Nn(I,y),O===null)throw Nn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(y){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Zt("WebGLRenderer: "+y.message),y}function Ft(){Ne=new sv(O),Ne.init(),K=new Hx(O,Ne),ze=new $0(O,Ne,t,K),St=new zx(O,Ne),ze.reversedDepthBuffer&&p&&St.buffers.depth.setReversed(!0),N=O.createFramebuffer(),V=O.createFramebuffer(),J=O.createFramebuffer(),qe=new lv(O),Wt=new Ex,ee=new kx(O,Ne,St,Wt,ze,K,qe),_=new rv(R),g=new om(O),rt=new q0(O,g),P=new av(O,g,qe,rt),G=new uv(O,P,g,rt,qe),C=new cv(O,ze,ee),q=new Z0(Wt),z=new wx(R,_,Ne,ze,rt,q),et=new Xx(R,Wt),ct=new Ax,k=new Dx(Ne),xt=new X0(R,_,St,G,x,l),ut=new Bx(R,G,ze),pt=new qx(O,qe,ze,St),W=new Y0(O,Ne,qe),tt=new ov(O,Ne,qe),qe.programs=z.programs,R.capabilities=ze,R.extensions=Ne,R.properties=Wt,R.renderLists=ct,R.shadowMap=ut,R.state=St,R.info=qe}w!==Un&&(L=new fv(w,e.width,e.height,o,r,s));let ot=new Pu(R,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=Ne.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ne.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(y){y===void 0||y===Mt||(Mt=y,this.setSize(lt,zt,!1))},this.getSize=function(y){return y.set(lt,zt)},this.setSize=function(y,I,H=!0){if(ot.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=y,zt=I,e.width=Math.floor(y*Mt),e.height=Math.floor(I*Mt),H===!0&&(e.style.width=y+"px",e.style.height=I+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(lt*Mt,zt*Mt).floor()},this.setDrawingBufferSize=function(y,I,H){lt=y,zt=I,Mt=H,e.width=Math.floor(y*H),e.height=Math.floor(I*H),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(w===Un){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(wt)},this.getViewport=function(y){return y.copy(Z)},this.setViewport=function(y,I,H,B){y.isVector4?Z.set(y.x,y.y,y.z,y.w):Z.set(y,I,H,B),St.viewport(wt.copy(Z).multiplyScalar(Re()).round())},this.getScissor=function(y){return y.copy(st)},this.setScissor=function(y,I,H,B){y.isVector4?st.set(y.x,y.y,y.z,y.w):st.set(y,I,H,B),St.scissor(It.copy(st).multiplyScalar(Re()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(y){St.setScissorTest(gt=y)},this.setOpaqueSort=function(y){qt=y},this.setTransparentSort=function(y){Le=y},this.getClearColor=function(y){return y.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,H=!0){let B=0;if(y){let X=!1;if(it!==null){let ft=it.texture.format;X=m.has(ft)}if(X){let ft=it.texture.type,At=u.has(ft),mt=xt.getClearColor(),_t=xt.getClearAlpha(),Bt=mt.r,Tt=mt.g,Ht=mt.b;At?(M[0]=Bt,M[1]=Tt,M[2]=Ht,M[3]=_t,O.clearBufferuiv(O.COLOR,0,M)):(A[0]=Bt,A[1]=Tt,A[2]=Ht,A[3]=_t,O.clearBufferiv(O.COLOR,0,A))}else B|=O.COLOR_BUFFER_BIT}I&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),L!==null&&L.dispose(),xt.dispose(),ct.dispose(),k.dispose(),ee.dispose(),Wt.dispose(),_.dispose(),G.dispose(),P.dispose(),rt.dispose(),pt.dispose(),z.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Hn),ot.removeEventListener("sessionend",Qn),ti.stop()};function Vt(y){y.preventDefault(),mu("WebGLRenderer: Context Lost."),D=!0}function Lt(){mu("WebGLRenderer: Context Restored."),D=!1;let y=qe.autoReset,I=ut.enabled,H=ut.autoUpdate,B=ut.needsUpdate,X=ut.type;Ft(),qe.autoReset=y,ut.enabled=I,ut.autoUpdate=H,ut.needsUpdate=B,ut.type=X}function bt(y){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function se(y){let I=y.target;I.removeEventListener("dispose",se),ke(I)}function ke(y){vn(y),Wt.remove(y)}function vn(y){let I=Wt.get(y).programs;I!==void 0&&(I.forEach(function(H){z.releaseProgram(H)}),(y.isShaderMaterial||y.isNodeMaterial)&&z.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,H,B,X,ft){I===null&&(I=Be);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=oe(y,I,H,B,X);St.setMaterial(B,At);let _t=H.index,Bt=1;if(B.wireframe===!0){if(_t=P.getWireframeAttribute(H),_t===void 0)return;Bt=2}let Tt=H.drawRange,Ht=H.attributes.position,Pt=Tt.start*Bt,Dt=(Tt.start+Tt.count)*Bt;ft!==null&&(Pt=Math.max(Pt,ft.start*Bt),Dt=Math.min(Dt,(ft.start+ft.count)*Bt)),_t!==null?(Pt=Math.max(Pt,0),Dt=Math.min(Dt,_t.count)):Ht!=null&&(Pt=Math.max(Pt,0),Dt=Math.min(Dt,Ht.count));let Ue=Dt-Pt;if(Ue<0||Ue===1/0)return;rt.setup(X,B,mt,H,_t);let re,pe=W;if(_t!==null&&(re=g.get(_t),pe=tt,pe.setIndex(re)),X.isMesh)B.wireframe===!0?(St.setLineWidth(B.wireframeLinewidth*Re()),pe.setMode(O.LINES)):pe.setMode(O.TRIANGLES);else if(X.isLine){let Fe=B.linewidth;Fe===void 0&&(Fe=1),St.setLineWidth(Fe*Re()),X.isLineSegments?pe.setMode(O.LINES):X.isLineLoop?pe.setMode(O.LINE_LOOP):pe.setMode(O.LINE_STRIP)}else X.isPoints?pe.setMode(O.POINTS):X.isSprite&&pe.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Fe=X._multiDrawStarts,Nt=X._multiDrawCounts,tn=X._multiDrawCount,Me=_t?g.get(_t).bytesPerElement:1,ci=Wt.get(B).currentProgram.getUniforms();for(let en=0;en<tn;en++)ci.setValue(O,"_gl_DrawID",en),pe.render(Fe[en]/Me,Nt[en])}else if(X.isInstancedMesh)pe.renderInstances(Pt,Ue,X.count);else if(H.isInstancedBufferGeometry){let Fe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Nt=Math.min(H.instanceCount,Fe);pe.renderInstances(Pt,Ue,Nt)}else pe.render(Pt,Ue)};function xe(y,I,H,B){F!==null&&y.isNodeMaterial&&F.setObject(B,y),ne===!0&&q.setState(y,H,!1),y.transparent===!0&&y.side===we&&y.forceSinglePass===!1?(y.side=yn,y.needsUpdate=!0,Ot(y,I,B),y.side=xr,y.needsUpdate=!0,Ot(y,I,B),y.side=we):Ot(y,I,B)}this.compile=function(y,I,H=null){H===null&&(H=y),F!==null&&F.renderStart(y,I,H),b=k.get(H),b.init(I),S.push(b),H.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),y!==H&&y.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Ae=this.localClippingEnabled,ne=q.init(this.clippingPlanes,Ae),ne===!0&&q.setGlobalState(this.clippingPlanes,I),F!==null&&ut.render(b.state.shadowsArray,H,I);let B=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ft=X.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){let mt=ft[At];xe(mt,H,I,X),B.add(mt)}else xe(ft,H,I,X),B.add(ft)}),b=S.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(y,I,H=null){let B=this.compile(y,I,H);return new Promise(X=>{function ft(){if(B.forEach(function(At){let _t=Wt.get(At).currentProgram;(_t===void 0||_t.isReady())&&B.delete(At)}),B.size===0){X(y);return}setTimeout(ft,10)}Ne.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let bn=null;function kn(y){bn&&bn(y)}function Hn(){ti.stop()}function Qn(){ti.start()}let ti=new jf;ti.setAnimationLoop(kn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(y){bn=y,ot.setAnimationLoop(y),y===null?ti.stop():ti.start()},ot.addEventListener("sessionstart",Hn),ot.addEventListener("sessionend",Qn),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(y,I);let H=ot.enabled===!0&&ot.isPresenting===!0,B=L!==null&&(it===null||H)&&L.begin(R,it);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(I),I=ot.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,I,it),b=k.get(y,S.length),b.init(I),b.state.textureUnits=ee.getTextureUnits(),S.push(b),ce.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ie.setFromArrayCamera(I):Et.setFromProjectionMatrix(ce,ii,I.reversedDepth),Ae=this.localClippingEnabled,ne=q.init(this.clippingPlanes,Ae),E=ct.get(y,d.length),E.init(),d.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Rr(At,I,-1/0,R.sortObjects)}Rr(y,I,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(qt,Le),Ie=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ie&&xt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),ne===!0&&q.beginShadows();let X=b.state.shadowsArray;if(ut.render(X,y,I),ne===!0&&q.endShadows(),(B&&L.hasRenderPass())===!1){let At=E.opaque,mt=E.transmissive;if(b.setupLights(),I.isArrayCamera){let _t=I.cameras;if(mt.length>0)for(let Bt=0,Tt=_t.length;Bt<Tt;Bt++){let Ht=_t[Bt];Os(At,mt,y,Ht)}Ie&&xt.render(y);for(let Bt=0,Tt=_t.length;Bt<Tt;Bt++){let Ht=_t[Bt];Fs(E,y,Ht,Ht.viewport)}}else mt.length>0&&Os(At,mt,y,I),Ie&&xt.render(y),Fs(E,y,I)}it!==null&&$===0&&(ee.updateMultisampleRenderTarget(it),ee.updateRenderTargetMipmap(it)),B&&L.end(R),y.isScene===!0&&y.onAfterRender(R,y,I),rt.resetDefaultState(),Q=-1,at=null,S.pop(),S.length>0?(b=S[S.length-1],ee.setTextureUnits(b.state.textureUnits),ne===!0&&q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,F!==null&&F.renderEnd()};function Rr(y,I,H,B){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let At=I.isArrayCamera?ie:Et;if(!y.frustumCulled||y.intersectsFrustum(At)){B&&Ee.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ce);let mt=G.update(y),_t=y.material;_t.visible&&E.push(y,mt,_t,H,Ee.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let At=I.isArrayCamera?ie:Et;if(!y.frustumCulled||y.intersectsFrustum(At)){let mt=G.update(y),_t=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ee.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ee.copy(mt.boundingSphere.center)),Ee.applyMatrix4(y.matrixWorld).applyMatrix4(ce)),Array.isArray(_t)){let Bt=mt.groups;for(let Tt=0,Ht=Bt.length;Tt<Ht;Tt++){let Pt=Bt[Tt],Dt=_t[Pt.materialIndex];Dt&&Dt.visible&&E.push(y,mt,Dt,H,Ee.z,Pt,I)}}else _t.visible&&E.push(y,mt,_t,H,Ee.z,null,I)}}}let ft=y.children;for(let At=0,mt=ft.length;At<mt;At++)Rr(ft[At],I,H,B)}function Fs(y,I,H,B){let{opaque:X,transmissive:ft,transparent:At}=y;b.setupLightsView(H),ne===!0&&q.setGlobalState(R.clippingPlanes,H),B&&St.viewport(wt.copy(B)),X.length>0&&ht(X,I,H),ft.length>0&&ht(ft,I,H),At.length>0&&ht(At,I,H),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Os(y,I,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let Pt=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new _n(1,1,{generateMipmaps:!0,type:Pt?Pn:Un,minFilter:Zi,samples:Math.max(4,ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let ft=b.state.transmissionRenderTarget[B.id],At=B.viewport||wt;ft.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),_t=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(nt),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),Ie&&xt.render(H);let Tt=R.toneMapping;R.toneMapping=ai;let Ht=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),ne===!0&&q.setGlobalState(R.clippingPlanes,B),ht(y,H,B),ee.updateMultisampleRenderTarget(ft),ee.updateRenderTargetMipmap(ft),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Dt=0,Ue=I.length;Dt<Ue;Dt++){let re=I[Dt],{object:pe,geometry:Fe,material:Nt,group:tn}=re;if(Nt.side===we&&pe.layers.test(B.layers)){let Me=Nt.side;Nt.side=yn,Nt.needsUpdate=!0,dt(pe,H,B,Fe,Nt,tn),Nt.side=Me,Nt.needsUpdate=!0,Pt=!0}}Pt===!0&&(ee.updateMultisampleRenderTarget(ft),ee.updateRenderTargetMipmap(ft))}R.setRenderTarget(mt,_t,Bt),R.setClearColor(nt,yt),Ht!==void 0&&(B.viewport=Ht),R.toneMapping=Tt}function ht(y,I,H){let B=I.isScene===!0?I.overrideMaterial:null;for(let X=0,ft=y.length;X<ft;X++){let At=y[X],{object:mt,geometry:_t,group:Bt}=At,Tt=At.material;Tt.allowOverride===!0&&B!==null&&(Tt=B),mt.layers.test(H.layers)&&dt(mt,I,H,_t,Tt,Bt)}}function dt(y,I,H,B,X,ft){F!==null&&X.isNodeMaterial&&F.setObject(y,X),y.onBeforeRender(R,I,H,B,X,ft),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(R,I,H,B,y,ft),X.transparent===!0&&X.side===we&&X.forceSinglePass===!1?(X.side=yn,X.needsUpdate=!0,R.renderBufferDirect(H,I,B,X,y,ft),X.side=xr,X.needsUpdate=!0,R.renderBufferDirect(H,I,B,X,y,ft),X.side=we):R.renderBufferDirect(H,I,B,X,y,ft),y.onAfterRender(R,I,H,B,X,ft)}function vt(y){let I=0;for(let H of y)H.texture!==null&&I++;return I}function Ot(y,I,H){I.isScene!==!0&&(I=Be);let B=Wt.get(y),X=b.state.lights,ft=b.state.shadowsArray,At=X.state.version,mt=z.getParameters(y,X.state,ft,I,H,b.state.lightProbeGridArray),_t=z.getProgramCacheKey(mt),Bt=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Tt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=_.get(y.envMap||B.environment,Tt),B.envMapRotation=B.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Bt===void 0&&(y.addEventListener("dispose",se),Bt=new Map,B.programs=Bt,B.programVariants=new Map);let Ht=Bt.get(_t);if(Ht!==void 0){if(B.currentProgram===Ht&&B.lightsStateVersion===At)return Xt(y,mt),Ht}else mt.uniforms=z.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,H,mt),y.onBeforeCompile(mt,R),Ht=z.acquireProgram(mt,_t),Bt.set(_t,Ht),B.uniforms=mt.uniforms;let Pt=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pt.clippingPlanes=q.uniform),Xt(y,mt),B.needsLights=de(y),B.lightsStateVersion=At,B.needsLights&&(Pt.ambientLightColor.value=X.state.ambient,Pt.sunLights.value=X.state.sun,Pt.sunLightShadows.value=X.state.sunShadow,Pt.directionalLights.value=X.state.directional,Pt.directionalLightShadows.value=X.state.directionalShadow,Pt.spotLights.value=X.state.spot,Pt.spotLightShadows.value=X.state.spotShadow,Pt.rectAreaLights.value=X.state.rectArea,Pt.ltc_1.value=X.state.rectAreaLTC1,Pt.ltc_2.value=X.state.rectAreaLTC2,Pt.pointLights.value=X.state.point,Pt.pointLightShadows.value=X.state.pointShadow,Pt.hemisphereLights.value=X.state.hemi,Pt.sunShadowMatrix.value=X.state.sunShadowMatrix,Pt.sunShadowCascade.value=X.state.sunShadowCascade,Pt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pt.spotLightMatrix.value=X.state.spotLightMatrix,Pt.spotLightMap.value=X.state.spotLightMap,Pt.pointShadowMatrix.value=X.state.pointShadowMatrix),B.numLightProbeGrids=vt(b.state.lightProbeGridArray),B.currentProgram=Ht,B.uniformsList=null,Ht}function Ut(y,I,H,B,X){let ft=Wt.get(y),At=ft.currentProgram.id+","+B+","+X,mt=ft.programVariants.get(At);return mt===void 0?(mt=Ot(y,I,H),ft.programVariants.set(At,mt)):(ft.currentProgram=mt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=X),mt}function kt(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=_s.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Xt(y,I){let H=Wt.get(y);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function oe(y,I,H,B,X){I.isScene!==!0&&(I=Be),ee.resetTextureUnits();let ft=I.fog,At=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,mt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:_e.workingColorSpace,_t=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Bt=_.get(B.envMap||At,_t),Tt=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ht=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!H.morphAttributes.position,Dt=!!H.morphAttributes.normal,Ue=!!H.morphAttributes.color,re=ai;B.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(re=R.toneMapping);let pe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Fe=pe!==void 0?pe.length:0,Nt=Wt.get(B),tn=b.state.lights;if(ne===!0&&(Ae===!0||y!==at)){let He=y===at&&B.id===Q;q.setState(B,y,He)}let Me=!1,ci=!1;B.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==tn.state.version||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==Bt||B.fog===!0&&Nt.fog!==ft||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==q.numPlanes||Nt.numIntersection!==q.numIntersection)||Nt.vertexAlphas!==Tt||Nt.vertexTangents!==Ht||Nt.morphTargets!==Pt||Nt.morphNormals!==Dt||Nt.morphColors!==Ue||Nt.morphTargetsCount!==Fe||Nt.numLightProbeGrids!==vt(b.state.lightProbeGridArray)?Me=!0:(Nt.outputColorSpace!==mt||Nt.toneMapping!==re)&&(ci=!0):(Me=!0,Nt.__version=B.version);let en=Nt.currentProgram;(Me===!0||ci===!0)&&(en=ci===!0?Ut(B,I,X,mt,re):Ot(B,I,X),F&&B.isNodeMaterial&&F.onUpdateProgram(B,en,Nt));let nr=!1,ei=!1,ui=!1,be=en.getUniforms(),ln=Nt.uniforms;if(St.useProgram(en.program)&&(nr=!0,ei=!0,ui=!0),B.id!==Q&&(Q=B.id,ei=!0),nr||at!==y){St.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),be.setValue(O,"projectionMatrix",y.projectionMatrix),be.setValue(O,"viewMatrix",y.matrixWorldInverse);let rn=be.map.cameraPosition;rn!==void 0&&rn.setValue(O,De.setFromMatrixPosition(y.matrixWorld)),ze.logarithmicDepthBuffer&&be.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&be.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),at!==y&&(at=y,ei=!0,ui=!0)}if(Nt.needsLights&&(tn.state.sunShadowMap.length>0&&be.setValue(O,"sunShadowMap",tn.state.sunShadowMap,ee),tn.state.directionalShadowMap.length>0&&be.setValue(O,"directionalShadowMap",tn.state.directionalShadowMap,ee),tn.state.spotShadowMap.length>0&&be.setValue(O,"spotShadowMap",tn.state.spotShadowMap,ee),tn.state.pointShadowMap.length>0&&be.setValue(O,"pointShadowMap",tn.state.pointShadowMap,ee)),X.isSkinnedMesh){be.setOptional(O,X,"bindMatrix"),be.setOptional(O,X,"bindMatrixInverse");let He=X.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),be.setValue(O,"boneTexture",He.boneTexture,ee))}X.isBatchedMesh&&(be.setOptional(O,X,"batchingTexture"),be.setValue(O,"batchingTexture",X._matricesTexture,ee),be.setOptional(O,X,"batchingIdTexture"),be.setValue(O,"batchingIdTexture",X._indirectTexture,ee),be.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&be.setValue(O,"batchingColorTexture",X._colorsTexture,ee));let hi=H.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&C.update(X,H,en),(ei||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,be.setValue(O,"receiveShadow",X.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(ln.envMapIntensity.value=I.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=$x()),ei){if(be.setValue(O,"toneMappingExposure",R.toneMappingExposure),Nt.needsLights&&jt(ln,ui),ft&&B.fog===!0&&et.refreshFogUniforms(ln,ft),et.refreshMaterialUniforms(ln,B,Mt,zt,b.state.transmissionRenderTarget[y.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let He=T,rn=0;for(let wi of b.state.lightProbeGridArray)wi.texture!==null&&(He.textures[rn]=wi.texture,He.min[rn]=wi.boundingBox.min,He.max[rn]=wi.boundingBox.max,He.resolution[rn]=wi.resolution,He.intensity[rn]=wi.intensity,rn++);for(let wi in He)He[wi].length=rn;ln.probesSH.value=He.textures,ln.probesMin.value=He.min,ln.probesMax.value=He.max,ln.probesResolution.value=He.resolution,ln.probesIntensity.value=He.intensity}_s.upload(O,kt(Nt),ln,ee)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(_s.upload(O,kt(Nt),ln,ee),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&be.setValue(O,"center",X.center),be.setValue(O,"modelViewMatrix",X.modelViewMatrix),be.setValue(O,"normalMatrix",X.normalMatrix),be.setValue(O,"modelMatrix",X.matrixWorld),B.uniformsGroups!==void 0){let He=B.uniformsGroups;for(let rn=0,wi=He.length;rn<wi;rn++){let ch=He[rn];pt.update(ch,en),pt.bind(ch,en)}}return en}function jt(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function de(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(y,I,H){let B=Wt.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Wt.get(y.texture).__webglTexture=I,Wt.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let H=Wt.get(y);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,H=0){it=y,j=I,$=H;let B=null,X=!1,ft=!1;if(y){let mt=Wt.get(y);if(mt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),wt.copy(y.viewport),It.copy(y.scissor),Yt=y.scissorTest,St.viewport(wt),St.scissor(It),St.setScissorTest(Yt),Q=-1;return}else if(mt.__webglFramebuffer===void 0)ee.setupRenderTarget(y);else if(mt.__hasExternalTextures)ee.rebindTextures(y,Wt.get(y.texture).__webglTexture,Wt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Tt=y.depthTexture;if(mt.__boundDepthTexture!==Tt){if(Tt!==null&&Wt.has(Tt)&&(y.width!==Tt.image.width||y.height!==Tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(y)}}let _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let Bt=Wt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Bt[I])?B=Bt[I][H]:B=Bt[I],X=!0):y.samples>0&&ee.useMultisampledRTT(y)===!1?B=Wt.get(y).__webglMultisampledFramebuffer:Array.isArray(Bt)?B=Bt[H]:B=Bt,wt.copy(y.viewport),It.copy(y.scissor),Yt=y.scissorTest}else wt.copy(Z).multiplyScalar(Mt).round(),It.copy(st).multiplyScalar(Mt).round(),Yt=gt;if(H!==0&&(B=N),St.bindFramebuffer(O.FRAMEBUFFER,B)&&St.drawBuffers(y,B),St.viewport(wt),St.scissor(It),St.setScissorTest(Yt),X){let mt=Wt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+I,mt.__webglTexture,H)}else if(ft){let mt=I;for(let _t=0;_t<y.textures.length;_t++){let Bt=Wt.get(y.textures[_t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_t,Bt.__webglTexture,H,mt)}}else if(y!==null&&H!==0){let mt=Wt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,H)}Q=-1};function Se(y){let I=Wt.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=ze.textureFormatReadable(y.format),I.__typeReadable=ze.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,H,B,X,ft,At,mt=0){if(!(y&&y.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&At!==void 0&&(_t=_t[At]),Array.isArray(_t)&&(_t=_t[0]),_t){let Bt=St.getBoundFramebuffer(O.READ_FRAMEBUFFER);St.bindFramebuffer(O.READ_FRAMEBUFFER,_t);try{let Tt=y.textures[mt],Ht=Tt.format,Pt=Tt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Dt=Se(Tt);if(Dt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-B&&H>=0&&H<=y.height-X&&O.readPixels(I,H,B,X,K.convert(Ht),K.convert(Pt),ft)}finally{St.bindFramebuffer(O.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(y,I,H,B,X,ft,At,mt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&At!==void 0&&(_t=_t[At]),Array.isArray(_t)&&(_t=_t[0]),_t)if(I>=0&&I<=y.width-B&&H>=0&&H<=y.height-X){let Bt=St.getBoundFramebuffer(O.READ_FRAMEBUFFER);St.bindFramebuffer(O.READ_FRAMEBUFFER,_t);let Tt=y.textures[mt],Ht=Tt.format,Pt=Tt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Dt=Se(Tt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(I,H,B,X,K.convert(Ht),K.convert(Pt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(O.READ_FRAMEBUFFER,Bt);let re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ef(O,re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ue),O.deleteSync(re),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,H=0){let B=Math.pow(2,-H),X=Math.floor(y.image.width*B),ft=Math.floor(y.image.height*B),At=I!==null?I.x:0,mt=I!==null?I.y:0;ee.setTexture2D(y,0),St.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,At,mt,X,ft),St.unbindTexture()},this.copyTextureToTexture=function(y,I,H=null,B=null,X=0,ft=0){let At,mt,_t,Bt,Tt,Ht,Pt,Dt,Ue,re=y.isCompressedTexture?y.mipmaps[ft]:y.image;if(H!==null)At=H.max.x-H.min.x,mt=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,Bt=H.min.x,Tt=H.min.y,Ht=H.isBox3?H.min.z:0;else{let be=Math.pow(2,-X);At=Math.floor(y.width*be),mt=Math.floor(y.height*be),y.isDataArrayTexture?_t=re.depth:y.isData3DTexture?_t=Math.floor(re.depth*be):_t=1,Bt=0,Tt=0,Ht=0}B!==null?(Pt=B.x,Dt=B.y,Ue=B.z):(Pt=0,Dt=0,Ue=0);let pe=K.convert(I.format),Fe=K.convert(I.type),Nt;I.isData3DTexture?(ee.setTexture3D(I,0),Nt=O.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ee.setTexture2DArray(I,0),Nt=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(I,0),Nt=O.TEXTURE_2D),St.activeTexture(O.TEXTURE0),St.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,I.flipY),St.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),St.pixelStorei(O.UNPACK_ALIGNMENT,I.unpackAlignment);let tn=St.getParameter(O.UNPACK_ROW_LENGTH),Me=St.getParameter(O.UNPACK_IMAGE_HEIGHT),ci=St.getParameter(O.UNPACK_SKIP_PIXELS),en=St.getParameter(O.UNPACK_SKIP_ROWS),nr=St.getParameter(O.UNPACK_SKIP_IMAGES);St.pixelStorei(O.UNPACK_ROW_LENGTH,re.width),St.pixelStorei(O.UNPACK_IMAGE_HEIGHT,re.height),St.pixelStorei(O.UNPACK_SKIP_PIXELS,Bt),St.pixelStorei(O.UNPACK_SKIP_ROWS,Tt),St.pixelStorei(O.UNPACK_SKIP_IMAGES,Ht);let ei=y.isDataArrayTexture||y.isData3DTexture,ui=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let be=Wt.get(y),ln=Wt.get(I),hi=Wt.get(be.__renderTarget),He=Wt.get(ln.__renderTarget);St.bindFramebuffer(O.READ_FRAMEBUFFER,hi.__webglFramebuffer),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let rn=0;rn<_t;rn++)ei&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(y).__webglTexture,X,Ht+rn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(I).__webglTexture,ft,Ue+rn)),O.blitFramebuffer(Bt,Tt,Bt+At,Tt+mt,Pt,Dt,Pt+At,Dt+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);St.bindFramebuffer(O.READ_FRAMEBUFFER,null),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Wt.has(y)){let be=Wt.get(y),ln=Wt.get(I);St.bindFramebuffer(O.READ_FRAMEBUFFER,V),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,J);for(let hi=0;hi<_t;hi++)ei?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,be.__webglTexture,X,Ht+hi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,be.__webglTexture,X),ui?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,ft,Ue+hi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,ft),X!==0?O.blitFramebuffer(Bt,Tt,Bt+At,Tt+mt,Pt,Dt,Pt+At,Dt+mt,O.COLOR_BUFFER_BIT,O.NEAREST):ui?O.copyTexSubImage3D(Nt,ft,Pt,Dt,Ue+hi,Bt,Tt,At,mt):O.copyTexSubImage2D(Nt,ft,Pt,Dt,Bt,Tt,At,mt);St.bindFramebuffer(O.READ_FRAMEBUFFER,null),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ui?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(Nt,ft,Pt,Dt,Ue,At,mt,_t,pe,Fe,re.data):I.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,ft,Pt,Dt,Ue,re.width,re.height,_t,pe,re.data):O.texSubImage3D(Nt,ft,Pt,Dt,Ue,At,mt,_t,pe,Fe,re):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,Pt,Dt,At,mt,pe,Fe,re.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,Pt,Dt,re.width,re.height,pe,re.data):O.texSubImage2D(O.TEXTURE_2D,ft,Pt,Dt,At,mt,pe,Fe,re);St.pixelStorei(O.UNPACK_ROW_LENGTH,tn),St.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me),St.pixelStorei(O.UNPACK_SKIP_PIXELS,ci),St.pixelStorei(O.UNPACK_SKIP_ROWS,en),St.pixelStorei(O.UNPACK_SKIP_IMAGES,nr),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&O.generateMipmap(Nt),St.unbindTexture()},this.initRenderTarget=function(y){Wt.get(y).__webglFramebuffer===void 0&&ee.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ee.setTextureCube(y,0):y.isData3DTexture?ee.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ee.setTexture2DArray(y,0):ee.setTexture2D(y,0),St.unbindTexture()},this.resetState=function(){j=0,$=0,it=null,St.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Ve=Y,ws=Math.PI/180,Zn=(i,t,e)=>Math.min(e,Math.max(t,i)),Fi=(i,t,e)=>i+(t-i)*e,ji=8.85,Jn=6.895,Wl=[[-2.888,.012,6,5.267],[.012,3.212,6,5.267],[3.212,6.415,7,4.98]],Bu=(i,t,e)=>{let[n,r,s,a]=Wl[i],o=(Jn-a)/s,l=e>Jn?s+.5+(Math.PI-Math.atan2(e-Jn,t-ji))/Math.PI*6:t<ji?Math.min((e-a)/o+.5,s+.5):Math.min(2*s+6,s+6.5+(Jn-e)/o);return n+l*(r-n)/(2*s+6)},yd=`uniform vec4 uJoint; uniform vec2 uJoin; /* a corner far from the window opens into a room with daylight: near the opening both lamp strengths meet */
float joint(vec2 p){ vec2 a=uJoint.xy, d=uJoint.zw-a; return 1.-smoothstep(0.,uJoin.y,distance(p,a+d*clamp(dot(p-a,d)/dot(d,d),0.,1.))); }
`,h_=yd+`centroid varying vec3 vP,vN;
#ifdef FLAT
 attribute vec2 lm; centroid varying vec2 vL;
#else
 attribute vec4 la,lb; centroid varying vec3 vE; uniform vec3 uS,uL,uB; uniform vec4 uW; uniform float uLamp;
#endif
#ifdef UV
 centroid varying vec2 vU;
#endif
#ifdef COL
 attribute vec4 col; centroid varying vec4 vC;
#endif
#ifdef ATLAS
 attribute vec4 tint; centroid varying vec3 vT;
#endif
#ifdef GLOW
 attribute float glow; centroid varying float vG; uniform float uGlow;
#endif
void main(){ vP=position; vN=normal;
#ifdef FLAT
 vL=lm;
#else
 vec4 a=la*la, b=lb*lb; vE=a.rgb*uS+uL*a.a*mix(uLamp,uJoin.x,joint(position.xz))+uB*dot(b,uW);
#endif
#ifdef UV
 vU=uv;
#endif
#ifdef COL
 vC=vec4(col.rgb*col.rgb,col.a);
#endif
#ifdef ATLAS
 vT=tint.rgb*tint.rgb;
#endif
#ifdef GLOW
 vG=glow*uGlow;
#endif
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,f_=`centroid varying vec3 vP,vN; uniform vec3 uCam,uSunD,uSunI,uTone,uLo,uHi,uC,uKey; uniform float uK,uKr,uPen,uLod,uRough; uniform mat4 uShM,uFaM; uniform highp sampler2DShadow uSh,uFa; uniform samplerCube uR;
#ifdef MIRROR
 uniform sampler2D uMir; uniform float uMOn; uniform vec2 uRes;
#endif
#ifdef FLAT
 centroid varying vec2 vL; uniform sampler2D uLM;
#else
 centroid varying vec3 vE;
#endif
#ifdef UV
 centroid varying vec2 vU; uniform sampler2D map;
#endif
#ifdef ATLAS
 uniform sampler2D mapN,mapR; centroid varying vec3 vT;
#endif
#ifdef COL
 centroid varying vec4 vC;
#endif
#ifdef GLOW
 centroid varying float vG;
#endif
#ifdef TILE
 uniform vec2 uTile;
#endif
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
float hs(float n){ return fract(sin(n*12.9898+4.17)*43758.5453); }
vec3 around(vec3 p,vec3 r,float l){ p=clamp(p,uLo+.01,uHi-.01); vec3 m=max((uHi-p)/r,(uLo-p)/r); return textureLod(uR,p+r*min(min(m.x,m.y),m.z)-uC,l).rgb; }
float sunlight(vec3 p,vec3 n){ vec3 q=(uShM*vec4(p+n*.012+uSunD*.008,1.)).xyz; float s=0.;
 for(int i=0;i<TAPS;i++){ float a=2.39996*float(i), l=sqrt((float(i)+.5)/float(TAPS))*uPen; s+=texture(uSh,vec3(q.xy+vec2(cos(a),sin(a))*l,q.z)); }
 return s/float(TAPS)*texture(uFa,(uFaM*vec4(p+uSunD*.35,1.)).xyz); }
vec2 brdf(float r,float nv){ vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y; return vec2(-1.04,1.04)*a+q.zw; }
void main(){
 vec3 N0=normalize(vN), V=normalize(uCam-vP);
#ifdef TWO
 if(!gl_FrontFacing) N0=-N0;
#endif
 vec3 N=N0, alb=uTone, em=vec3(0.); float ro=uRough, me=0.;
 SURFACE
#ifdef FLAT
 vec3 E=texture2D(uLM,vL).rgb;
#else
 vec3 E=vE;
#endif
 E*=uK; E/=1.+.5*lum(E);
#ifdef ATLAS
 E*=clamp(1.+.9*(dot(N,uKey)-dot(N0,uKey)),.3,1.8);
#endif
 float nl=dot(N,uSunD), S=0.; if(uSunI.x>0.&&nl>0.&&dot(N0,uSunD)>0.) S=sunlight(vP,N0);
 vec3 F0=mix(vec3(.04),alb,me), c=alb*(1.-me)*(E+uSunI*S*max(nl,0.)), R=reflect(-V,N); R=normalize(R+N0*max(0.,-dot(R,N0))*1.02);
 float nv=max(dot(N,V),.03), a2=max(ro*ro,.002), l=max(0.,uLod+log2(a2*1.5)); vec2 ab=brdf(ro,nv);
 float open=clamp(lum(E)*1.1/max(lum(around(vP,N0,uLod-1.)*uKr),1e-4)+.12,0.,1.); vec3 env=around(vP,R,l)*uKr*mix(open,1.,.25*(1.-ro));
 env=mix(env,vec3(lum(env))*open,.8*me);
 c+=env*(F0*ab.x+ab.y);
 if(S>0.){ vec3 H=normalize(V+uSunD); float nh=max(dot(N,H),0.), d=nh*nh*(a2*a2-1.)+1., g=a2*a2/(d*d); c+=uSunI*S*max(nl,0.)*min(g*.25/max(.25,nv+nl),40.)*(F0+(1.-F0)*pow(1.-max(dot(V,H),0.),5.)); }
 c+=em; gl_FragColor=vec4(c,1.);
 FINISH
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Rn={oak:"vec2 g=vU/1.7, dx=dFdx(g), dy=dFdy(g); float r=floor(g.y*8.), h=hs(r); vec3 k=textureGrad(map,vec2(g.x+h*7.31,(floor(hs(r+31.)*8.)+fract(g.y*8.))/8.+.0643),dx,dy).rgb; alb=k*uTone*(.93+.14*hs(r+77.)); ro=clamp(uRough+.9*(.24-lum(k)),.3,.7);",wood:"vec3 k=texture2D(map,vU).rgb; alb=k*uTone; ro=clamp(uRough+.8*(.2-lum(k)),.35,.75);",tile:"vec2 q=vU/uTile, c0=floor(q), f=(q-c0)*uTile, e=min(f,uTile-f), w=max(fwidth(vU),vec2(1e-5)); float h=hs(c0.x*7.+c0.y*131.); vec3 k=textureGrad(map,vU/1.35+vec2(h,hs(h*91.)),dFdx(vU)/1.35,dFdy(vU)/1.35).rgb; vec2 j=(1.-smoothstep(vec2(.0010),.0010+w,e))*min(vec2(1.),.0028/w); float gr=max(j.x,j.y); alb=uTone*(1.+.30*(k.r-.5))*(.97+.06*h)*mix(vec3(1.),vec3(.60,.58,.55),gr); ro=mix(clamp(uRough+.30*(k.r-.5),.12,.9),.9,gr);",grain:"vec3 k=texture2D(map,vU*.9).rgb; alb=uTone*(1.+.36*(k.r-.5)); ro=clamp(uRough+.3*(k.r-.5),.1,.9);",cloth:"vec3 k=texture2D(map,vU*2.4).rgb; alb=vC.rgb*(.55+.9*k.r); ro=.95;",col:"alb=vC.rgb; ro=vC.a;",atlas:"alb=texture2D(map,vU).rgb*vT; vec3 m=texture2D(mapR,vU).rgb; ro=max(m.g,.06); me=m.b; vec3 n=texture2D(mapN,vU).xyz*2.-1.; { vec3 a=dFdx(vP), b=dFdy(vP); vec2 s=dFdx(vU), t=dFdy(vU); vec3 bp=cross(b,N0), ap=cross(N0,a), T=bp*s.x+ap*t.x, B=bp*s.y+ap*t.y; float d=max(dot(T,T),dot(B,B)), k=d==0.?0.:inversesqrt(d); N=normalize(T*(n.x*k)-B*(n.y*k)+N0*n.z); }"},Uu={b:-2.9,g:0,u:3.2,r:6.4},Vl=8,Fu=[5.08,1.55,-4.07],zu=async i=>i[0]!==31||i[1]!==139?i:!globalThis.UNZIP&&globalThis.DecompressionStream?new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):(globalThis.UNZIP||await Promise.resolve().then(()=>(_d(),u_)),globalThis.UNZIP(i).slice()),Ou=()=>new Promise(i=>setTimeout(i));async function Md(i){let{renderer:t,U:e,LOW:n}=i,r=_=>JSON.parse(new TextDecoder().decode(_)),s=_=>({value:_}),a=_=>s(new Ve(..._)),o=_=>{if(!n)return _;let g=document.createElement("canvas");return g.width=_.width>>1,g.height=_.height>>1,g.getContext("2d").drawImage(_,0,0,g.width,g.height),g},l=(_,g,P,G,z)=>{let et=new un(_);return z&&(et.format=Ji),et.flipY=!1,et.colorSpace=g?xn:Fn,P&&(et.wrapS=et.wrapT=or),G?(et.generateMipmaps=!1,et.minFilter=et.magFilter=Oe):et.anisotropy=n?4:8,et.needsUpdate=!0,et},c=async _=>{let[g,P,G]=await Promise.all(["c","n","r"].map(z=>i.image(`in_${z}${_}.webp`)));return{map:s(l(o(g),!0)),mapN:s(l(o(P),!1)),mapR:s(l(o(G),!1))}},h=[],f=_=>h[_]??=c(["","2","3"][_]).catch(g=>{throw h[_]=null,g}),p={g:[0],s:[0],b:[0,1],u:[0,1],r:[0,1,2]},v={},x=Promise.all([["oak",1],["wood",1],["stone",0],["weave",0]].map(async([_,g])=>{v[_]=s(l(await i.image(`in_${_}.webp`),!!g,!0,!1,!g))})),w=new Mr(1),m=n?1024:2048,u=new _n(m,m,{format:Ji,minFilter:Oe,magFilter:Oe});u.depthTexture=new xi(m,m,qn),Object.assign(u.depthTexture,{compareFunction:Sa,minFilter:Ye,magFilter:Ye});let M={uB:s(new Ve),uMir:s(null),uRes:s(new Jt(1,1)),uCam:s(new Ve),uSunD:s(new Ve(0,1,0)),uSunI:s(new Ve),uK:s(1),uKr:s(1),uPen:s(.00106),uLod:s(n?7:8),uShM:s(new me),uFaM:s(new me),uSh:s(u.depthTexture),uFa:s(u.depthTexture)},A=[s(0),s(0),s(0),s(0)],T=[s(0),s(1.5),s(0),s(1.5)],E=s(new ye),b=s(new Ve),d=s(new ye(99,99,98,99)),S=s(new Jt(0,1)),L=()=>new Mr(n?128:256,{type:Pn,generateMipmaps:!0,minFilter:Zi,magFilter:Ye}),R=null,D=new Cn,F=new gi,N=new gi,V=new qi({side:we,colorWrite:!1}),J=new gr(-1,1,1,-1,-1,1),j={},$=[];for(let _ of i.solid)N.add(Object.assign(new Pe(_,V),{frustumCulled:!1}));let it=i.sky.clone(),Q=s(new Kt),at=s(3),wt=s(1);it.material=i.sky.material.clone(),it.material.side=we,it.material.uniforms={...e,uCloud:s(0),uBelt:wt,uTurn:Q,uBoost:at},it.material.vertexShader=it.material.vertexShader.replace("varying vec3 vD;","varying vec3 vD; uniform mat3 uTurn;").replace("vD=position;","vD=uTurn*position;"),it.material.fragmentShader=it.material.fragmentShader.replace("varying vec3 vD;","varying vec3 vD; uniform float uBoost;").replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(c*uBoost,1.);"),F.add(it);let It=new hn({side:we,uniforms:{uAmbS:e.uAmbS,uAmbG:e.uAmbG},vertexShader:"attribute vec4 color; varying vec3 vC; void main(){ vC=color.rgb*(.75+.25*normal.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vC; uniform vec3 uAmbS,uAmbG; void main(){ gl_FragColor=vec4(vC*mix(uAmbG,uAmbS,.7),1.); }"}),Yt=_=>(_.layers.set(1),_);i.shell&&F.add(Yt(Object.assign(new Pe(i.shell,It),{frustumCulled:!1})));async function nt(_){let g=i.bytes(`data/in_${_}.json`),P=i.bytes(i.GZ?`data/in_${_}.bin.gz`:`data/in_${_}_mesh.json`),G=i.image(`in_${_}_sky.webp`),z=i.image(`in_${_}_light.webp`),et=Promise.all(p[_].map(f));for(let ht of[g,P,G,z,et])ht.catch(()=>{});let{toc:ct,meta:k}=r(await g),q=await P,ut=await zu(i.GZ?q:i.join(r(q).map(i.raw64))),xt=await et;await x,await Ou();let C={f4:Float32Array,u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array,u4:Uint32Array},W=ht=>{let dt=ht.s.reduce((jt,de)=>jt*de,1),vt=C[ht.t];if(!ht.z&&!ht.h)return new vt(ut.buffer,ut.byteOffset+ht.o,dt);if(ht.h){let jt=new Uint32Array(dt),de=+ht.t[1],Se=0;for(let y=0;y<dt;y++){let I=0;for(let H=0;H<de;H++)I|=ut[ht.o+H*dt+y]<<8*H;jt[y]=Se-I,I||Se++}return jt}let[Ot,Ut]=ht.s,kt=new vt(dt),Xt=ht.t[1]==="2",oe=ht.o;for(let jt=0;jt<Ut;jt++){let de=0;if(Xt){for(let Se=0,y=jt;Se<Ot;Se++,y+=Ut){let I=ut[oe+Se]|ut[oe+Ot+Se]<<8;de=de+(I>>1^-(I&1))&65535,kt[y]=de}oe+=2*Ot}else{for(let Se=0,y=jt;Se<Ot;Se++,y+=Ut){let I=ut[oe+Se];de=de+(I>>1^-(I&1))&255,kt[y]=de}oe+=Ot}}return kt},tt=ht=>{let dt=ct[ht],vt=W(dt);if(!dt.sc)return vt;let Ot=dt.sc.length,Ut=new Float32Array(vt.length);for(let kt=0;kt<vt.length;kt++)Ut[kt]=dt.lo[kt%Ot]+vt[kt]*dt.sc[kt%Ot];return Ut},K={name:_,meta:k,on:!1,dirtyLight:!0,group:new Cn,room:new Cn,cast:new Cn,q:{uS:s(new Ve),uL:s(new Ve),uW:s(new ye),uLM:s(null)},sky:s(new Ve)};K.group.visible=K.room.visible=K.cast.visible=!1,D.add(K.group),F.add(K.room),N.add(K.cast);let rt=k.joint?s(new ye(...k.joint)):d;k.joint&&(S.value.y=k.joint[4]),K.rooms=k.rooms.map(ht=>{let dt=new Ve(...ht.lo),vt=new Ve(...ht.hi);return{...ht,box:new In(dt,vt),c:new Ve(...ht.c),dirty:2,target:null,X:K,q:{uR:s(w.texture),uLo:s(dt),uHi:s(vt),uC:s(new Ve(...ht.c)),uLamp:A[ht.kind],uGlow:T[ht.kind],uJoin:S,uJoint:ht.kind%3||!k.joint?d:rt,uKey:a(ht.kind?[.2,.75,.6]:ht.lo[0]>5.5?[.58,.5,.64]:[-.85,.45,.1])}}});let pt=K.at=(ht,dt,vt=.45)=>{let Ot=-1;return K.rooms.forEach((Ut,kt)=>{for(let Xt of Ut.plan){let oe=Math.hypot(Math.max(Xt[0]-ht,0,ht-Xt[2]),Math.max(Xt[1]-dt,0,dt-Xt[3]));oe<vt&&(vt=oe,Ot=kt)}}),Ot},Ft=[...k.gates,..._==="b"?[{at:[4.63,4.62],along:0,wide:1.2}]:[]].map(({at:[ht,dt],along:vt,wide:Ot})=>{let Ut=Ot+.08;return vt?[pt(ht,dt-.4),pt(ht,dt+.4),ht-Ut,dt,ht+Ut,dt]:[pt(ht-.4,dt),pt(ht+.4,dt),ht,dt-Ut,ht,dt+Ut]});K.hall=K.rooms.findIndex(ht=>ht.name==="hall"),K.parts=K.rooms.map(()=>({group:[],room:[]})),K.see=(ht,dt,vt,Ot,Ut)=>{let kt=K.rooms.map(()=>!1),Xt=Ut??-1;if(Ut===void 0){if(_==="r"?ht<4.25||ht>10.1||dt<3.55||dt>8.05:ht<.1||ht>10.05||dt<.1||dt>8)return null;Xt=pt(ht,dt),Xt<0&&(Xt=ht>7.6&&dt>3.4?K.hall:-1)}if(Xt<0)return null;let oe=de=>Math.atan2(Math.sin(de),Math.cos(de)),jt=(de,Se,y,I,H)=>{if(kt[de]=!0,H<7)for(let B of Ft){if(B===Se||B[0]!==de&&B[1]!==de)continue;let X=B[0]===de?B[1]:B[0],[,,ft,At,mt,_t]=B;if(X<0)continue;let Bt=Zn(((ht-ft)*(mt-ft)+(dt-At)*(_t-At))/((mt-ft)**2+(_t-At)**2),0,1);if(Math.hypot(ft+Bt*(mt-ft)-ht,At+Bt*(_t-At)-dt)<.45){jt(X,B,y,I,H+1);continue}let Tt=oe(Math.atan2(At-dt,ft-ht)-vt),Ht=oe(Math.atan2(_t-dt,mt-ht)-vt),Pt=Math.min(Tt,Ht),Dt=Math.max(Tt,Ht);for(let[Ue,re]of Dt-Pt>Math.PI?[[Dt,Math.PI],[-Math.PI,Pt]]:[[Pt,Dt]]){let pe=Math.max(y,Ue),Fe=Math.min(I,re);pe<Fe&&jt(X,B,pe,Fe,H+1)}}};return jt(Xt,null,-Ot,Ot,0),kt},K.only=(ht,dt)=>K.parts.forEach((vt,Ot)=>{for(let Ut of vt[ht])Ut.visible=lt.wide||!dt||dt[Ot]}),K.LM=new _n(k.S,k.S,{type:Pn,depthBuffer:!1,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),K.q.uLM.value=K.LM.texture;{let ht=tt("lm.r"),dt=tt("lm.g"),vt=tt("lm.b"),Ot=k.joint&&tt("lm.p"),Ut=vt.length,kt=new Float32Array(Ut*8),Xt=new Ze,oe=new Float32Array(Ut*12),jt=new Float32Array(Ut*16),de=new Float32Array(Ut*12),Se=[],y=k.S;for(let H=0;H<Ut;H++){let[B,X,ft,At]=ht.subarray(4*H,4*H+4),mt=dt.subarray(6*H,6*H+6);[[B,X],[ft,X],[ft,At],[B,At]].forEach(([_t,Bt],Tt)=>{oe.set([2*_t/y-1,2*Bt/y-1,0],12*H+3*Tt),jt.set(mt.subarray(0,4),16*H+4*Tt),de.set([mt[4],mt[5],vt[H]],12*H+3*Tt)}),Se.push(4*H,4*H+1,4*H+2,4*H,4*H+2,4*H+3);for(let _t=0;_t<8;_t++)kt[8*H+_t]=Ot&&vt[H]%3===0?Ot[8*H+_t]/1e3:-99}Xt.setAttribute("position",new he(oe,3)),Xt.setAttribute("g1",new he(jt,4)),Xt.setAttribute("g2",new he(de,3)),Xt.setAttribute("g3",new he(kt,2)),Xt.setIndex(Se),K.mix=new gi;let I=new Pe(Xt,new hn({depthTest:!1,depthWrite:!1,side:we,uniforms:{sky:s(l(await G,!1,!1,!0)),grey:s(l(await z,!1,!1,!0,!0)),uS:K.q.uS,uL:K.q.uL,uB:M.uB,uW:K.q.uW,uLamp:E,uN:s(y),uJoin:S,uJoint:rt},vertexShader:"attribute vec4 g1; attribute vec3 g2; attribute vec2 g3; flat varying vec4 a; flat varying vec3 b; varying vec2 c; void main(){ a=g1; b=g2; c=g3; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:yd+`flat varying vec4 a; flat varying vec3 b; varying vec2 c; uniform sampler2D sky,grey; uniform vec3 uS,uL,uB; uniform vec4 uW,uLamp; uniform int uN; float g(ivec2 p,int x,int y){ float v=texelFetch(grey,p+ivec2(x,y)*uN,0).r; return v*v; }
        void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec3 s=texelFetch(sky,p,0).rgb; int k=int(b.z+.5); if(c.x>-50.) k=c.x>uJoint.x?3:0; gl_FragColor=vec4(s*s*a.x*uS+uL*g(p,0,0)*a.y*mix(uLamp[k],uJoin.x,joint(c))+uB*(g(p,1,0)*a.z*uW.x+g(p,2,0)*a.w*uW.y+g(p,0,1)*b.x*uW.z+g(p,1,1)*b.y*uW.w),1.); }`}));I.frustumCulled=!1,K.mix.add(I)}let ot=ht=>new Ve(...k.tone[ht].map((dt,vt)=>dt/(k.mean[ht]?.[vt]??1))),Vt={FLAT:1},Lt=ht=>xt[ht]||{},bt={oak:[Rn.oak,{...Vt,UV:1},()=>({map:v.oak,uTone:s(ot("oak")),uRough:s(.4)})],wood:[Rn.wood,{...Vt,UV:1},()=>({map:v.wood,uTone:s(ot("wood")),uRough:s(.48)})],tile:[Rn.tile,{...Vt,UV:1,TILE:1},()=>({map:v.stone,uTone:s(ot("tile")),uRough:s(.34),uTile:s(new Jt(.6,.6))})],btile:[Rn.tile,{...Vt,UV:1,TILE:1},()=>({map:v.stone,uTone:s(ot("btile")),uRough:s(.28),uTile:s(new Jt(.6,1.2))})],stone:[Rn.grain,{...Vt,UV:1},()=>({map:v.stone,uTone:s(ot("stone")),uRough:s(.3)})],splash:[Rn.grain,{...Vt,UV:1},()=>({map:v.stone,uTone:s(ot("splash")),uRough:s(.3)})],"f.plain":[Rn.col,{...Vt,COL:1,GLOW:1}],tex:[Rn.atlas,{UV:1,ATLAS:1,GLOW:1},()=>Lt(0)],tex2:[Rn.atlas,{UV:1,ATLAS:1,GLOW:1},()=>Lt(1)],tex3:[Rn.atlas,{UV:1,ATLAS:1,GLOW:1},()=>Lt(2)],t1:[Rn.atlas,{...Vt,UV:1,ATLAS:1},()=>Lt(0)],t2:[Rn.atlas,{...Vt,UV:1,ATLAS:1},()=>Lt(1)],t3:[Rn.atlas,{...Vt,UV:1,ATLAS:1},()=>Lt(2)],plain:[Rn.col,{COL:1,GLOW:1}],metal:[Rn.col+" me=1.;",{COL:1}],cloth:[Rn.cloth,{UV:1,TWO:1,COL:1},()=>({map:v.weave}),{m:{side:we}}],mirror:[" me=1.;",{MIRROR:1},()=>({uTone:s(new Ve(.86,.87,.87)),uRough:s(.03),uMOn:s(0)}),{finish:"if(uMOn>.5) gl_FragColor.rgb=uTone*texture2D(uMir,gl_FragCoord.xy/uRes).rgb;"}],pane:[" me=0.;",{TWO:1},()=>({uTone:s(new Ve(0,0,0)),uRough:s(.03)}),{finish:"gl_FragColor.a=.05+.9*(ab.x*.04+ab.y); gl_FragColor.rgb=env;",m:{side:we,transparent:!0,depthWrite:!1}}]},se=(ht,dt)=>{let[vt,Ot,Ut,kt={}]=bt[ht];return new hn({defines:{TAPS:n?5:9,...Ot},uniforms:{...M,...K.q,...K.rooms[dt].q,uTone:s(new Ve(1,1,1)),uRough:s(.5),...Ut?.()},vertexShader:h_,fragmentShader:f_.replace("SURFACE",vt+(Ot.GLOW?" em=vG*vec3(1.,.70,.42)*mix(vec3(1.),alb,.5);":"")).replace("FINISH",kt.finish||""),...kt.m||{}})},ke=(ht,dt,vt)=>{let Ot=se(dt,vt),Ut=[];ht.computeBoundingSphere();for(let kt of[K.group,K.room]){let Xt=new Pe(ht,Ot);Xt.matrixAutoUpdate=!1,Xt.name=dt,dt==="pane"&&(Xt.renderOrder=1),kt.add(Xt),Ut.push(Xt),K.parts[vt]?.[kt===K.group?"group":"room"].push(Xt)}return dt!=="pane"&&K.cast.add(Object.assign(new Pe(ht,V),{matrixAutoUpdate:!1,frustumCulled:!1})),Ut},vn=ht=>{let dt=new Ze;for(let[vt,[Ot,Ut,kt]]of Object.entries(ht))dt.setAttribute(vt,new he(Ot,Ut,!!kt));return dt},xe=ht=>new Uint8Array(4*ht).fill(255);for(let ht of Object.keys(ct)){let dt=/^f\.(\w+)\.(\d+)\.p$/.exec(ht);if(dt){let vt=ht.slice(0,-2),Ot=tt(ht),Ut=Ot.length/12,kt=new(Ut*4>65535?Uint32Array:Uint16Array)(Ut*6);for(let jt=0;jt<Ut;jt++)kt.set([4*jt,4*jt+1,4*jt+2,4*jt,4*jt+2,4*jt+3],6*jt);let Xt={position:[Ot,3],normal:[tt(vt+".n"),3,1],lm:[tt(vt+".lm"),2,1]};dt[1]==="plain"?Object.assign(Xt,{col:[tt(vt+".c"),4,1],glow:[tt(vt+".e"),1,1]}):Xt.uv=[tt(vt+".uv"),2];let oe=vn(Xt);oe.setIndex(new he(kt,1)),ke(oe,dt[1]==="plain"?"f.plain":dt[1],+dt[2]);continue}if(dt=/^(t[123])\.(\d+)\.p$/.exec(ht),dt){let vt=ht.slice(0,-2),Ot=tt(ht),Ut=vn({position:[Ot,3],normal:[tt(vt+".n"),3,1],lm:[tt(vt+".lm"),2,1],uv:[tt(vt+".uv"),2],tint:[xe(Ot.length/3),4,1]});Ut.setIndex(new he(new Uint32Array(tt(vt+".i")),1)),ke(Ut,dt[1],+dt[2])}}await Ou();let bn={},kn={},Hn=k.parts,Qn={};k.places.forEach(([ht,dt,vt,Ot],Ut)=>{for(let[kt,Xt]of Object.entries(Hn[ht]))bn[kt]??=0,(kn[kt==="mirror"?`${kt}.${dt}.${Ut}`:`${kt}.${dt}`]??=[]).push({m:ht,M:vt,c:Ot,i:Ut,l:bn[kt]}),bn[kt]+=Xt});let ti=(ht,dt)=>Qn[ht+dt]??=Object.fromEntries(["p","n","uv","c","e","i"].filter(vt=>ct[`m${ht}.${dt}.${vt}`]).map(vt=>[vt,tt(`m${ht}.${dt}.${vt}`)])),Rr={},Fs=performance.now();for(let[ht,dt]of Object.entries(kn)){let[vt,Ot]=ht.split("."),Ut=dt.reduce((Tt,Ht)=>Tt+Hn[Ht.m][vt],0),kt=Rr[vt]??=[tt(`l.${vt}.la`),tt(`l.${vt}.lb`)],Xt=new Float32Array(3*Ut),oe=new Int16Array(4*Ut),jt=new Uint8Array(4*Ut),de=new Uint8Array(4*Ut),Se=/^tex/.test(vt),y=Se||vt==="cloth"?new Float32Array(2*Ut):null,I=/plain|metal|cloth/.test(vt)?new Uint8Array(4*Ut):null,H=Se||vt==="plain"?new Uint8Array(Ut):null,B=Se?xe(Ut):null,X=new(Ut>65535?Uint32Array:Uint16Array)(dt.reduce((Tt,Ht)=>Tt+ti(Ht.m,vt).i.length,0)),ft=0,At=0;for(let Tt of dt){let Ht=ti(Tt.m,vt),Pt=Hn[Tt.m][vt],Dt=Tt.M,Ue=Ht.n instanceof Int8Array?1/127:1/32767;if(Dt){let re=Ue*32767/Math.hypot(Dt[0],Dt[4],Dt[8]);for(let pe=0,Fe=0,Nt=3*ft,tn=4*ft;pe<Pt;pe++,Fe+=3,Nt+=3,tn+=4){let Me=Ht.p[Fe],ci=Ht.p[Fe+1],en=Ht.p[Fe+2],nr=Ht.n[Fe],ei=Ht.n[Fe+1],ui=Ht.n[Fe+2];Xt[Nt]=Dt[0]*Me+Dt[1]*ci+Dt[2]*en+Dt[3],Xt[Nt+1]=Dt[4]*Me+Dt[5]*ci+Dt[6]*en+Dt[7],Xt[Nt+2]=Dt[8]*Me+Dt[9]*ci+Dt[10]*en+Dt[11],oe[tn]=Zn((Dt[0]*nr+Dt[1]*ei+Dt[2]*ui)*re,-32767,32767),oe[tn+1]=Zn((Dt[4]*nr+Dt[5]*ei+Dt[6]*ui)*re,-32767,32767),oe[tn+2]=Zn((Dt[8]*nr+Dt[9]*ei+Dt[10]*ui)*re,-32767,32767)}}else{Xt.set(Ht.p,3*ft);for(let re=0;re<Pt;re++)for(let pe=0;pe<3;pe++)oe[4*(ft+re)+pe]=Ht.n[3*re+pe]*Ue*32767}if(jt.set(kt[0].subarray(4*Tt.l,4*(Tt.l+Pt)),4*ft),de.set(kt[1].subarray(4*Tt.l,4*(Tt.l+Pt)),4*ft),y&&y.set(Ht.uv,2*ft),I&&I.set(Ht.c,4*ft),H&&Ht.e&&H.set(Ht.e,ft),B&&Tt.c)for(let re=0;re<Pt;re++)B.set(Tt.c,4*(ft+re));for(let re=0;re<Ht.i.length;re++)X[At++]=Ht.i[re]+ft;ft+=Pt}let mt={position:[Xt,3],normal:[oe,4,1],la:[jt,4,1],lb:[de,4,1]};y&&(mt.uv=[y,2]),I&&(mt.col=[I,4,1]),H&&(mt.glow=[H,1,1]),B&&(mt.tint=[B,4,1]);let _t=vn(mt);_t.setIndex(new he(X,1));let[,Bt]=[0,ke(_t,vt,+Ot)];if(vt==="mirror"){let Tt=k.mirrors.find(Ht=>Ht.place===dt[0].i);Tt&&$.push({X:K,room:K.rooms[Tt.room],n:new Ve(...Tt.n),c:new Ve(...Tt.c),b:new In(new Ve(...Tt.lo),new Ve(...Tt.hi)),on:Bt[1].material.uniforms.uMOn,mesh:Bt[1]})}performance.now()-Fs>24&&(await Ou(),Fs=performance.now())}let Os=ht=>{let dt=new Ze,vt=(kt,Xt,oe,jt)=>ct[ht+Xt]&&dt.setAttribute(kt,new he(tt(ht+Xt),oe,jt));vt("position",".p",3),vt("normal",".n",3,!0),vt("color",".c",4,!0),vt("uv1",".ao",2),vt("em",".em",1,!0);let Ot=dt.attributes.position.count/4,Ut=[];for(let kt=0;kt<Ot;kt++)Ut.push(4*kt,4*kt+1,4*kt+2,4*kt,4*kt+2,4*kt+3);return dt.setIndex(Ut),dt};K.doors=Object.entries(k.doors).map(([ht,dt])=>{let vt=dt.turn,Ot=vt?[vt[0],0,vt[1]]:[0,0,0],Ut=Os(`d.${ht}.p`),kt=Os(`d.${ht}.g`),Xt=[K.group,K.cast,K.room].map(oe=>{let jt=new Cn;for(let[de,Se]of[[Ut,oe===K.group?i.plain:oe===K.cast?V:It],[kt,i.glass]]){if(oe!==K.group&&de===kt)continue;let y=new Pe(de,Se);oe===K.room&&Yt(y),y.position.set(-Ot[0],0,-Ot[2]),y.castShadow=y.receiveShadow=de===Ut,y.frustumCulled=oe===K.group,de===kt&&(y.renderOrder=2),jt.add(y)}return jt.position.set(...Ot),oe.add(jt),jt});return{name:ht,set:_,...dt,wide:vt?.6:.95,near:vt?1.75:1.5,far:2.6,T:vt?.85:.9,open:0,want:0,r:99,put(oe){for(let jt of Xt)vt?jt.rotation.y=(dt.a??-95)*ws*oe:(jt.position.x=dt.slide[0]*oe,jt.position.z=dt.slide[1]*oe)}}}),K.gates=k.gates.map(ht=>({...ht,wide:.62}));{let ht=[],dt=new je;for(let[vt,{sheet:Ot,at:Ut}]of Object.entries(k.porch)){let kt=ht[Ot]??=i.stuff(xt[Ot].map.value,xt[Ot].mapN.value,xt[Ot].mapR.value),Xt=new Ze,oe=tt(`p.${vt}.a`),jt=ct[`p.${vt}.e`]&&tt(`p.${vt}.e`),de=new Float32Array(oe.length*2);oe.forEach((y,I)=>{de[2*I]=1+y/255,de[2*I+1]=jt?jt[I]/255:0}),Xt.setAttribute("position",new he(tt(`p.${vt}.p`),3)),Xt.setAttribute("normal",new he(tt(`p.${vt}.n`),3,!0)),Xt.setAttribute("uv",new he(tt(`p.${vt}.uv`),2)),Xt.setAttribute("uv1",new he(de,2)),Xt.setIndex(new he(tt(`p.${vt}.i`),1));let Se=new ur(Xt,kt,Ut.length);Ut.forEach(([y,I,H,B,X],ft)=>{dt.position.set(y,H,-I),dt.rotation.y=B,dt.scale.setScalar(X),dt.updateMatrix(),Se.setMatrixAt(ft,dt.matrix)}),Se.castShadow=Se.receiveShadow=!0,Se.frustumCulled=!1,K.group.add(Se)}}if(k.walk){let[ht,dt,,,vt,Ot,Ut]=k.walk,kt=tt("walk"),Xt=Math.ceil(Ot/8),oe=(y,I)=>y<0||I<0||y>=Ot||I>=Ut||kt[I*Xt+(y>>3)]>>7-(y&7)&1,jt=new Uint8Array(Ot*Ut),de=3.8,Se=[];for(let y=-4;y<=4;y++)for(let I=-4;I<=4;I++)I*I+y*y<=de*de&&Se.push([I,y]);for(let y=0;y<Ut;y++)for(let I=0;I<Ot;I++)jt[y*Ot+I]=Se.every(([H,B])=>oe(I+H,y+B))?1:0;K.free=(y,I)=>{let H=Math.floor((y-ht)/vt),B=Math.floor((I-dt)/vt);return H>=0&&B>=0&&H<Ot&&B<Ut&&!!jt[B*Ot+H]}}for(let ht of[K.group,K.room,K.cast])ht.traverse(dt=>{dt.matrixAutoUpdate||dt.updateMatrix()});if(j[_]=K,Ae(K),_!=="s")for(let ht of j.s?.rooms||[])ht.dirty=Math.max(ht.dirty,1);return lt.dirtyShade=!0,K}let yt={},lt={group:D,room:F,sets:j,Q:M,amt:0,k:0,a:0,dirtyShade:!0,dayK:22,nightK:2.2,load:_=>yt[_]??=nt(_).catch(g=>{throw delete yt[_],g}),has:_=>!!j[_]},zt=new Ve(0,1,0),Mt=new Ve,qt=new me,Le=new me().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Z=new vr(.04,80,w),st=new gr(-Vl,Vl,Vl,-Vl,1,90),gt=()=>Object.values(j),Et=_=>{let g=t.getRenderTarget(),P=t.autoClear;t.autoClear=!0,_(),t.setRenderTarget(g),t.autoClear=P};lt.kIn=()=>Fi(lt.dayK,lt.nightK,e.uNight.value),lt.place=(_,g,P,G,z)=>{lt.k=_,lt.a=z,D.rotation.y=z,D.position.set(g,G,-P).add(Mt.set(-5.0855,0,4.0685).applyAxisAngle(zt,z)),D.updateMatrixWorld(!0),Q.value.setFromMatrix4(qt.makeRotationY(z)),lt.time()},lt.show=_=>{let g=!1;for(let P of gt()){let G=_.includes(P.name);if(G!==P.on&&(g=!0,P.on=P.group.visible=P.room.visible=P.cast.visible=G,!G))for(let z of P.doors)z.open=z.want=0,z.r=99,z.put(0)}return g&&(lt.dirtyShade=!0),g};let ie=[0,0,0,0],ne=new Ve;function Ae(_){let g=_.meta.vs;_.q.uS.value.copy(ne).multiplyScalar(g[0]),_.sky.value.copy(ne),_.q.uL.value.copy(b.value).multiplyScalar(g[1]),_.q.uW.value.fromArray(ie.map((P,G)=>P*g[G+2])),_.mix.children[0].material.uniforms.uS=_.sky,_.mix.children[0].material.uniforms.uL=b,_.mix.children[0].material.uniforms.uW.value=new ye(...ie),_.dirtyLight=!0;for(let P of _.rooms)P.dirty=2}lt.time=()=>{M.uSunD.value.copy(e.uSun.value).applyAxisAngle(zt,-lt.a);let _=M.uSunD.value,g=j.g.meta.suns.map(([q,ut])=>{let xt=Math.cos(ut*ws),C=Math.acos(Zn(_.x*-Math.cos(q*ws)*xt+_.y*Math.sin(ut*ws)+_.z*-Math.sin(q*ws)*xt,-1,1))/ws;return Math.exp(-((C/24)**2))}),P=Math.max(1,g[0]+g[1]+g[2]+g[3]);lt.dayK=22*(1+.38*Zn(1-g[0]-g[1]-g[2]-.75*g[3],0,1));let G=e.uNight.value,z=Mt.copy(e.uAmbS.value).multiplyScalar(.6).addScaledVector(e.uHor.value,.25).addScaledVector(e.uHaze.value,.2),et=z.x*.3+z.y*.5+z.z*.2,ct=lt.kIn(),k=Zn(1-G,0,1);ne.set(Fi(z.x,et,.68),Fi(z.y,et,.68),Fi(z.z,et,.68)),b.value.set(1,Fi(.95,.82,G),Fi(.88,.63,G)),M.uB.value.copy(e.uSunC.value).multiplyScalar(1/Math.PI),ie=g.map(q=>q/P),[G*1.35,Math.max(G,3.3*k/ct),Math.max(G,2.5*k/ct),Math.max(G*1.35,2.3*k/ct)].forEach((q,ut)=>{A[ut].value=q,E.value.setComponent(ut,q)}),S.value.x=(A[0].value+A[3].value)/2,[G*1.7,1.5,Math.max(G*1.7,1.1),Math.max(G*1.7,1.5)].forEach((q,ut)=>{T[ut].value=q});for(let q of gt())Ae(q);lt.dirtyShade=!0};let ce=_=>{_.dirtyLight=!1,Et(()=>{t.setRenderTarget(_.LM),t.render(_.mix,J)})},De=()=>{let _=null,g=1e9;for(let P of gt())for(let G of P.rooms)if(G.dirty){let z=(P.on?0:200)+(G.dirty===1?50:0)+G.box.distanceToPoint(M.uCam.value);z<g&&(g=z,_=G)}return _};function Ee(_){let g=_.X,P=M.uK.value,G=M.uKr.value,z=M.uCam.value.clone(),et=M.uSunI.value.clone(),ct=gt().map(k=>[k,k.room.visible]);g.dirtyLight&&ce(g);for(let[k]of ct)k.room.visible=k===g||k.name==="s"||g.name==="s"&&_.name==={b:"low",g:"mid",u:"high",r:"top"}[k.name],k.room.visible&&k.dirtyLight&&ce(k),k.room.visible&&k.name!=="s"&&k.only("room",k.see(_.c.x,-_.c.z,0,Math.PI,k===g?g.rooms.indexOf(_):k.hall));g.on||M.uSunI.value.set(0,0,0),M.uK.value=lt.kIn(),M.uKr.value=1,at.value=Fi(2.6,1,e.uNight.value),Z.position.copy(_.c),M.uCam.value.copy(_.c),R??=L(),Z.renderTarget=R,Et(()=>Z.update(t,F)),M.uK.value=P,M.uKr.value=G,M.uCam.value.copy(z),M.uSunI.value.copy(et);for(let[k,q]of ct)k.room.visible=q;[_.target,R]=[R,_.target],_.q.uR.value=_.target.texture,_.dirty=g.on||!(et.x>0)?0:1}lt.work=()=>{if(!lt.k)return!1;let _=!1;M.uK.value=Fi(2.3,lt.kIn(),lt.amt),M.uKr.value=M.uK.value/lt.kIn(),M.uSunI.value.copy(e.uSunC.value).multiplyScalar((e.uSunC.value.x>.002?1:0)*Fi(1,1.9,lt.amt)/Math.PI),i.sun.shadow.map&&(M.uFa.value=i.sun.shadow.map.depthTexture,M.uFaM.value.copy(i.sun.shadow.matrix).multiply(D.matrixWorld));for(let g of gt())g.on&&g.dirtyLight&&(ce(g),_=!0);if(lt.dirtyShade){lt.dirtyShade=!1;let g=M.uSunD.value;Fu[1]=j.r?.on?4.4:1.55,st.position.set(...Fu).addScaledVector(g,60),st.up.set(0,1,0),Math.abs(g.y)>.98&&st.up.set(0,0,1),st.lookAt(...Fu),st.updateMatrixWorld(),M.uShM.value.copy(Le).multiply(st.projectionMatrix).multiply(st.matrixWorldInverse),(e.uSunC.value.x>.002||!lt.shade)&&Et(()=>{t.setRenderTarget(u),t.render(N,st)}),lt.shade=_=!0}else if(i.sun.shadow.map||e.uSunC.value.x<=.002){let g=De();g&&!g.X.on&&g.dirty===1&&(g=null),g&&(Ee(g),_=!0)}return _||gt().some(g=>g.rooms.some(P=>P.dirty===2||P.dirty&&g.on))};let Be=_=>_<-.2?"b":_<3.1?"g":_<6.3?"u":"r",Ie=new _n(16,16,{type:Pn,samples:n?0:4}),Re=new cn,O=new me,Nn=new me,Ne=new Li;Re.matrixWorldAutoUpdate=!1,Re.layers.enable(1),F.matrixAutoUpdate=!1,M.uMir.value=Ie.texture,lt.mirror=(_,g,P)=>{for(let xe of $)xe.on.value=0;if(!lt.k||!D.visible)return;let G=M.uCam.value;Re.matrixWorld.copy(D.matrixWorld).invert().multiply(_.matrixWorld),Re.matrixWorldInverse.copy(Re.matrixWorld).invert(),Re.projectionMatrix.copy(_.projectionMatrix),Ne.setFromProjectionMatrix(qt.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse));let z=Re.matrixWorld.elements,et=Re.projectionMatrix.elements,ct=Math.atan2(z[10],-z[8]),k=Math.asin(Zn(-z[9],-1,1)),q=.04;for(let[xe,bn]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let kn=[0,2].map(Qn=>xe/et[0]*z[Qn]+bn/et[5]*z[4+Qn]-z[8+Qn]),Hn=Math.atan2(-kn[1],kn[0])-ct;q=Math.max(q,Math.abs(Math.atan2(Math.sin(Hn),Math.cos(Hn)))+.04)}Math.abs(k)+Math.atan(1/et[5])>1.3&&(q=Math.PI);let ut=Be(G.y);for(let xe of gt())xe.on&&xe.name!=="s"&&xe.only("group",xe.seen=xe.see(G.x,-G.z,ct,q,xe.name===ut?void 0:xe.hall));let xt=null,C=1e9;for(let xe of $){if(!xe.X.on||xe.X.seen&&!xe.X.seen[xe.X.rooms.indexOf(xe.room)]||Mt.copy(G).sub(xe.c).dot(xe.n)<.03||!Ne.intersectsBox(xe.b))continue;let bn=G.distanceTo(xe.c),kn=xe.room.box.distanceToPoint(G);bn<7&&kn<1.1&&bn+40*kn<C&&(C=bn+40*kn,xt=xe)}if(!xt)return;let{n:W,c:tt}=xt,K=2*tt.dot(W),rt=Re.projectionMatrix.elements,pt=new Wn().setFromNormalAndCoplanarPoint(Mt.copy(W).negate(),tt).applyMatrix4(Re.matrixWorldInverse),Ft=new ye(...pt.normal,pt.constant),ot=new ye((Math.sign(Ft.x)+rt[8])/rt[0],(Math.sign(Ft.y)+rt[9])/rt[5],-1,(1+rt[10])/rt[14]);Ft.multiplyScalar(2/Ft.dot(ot)),rt[2]=Ft.x,rt[6]=Ft.y,rt[10]=Ft.z+1,rt[14]=Ft.w,Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),O.set(1-2*W.x*W.x,-2*W.x*W.y,-2*W.x*W.z,K*W.x,-2*W.x*W.y,1-2*W.y*W.y,-2*W.y*W.z,K*W.y,-2*W.x*W.z,-2*W.y*W.z,1-2*W.z*W.z,K*W.z,0,0,0,1);let Vt=n?.5:1,Lt=Math.max(16,Math.round(g*Vt)),bt=Math.max(16,Math.round(P*Vt));(Ie.width!==Lt||Ie.height!==bt)&&Ie.setSize(Lt,bt),M.uRes.value.set(g,P);let se=G.clone(),ke=Q.value.clone(),vn=at.value;G.applyMatrix4(O),Q.value.multiply(new Kt().setFromMatrix4(O)),at.value=1,wt.value=2,F.matrix.copy(O),F.matrixWorldNeedsUpdate=!0;for(let xe of gt())if(xe.on&&xe.name!=="s"){let bn=xt.b.getSize(new Ve).multiplyScalar(.5),kn=xt.X.rooms.indexOf(xt.room),Hn=[-1,0,1].map(Qn=>xe.see(tt.x+W.x*.03+Qn*bn.x*(1-Math.abs(W.x)),-tt.z-W.z*.03+Qn*bn.z*(1-Math.abs(W.z)),0,Math.PI,xe===xt.X?kn:xe.hall));xe.only("room",Hn[0]&&Hn[0].map((Qn,ti)=>Hn.some(Rr=>Rr[ti])))}xt.mesh.visible=!1,M.uMir.value=null,Et(()=>{t.setRenderTarget(Ie),t.render(F,Re)}),M.uMir.value=Ie.texture,xt.mesh.visible=!0,F.matrix.copy(Nn),F.matrixWorldNeedsUpdate=!0,G.copy(se),Q.value.copy(ke),at.value=vn,wt.value=1,xt.on.value=1};let ze=(_,g,P)=>g>7.7&&g<9.96&&P>(_==="r"?4.98:5.267),St=(_,g)=>g>Jn?Math.hypot(_-ji,g-Jn)>.25&&g<7.705&&_>7.94&&_<9.76:_>7.94&&_<8.6||_>9.08&&_<9.76,qe=(_,g,P)=>{if(_>7.7&&_<9.96&&St(_,g))for(let G=0;G<3;G++){if(g<=Wl[G][3])continue;let z=Bu(G,_,g);if(Math.abs(z-P)<.45)return z}return NaN};lt.foot=(_,g,P)=>{let G=qe(_,g,P);if(G===G)return j[P<0?"b":P<3.2?"u":"r"]||Math.abs(P-.012)<.1||Math.abs(P-3.212)<.1?G:NaN;for(let z in Uu){let et=Uu[z],ct=_<0||_>10.17||g<0||z==="r"&&(_<4.2||g<3.51);if(Math.abs(P-et)<.45&&j[z]?.free(_,g)&&!(z!=="b"&&ze(z,_,g)))return ct?z==="b"?-2.92:et:et+(z==="r"?.015:.012)}return NaN},lt.stairs=(_,g,P)=>{let G=qe(_,g,P);return G===G},lt.guide=(_,g,P,G,z)=>{let et=Math.hypot(G,z);if(!(et>0)||qe(_,g,P)!==qe(_,g,P))return null;let ct=0,k=_<ji?1:-1,q=_<ji?8.27-_:9.42-_,ut=1,xt=0;if(g>Jn){let pt=Math.hypot(_-ji,g-Jn),Ft=(_-ji)/pt,ot=(g-Jn)/pt;ct=ot,k=-Ft,ut=Ft,xt=ot,q=.58-pt}let C=(G*ct+z*k)/et;if(Math.abs(C)<.3)return null;let W=C<0?-1:1,tt=ct*W*et+ut*Zn(q*.8,-.35*et,.35*et),K=k*W*et+xt*Zn(q*.8,-.35*et,.35*et),rt=et/Math.hypot(tt,K);return{a:tt*rt,b:K*rt,x:ct*W,y:k*W}};let Wt=(_,g)=>({at:[_,g],along:1,wide:.5}),ee={b:[Wt(8.27,5.24)],g:[Wt(8.27,5.24),Wt(9.42,5.24)],u:[Wt(8.27,4.96),Wt(9.42,5.24)],r:[Wt(9.42,4.96)]};lt.gate=(_,g,P,G,z)=>{let et=j[_],ct=Math.hypot(G,z);if(!et)return[G,z];for(let k of[...et.doors,...et.gates,...ee[_]]){let q=k.along,ut=(q?P:g)-k.at[q],xt=(q?g:P)-k.at[1-q],C=q?z:G,W=Math.abs(ut);if(W>1.25||Math.abs(xt)>k.wide||Math.abs(C)<.5*ct||ut*C>0&&W>.25)continue;let tt=Fi(q?G:z,Zn(-xt/Math.max(W-.3,.12)*Math.abs(C),-ct,ct),Zn((1.25-W)*2,0,1));return q?[tt,C]:[C,tt]}return[G,z]},lt.where=(_,g,P)=>{let G=Be(P),z=j[G],et=z?z.at(_,g,.35):-1;return et<0?null:`${G}.${z.rooms[et].name}`},lt.update=(_,g,P,G,z,et)=>{M.uCam.value.copy(g);let ct=z>6.3&&z<8.7,k=z>-2.8&&z<=6.3,q=z>0&&z<3.1,ut=q&&P>5&&G<3.5,xt=ct?P>4.22&&P<10.1&&G>3.53&&G<8.06:k&&P>.1&&P<10.05&&G>.1&&G<8&&!ut,C=ct?P>-1.8&&P<11.8&&G>-1.6&&G<8.2:k&&(P>-1.8&&P<=.1||z>3.1&&(P>=10.05&&P<11.8&&G<5||G<=.1&&P>4.5&&P<11.8)),W=xt?1:C?.45:ut&&G>=1.5?.3:0,tt=!1;lt.settled=!1,Math.abs(lt.amt-W)>.002?(lt.amt=_>0?W+(lt.amt-W)*Math.exp(-_*3.2):W,tt=!0):lt.amt=W;for(let K of gt())if(K.on)for(let rt of K.doors){let pt=Math.hypot(P-rt.at[0],G-rt.at[1]),Ft=z-Uu[K.name],ot=Ft>.5&&Ft<2.6,Vt=et&&_>0&&rt.r-pt<.5?(rt.r-pt)/_:0;rt.r=pt,ot&&(pt<rt.near||pt<rt.far-.1&&Vt>.8)?rt.want=1:(!ot||pt>rt.far)&&(rt.want=0),rt.open!==rt.want&&(rt.open=_>0?Zn(rt.open+Math.sign(rt.want-rt.open)*_/rt.T,0,1):rt.want,rt.put(rt.open*rt.open*(3-2*rt.open)),lt.dirtyShade=!0,tt=!0,rt.open===rt.want&&rt.turn&&(lt.settled=!0))}return tt};for(let _ of i.first||[])lt.load(_).catch(()=>{});return await Promise.all([lt.load("g"),lt.load("s")]),lt}var d_=1.6,Xl=180/Math.PI,ku={b:-2.888,g:.012,u:3.212,r:6.415},p_={1:[[20.8,.7,[10,4.6,2.3]],[16.4,1,[10,4.4,1.9]],[12.7,1.5,[9.6,3.6,1.4]]],2:[[20.4,-.4,[10,4.6,2.3]],[16,.5,[10,4.2,1.9]],[12.7,1.4,[9.6,3.6,1.4]]],3:[[21.4,-7.4,[12,2.4,2.2]],[18,-4.7,[10.8,3.4,2]],[14.6,-1.2,[9.8,3.8,1.6]],[12.3,.9,[9.5,3.6,1.4]]]},Qi=-20,Hu={v:.9,hold:.8},On={v:.9},Sr={v:.9,hold:.5},ql={g:[[10.6,1.95,[9.4,4.4,1.35]],[9.45,2.75,[9.3,6.5,1.3]],[9.38,3.47,[9,7.5,1.3]],[9.2,4.3,[6.4,4.9,1.25]],[7.6,4.5,[3,4.5,1.25]],[5.04,4.58,[.5,3.9,1.1]],[4.2,4.4,[1.9,1.9,.75],Sr],[3.3,4.45,[.2,4.7,1.2]],[2.6,4.5,[3.4,6.8,.95]],[1.4,4.6,[3.1,7,.95],On],[.85,5.2,[.2,9,1.2]],[.6,6,[-4,6.6,1.25]],[.18,6.09,[-8,5.6,1.25]],[-.75,6,[Qi,3,1.2],Hu],[-.85,4.2,[Qi,-4,1.2],On],[-.8,2.9,[-9,-8,1.1],On],[-.35,2.2,[1,-4,1.1]],[.18,2.18,[4.8,1.6,1]],[.75,2.5,[4.8,2.2,.95]],[1.05,3.6,[4.9,2.6,.95]],[1.6,4.3,[4.6,3,1]],[3.2,4.4,[5.5,4.55,1.2]],[5.04,4.58,[8.5,4.7,1.2]],[6.7,4.7,[9,6.4,1.2]],[7.1,5.2,[6.8,7.4,1]],[7.02,6.25,[5.2,7.1,.95],Sr],[7.12,5.2,[6.9,7.4,1]],[7.7,4.6,[9.4,5.5,1.1]],[9,4.6,[9.6,7,.6]],[9.42,5.15,0]],b:[[8.25,4.75,[7.9,3.2,1.2]],[7.95,4.1,[4.5,4.3,1.2]],[7.2,4.05,[5.2,5.6,1]],[6.4,4.3,[6.1,7.2,.95]],[5.1,4.5,[6.2,7,.95],On],[4.3,4.5,[3,7.2,.75]],[2.9,4.5,[2.5,7.4,.75],On],[1.5,4.45,[.2,5.4,1.1]],[.75,5.2,[-.5,8,1.2]],[.6,5.95,[-5,6.2,1.2]],[.18,6.03,[-8,5.6,1.1]],[-.9,6,[Qi,4,.4],Hu],[-1,4.2,[Qi,-4,.4],On],[-.9,2.9,[-8,-8,.8],On],[-.4,2.2,[1,-4,1.1]],[.18,2.16,[2.4,1.2,.8]],[.45,2.2,[2.3,1.2,.7],Sr],[.7,2.36,[2.2,1.3,.7]],[.93,2.8,[2,.9,.8],On],[.95,3.45,[2,.8,.9]],[1.05,4.25,[4.5,4,1.1]],[2.9,4.5,[4,2.6,1]],[3.75,4.1,[4.1,1.7,.95]],[3.78,3.1,[4.4,1.5,.95],Sr],[3.95,4.15,[5.5,3.5,1.1]],[5.6,4.15,[6.3,2.4,1]],[6.24,3.6,[6.7,.9,.95],On],[6.7,4.05,[8.5,4,1.1]],[7.52,4,[9.6,4.4,1]],[8.6,4.15,[10,4.3,1.1]],[9.2,4,[9.4,1.8,1]],[9.33,3.3,[8.7,.8,.9],Sr],[8.95,4.35,[8,4.9,1.1]],[8.27,5,0]],u:[[9.35,4.75,[8.6,3.4,1.1]],[8.7,4.3,[5.5,4.2,1.2]],[7.5,4.25,[6.9,6.4,1.1]],[7.05,4.65,[6.7,7.2,1.05],On],[6.6,4.1,[4,4.1,1.2]],[4.7,4,[3.9,5.6,1.1]],[4,4.2,[4,6.6,1.1]],[4.12,4.9,[4.5,7.2,1]],[4.15,6.2,[5.3,6.9,.95]],[4.68,6.45,[5.6,6.95,.95],Sr],[4.15,6.3,[2.2,7.2,.75]],[3.85,5.3,[2,7.4,.8]],[2.4,5.2,[1.7,7.4,.9],On],[1.62,5.34,[-.5,6.6,1.1]],[1.3,5.6,[-1.5,6.8,1.15]],[1.12,5.95,[-4,6.6,1.2]],[.6,6.3,[-6,6.2,1.25]],[.18,6.31,[-8,5.8,1.25]],[-.75,6.25,[Qi,2,1.2],Hu],[-.85,4.2,[Qi,-5,1.2],On],[-.8,2.9,[-9,-9,1.1],On],[-.35,2.22,[1,-4,1.1]],[.18,2.2,[2.4,2,.8]],[.55,1.9,[2.2,2.2,.75]],[.55,1.02,[2.1,2.4,.7]],[1.2,.98,[2,2.8,.75]],[2.95,.95,[2,3.1,.8]],[3.22,1.4,[3.9,2.5,1]],[3.25,2.05,[4.7,2.5,1],On],[3.25,2.9,[3,5,1.2]],[3.27,3.55,[4.2,5,1.2]],[3.6,4.05,[7,4.1,1.2]],[6,4.1,[7.6,3,1]],[7,3.75,[8,1.6,.8]],[7.1,2.7,[8.9,1.5,.75],Sr],[7.12,2.5,[8,.2,1.1]],[7.1,2.6,[6.3,1.5,.8]],[7.07,3.4,[7.1,1.5,.9]],[7.3,4.1,[9.4,4.4,1.2]],[8,4.4,[8.3,6,1.3]],[8.27,4.8,0]],r:[[9.35,4.6,[8.4,3.6,1.1]],[8.5,4.2,[5.5,4.6,1.1]],[7.56,4.2,[5.2,5.2,.9]],[7.05,4.2,[5.3,5.5,.8],{v:.9,hold:.9}],[7.15,5.1,[6.8,7.4,1]],[7.08,6.3,[6.2,7.4,1]],[6.95,6.85,[4.4,7.3,1],Sr],[7.1,6.2,[5,6,1]],[7.12,5.2,[6,3.6,1]],[7.2,4.2,[9.4,3.9,1.2]],[8.6,4.2,[9.3,3,1.2]],[9.3,4.15,[9.3,1,1.2]],[9.33,3.55,[9,.5,.9]],[9.25,2.7,[7,1,.7]],[8.2,2.5,[5.5,1.4,.8]],[6,2.6,[2,2.6,.9]],[3.6,3.2,[1.3,5.8,.6]],[2,3.9,[-1,5.6,.8]],[.4,4,[Qi,12,1.2]],[-1.1,4,[Qi,7,1.2],{v:.9}],[-1.1,4,[Qi,-3.5,1.2],{w:9,hold:1.5}]]},Sd=[["g","1\u2011\u0439 \u044D\u0442\u0430\u0436"],["b","\u041D\u0438\u0436\u043D\u0438\u0439"],["u","2\u2011\u0439 \u044D\u0442\u0430\u0436"],["r","\u041A\u0440\u044B\u0448\u0430"]];function Yl(i,t){let[e,n,,r]=Wl[i],s=[];for(let o=r;o<Jn;o+=.1)s.push([8.27,o]);for(let o=0;o<=14;o++)s.push([ji-.58*Math.cos(Math.PI*o/14),Jn+.58*Math.sin(Math.PI*o/14)]);for(let o=Jn-.1;o>r;o-=.1)s.push([9.43,o]);let a=s.map(([o,l])=>({u:o,v:l,z:Math.min(n,Math.max(e,Bu(i,o,l))),look:0,v_:1.15,w_:75,hold:0}));return t?a:a.reverse()}var m_=(i,t)=>{for(let e=0;e<3;e++){let n=i.length,r=new Float64Array(n),s=o=>i[o<0?0:o>=n?n-1:o],a=0;for(let o=-t;o<=t;o++)a+=s(o);for(let o=0;o<n;o++)r[o]=a/(2*t+1),a+=s(o+t+1)-s(o-t);i=r}return i},bd=i=>((i+180)%360+360)%360-180,$l=60;function wd(i,t){let e=[],n={},r=(u,M,A)=>{n[u]??=e.length;for(let[T,E,b,d={}]of M)e.push({u:T,v:E,look:b,z:ku[u],floor:ku[u],yard:A||u==="g"&&T>5.2&&E<3.3,v_:d.v||(A?1.7:1.25),w_:d.w||48,hold:d.hold||0})};r("g",p_[i],!0),r("g",ql.g),e.push(...Yl(0,!1)),r("b",ql.b),e.push(...Yl(0,!0),...[[9.35,4.75],[8.85,4.5],[8.35,4.75]].map(([u,M])=>({u,v:M,look:0,z:ku.g,v_:1.15,w_:75,hold:0})),...Yl(1,!0)),r("u",ql.u),e.push(...Yl(2,!0)),r("r",ql.r);for(let u of e)u.yard&&(u.z=t(u.u,u.v)+.05);let s=[],a=e.map(()=>0);e.forEach((u,M)=>{a[M]=s.length;let A=e[M+1];if(!A){s.push({u:u.u,v:u.v,z:u.z,a:u,b:u,s:0});return}let T=Math.max(12,Math.ceil(Math.hypot(A.u-u.u,A.v-u.v)/.03));for(let E=0;E<T;E++){let b=E/T,d=u.u+(A.u-u.u)*b,S=u.v+(A.v-u.v)*b;s.push({u:d,v:S,z:u.yard&&A.yard?t(d,S)+.05:u.z+(A.z-u.z)*b,a:u,b:A,s:b})}});let o=0;s.forEach((u,M)=>{M&&(o+=Math.hypot(u.u-s[M-1].u,u.v-s[M-1].v)),u.way=o});let l=u=>{let M=s[u],A=u;for(;A<s.length-1&&s[A].way-M.way<1.1;)A++;let T=s[A];return[Math.atan2(T.u-M.u,T.v-M.v)*Xl,Math.atan2(T.z-M.z,1.1)*Xl*.45-3]},c=(u,M)=>{if(!u.look)return l(M);let A=s[M],[T,E,b]=u.look;return[Math.atan2(T-A.u,E-A.v)*Xl,Math.min(4,Math.max(-8,Math.atan2(u.floor+b-A.z-d_,Math.hypot(T-A.u,E-A.v))*Xl*.55))]};s.forEach((u,M)=>{let A=c(u.a,M),T=c(u.b,M),E=u.s*u.s*(3-2*u.s),b=A[0]+bd(T[0]-A[0])*E,d=M?s[M-1].yaw:b;u.yaw=d+bd(b-d),u.pitch=A[1]+(T[1]-A[1])*E});let h=1,f=[{...s[0],t:0}];s.forEach((u,M)=>{if(M){let A=s[M-1];h+=Math.max((u.way-A.way)/A.b.v_,Math.abs(u.yaw-A.yaw)/A.b.w_,Math.abs(u.pitch-A.pitch)/30)}u.t=h,f.push({...u,t:h}),u.s===0&&u.a.hold&&(h+=u.a.hold,f.push({...u,t:h}))}),h+=1,f.push({...s.at(-1),t:h});let p=Math.ceil(h*$l)+1,v=["u","v","z","yaw","pitch"],x=v.map(()=>new Float64Array(p));for(let u=0,M=0;u<p;u++){for(;M<f.length-2&&f[M+1].t<u/$l;)M++;let A=f[M],T=f[M+1],E=Math.min(1,Math.max(0,(u/$l-A.t)/Math.max(1e-6,T.t-A.t)));v.forEach((b,d)=>{x[d][u]=A[b]+(T[b]-A[b])*E})}let w=x.map((u,M)=>m_(u,M<3?20:30)),m=Sd.map(([u])=>s[a[n[u]]].t);return{k:i,T:h,door:s[a[e.findIndex(u=>u.v>3.4)]].t-1.6,stops:e.map((u,M)=>({...u,t:s[a[M]].t})),legs:Sd.map(([u,M],A)=>({n:u,name:M,from:A?m[A]:0,to:m[A+1]??h})),at(u){let M=Math.min(p-1.001,Math.max(0,u*$l)),A=Math.floor(M),T=M-A;return Object.fromEntries(v.map((E,b)=>[E,w[b][A]+(w[b][A+1]-w[b][A])*T]))}}}function Ed(i,t){let e=new Audio,n={on:!0,barred:!1,lost:!1,a:e},r=!1,s=!1,a=0,o=0,l=!1,c=!1;e.volume=.5;let h=e.volume!==.5;e.volume=0;try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}let f=()=>r&&n.on&&!n.lost,p=()=>{e.src||(e.src=i()),e.play().then(()=>{n.barred&&(n.barred=!1,t())},m=>{m.name==="NotAllowedError"&&f()&&(n.barred=!0,t())})},v=()=>{e.paused||(c=!0,e.pause())},x=async()=>{if(l){n.lost=!0,t();return}l=!0;try{let m=await fetch(e.src);if(!m.ok)throw new Error(m.status);e.src=URL.createObjectURL(new Blob([await m.arrayBuffer()],{type:"audio/mpeg"})),f()&&p()}catch{n.lost=!0,t()}},w=()=>{if(!e.readyState||Math.abs(e.currentTime-o)<.1)return;let m=e.seekable;l||m.length&&m.end(m.length-1)>=o?e.currentTime=o:o&&x()};return e.onloadedmetadata=w,e.onerror=()=>{e.currentTime&&(o=e.currentTime),x()},e.onwaiting=()=>{a=0,e.volume=0},e.onpause=()=>{if(c){c=!1;return}f()&&!e.ended&&!e.error&&(n.on=!1,t())},n.at=m=>{o=m,w(),e.paused&&f()&&!n.barred&&p()},n.play=(m,u,M,A)=>{s=u,e.loop!==A&&(e.loop=A),m!==r&&(r=m,f()&&e.paused&&p()),!f()&&(M||h)&&(a=0,e.volume=0,v())},n.toggle=m=>{n.on=n.barred||!n.on,n.barred=!1,f()?(n.at(m),p()):h&&v(),t()},n.step=m=>{let u=f()&&!s?1:0;a!==u&&(!u||!e.paused&&!e.seeking&&e.readyState>2)&&(a=u?Math.min(1,a+m/1.2):Math.max(0,a-m/(s?.15:.8)),e.volume=a*a),!a&&!f()&&v()},n.ahead=async(m,u)=>{let M=performance.now(),A=()=>{let T=e.buffered,E=T.length?T.end(T.length-1):0;return E&&(E-e.currentTime>=m||E>=e.duration-1)};for(;f()&&!n.barred&&!l&&!A()&&performance.now()-M<u;)await new Promise(T=>setTimeout(T,50))},n}var Gt=i=>document.getElementById(i),zn=Y,Qe=Math.PI/180,ve=(i,t,e)=>Math.min(e,Math.max(t,i)),Bn=(i,t,e)=>i+(t-i)*e,Od=matchMedia("(prefers-reduced-motion: reduce)").matches,g_=matchMedia("(pointer: coarse)").matches,Sn=g_||(navigator.deviceMemory||8)<4,tc=globalThis.PACKED,eh=globalThis.SIZES||{},Yu="data/scene.bin.gz"in eh,Bd=globalThis.VERSION?"?v="+globalThis.VERSION:"",Td=0,v_=Object.values(eh).reduce((i,t)=>i+t,0)||1,Gu=i=>{Td+=i;let t=Math.min(100,Math.round(Td/v_*100));Gt("bar").style.width=t+"%",Gt("pct").textContent=t+" %"},cc=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e},nh=i=>{let t=new Uint8Array(i.reduce((n,r)=>n+r.length,0)),e=0;for(let n of i)t.set(n,e),e+=n.length;return t};async function ec(i){if(tc){let r=cc(tc(i));return Gu(eh[i]||r.length),await new Promise(s=>setTimeout(s)),r}let t=await fetch(i+Bd);if(!t.ok)throw new Error(i+" "+t.status);if(!t.body){let r=new Uint8Array(await t.arrayBuffer());return Gu(r.length),r}let e=t.body.getReader(),n=[];for(;;){let{done:r,value:s}=await e.read();if(r)return nh(n);n.push(s),Gu(s.length)}}var zd=4;async function kd(i){let t=await ec("tex/"+i),e=new Image,n=URL.createObjectURL(new Blob([t],{type:i.endsWith("webp")?"image/webp":"image/jpeg"}));return await new Promise((r,s)=>{e.onload=r,e.onerror=()=>s(new Error(i)),e.src=n}),URL.revokeObjectURL(n),e}async function Oi(i,t=!0,e=!0){let n=new un(await kd(i));return n.colorSpace=t?xn:Fn,n.anisotropy=zd,e&&(n.wrapS=n.wrapT=or),n.needsUpdate=!0,n}var on=Object.fromEntries(["uSun","uZen","uHor","uHaze","uGlow","uSunC","uAmbS","uAmbG"].map(i=>[i,{value:new zn}]));Object.assign(on,{uVis:{value:27e3},uTime:{value:0},uNight:{value:0},uGrow:{value:0},uTrees:{value:1},uDet:{value:null}});var nc=`uniform vec3 uSun,uZen,uHor,uHaze,uGlow; uniform float uVis;
vec3 skyCol(vec3 d){ float h=max(d.y,0.), mu=max(dot(d,uSun),0.); vec3 c=mix(uHor,uZen,1.-exp(-h*3.2)); c=mix(c,uHaze,.72*exp(-h*12.)); return c+uGlow*(.26*pow(mu,5.)*exp(-h*4.)+.55*pow(mu,30.)*exp(-h*1.6)); }
vec3 air(vec3 c,vec3 w){ vec3 v=w-cameraPosition; float l=length(v); vec3 d=v/l; d.y=abs(d.y)*.25+.004; return mix(c,skyCol(normalize(d)),1.-exp(-l/uVis)); }`,x_=`{ vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
 q=instanceMatrix*q;
#endif
 vW=(modelMatrix*q).xyz; }`,__=`varying vec3 vH,vHn; float porch(vec3 p,vec3 n){ if(uNight<.01) return -1.;
 if(p.y>6.36){ if(p.y>8.62||p.x>4.2&&p.x<10.16&&p.z<-3.51) return -1.; float e=0.; for(int i=0;i<4;i++){ if(i<2?p.x>4.2:p.z<-3.51) continue; vec3 l=(i<2?vec3(4.11,8.12,i==0?-5.20:-6.285):vec3(i==2?6.80:8.50,8.12,-3.42))-p; float q=dot(l,l); l/=sqrt(q); e+=2.2*max(dot(n,l),0.)*(1.-.6*l.y*l.y)/(q+.2); }
  for(int i=0;i<2;i++){ vec3 l=(i==0?vec3(-1.32,6.66,-7.68):vec3(-1.02,6.60,-7.76))-p; float q=dot(l,l); l/=sqrt(q); e+=.07*max(dot(n,l),0.)/(q+.03)*smoothstep(4.,1.,q); } return e; }
 if(p.x<5.1||p.x>10.4||p.z<-3.5||p.z>.35||p.y>3.19||p.y<-.4) return -1.;
 float e=n.y<-.5?.10:.05; for(int i=0;i<3;i++){ vec3 l=vec3(6.1+1.75*float(i),i==0?2.97:3.15,-1.68)-p; float q=dot(l,l); l/=sqrt(q); float c=max(l.y,0.); e+=3.2*c*c*max(dot(n,l),0.)/max(q,.02); } return e; }
`,Hd={value:new Jt(0,.14)},y_=`#include <opaque_fragment>
 if(uPane.x>0.){ float a=diffuseColor.a, c=saturate(abs(dot(normalize(vViewPosition),normal))), F=uPane.y+(1.-uPane.y)*pow(1.-c,5.), A=a+(1.-a)*F; gl_FragColor=mix(gl_FragColor,vec4((totalDiffuse*a+getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*F+reflectedLight.directSpecular)/A,A),uPane.x); }`,M_=0;function We(i,t={}){let e="p"+M_++;return i.onBeforeCompile=n=>{Object.assign(n.uniforms,on,t.u||{}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+(t.porch?`varying vec3 vH,vHn;
`:"")+(t.vp||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.porch===2?`vH=(instanceMatrix*vec4(position,1.)).xyz; vHn=mat3(instanceMatrix)*normal;
`:t.porch?`vH=position; vHn=normal;
`:"")+(t.vb||"")).replace("#include <fog_vertex>",x_+(t.v||""));let r=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uNight;
`+nc+(t.porch?__:"")+(t.fp||"")).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=air(gl_FragColor.rgb,vW);`).replace("#include <fog_fragment>","");t.map&&(r=r.replace("#include <map_fragment>",t.map)),t.rough&&(r=r.replace("#include <roughnessmap_fragment>",t.rough)),t.em&&(r=r.replace("#include <emissivemap_fragment>",t.em)),t.sky&&(r=r.replace("#include <lights_fragment_maps>",t.sky)),t.ao&&(r=r.replace("#include <aomap_fragment>",t.ao)),t.out&&(r=r.replace("#include <opaque_fragment>",t.out)),t.leaf&&(r=r.replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb;").replace("#include <normal_fragment_begin>",le.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))),n.fragmentShader=r},i.customProgramCacheKey=()=>e,i}var Ca=[[-14,[.004,.008,.022],[.012,.018,.035],[.014,.019,.034],[.01,.008,.008],[0,0,0],[.02,.028,.05],[.008,.01,.012],2.3,1],[-7,[.014,.03,.085],[.13,.1,.125],[.2,.125,.11],[.28,.11,.04],[0,0,0],[.07,.085,.14],[.028,.03,.036],1.9,1],[-3,[.036,.072,.185],[.36,.24,.22],[.5,.28,.175],[.8,.32,.09],[0,0,0],[.16,.175,.25],[.06,.058,.058],1.5,.9],[0,[.058,.118,.275],[.56,.4,.32],[.78,.45,.245],[1.25,.52,.15],[.55,.22,.075],[.225,.24,.315],[.085,.078,.07],1.3,.55],[4,[.076,.17,.385],[.61,.52,.44],[.87,.62,.39],[1.25,.66,.24],[1.35,.7,.32],[.265,.295,.375],[.11,.1,.08],1.22,.15],[10,[.084,.21,.49],[.56,.61,.64],[.78,.71,.57],[.85,.58,.32],[2.15,1.55,1],[.3,.35,.445],[.14,.13,.095],1.18,0],[24,[.062,.208,.56],[.39,.59,.84],[.62,.755,.85],[.5,.44,.34],[2.75,2.4,1.95],[.325,.4,.52],[.17,.165,.115],1.14,0],[72,[.05,.19,.56],[.33,.57,.87],[.56,.735,.88],[.3,.29,.25],[3.1,2.92,2.62],[.34,.43,.57],[.19,.185,.13],1.12,0]],S_=41.72,b_=41.73,w_=4;function uc(i,t){let e=2*Math.PI/365*(i-1+(t-12)/24),n=229.18*(75e-6+.001868*Math.cos(e)-.032077*Math.sin(e)-.014615*Math.cos(2*e)-.040849*Math.sin(2*e)),r=.006918-.399912*Math.cos(e)+.070257*Math.sin(e)-.006758*Math.cos(2*e)+907e-6*Math.sin(2*e)-.002697*Math.cos(3*e)+.00148*Math.sin(3*e),s=((t*60+n+4*b_-60*w_)/4-180)*Qe,a=S_*Qe,o=Math.sin(a)*Math.sin(r)+Math.cos(a)*Math.cos(r)*Math.cos(s),l=Math.asin(o);return{az:(Math.atan2(Math.sin(s),Math.cos(s)*Math.sin(a)-Math.tan(r)*Math.cos(a))/Qe+180+360)%360,h:l/Qe+(l>-.02?.5*Math.max(0,1-l/.2):0)}}var Gd=2.17,Ha=(i,t)=>new zn(Math.sin(i*Qe)*Math.cos(t*Qe),Math.sin(t*Qe),-Math.cos(i*Qe)*Math.cos(t*Qe)),gn=Gt("view"),Vd=gn.getContext("webgl2",{alpha:!1,antialias:!0,stencil:!1,powerPreference:"high-performance"});if(!Vd)throw Gt("say").textContent="\u042D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0443\u043C\u0435\u0435\u0442 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C 3D. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0432 \u0441\u0432\u0435\u0436\u0435\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 Chrome, Safari, Edge \u0438\u043B\u0438 Firefox.",new Error("no webgl2");var Je=new kl({canvas:gn,context:Vd,antialias:!0});Je.toneMapping=fa;Je.autoClear=!1;Je.shadowMap.enabled=!0;Je.shadowMap.type=Nr;Je.shadowMap.autoUpdate=!1;zd=Math.min(Sn?4:8,Je.capabilities.getMaxAnisotropy());var Vr=new gi,pn=new gi,Xe=new cn(50,1,.1,6e3),zr=new cn(50,1,50,12e4),bi=new ms(16777215,3),Wd=new ps(16777215,8947848,1);pn.add(bi,bi.target,Wd);var Xd=new ps,ic=new ms;Vr.add(Xd,ic,ic.target);bi.castShadow=!0;bi.shadow.mapSize.setScalar(Sn?2048:4096);Object.assign(bi.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:400});bi.shadow.bias=Sn?-24e-5:-12e-5;bi.shadow.normalBias=Sn?.09:.045;var Ps=new Pe(new aa(1,32,24),new hn({side:yn,depthWrite:!1,depthTest:!1,uniforms:{...on,uCloud:{value:1},uBelt:{value:0}},defines:{OCT:Sn?4:5},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 uSunC,uAmbS,uAmbG; uniform float uTime,uCloud,uBelt; ${nc}
  float hs(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<OCT;i++){ s+=a*ns(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
  void main(){ vec3 d=normalize(vD); vec3 c=skyCol(d); float mu=dot(d,uSun);
   if(d.y<0.) c=mix(c,uAmbG*2.2,smoothstep(0.,-.08,d.y));
   if(uBelt>1.5){ float a=atan(d.x,d.z), e=.045+.030*sin(a*3.+1.)+.016*sin(a*9.)+.011*sin(a*23.+2.)+.007*sin(a*61.); c=mix(c,(uAmbS+uSunC*.07)*vec3(.10,.16,.075)*(.65+.7*ns(vec2(a*26.,d.y*30.))),smoothstep(e+.006,e-.006,d.y)); }          /* window glass: trees below, sky above */
   else if(uBelt>0.){ vec3 g=(uAmbS*.5+uSunC*max(uSun.y,0.)*.16)*vec3(.46,.455,.44); c=mix(c,g,smoothstep(0.,-.08,d.y)); }
   if(uBelt>1.5); else if(uBelt>0.) c=mix(c,(uAmbS+uSunC*.07)*vec3(.12,.19,.10),smoothstep(-.10,-.04,d.y)*smoothstep(.20,.06,d.y+.02*sin(atan(d.x,d.z)*7.)));
   else if(uCloud>0.){ vec2 p=d.xz/(d.y+.10); float n=fb(p*.85+vec2(7.3,2.1)+uTime*.0012), m=fb(p*2.6-vec2(3.1,8.2)); float k=smoothstep(.54,.80,n+.16*(m-.5))*smoothstep(.015,.14,d.y)*(1.-.45*smoothstep(.5,1.,d.y));
     float lit=.55+.45*smoothstep(.75,.45,n); vec3 cc=uAmbS*1.55+uSunC*(.17+.55*pow(max(mu,0.),9.))*lit; c=mix(c,cc,k*.78*uCloud); c+=uGlow*.10*k*pow(max(mu,0.),4.); }
   c+=uSunC/max(uSunC.r,.001)*vec3(3.,2.7,2.4)*step(.01,uSunC.r)*smoothstep(.999955,.999972,mu)*step(-.004,d.y);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));Ps.frustumCulled=!1;Ps.renderOrder=-10;Vr.add(Ps);var $u,Ke,Mn,te={view:"overview",house:2,floor:3,trees:0,day:172,hour:16,names:!0,edge:!0},mn=i=>{let t=Mn[i],e=t.s.reduce((o,l)=>o*l,1),n={f4:Float32Array,u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array,u4:Uint32Array}[t.t],r=new n($u.buffer,$u.byteOffset+t.o,e);if(!t.sc)return r;let s=t.sc.length,a=new Float32Array(e);for(let o=0;o<e;o++)a[o]=t.lo[o%s]+r[o]*t.sc[o%s];return a};function Ia(i,t=!0){let e=new Ze,n=mn(i+".p"),r=(s,a,o,l)=>e.setAttribute(s,new he(a,o,l));if(r("position",n,3),Mn[i+".n"]&&r("normal",mn(i+".n"),3,!0),Mn[i+".uv"]&&r("uv",mn(i+".uv"),2),Mn[i+".ao"]&&r("uv1",mn(i+".ao"),2),Mn[i+".c"]&&r("color",mn(i+".c"),4,!0),Mn[i+".em"]&&r("em",mn(i+".em"),1,!0),Mn[i+".i"])e.setIndex(new he(mn(i+".i"),1));else if(t){let s=n.length/12,a=new Uint32Array(s*6);for(let o=0;o<s;o++)a.set([4*o,4*o+1,4*o+2,4*o,4*o+2,4*o+3],6*o);e.setIndex(new he(a,1))}return e}var E_=(i,t)=>{let e=i.attributes.position,n=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let[s,a]=t(e.getX(r),e.getY(r),e.getZ(r));n[2*r]=s,n[2*r+1]=a}return i.setAttribute("uv",new he(n,2)),i},oi={};function Zl(i,t,e){let n=Mn["Z"+i],[r,s,a,o,l]=n.r,[c,h]=n.s,f=mn("Z"+i),p=n.u;oi[i]={x0:r,y0:a,s:l,w:h,h:c,z:f,u:p};let v=h*c,x=i===2?2*(h+c):0,w=new Float32Array((v+x)*3),m=new Float32Array((v+x)*3),u=new Float32Array((v+x)*2),M=(b,d)=>f[ve(b,0,c-1)*h+ve(d,0,h-1)]*p;for(let b=0;b<c;b++)for(let d=0;d<h;d++){let S=b*h+d,L=r+d*l,R=a+b*l;w[3*S]=L,w[3*S+1]=M(b,d)-(e?(L*L+R*R)/1486e4:0),w[3*S+2]=-R;let D=(M(b,d-1)-M(b,d+1))/2/l,F=(M(b-1,d)-M(b+1,d))/2/l,N=Math.hypot(D,F,1);m[3*S]=D/N,m[3*S+1]=1/N,m[3*S+2]=-F/N,u[2*S]=d/(h-1),u[2*S+1]=b/(c-1)}let A=[],T=(b,d)=>t&&r+d*l>=t[0]-.1&&r+(d+1)*l<=t[1]+.1&&a+b*l>=t[2]-.1&&a+(b+1)*l<=t[3]+.1;for(let b=0;b<c-1;b++)for(let d=0;d<h-1;d++){if(T(b,d))continue;let S=b*h+d,L=S+1,R=S+h,D=R+1;Math.max(f[S],f[L],f[R],f[D])*p<.25||(Math.abs(f[S]-f[D])<Math.abs(f[L]-f[R])?A.push(S,L,D,S,D,R):A.push(S,L,R,L,D,R))}if(x){let b=v,d=[];for(let S=0;S<h;S++)d.push(S);for(let S=0;S<c;S++)d.push(S*h+h-1);for(let S=h-1;S>=0;S--)d.push((c-1)*h+S);for(let S=c-1;S>=0;S--)d.push(S*h);d.forEach((S,L)=>{w.set([w[3*S],w[3*S+1]-40,w[3*S+2]],3*b),m.set(m.subarray(3*S,3*S+3),3*b),u.set(u.subarray(2*S,2*S+2),2*b),L&&A.push(d[L-1],b-1,S,S,b-1,b),b++})}let E=new Ze;return E.setAttribute("position",new he(w,3)),E.setAttribute("normal",new he(m,3)),E.setAttribute("uv",new he(u,2)),E.setIndex(v+x>65535?new he(new Uint32Array(A),1):new he(new Uint16Array(A),1)),E}function er(i,t){if(Math.abs(i)<48&&Math.abs(t)<48){let h=mn("walk"),f=ve(i+48,0,95.99),p=ve(t+48,0,95.99),v=f|0,x=p|0,w=f-v,m=p-x;return(h[x*97+v]*(1-w)*(1-m)+h[x*97+v+1]*w*(1-m)+h[x*97+97+v]*(1-w)*m+h[x*97+98+v]*w*m)/20}let e=Math.abs(i)<192&&Math.abs(t)<192?oi[1]:i>oi[2].x0&&i<oi[2].x0+(oi[2].w-1)*oi[2].s&&t>oi[2].y0&&t<oi[2].y0+(oi[2].h-1)*oi[2].s?oi[2]:oi[3],n=ve((i-e.x0)/e.s,0,e.w-1.001),r=ve((t-e.y0)/e.s,0,e.h-1.001),s=n|0,a=r|0,o=n-s,l=r-a,c=(h,f)=>e.z[h*e.w+f]*e.u;return(c(a,s)*(1-o)+c(a,s+1)*o)*(1-l)+(c(a+1,s)*(1-o)+c(a+1,s+1)*o)*l}var rc=[],ae={},br,Ad,qd=[],Yd=[],$d=[];async function T_(){let i=["marble","wood","stone","deck","floor","concrete","paver","step","grass","land1","land2","land3","tiles","facade"],t={},e=(Z,st)=>st.then(gt=>{t[Z]=gt}),n=ec("data/scene.json"),r=ec(Yu?"data/scene.bin.gz":"data/mesh.json");await Promise.all([...i.map(Z=>e(Z,Oi(Z+".jpg",!0,!/^land/.test(Z)))),e("ao",Oi("ao.jpg",!1,!1)),e("det",Oi("detail_grass.jpg",!1)),e("wn",Oi("water_n.jpg",!1)),e("leaves",Oi("leaves.webp",!0,!1)),e("imp",Oi("impostor.webp",!0,!1)),e("impL",Oi("implight.jpg",!1,!1)),e("carD",Oi("car_d.webp",!0,!1)),e("carN",Oi("car_n.webp",!1,!1)),e("carR",Oi("car_r.webp",!1,!1))]);let s=Z=>JSON.parse(new TextDecoder().decode(Z));({toc:Mn,meta:Ke}=s(await n)),$u=Yu?await zu(await r):nh(s(await r).map(cc)),on.uDet.value=t.det,t.ao.channel=1,Gt("say").textContent="\u0421\u043E\u0431\u0438\u0440\u0430\u044E \u0441\u0446\u0435\u043D\u0443",await new Promise(Z=>setTimeout(Z,20));let a=(Z,st="")=>`#include <map_fragment>
 { float dd=length(vW-cameraPosition); vec3 a=texture2D(uDet,vW.xz*.61).rgb*2., b=texture2D(uDet,vW.zx*.083+.3).rgb*2.; diffuseColor.rgb*=mix(vec3(1.),a,${Z}*exp(-dd/55.))*mix(vec3(1.),b,.55*exp(-dd/420.)); } ${st}`,o=(Z,st={})=>We(new Tn({map:Z}),{fp:"uniform sampler2D uDet;",map:a(.8,st.sea?"if(vW.y<.03) discard;":""),...st}),l=[-192,192,-192,192],c=Mn.Z2.r,h=Mn.Z3.r;ae.land1=o(t.land1),ae.land2=o(t.land2,{sea:1}),ae.land1.color.setScalar(1.18),ae.land2.color.setScalar(1.18);let f=(Z,st,gt=pn,Et=0)=>{let ie=new Pe(Z,st);return ie.receiveShadow=!!(Et&1),ie.castShadow=!!(Et&2),gt.add(ie),ie};f(Zl(1,[-48,48,-48,48]),ae.land1),f(Zl(2,l),ae.land2),f(Zl(3,c,!0),We(new Tn({map:t.land3})),Vr),p(Zl(4,h,!0));function p(Z){let st=Z.attributes.position,gt=new Float32Array(st.count*3);for(let Et=0;Et<st.count;Et++){let ie=st.getY(Et)+(st.getX(Et)**2+st.getZ(Et)**2)/1486e4,ne=ve((ie-900)/1300,0,1),Ae=.8+.4*Math.abs(Math.sin(Et*12.9898)*43758.5453%1);gt.set([Bn(.055,.13,ne)*Ae,Bn(.085,.125,ne)*Ae,Bn(.035,.085,ne)*Ae],3*Et)}Z.setAttribute("color",new he(gt,3)),f(Z,We(new Tn({vertexColors:!0})),Vr)}let v=Math.cos(44*Qe),x=Math.sin(44*Qe),w=(Z,st,gt)=>[(Z+192)/384,(192-gt)/384];ae.lawn=We(new Tn({map:t.grass}),{fp:"uniform sampler2D uDet;",map:"vec3 g0=texture2D(map,vMapUv).rgb, g1=texture2D(map,vMapUv*.13+.4).rgb; diffuseColor.rgb*=mix(g0,g1,.45)*vec3(1.42,1.46,1.45); { float dd=length(vW-cameraPosition); diffuseColor.rgb*=mix(vec3(1.),texture2D(uDet,vW.xz*.9).rgb*2.,.7*exp(-dd/30.)); }"}),ae.meadow=We(new Tn({map:t.grass}),{fp:"uniform sampler2D uDet;",map:"vec3 g0=texture2D(map,vMapUv).rgb, g1=texture2D(map,vMapUv*.11+.2).rgb; diffuseColor.rgb*=mix(g0,g1,.5)*vec3(1.55,1.40,1.30); { float dd=length(vW-cameraPosition); diffuseColor.rgb*=mix(vec3(1.),texture2D(uDet,vW.xz*.5).rgb*2.,.9*exp(-dd/60.)); }"}),ae.paver=We(new Tn({map:t.paver})),ae.step=We(new Tn({map:t.step,side:we})),ae.rock=We(new Tn({map:t.stone,color:13615272,side:we}));let m={vertexColors:!0};ae.sitePlain=We(new Tn({...m,side:we})),ae.railglass=We(new Yi({color:10468795,transparent:!0,opacity:.15,roughness:.04,metalness:0,side:we,depthWrite:!1})),ae.glass=We(new Yi({color:2042670,transparent:!0,opacity:.34,roughness:.03,metalness:.1,side:we,depthWrite:!1}),{u:{uPane:Hd},fp:`uniform vec2 uPane;
`,out:y_});{let Z=(st,gt,Et,ie=1)=>{if(!Mn[`s.${st}.p`])return;let ne=Ia("s."+st,!Mn[`s.${st}.i`]);Et&&E_(ne,Et),f(ne,gt,pn,ie)};Z("wild",ae.land1,w),Z("road",ae.land1,w),Z("lawn",ae.lawn,(st,gt,Et)=>[st/1.9,Et/1.9]),Z("meadow",ae.meadow,(st,gt,Et)=>[st/2.3,Et/2.3]),Z("paver",ae.paver,(st,gt,Et)=>[(st*v+Et*x)/1.9,(-st*x+Et*v)/1.9]),Z("rock",ae.rock,0,3);{let st=pn.children.at(-1).geometry,gt=st.attributes.uv;for(let Et=0;Et<gt.array.length;Et++)gt.array[Et]/=2}Z("step",ae.step,0,3),Z("plain",ae.sitePlain,0,3),Z("railglass",ae.railglass,0,0)}let u={aoMap:t.ao,aoMapIntensity:1},M=Z=>new Yi({shadowSide:we,...Z}),A="float qA=vAoMapUv.x>1.?vAoMapUv.x-1.:texture2D(aoMap,vAoMapUv).r, qE=.5+.7*smoothstep(0.,.14,qA); ",T="uNight*diffuseColor.rgb*vec3(1.,.78,.54)",E="float pE=porch(vH,normalize(vHn)); ",b=A+E+`totalEmissiveRadiance+=${T}*(vEm>.99?1.7:pE>0.?pE:vEm*qE);`,d=le.aomap_fragment.replace("texture2D( aoMap, vAoMapUv ).r","qA"),S={plain:We(M({...m,...u,roughness:1}),{porch:1,vp:"attribute float em; varying float vEm;",v:"vEm=em;",fp:"varying float vEm;",rough:"float roughnessFactor=vColor.a;",em:b,ao:d}),marble:We(M({map:t.marble,...u,roughness:.24,envMapIntensity:.55})),wood:We(M({map:t.wood,...u,roughness:.7}),{porch:1,em:E+`totalEmissiveRadiance+=${T}*max(pE,0.);`}),stone:We(M({map:t.stone,...u,roughness:.8}),{porch:1,em:E+`totalEmissiveRadiance+=${T}*max(pE,0.);`}),deck:We(M({map:t.deck,...u,roughness:.7}),{porch:1,em:E+`if(vH.y>6.36) totalEmissiveRadiance+=${T}*max(pE,0.);`}),concrete:We(M({map:t.concrete,...u,roughness:.9})),floor:We(M({map:t.floor,...u,roughness:.5}),{em:A+`totalEmissiveRadiance+=${T}*.5*qE;`}),glass:ae.glass,railglass:ae.railglass};for(let Z of"0123")S[`i${Z}`]=S[`i${Z}set`]=S.plain,S[`i${Z}glass`]=ae.glass;S.is=S.set=S.tset=S.foot=S.plain;for(let[Z,st]of Object.entries(S)){if(!Mn[`h.${Z}.p`])continue;let gt=new ur(Ia("h."+Z),st,3);gt.castShadow=!/glass|foot/.test(Z),gt.receiveShadow=!/glass/.test(Z),gt.frustumCulled=!1,/glass/.test(Z)&&(gt.renderOrder=Z==="railglass"?3:2),gt.name="h."+Z,pn.add(gt),rc.push(gt)}ae.env=[S.marble,S.plain,ae.railglass],S.plain.envMapIntensity=.22,ae.stuff=(Z,st,gt)=>{let Et=We(M({map:Z,normalMap:st,normalScale:new Jt(1,-1),roughnessMap:gt,metalnessMap:gt,metalness:1,roughness:1,...u,envMapIntensity:.5}),{porch:2,em:A+E+`totalEmissiveRadiance+=${T}*max(pE,0.)+uNight*vec3(1.,.78,.54)*1.7*vAoMapUv.y;`,ao:d});return Et.envMap=S.plain.envMap,ae.env.push(Et),Et};{let Z=Ia("bld"),st=mn("bld.r");Z.setAttribute("rf",new he(new Uint8Array(st).map(gt=>gt*255),1,!0)),t.tiles.colorSpace=Fn,t.tiles.needsUpdate=!0,f(Z,We(new Tn({...m,map:t.facade,side:we}),{vp:"attribute float rf; varying float vR;",v:"vR=rf;",fp:"varying float vR; uniform sampler2D uTile;",u:{uTile:{value:t.tiles}},map:"if(vR>.5) diffuseColor.rgb*=.50+.8*texture2D(uTile,vMapUv).g; else { vec4 t=texture2D(map,vMapUv); diffuseColor*=t; }"}))}let L={fp:"",leaf:1,map:"vec4 tx=texture2D(map,vMapUv); if(vColor.a>.5){ diffuseColor*=tx; float lv=log2(max(1.,max(length(dFdx(vMapUv*1024.)),length(dFdy(vMapUv*1024.))))); diffuseColor.a=clamp(tx.a*(1.+.25*lv),0.,1.); } else diffuseColor=vec4(1.75,1.7,1.6,1.);"},R=Z=>We(new Tn({map:t.leaves,...m,side:we,alphaTest:.5,color:new Qt(Z).multiply(new Qt(1.75,1.84,2.4))}),{...L}),D={},F=Z=>new Qt(Z).multiply(new Qt(1.62,1.28,1.05)),N={b1:16777215,b2:15925224,b3:16774872,b1f:F(16777215),b2f:F(15925224),b3f:F(16774872),b4:F(16777215),con:16777215,bush:16056280,citrus:16777215},V=new ds({depthPacking:hu,map:t.leaves,alphaTest:.5,side:we});for(let Z in N)D[Z]={g:Ia("pl."+Z),m:R(N[Z])};let J=(Z,st,gt,Et=!0)=>{if(!st.length)return;let ie=new ur(D[Z].g,D[Z].m,st.length),ne=new je;return st.forEach(([Ae,ce,De,Ee,Be,Ie=1],Re)=>{ne.position.set(Ae,De,-ce),ne.rotation.y=Be,ne.scale.set(Ee*Ie,Ee,Ee*Ie),ne.updateMatrix(),ie.setMatrixAt(Re,ne.matrix)}),ie.customDepthMaterial=V,ie.castShadow=Et,ie.receiveShadow=!0,ie.frustumCulled=!1,gt.add(ie),ie};{let Z={};for(let[st,...gt]of Ke.plants)(Z[st]??=[]).push(gt);for(let st in Z)J(st,Z[st],pn)}{let Z={};Ke.wild.forEach(([st,...gt],Et)=>{(!Sn||Et%2)&&(Z[st]??=[]).push(gt)});for(let st in Z)$d.push(J(st,Z[st],pn,!1))}let j=mn("tr.p"),$=mn("tr.h"),it=mn("tr.k"),Q=mn("tr.t"),at=$.length,wt=Sn?46:72,It=["b1","b2","b3","con"],Yt={b1:[],b2:[],b3:[],b1f:[],b2f:[],b3f:[],b4:[],con:[]},nt=new Set(Ke.slim),yt=(Z,st)=>!Sn&&Object.values(Ke.houses).some(gt=>Math.hypot(Z-gt.c[0],st-gt.c[1])<42),lt=[],zt=0,Mt=(Z,st)=>Math.hypot(Z,st)<wt;for(let Z=0;Z<at;Z++){let st=j[3*Z],gt=-j[3*Z+2];Mt(st,gt)&&(Yt[nt.has(Z)?"b4":It[it[Z]&3]+((it[Z]&3)<3&&yt(st,gt)?"f":"")].push([st,gt,j[3*Z+1],$[Z]/8,Q[Z]/40,.92+Q[Z]/900]),zt=Z+1)}for(let Z in Yt){let st=J(Z,Yt[Z],pn);st&&(st.userData={list:Yt[Z]},Yd.push(st))}let qt={};for(let Z=zt;Z<at;Z++){let st=j[3*Z],gt=j[3*Z+2];Sn&&Math.hypot(st,gt)>700&&Z%2||(qt[Math.floor(st/420)+"_"+Math.floor(gt/420)]??=[]).push(Z)}ae.imp=new hn({uniforms:{...on,map:{value:t.imp},lit:{value:t.impL}},alphaToCoverage:!0,side:we,vertexShader:`attribute vec3 iP; attribute vec3 iQ; uniform float uGrow; uniform vec3 uSun; varying vec2 vU,vH,vQ; varying vec3 vW,vS;
    void main(){ float h=iQ.x+uGrow; vec3 c=iP, e=cameraPosition-c-vec3(0.,h*.6,0.); float l=length(e); e/=max(l,.01); vec3 t=vec3(e.x,0.,e.z); t/=max(length(t),.001); vec3 r=vec3(t.z,0.,-t.x);
     float k=mod(iQ.y,4.), f=floor(iQ.y/4.), fl=fract(iQ.z*.618)>.5?1.:-1.; vec3 up=normalize(mix(vec3(0.,1.,0.),cross(e,r),smoothstep(.30,.85,e.y)));
     vec2 q=position.xy; vQ=q+vec2(.5,0.); float w=1.12*(1.12+.26*(fract(iQ.z*.37)-.5)), y=(q.y*1.12-.03)*1.14-.14; vec3 p=c+vec3(0.,h*.6,0.)+r*(q.x*fl*h*w)+up*((y-.6)*h);
     vW=p; vS=vec3(dot(uSun,r)*fl,uSun.y,dot(uSun,t)); vU=vec2((k+q.x+.5)/4.,(3.-f+q.y)/4.); vH=vec2(iQ.z/255.,fract(iQ.z*.7548)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D map,lit; uniform vec3 uSunC,uAmbS,uAmbG; varying vec2 vU,vH,vQ; varying vec3 vW,vS; ${nc}
    void main(){ vec4 t=texture2D(map,vU); float lv=log2(max(1.,1024.*max(length(dFdx(vU)),length(dFdy(vU))))); vec2 bd=min(vQ,1.-vQ); float a=t.a*(1.+.30*lv)*smoothstep(0.,1.,min(bd.x,bd.y)/(exp2(lv)/256.+.004)); a=(a-.5)/max(fwidth(a),.0001)+.5; if(a<.05) discard;
     vec2 u=vec2(vU.x*.5,vU.y); vec3 A=texture2D(lit,u).rgb, B=texture2D(lit,u+vec2(.5,0.)).rgb; A*=A*1.25; B*=B*1.25; vec3 s=vS*vS; float L=(vS.x>0.?A.r:A.g)*s.x+(vS.y>0.?A.b*s.y:0.)+(vS.z>0.?B.r:B.g)*s.z;
     vec3 b=t.rgb*mix(mix(vec3(.72,.88,1.55),vec3(1.12,1.06,1.10),vH.x),vec3(.86,.95,1.02),smoothstep(0.,.015,t.r-t.g))*(.92+.42*vH.y); vec3 c=b*(uSunC*L*.72+mix(uAmbG,uAmbS,.72)*(.30+1.25*B.b)*1.25); gl_FragColor=vec4(air(c,vW),min(a,1.));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});let Le=new fr(1,1);Le.translate(0,.5,0);for(let Z in qt){let st=qt[Z],gt=new ha;gt.index=Le.index,gt.setAttribute("position",Le.attributes.position);let Et=new Float32Array(st.length*3),ie=new Float32Array(st.length*3),ne=new In;st.forEach((ce,De)=>{Et.set(j.subarray(3*ce,3*ce+3),3*De),ie.set([$[ce]/8,it[ce],Q[ce]],3*De),ne.expandByPoint(new zn(j[3*ce],j[3*ce+1],j[3*ce+2]))}),gt.setAttribute("iP",new cr(Et,3)),gt.setAttribute("iQ",new cr(ie,3)),gt.instanceCount=st.length,gt.boundingSphere=ne.getBoundingSphere(new vi),gt.boundingSphere.radius+=40;let Ae=new Pe(gt,ae.imp);pn.add(Ae),qd.push(Ae)}{let st=Sn?120:200,gt=[],Et=[];for(let De=0;De<=90;De++){let Ee=De?60*Math.pow(766.6666666666666,(De-1)/89):0;for(let Be=0;Be<st;Be++){let Ie=Be/st*2*Math.PI;gt.push(Ee*Math.cos(Ie),0,Ee*Math.sin(Ie))}}for(let De=0;De<90;De++)for(let Ee=0;Ee<st;Ee++){let Be=De*st+Ee,Ie=De*st+(Ee+1)%st;Et.push(Be,Be+st,Ie,Ie,Be+st,Ie+st)}let ie=new Ze;ie.setAttribute("position",new $e(gt,3)),ie.setIndex(Et);let ne=Mn.shore,Ae=new lr(new Uint8Array(mn("shore")),ne.s[1],ne.s[0],Ji);Ae.magFilter=Ae.minFilter=Ye,Ae.unpackAlignment=1,Ae.needsUpdate=!0,Ad=new hn({side:we,uniforms:{...on,uN:{value:t.wn},uShore:{value:Ae},uSR:{value:new ye(...ne.r.slice(0,4))}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); w.y-=dot(w.xz,w.xz)/1.486e7; vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform sampler2D uN,uShore; uniform vec4 uSR; uniform float uTime; uniform vec3 uSunC,uAmbS; ${nc}
      void main(){ vec3 v=vW-cameraPosition; float l=length(v); vec3 d=v/l; vec2 p=vW.xz; float fr=smoothstep(150.,5000.,l);
       vec2 a=texture2D(uN,p/19.+uTime*vec2(.011,.006)).xy*2.-1., b=texture2D(uN,p.yx/63.-uTime*vec2(.004,.007)).xy*2.-1., c=texture2D(uN,p/290.+uTime*vec2(.0011,-.0008)).xy*2.-1., e=texture2D(uN,p.yx/1900.+uTime*.0002).xy*2.-1.;
       vec2 s=a*.16*(1.-fr)+b*.15*(1.-.6*fr)+c*.13+e*.05; vec3 n=normalize(vec3(s.x,1.,s.y));
       float ndv=max(dot(-d,n),.0), F=.02+.98*pow(1.-ndv,5.); F=min(F,.36); vec3 r=reflect(d,n); r.y=abs(r.y)+.07+.26*fr; vec3 R=skyCol(normalize(r));
       vec2 q=vec2((p.x-uSR.x)/(uSR.y-uSR.x),(-p.y-uSR.z)/(uSR.w-uSR.z)); float sd=(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.)?texture2D(uShore,q).r*816.:816.;
       vec3 body=mix(vec3(.040,.185,.215),vec3(.007,.105,.215),smoothstep(0.,330.,sd+50.*c.x)); body=mix(body,vec3(.004,.095,.235),smoothstep(1500.,9000.,l)); vec3 L=uAmbS*1.25+uSunC*max(uSun.y,0.)*.42; vec3 col=body*L*1.55*(1.-F)+R*F;
       vec3 h=normalize(uSun-d); float g=exp(-dot(h.xz,h.xz)/(h.y*h.y)/.060); float sp=.35+1.9*smoothstep(.25,.95,a.x*b.y*2.+c.x*.6+.35); col+=uSunC*g*F*sp*1.7*smoothstep(-.03,.03,uSun.y);
       float fo=smoothstep(11.,2.,sd+4.*sin(uTime*.45+c.x*6.+p.y*.02)+5.*b.x)*smoothstep(-.4,.5,a.x+b.y); col=mix(col,(uAmbS*1.5+uSunC*.32),fo*.8);
       col*=1.+.10*e.x+.07*c.y; gl_FragColor=vec4(mix(col,air(col,vW),.55),1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
      }`});let ce=new Pe(ie,Ad);ce.frustumCulled=!1,Vr.add(ce)}A_(),Zd(),R_(t)}function A_(){let i=We(new Tn({color:7035466})),t=Ke.poles,e=new sa(.09,.13,7.4,8),n=new hr(1.5,.1,.1),r=[];t.forEach(([a,o,l],c)=>{let h=t[Math.max(0,c-1)],f=t[Math.min(t.length-1,c+1)],p=Math.atan2(f[1]-h[1],f[0]-h[0]),v=new Pe(e,i);v.position.set(a,l+3.5,-o),v.castShadow=!0,pn.add(v);let x=new Pe(n,i);x.position.set(a,l+6.8,-o),x.rotation.y=p+Math.PI/2,pn.add(x),r.push([-.6,0,.6].map(w=>new zn(a-Math.sin(p)*w,l+6.92,-(o+Math.cos(p)*w))))});let s=[];for(let a=0;a+1<r.length;a++)for(let o=0;o<3;o++){let l=r[a][o],c=r[a+1][o],h=l;for(let f=1;f<=14;f++){let p=f/14,v=l.clone().lerp(c,p);v.y-=2*p*(1-p),s.push(h,v),h=v}}pn.add(new ea(new Ze().setFromPoints(s),We(new fs({color:2106922,transparent:!0,opacity:.55}))))}function R_(i){let t={vp:"attribute float k; varying float vK;",v:"vK=k;",fp:"varying float vK;",sky:`vec3 sky0=irradiance;
#include <lights_fragment_maps>
irradiance=sky0;`,ao:`float ambientOcclusion=vK; reflectedLight.indirectDiffuse*=vK; float dotNV=saturate(dot(geometryNormal,geometryViewDir)); reflectedLight.indirectSpecular*=computeSpecularOcclusion(dotNV,vK,material.roughness);
#ifdef USE_CLEARCOAT
 clearcoatSpecularIndirect*=vK;
#endif`},e=(c,h={})=>We(new Yi(c),{...t,...h}),n={map:"diffuseColor.rgb*=vColor.rgb;",rough:"float roughnessFactor=vColor.a;"},r=(c,h,f)=>We(new oa({color:c,metalness:h,roughness:f,clearcoat:1,clearcoatRoughness:.02}),{...t,v:"vK=.3+.7*k;"}),s={volvo:r(1780799,.5,.42),honda:r(14672352,0,.5),silver:r(9410460,.6,.4)},a={},o=(c,h)=>a[c]=a[c]||h(),l={metal:e({vertexColors:!0,metalness:1,side:we},n),plain:e({vertexColors:!0,side:we},n),tex:e({map:i.carD,normalMap:i.carN,roughnessMap:i.carR,metalnessMap:i.carR,roughness:1,metalness:1}),glass:e({vertexColors:!0,transparent:!0,roughness:.03,depthWrite:!1},{map:"diffuseColor.rgb*=vColor.rgb;",em:"diffuseColor.a=mix(diffuseColor.a,1.,.9*pow(1.-saturate(abs(dot(normalize(vViewPosition),normal))),4.));"})};ae.envC=[...Object.values(s),...Object.values(l)],ae.envG=[ae.glass];for(let[c,h,f,p,v,x,w,m]of Ke.cars){let u=new Cn;u.position.set(h,p,-f),u.rotation.order="YZX",u.rotation.set(w,v,x),u.name=c,pn.add(u);for(let R of["paint","metal","plain","tex","glass"]){let D=`car.${c}.${R}`;if(!Mn[D+".p"])continue;let F=o(D,()=>{let V=Ia(D);return V.setAttribute("k",new he(mn(D+".k"),1,!0)),V}),N=new Pe(F,R==="paint"?s[m||c]:l[R]);N.castShadow=!0,N.receiveShadow=R!=="glass",R==="glass"&&(N.renderOrder=2),u.add(N)}let M=Mn[`car.${c}.under`],A=mn(`car.${c}.under`),T=new Uint8Array(A.length*4),[E,b]=M.s;for(let R=0;R<A.length;R++){let D=R/b|0,F=R%b,N=ve(Math.min(D,E-1-D)/7,0,1)*ve(Math.min(F,b-1-F)/7,0,1);T.fill(255*Math.pow(1-A[R]/255,1.15)*N,4*R,4*R+4)}let d=new lr(T,b,E);d.magFilter=d.minFilter=Ye,d.needsUpdate=!0;let S=new fr(6.4,3.2);S.rotateX(-Math.PI/2);let L=new Pe(S,new qi({color:0,alphaMap:d,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:!1}));L.position.y=.012,L.renderOrder=1,u.add(L)}}function Zd(){br&&(pn.remove(br),br.geometry.dispose());let i=Ke.border,t=i.length,e=[],n=(a,o)=>{let l=Math.hypot(o[0]-a[0],o[1]-a[1])||1;return[(a[1]-o[1])/l,(o[0]-a[0])/l]},r=i.map((a,o)=>{let l=n(i[(o+t-1)%t],a),c=n(a,i[(o+1)%t]),h=.09/Math.max(.4,1+l[0]*c[0]+l[1]*c[1]);return[(l[0]+c[0])*h,(l[1]+c[1])*h]});i.forEach(([a,o,l],c)=>{let h=(c+1)%t,[f,p,v]=i[h],[x,w]=r[c],[m,u]=r[h],M=[a-x,l,w-o],A=[f-m,v,u-p],T=[f+m,v,-u-p],E=[a+x,l,-w-o];e.push(...M,...A,...T,...M,...T,...E)});let s=new Ze;s.setAttribute("position",new $e(e,3)),br=new Pe(s,new qi({color:16734764,side:we,transparent:!0,opacity:.85,depthTest:!0,toneMapped:!1})),br.renderOrder=5,br.visible=te.edge,pn.add(br)}var C_=new ys(Je),Vu=new gi,Wu=[],Rd;function Jd(){let i=Ps.clone(),t={...on,uCloud:{value:0},uBelt:{value:0}},e=Je.toneMapping;i.material=Ps.material.clone(),i.material.uniforms=t,Vu.clear(),Vu.add(i),Je.toneMapping=ai,[ae.env,ae.envC,ae.envG].forEach((n,r)=>{t.uBelt.value=r;let s=Wu[r];Wu[r]=C_.fromScene(Vu,0,.1,10);for(let a of n)a.envMap=Wu[r].texture;s?.dispose()}),Je.toneMapping=e,i.material.dispose()}function Na(){let i=uc(te.day,te.hour),t=i.h;te.sun=i,on.uSun.value.copy(Ha(i.az+Gd,t));let e=0;for(;e<Ca.length-2&&t>Ca[e+1][0];)e++;let n=Ca[e],r=Ca[e+1],s=ve((t-n[0])/(r[0]-n[0]),0,1),a=c=>n[c].map((h,f)=>Bn(h,r[c][f],s));["uZen","uHor","uHaze","uGlow","uSunC","uAmbS","uAmbG"].forEach((c,h)=>on[c].value.set(...a(h+1))),Je.toneMappingExposure=Bn(n[8],r[8],s),on.uNight.value=Bn(n[9],r[9],s),ue?.time();let o=on.uSunC.value,l=Math.max(o.x,1e-4);for(let c of[bi,ic])c.color.setRGB(o.x/l,o.y/l,o.z/l),c.intensity=l,c.visible=o.x>.001;ic.position.copy(on.uSun.value),bi.position.copy(on.uSun.value).multiplyScalar(170).add(new zn(8,52,0)),bi.target.position.set(8,52,0);for(let c of[Wd,Xd]){let h=on.uAmbS.value,f=on.uAmbG.value;c.color.setRGB(h.x,h.y,h.z),c.groundColor.setRGB(f.x,f.y,f.z),c.intensity=Math.PI}Je.shadowMap.needsUpdate=!0,clearTimeout(Rd),Rd=setTimeout(()=>{Jd(),jn=3},60),jn=3}var Dn=i=>{let t=Ke.houses[i];return{x:t.c[0],y:t.c[1],a:t.a,z:Ke.zero}},zi=(i,t,e)=>{let n=Dn(i),r=t-5.0855,s=e-4.0685,a=Math.cos(n.a),o=Math.sin(n.a);return[n.x+r*a-s*o,n.y+r*o+s*a]},Kn=(i,t,e)=>{let n=Dn(i),r=t-n.x,s=e-n.y,a=Math.cos(n.a),o=Math.sin(n.a);return[r*a+s*o+5.0855,-r*o+s*a+4.0685]},I_=i=>i==="h.set"?"g":i==="h.tset"?"r":{0:"b",1:"g",2:"u",3:"r",s:"s"}[/^h\.i([0123s])/.exec(i)?.[1]]||"-";function Kd(){let i=new je,t=new me().makeTranslation(-5.0855,0,4.0685);for(let e of rc){for(let n of[1,2,3]){let r=Dn(n);i.position.set(r.x,r.z,-r.y),i.rotation.y=r.a,i.scale.setScalar(n===dn&&Kl.includes(I_(e.name))?0:1),i.updateMatrix(),e.setMatrixAt(n-1,i.matrix.clone().multiply(t))}e.instanceMatrix.needsUpdate=!0}Zd(),Je.shadowMap.needsUpdate=!0,jn=3}function Zu(){let i=[0,5,0][te.trees],t=te.trees!==2;on.uGrow.value=i;for(let n of[...qd,...$d])n.visible=t;let e=new je;for(let n of Yd)n.visible=t,n.userData.list.forEach(([r,s,a,o,l,c],h)=>{e.position.set(r,a,-s),e.rotation.y=l;let f=o+i;e.scale.set(f*c,f,f*c),e.updateMatrix(),n.setMatrixAt(h,e.matrix)}),n.instanceMatrix.needsUpdate=!0;Je.shadowMap.needsUpdate=!0,jn=3}var Er=1.6,Bi={b:{f:0,z:-2.888,t:"\u043D\u0438\u0436\u043D\u0438\u0439 \u044D\u0442\u0430\u0436",main:"niz-gostinaya",out:"niz-terrasa"},g:{f:1,z:.012,t:"1-\u0439 \u044D\u0442\u0430\u0436",main:"gostinaya",out:"balkon"},u:{f:2,z:3.212,t:"2-\u0439 \u044D\u0442\u0430\u0436",main:"verh-spalnya1",out:"verh-balkon"},r:{f:3,z:6.415,t:"\u043A\u0440\u044B\u0448\u0430",main:"krysha-spalnya",out:"terrasa"}},Fa=i=>i<-1.45?"b":i<1.6?"g":i<4.8?"u":"r",jd={b:"g",g:"bu",u:"gr",r:"u"},Ls={gostinaya:["g","living","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F",[4.5,.8],[.9,4.2,1]],kuhnya:["g","living","\u041A\u0443\u0445\u043D\u044F","\u043A\u0443\u0445\u043D\u044F",[.8,3.95],[4.2,7.2,1]],prihozhaya:["g","hall","\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F","\u043F\u0440\u0438\u0445\u043E\u0436\u0430\u044F",[9.45,4.25],[5.4,4.6,1.15]],vanna:["g","bath","\u0412\u0430\u043D\u043D\u0430\u044F","\u0432\u0430\u043D\u043D\u0430\u044F",[7.25,6.15],[5.5,7.4,1]],"niz-gostinaya":["b","living","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F",[4.3,3.9],[1.3,7,.7]],"niz-stolovaya":["b","dining","\u041A\u0443\u0445\u043D\u044F \u0438 \u0441\u0442\u043E\u043B\u043E\u0432\u0430\u044F","\u043A\u0443\u0445\u043D\u044F \u0438 \u0441\u0442\u043E\u043B\u043E\u0432\u0430\u044F",[4.95,3.95],[7,7.4,1]],"niz-spalnya":["b","bed","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0441\u043F\u0430\u043B\u044C\u043D\u044F",[.6,.78],[2.6,1.9,.75]],"niz-vanna":["b","bath","\u0412\u0430\u043D\u043D\u0430\u044F","\u0432\u0430\u043D\u043D\u0430\u044F",[3.45,3.05],[4.5,.6,1]],"niz-kladovaya":["b","pantry","\u041A\u043B\u0430\u0434\u043E\u0432\u0430\u044F","\u043A\u043B\u0430\u0434\u043E\u0432\u0430\u044F",[5.35,3.05],[7.2,.7,1]],"niz-prachechnaya":["b","laundry","\u041F\u0440\u0430\u0447\u0435\u0447\u043D\u0430\u044F","\u043F\u0440\u0430\u0447\u0435\u0447\u043D\u0430\u044F",[9.6,3],[8.1,.4,1]],"niz-holl":["b","hall","\u0425\u043E\u043B\u043B","\u0445\u043E\u043B\u043B",[7.95,3.75],[9.6,5.6,1.1]],"verh-spalnya1":["u","bed4","\u0421\u043F\u0430\u043B\u044C\u043D\u044F 1","\u0441\u043F\u0430\u043B\u044C\u043D\u044F 1",[4.2,5.15],[1.5,7.5,.8]],"verh-vanna1":["u","bath3","\u0412\u0430\u043D\u043D\u0430\u044F 1","\u0432\u0430\u043D\u043D\u0430\u044F 1",[5.8,5.95],[5,7.7,.9]],"verh-garderob":["u","dress","\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431","\u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431",[7.25,5.1],[6.4,7.6,1.1]],"verh-spalnya2":["u","bed6","\u0421\u043F\u0430\u043B\u044C\u043D\u044F 2","\u0441\u043F\u0430\u043B\u044C\u043D\u044F 2",[3.35,.55],[1,3.2,.7]],"verh-vanna2":["u","bath7","\u0412\u0430\u043D\u043D\u0430\u044F 2","\u0432\u0430\u043D\u043D\u0430\u044F 2",[4.05,2.15],[5.8,2.5,.9]],"verh-spalnya3":["u","bed9","\u0421\u043F\u0430\u043B\u044C\u043D\u044F 3","\u0441\u043F\u0430\u043B\u044C\u043D\u044F 3",[6.4,.55],[9,3.1,.7]],"verh-vanna3":["u","bath8","\u0412\u0430\u043D\u043D\u0430\u044F 3","\u0432\u0430\u043D\u043D\u0430\u044F 3",[5.7,.67],[4.1,1.2,.9]],"verh-holl":["u","hall","\u0425\u043E\u043B\u043B","\u0445\u043E\u043B\u043B",[3.9,4.25],[8.5,4,1.1]],"krysha-spalnya":["r","bed","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0441\u043F\u0430\u043B\u044C\u043D\u044F \u043D\u0430 \u043A\u0440\u044B\u0448\u0435",[7.15,4.2],[4.75,5.7,.85]],"krysha-vanna":["r","bath","\u0412\u0430\u043D\u043D\u0430\u044F","\u0432\u0430\u043D\u043D\u0430\u044F \u043D\u0430 \u043A\u0440\u044B\u0448\u0435",[6.95,6.8],[4.9,7.35,.95]],"krysha-holl":["r","hall","\u0425\u043E\u043B\u043B","\u0445\u043E\u043B\u043B \u043D\u0430 \u043A\u0440\u044B\u0448\u0435",[7.95,4.35],[9.95,5.3,1.15]]},P_=[["niz-terrasa","balkon","verh-balkon","terrasa"],["niz-holl","prihozhaya","verh-holl","krysha-holl"],["niz-vanna","vanna","verh-vanna1","krysha-vanna"]],Qd={};for(let[i,[t,e]]of Object.entries(Ls))Qd[`${t}.${e}`]??=i;var ue=null,Ju=null,dn=0,Kl="-",Oa=!1,Ns="\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u044B\u2026",tp=()=>{Gt("note").textContent=Ns},Ds=(...i)=>(Ju??=Md({renderer:Je,U:on,LOW:Sn,bytes:ec,image:kd,raw64:cc,join:nh,GZ:Yu,sky:Ps,first:i,glass:ae.glass,plain:ae.env[1],shell:rc.find(t=>t.name==="h.plain").geometry,stuff:ae.stuff,sun:bi,solid:rc.filter(t=>!/glass|^h\.(i|set)/.test(t.name)).map(t=>t.geometry)}).then(t=>(ue=t,t.group.visible=!1,pn.add(t.group),Ln(),t)),Ju.then(async t=>{if(await Promise.all(i.map(e=>t.load(e))),Cd(),!Sn)for(let e of"bur")await t.load(e);Cd()}).catch(t=>{Oa||console.error(t),Oa=!0,Gt("note").textContent===Ns&&(Gt("note").textContent="\u043A\u043E\u043C\u043D\u0430\u0442\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C")})),Cd=()=>{Ln(),Gt("note").textContent===Ns&&(!U.room||ue.has(U.n))&&(Gt("note").textContent=U.view?.note||"")};function Id(i,t){let[e,n]=Kn(i,t.x,-t.z),r=t.y-Ke.zero,s=e>-1.9&&e<11.9&&n>-1.75&&n<8.4,a=s?r>6.3?"r":Fa(r-Er):e<0&&r<.3?"b":"g";return"s"+a+(s&&e>(Sn?7.6:5)&&n>(Sn?4.3:3.4)?jd[a]:"")}function sc(i){if(!ue)return;let t=Xe.position,e=0,n=42;if(fe?.cut)e=fe.from;else if(U.mode==="eye"&&(e=U.room||(U.box||fe)&&U.view?.k||0,!e))for(let l of[1,2,3]){let c=Dn(l),h=Math.hypot(t.x-c.x,-t.z-c.y)-(l===dn?1.5:0);h<n&&(n=h,e=l)}if(e!==dn&&(dn=e,Kl="-",ue.group.visible=!!e,e)){let l=Dn(e);ue.place(e,l.x,l.y,l.z,l.a)}let r=e?[..."sbgur"].filter(l=>ue.has(l)&&(Id(e,t)+(fe&&!fe.cut?Id(e,fe.e.p):"")).includes(l)).join(""):"";if(r!==Kl&&(Kl=r,e&&ue.show(r),Kd()),!e)return;let[s,a]=Kn(e,t.x,-t.z),o=t.y-Ke.zero;ue.update(i,new zn(s,o,-a),s,a,o,!fe)&&Ln(),ue.settled&&(Je.shadowMap.needsUpdate=!0),ue.work()&&Ln(),ae.glass.opacity=Bn(.34,.08,ue.amt),ae.glass.envMapIntensity=Bn(1,.5,ue.amt),Hd.value.x=ve(ue.amt/.25,0,1)*ve((.95-ue.amt)/.35,0,1)}var jl=[-1.3,1.6,4.8,8],L_=["\u0441\u0430\u0434","1 \u044D\u0442\u0430\u0436","2 \u044D\u0442\u0430\u0436","\u0442\u0435\u0440\u0440\u0430\u0441\u0430"],U={mode:"orbit",tgt:new zn(5,52,2),r:90,az:0,el:25,pos:new zn,yaw:0,pitch:0,fov:50,box:null},fe=null,jn=3,Ln=()=>{jn=Math.max(jn,2)},ac={overview:()=>({mode:"orbit",tgt:Cs<Is?[9,65,2.5]:[-2,64,1],r:innerWidth<innerHeight?84:92,az:334,el:20,name:"\u041E\u0431\u0437\u043E\u0440 \u0443\u0447\u0430\u0441\u0442\u043A\u0430",note:"\u0437\u0430 \u0434\u043E\u043C\u0430\u043C\u0438 \u0432\u0438\u0434\u043D\u044B \u0433\u043E\u0440\u0430 \u0438 \u043C\u043E\u0440\u0435"}),top:()=>({mode:"orbit",tgt:[6,50,0],r:Cs<Is?125:92,az:314,el:74,name:"\u0412\u0438\u0434 \u0441\u0432\u0435\u0440\u0445\u0443",note:"\u0443\u0447\u0430\u0441\u0442\u043E\u043A 1951 \u043C\xB2"}),garden:()=>({mode:"orbit",tgt:[9,52,-2],r:Cs<Is?72:50,az:98,el:9,name:"\u0414\u043E\u043C\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0430\u0434\u0430",note:"\u0444\u0430\u0441\u0430\u0434\u044B \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u044B \u043A \u043C\u043E\u0440\u044E"}),street:()=>{let[i,t]=[21.2,-20];return{mode:"eye",pos:[i,t,er(i,t)+1.65],yaw:336,pitch:4,walk:1,name:"\u0421 \u0443\u043B\u0438\u0446\u044B",note:"\u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u0430"}},hill:()=>({mode:"orbit",tgt:[-600,30,40],r:880,az:74,el:13,name:"\u0421\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043C\u043E\u0440\u044F",note:"\u0443\u0447\u0430\u0441\u0442\u043E\u043A \u0437\u0430 \u0433\u043E\u0440\u043E\u0439, \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430 800 \u043C"})};function Ba(i,t){let[e,n]=zi(i,[-2.6,-.6,-.6,-.3][t],4.07),r=Dn(i).z,s="bgur"[t];return{mode:"eye",pos:[e,n,r+jl[t]],yaw:296,pitch:t===3?-2.5:-1.5,k:i,f:t,n:s,z:t*3.2-3.2,box:t===3?[-1.55,3.9,.25,7.9]:t?[-1.5,-.25,.2,7.7]:null,fl:r+jl[t],room:t?i:0,walk:t?0:1,id:["sad","balkon","verh-balkon","terrasa"][t],name:`\u0414\u043E\u043C ${i}, ${["\u0441\u0430\u0434","1-\u0439 \u044D\u0442\u0430\u0436","2-\u0439 \u044D\u0442\u0430\u0436","\u0442\u0435\u0440\u0440\u0430\u0441\u0430 \u043D\u0430 \u043A\u0440\u044B\u0448\u0435"][t]}`,note:`\u0433\u043B\u0430\u0437\u0430 \u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0435 ${Math.round(r+jl[t])} \u043C \u043D\u0430\u0434 \u043C\u043E\u0440\u0435\u043C`}}function D_(i){let[t,e]=zi(i,-1,4.3),n=Dn(i).z+jl[0];return{mode:"eye",pos:[t,e,n],yaw:296,pitch:-1.5,k:i,f:0,n:"b",z:-2.9,fl:n,box:[-1.5,-.45,.2,7.7],room:i,id:"niz-terrasa",name:`\u0414\u043E\u043C ${i}, \u0442\u0435\u0440\u0440\u0430\u0441\u0430 \u0443 \u0441\u0430\u0434\u0430`,note:`\u0433\u043B\u0430\u0437\u0430 \u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0435 ${Math.round(n)} \u043C \u043D\u0430\u0434 \u043C\u043E\u0440\u0435\u043C`}}function N_(i){let t=Ba(i,3),[e,n]=zi(i,3.7,7.6),[r,s]=zi(i,-.9,4.6);return{...t,pos:[e,n,t.pos[2]],yaw:(Math.atan2(r-e,s-n)/Qe+360)%360,pitch:-10.5}}function ep(i,t){if(t==="niz-terrasa")return D_(i);if(t==="krysha-terrasa")return N_(i);let[e,,,n,r,s]=Ls[t],a=Bi[e],[o,l]=zi(i,...r),[c,h]=zi(i,s[0],s[1]),f=Dn(i).z+a.z+Er,p=Math.hypot(c-o,h-l);return{mode:"eye",pos:[o,l,f],yaw:(Math.atan2(c-o,h-l)/Qe+360)%360,pitch:Math.atan2(s[2]-Er,p)/Qe,k:i,f:a.f,n:e,z:a.z,room:i,in:t,id:t,name:`\u0414\u043E\u043C ${i}, ${n}`,note:`${a.t}, \u043E\u0442\u0434\u0435\u043B\u043A\u0430 \u0438 \u043C\u0435\u0431\u0435\u043B\u044C \u2014 \u044D\u0441\u043A\u0438\u0437`}}var np=i=>i.mode==="eye"?{p:new zn(i.pos[0],i.pos[2],-i.pos[1]),q:oc(i.yaw,i.pitch)}:(()=>{let t=new zn(i.tgt[0],i.tgt[1],-i.tgt[2]),e=Ha(i.az,-i.el);return{p:t.clone().addScaledVector(e,-i.r),q:oc(i.az,-i.el)}})(),U_=new me;function oc(i,t){return new si().setFromRotationMatrix(U_.lookAt(new zn,Ha(i,t),new zn(0,1,0)))}var ip=i=>innerWidth<innerHeight?U.inside||Ct?74:i==="eye"?66:58:U.inside||Ct?62:i==="eye"?52:42,fn={v:0,wait:!1,el:Gt("veil"),set(i){i!==fn.v&&(fn.v=i,fn.el.style.opacity=i*i*(3-2*i))}},Ku=()=>U.inside&&!Oa&&!ue?.has(U.n),rp=(i,t)=>{for(let e of[1,2,3]){let[n,r]=Kn(e,i.x,-i.z),s=i.y-Ke.zero,a=t(n,r,s);if(a)return e+a}return""},Pd=i=>rp(i,(t,e,n)=>t>-2.7&&t<12&&e>-1.9&&e<8.5&&n>-3.4&&n<9&&(n>6.3?"r":Fa(n-Er))),F_=i=>rp(i,(t,e,n)=>t>-.1&&t<10.3&&e>-.1&&e<8.3&&n>-3.4&&n<8.9&&!(n>6.4&&(t<3.6||e<3))&&"w"),sp=(i,t)=>{let e=t*t*(3-2*t),n=new zn().lerpVectors(i.a.p,i.e.p,e);return n.y+=Math.sin(Math.PI*e)*i.up,n.y=Math.max(n.y,er(n.x,-n.z)+1.2),n},ih=()=>{fe&&(U.fov=fe.f,fe=null,Wr())};function za(i,t){if(Ct&&!i.tour){let s=te.view;Ga(),te.view=s}let e=np(i),n={p:Xe.position.clone(),q:Xe.quaternion.clone(),f:U.fov};U.view=i,U.mode=i.mode,U.box=i.box||null,U.walk=i.walk,U.k=i.k,U.f=i.f,U.fl=i.fl,U.n=i.n,U.z=i.z,U.room=i.room||0,U.inside=!!i.in;let r=Da=ip(i.mode);if(i.mode==="eye"?(U.pos.copy(e.p),U.yaw=i.yaw,U.pitch=i.pitch):(U.tgt.set(i.tgt[0],i.tgt[1],-i.tgt[2]),U.r=i.r,U.az=i.az,U.el=i.el),Gt("where").textContent=i.name,Gt("note").textContent=i.in&&!ue?.has(i.n)?Ns:i.note,document.body.dataset.mode=i.mode,document.body.dataset.in=i.id||"",clearTimeout(U.soon),i.in?Ds(i.n):(i.room||i.walk)&&(U.soon=setTimeout(()=>Ds(i.n||"g"),Sn?6e3:3200)),t||Od)fe=null,U.fov=r,Wr();else{let s=n.p.distanceTo(e.p);fe={t:0,T:ve(.7+s/160,.9,2.4),a:n,e,f:r,up:ve(s*.16,0,60),from:dn,cut:null};let a=Pd(n.p),o=60;if(!a||a!==Pd(e.p)){let l=Array.from({length:o+1},(h,f)=>F_(sp(fe,f/o))),c=l.findIndex(Boolean);c>=0&&(fe.cut=[Math.max(0,c-1)/o,Math.min(o,l.findLastIndex(Boolean)+1)/o])}}!fe&&Ku()&&fn.set(1),Ln(),lh()}function Wr(){if(U.mode==="eye")Xe.position.copy(U.pos),Xe.quaternion.copy(oc(U.yaw,U.pitch));else{let i=Ha(U.az,-U.el),t=U.tgt.clone().addScaledVector(i,-U.r),e=er(t.x,-t.z)+2;t.y<e&&(t.y=e),Xe.position.copy(t),Xe.up.set(0,1,0),Xe.lookAt(U.tgt)}}var O_={volvo:[2.48,1],honda:[1.95,.88],duster:[2.17,1.01]};function ju(i,t){for(let e of[1,2,3]){let[n,r]=Kn(e,i,t);if(n>-.35&&n<10.5&&r>-.35&&r<8.5){if(n>5.4&&n<10.6&&r<3.1&&Math.hypot(n-6.95,r-1.62)>1.2||e===dn&&n>8.8&&n<10&&r<4&&ue.foot(n,r,.012)>-1)continue;return!0}}return Ke.cars.some(([e,n,r,,s])=>{let a=Math.cos(s),o=Math.sin(s),[l,c]=O_[e];return Math.abs((i-n)*a+(t-r)*o)<l+.3&&Math.abs((t-r)*a-(i-n)*o)<c+.3})}function ap(i,t,e){if(U.mode!=="eye"){let E=U.az*Qe,b=U.r*.55*e;U.tgt.x+=(Math.sin(E)*i+Math.cos(E)*t)*b,U.tgt.z+=(-Math.cos(E)*i+Math.sin(E)*t)*b,hc();return}let n=U.yaw*Qe,r=U.pos.x,s=-U.pos.z;if(!Oa&&!(U.box&&!U.room)){let E=U.room&&!ue?.has(U.n)?U.n:"";if(U.room&&ue?.has(U.n)){let[b,d]=Kn(U.room,r,s);b>7&&d>4&&(E=[...jd[U.n]].find(S=>!ue.has(S))||"")}if(!U.room)for(let b of[1,2,3]){let[d,S]=Kn(b,r,s);Math.hypot(d-9.4,S-3)<5&&!ue&&(E="g"),d>-6&&d<0&&S>-3&&S<11&&!ue?.has("b")&&(E="b")}E&&(U.asked!==E&&(U.asked=E,Ds(E).then(()=>{U.asked=""})),(!U.room||!ue?.has(U.n))&&tp())}let a=dn?Kn(dn,r,s):[99,99],o=U.room&&U.room===dn&&ue.has(U.n),l=a[0]>5.4&&a[0]<11&&a[1]>.3&&a[1]<3.4,c=(o&&ue.stairs(...a,U.z)?1.05:U.room||U.box?1.6:l?1.9:3.4)*e,h=(Math.sin(n)*i+Math.cos(n)*t)*c,f=(Math.cos(n)*i-Math.sin(n)*t)*c,p=dn?Dn(dn).a:0,v=Math.cos(p),x=Math.sin(p),w=(E,b)=>[E*v+b*x,b*v-E*x],m=(E,b)=>[E*v-b*x,E*x+b*v];if(ue&&dn&&(o||!U.box&&!U.room)){let E=w(h,f),b=o?ue.guide(...a,U.z,...E):null;if(b){if([h,f]=m(b.a,b.b),Math.abs(i)>.3&&Math.abs(t)<.3){let[d,S]=m(b.x,b.y),L=i<0?-1:1,R=(Math.atan2(d*L,S*L)/Qe-U.yaw+540)%360-180;U.yaw=(U.yaw+ve(R*(1-Math.exp(-e*5)),-140*e,140*e)+360)%360}}else{let d=o?U.n:Fa(U.pos.y-Ke.zero-Er);[h,f]=m(...ue.gate(d,...a,...E))}}let u=r+h,M=s+f,A=(E,b=[1])=>{let d=(R,D)=>{let F=Math.cos(R)*D,N=Math.sin(R),V=Math.cos(R),J=r+(h*V-f*N)*F,j=s+(h*N+f*V)*F;return E(J,j)?[J,j]:null};for(let R of b)for(let D of[0,.3,-.3,.6,-.6,.9,-.9,1.2,-1.2]){let F=d(D,R);if(F)return F}let S=d(1.45,2),L=d(-1.45,2);return S&&L?null:S||L},T=(E,b,d,S)=>ue.has("b")&&E<-.3&&Math.abs(er(d,S)-Ke.zero+2.92)<.55;if(o){let E=(D,F)=>{let[N,V]=Kn(dn,D,F),J=ue.foot(N,V,U.z);return J===J?J:U.n==="b"&&(N<-1.6||V<.1||V>7.95)&&T(N,V,D,F)?-2.9:NaN},b=(D,F)=>{let N=E(D,F);return N===N},d=b(r,s)?A(b,[1,2.2]):[u,M];if(!d)return;[u,M]=d;let[S,L]=Kn(dn,u,M),R=E(u,M);R===R&&(U.z=R),U.n=Fa(U.z),U.f=Bi[U.n].f,U.pos.set(u,Bn(U.pos.y,Ke.zero+U.z+Er,1-Math.exp(-e*11)),-M),(U.n==="g"&&L<3.28&&S>5.2||U.n==="b"&&S<0&&!(ue.foot(S,L,U.z)>-9))&&(U.room=0,U.box=null,U.walk=1),Qu()}else if(U.room||U.box){if(!U.box)return;let[E,b]=Kn(U.k,u,M),d=U.box;[u,M]=zi(U.k,ve(E,d[0],d[1]),ve(b,d[2],d[3])),U.pos.set(u,U.fl,-M)}else{if(!ju(r,s)){let d=A((S,L)=>!ju(S,L));if(!d)return;[u,M]=d}u=ve(u,-150,150),M=ve(M,-150,150);let E=er(u,M)+1.65,b=Math.hypot(u-U.pos.x,M+U.pos.z);if(b<1&&(Math.abs(E-U.pos.y)>.9||Math.abs(E-1.65-er(U.pos.x,-U.pos.z))>1.05*b))return;if(U.pos.set(u,Bn(U.pos.y,E,1-Math.exp(-e*14)),-M),dn){let[d,S]=Kn(dn,u,M),L=(R,D)=>{U.room=U.k=te.house=dn,U.n=R,U.z=D,U.f=Bi[R].f};S>3.3&&S<4.2&&d>8.8&&d<10&&ue.foot(d,S,.012)>-1?L("g",.012):d>-1.6&&d<-.2&&S>.1&&S<7.95&&T(d,S,u,M)&&ue.foot(d,S,-2.92)>-9&&L("b",-2.92),Qu()}}}function Qu(){let i=U.room||dn,[t,e]=Kn(i,U.pos.x,-U.pos.z),n=U.n,r;if(!U.room)r=t<0&&U.pos.y-Ke.zero<.3?"sad":"";else if(n==="r"?t<4.2||t>10.1||e<3.52:t<.1||t>10.07||e<.1)r=Bi[n].out;else{if(!ue)return;let a=ue.where(t,e,U.z+Er);r=ue.stairs(t,e,U.z)?"lestnitsa":a==="g.living"?e>4.55?"kuhnya":"gostinaya":Qd[a]}if(r===void 0||document.body.dataset.in===r&&U.said===i)return;U.said=i;let s=r==="sad"?Ba(i,0):r==="lestnitsa"?{name:`\u0414\u043E\u043C ${i}, \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430`,note:"\u043E\u0442\u0434\u0435\u043B\u043A\u0430 \u2014 \u044D\u0441\u043A\u0438\u0437"}:r?/balkon|^terrasa/.test(r)?Ba(i,U.f):ep(i,r):ac.street();Gt("where").textContent=s.name,Gt("note").textContent=s.note,document.body.dataset.in=r,r!=="lestnitsa"&&(te.view=r?/^sad|balkon|^terrasa/.test(r)?La(i,U.f):`dom${i}-${r}`:"street"),lh()}function hc(){U.tgt.x=ve(U.tgt.x,-1100,500),U.tgt.z=ve(U.tgt.z,-900,900),U.tgt.y=Bn(U.tgt.y,Math.max(er(U.tgt.x,-U.tgt.z),0)+3,.2),U.r=ve(U.r,9,1900),U.el=ve(U.el,1.5,88)}var Rs=new Map,Ua=0,Ts=null,Gr=null;gn.addEventListener("pointerdown",i=>{gn.setPointerCapture(i.pointerId),Rs.set(i.pointerId,[i.clientX,i.clientY,i.button]),ih(),Ua=0,Ts=null,Gr=Ct?.run&&Rs.size===1?[i.clientX,i.clientY]:null});gn.addEventListener("pointermove",i=>{let t=Rs.get(i.pointerId);if(!t)return;if(Ct?.run){if(Gr&&Math.hypot(i.clientX-Gr[0],i.clientY-Gr[1])<6)return;Gr=null,Xr(!0)}let e=i.clientX-t[0],n=i.clientY-t[1];t[0]=i.clientX,t[1]=i.clientY;let r=U.fov/gn.clientHeight;if(Rs.size===2){let[s,a]=[...Rs.values()],o=Math.hypot(s[0]-a[0],s[1]-a[1]),l=[(s[0]+a[0])/2,(s[1]+a[1])/2];Ua&&lp(Ua/o),Ts&&U.mode==="orbit"&&Ld(l[0]-Ts[0],l[1]-Ts[1]),Ua=o,Ts=l}else U.mode==="eye"?(U.yaw=(U.yaw-e*r+360)%360,U.pitch=ve(U.pitch+n*r,-75,75)):t[2]===2||i.shiftKey?Ld(e,n):(U.az=(U.az+e*.28)%360,U.el+=n*.22,hc());Ln()});var op=i=>{Rs.delete(i.pointerId),Ua=0,Ts=null,Gr&&i.type==="pointerup"&&Xr(),Gr=null};gn.addEventListener("pointerup",op);gn.addEventListener("pointercancel",op);gn.addEventListener("contextmenu",i=>i.preventDefault());function Ld(i,t){let e=U.az*Qe,n=U.r/gn.clientHeight*1.1;U.tgt.x-=(Math.cos(e)*i-Math.sin(e)*t)*n,U.tgt.z-=(Math.sin(e)*i+Math.cos(e)*t)*n,hc()}function lp(i){U.mode==="eye"?U.fov=ve(U.fov*i,14,78):(U.r*=i,hc()),Ln()}gn.addEventListener("wheel",i=>{i.preventDefault(),ih(),lp(Math.exp(ve(i.deltaY,-120,120)*.0013))},{passive:!1});var li={},cp=i=>/INPUT|SELECT|TEXTAREA/.test(i.target.tagName)&&i.target.type!=="checkbox";addEventListener("keydown",i=>{cp(i)||i.ctrlKey||i.metaKey||i.altKey||(li[i.code]=1,/^Arrow/.test(i.code)&&(i.target===gn||i.target===document.body)&&i.preventDefault())});addEventListener("keyup",i=>{li[i.code]=0});addEventListener("blur",()=>{for(let i in li)li[i]=0});var As={f:0,s:0};{let i=Gt("pad"),t=Gt("nub"),e=null,n=s=>{let a=i.getBoundingClientRect(),o=ve((s.clientX-a.left)/a.width*2-1,-1,1),l=ve((s.clientY-a.top)/a.height*2-1,-1,1);As.s=Math.abs(o)<.15?0:o,As.f=Math.abs(l)<.15?0:-l,t.style.transform=`translate(${o*26}px,${l*26}px)`,Ln()};i.addEventListener("pointerdown",s=>{e=s.pointerId,i.setPointerCapture(e),n(s)}),i.addEventListener("pointermove",s=>{s.pointerId===e&&n(s)});let r=()=>{e=null,As.f=As.s=0,t.style.transform=""};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}var Ct=null,Pa=null,Dd="sound/amberlight.mp3",Si=Ed(()=>tc?URL.createObjectURL(new Blob([cc(tc(Dd))],{type:"audio/mpeg"})):Dd+Bd,()=>Ar()),up=()=>Si.play(!!Ct&&(Ct.run||Ct.t>=Ct.W.T)&&!document.hidden,Ct?.jump>=0,document.hidden,!!Ct?.run),Us=i=>{i?Pa||navigator.wakeLock?.request("screen").then(t=>{Ct?.run?Pa=t:t.release()}).catch(()=>{}):(Pa?.release().catch(()=>{}),Pa=null)},rh=()=>{let i=Ct.W.at(Ct.t),t=Ct.k,[e,n]=zi(t,i.u,i.v),r=Fa(i.z),s=r==="g"&&i.u>5.2&&i.v<3.35;return{tour:1,mode:"eye",pos:[e,n,Ke.zero+i.z+Er],yaw:(i.yaw-Dn(t).a/Qe+720)%360,pitch:i.pitch,k:t,n:r,z:i.z,f:Bi[r].f,room:s?0:t,in:!s,walk:1,name:`\u0414\u043E\u043C ${t}, \u0440\u0443\u043C\u0442\u0443\u0440`,note:innerWidth<600&&innerWidth<innerHeight?"\u043F\u043E\u0432\u0435\u0440\u043D\u0438\u0442\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0442\u0430\u043A \u0432\u0438\u0434\u043D\u043E \u0431\u043E\u043B\u044C\u0448\u0435":"\u043E\u0442 \u0434\u043E\u0440\u043E\u0433\u0438 \u0434\u043E \u0442\u0435\u0440\u0440\u0430\u0441\u044B \u043D\u0430 \u043A\u0440\u044B\u0448\u0435"}};function hp(i,t){te.house=i;let e=Ct={k:i,W:wd(i,(r,s)=>{let[a,o]=zi(i,r,s);return er(a,o)-Ke.zero}),t:0,run:!0,rate:0,beat:.016,jump:-1,wait:0};Si.at(0);let n=Gt("views").querySelector(":focus-visible");Ar(),n&&Gt("play").focus({preventScroll:!0}),Tr(),za(rh(),t),te.view=`dom${i}-rumtur`,Us(!0),(async()=>{for(let r of"gbur")await Si.ahead(40,2500),Ct===e&&await Ds(r)})()}function Ga(){if(!Ct)return;let i=Gt("tour").querySelector(":focus-visible");if(Ct=null,Us(!1),Ar(),i&&Gt("views").querySelector("[data-v=tour]").focus({preventScroll:!0}),Tr(),!U.room){let t=ac.street();te.view="street",Gt("where").textContent=t.name,Gt("note").textContent=t.note}lh()}function Xr(i){Ct.run=!1,i&&(Ct.rate=0),Us(!1),Ar()}function sh(){let i=Ct.t>=Ct.W.T;if(i&&(Ct.jump=0),Ct.run=!0,Us(!0),Ar(),i)return;let t=rh(),e=np(t);(e.p.distanceTo(Xe.position)>.03||e.q.angleTo(Xe.quaternion)>.01)&&za(t)}function fp(i){ih(),Ct.jump=Ct.W.legs[i].from,Ct.run=!0,Us(!0),Ar()}function B_(i,t){let e=ue?.has("g"),n=e&&[..."bur"].every(o=>ue.has(o)),r=Gt("note");if(Oa&&!n){Ga(),r.textContent="\u043A\u043E\u043C\u043D\u0430\u0442\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C";return}e&&(Ct.wait+=i);let s=n||Ct.wait>5||Ct.t<Ct.W.door,a=Ct.run&&s&&!t&&fn.v<.5&&Ct.jump<0;Ct.run&&!U.room&&s===(r.textContent===Ns)&&(s?r.textContent=U.view.note:tp()),Ct.beat=Bn(Ct.beat,Math.min(i,.05),.1),Ct.rate=ve(Ct.rate+(a?i:-i)/.6,0,1),Ct.rate>0&&(Ct.t=Math.min(Ct.W.T,Ct.t+Ct.beat*Ct.rate),dp(),jn=2,Ct.t>=Ct.W.T?Xr(!0):Ar())}function dp(){let i=rh();U.pos.set(i.pos[0],i.pos[2],-i.pos[1]),Object.assign(U,{mode:"eye",box:null,walk:1,yaw:i.yaw,pitch:i.pitch,k:i.k,n:i.n,z:i.z,f:i.f,room:i.room,inside:i.in}),i.room?Qu():document.body.dataset.in&&(document.body.dataset.in="",Gt("where").textContent=i.name,Gt("note").textContent=i.note),Wr()}var lc=[...document.querySelectorAll("#legs button")],z_=lc.map(i=>i.querySelector("u"));function Ar(){let i=document.body.classList;if(i.toggle("touring",!!Ct),i.toggle("resting",!!Ct&&!Ct.run),up(),!Ct)return;let t=Gt("sound"),e=Si.on&&!Si.barred?"on":"off";t.dataset.s!==e&&(t.dataset.s=e,t.ariaLabel=e==="on"?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443"),t.hidden!==Si.lost&&(t.hidden=Si.lost);let n=Ct.t>=Ct.W.T,r=Ct.run?"pause":n?"again":"play",s=Gt("play");s.dataset.s!==r&&(s.dataset.s=r,s.ariaLabel=s.lastElementChild.textContent={pause:"\u041F\u0430\u0443\u0437\u0430",play:"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",again:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430"}[r]),Ct.W.legs.forEach((a,o)=>{let l=ve((Ct.t-a.from)/(a.to-a.from),0,1);z_[o].style.transform=`scaleX(${l.toFixed(3)})`;let c=Ct.t>=a.from&&(Ct.t<a.to||o===3);lc[o].ariaCurrent!==String(c)&&(lc[o].ariaCurrent=c)})}addEventListener("keydown",i=>{!Ct||cp(i)||i.ctrlKey||i.metaKey||i.altKey||(i.code==="Escape"?(Ga(),Es(te.view)):i.code==="Space"&&!i.repeat&&!i.target.closest?.("button")&&(i.preventDefault(),Ct.run?Xr():sh()))});document.addEventListener("visibilitychange",()=>{Pa=null,!document.hidden&&Ct?.run&&Us(!0),up()});var pp=[["\u0414\u043E\u043C 1",()=>{let i=Dn(1);return[i.x,i.y,i.z+10.6]}],["\u0414\u043E\u043C 2",()=>{let i=Dn(2);return[i.x,i.y,i.z+10.6]}],["\u0414\u043E\u043C 3",()=>{let i=Dn(3);return[i.x,i.y,i.z+10.6]}],["\u0423\u0447\u0430\u0441\u0442\u043E\u043A",()=>[10,0,72]],["\u0413\u043E\u0440\u0430, 67 \u043C",()=>[-490,-25,84]],["\u0427\u0451\u0440\u043D\u043E\u0435 \u043C\u043E\u0440\u0435",()=>[-2300,900,4]]],k_=pp.map(([i])=>{let t=document.createElement("span");return t.textContent=i,Gt("tags").append(t),t});function H_(){let i=Gt("cap").getBoundingClientRect(),t=gn.getBoundingClientRect(),e=gn.clientWidth,n=gn.clientHeight,r=te.names&&U.mode==="orbit"&&!fe,s=new zn,a=pp.map(([f,p],v)=>{let[x,w,m]=p();s.set(x,m,-w).project(Xe);let u=(s.x+1)/2*e,M=(1-s.y)/2*n,A=f.length*4.6+14,T=v<3?U.r<420:v>3||U.r>=420,E=!(u<i.right-t.left+60&&M<i.bottom-t.top+40);return r&&T&&E&&s.z<1&&u>A&&u<e-A&&M>34&&M<n-6?[u,M]:null}),[o,l,c]=a.slice(0,3).filter(Boolean).sort((f,p)=>f[0]-p[0]),h=(f,p)=>f&&p&&Math.abs(f[0]-p[0])<60&&Math.abs(f[1]-p[1])<28;h(o,c)&&(c[1]=o[1]-28);for(let f=0;f<3;f++)for(let p of[o,c])h(p,l)&&(l[1]=p[1]-28);a.forEach((f,p)=>{let v=k_[p];v.hidden=!f,f&&(v.style.transform=`translate(-50%,-100%) translate(${f[0].toFixed(1)}px,${f[1].toFixed(1)}px)`)})}var ka=544,fc=(i,t,e=te.trees)=>{let n=mn("sea"),r=(((i-1)*4+t)*3+e)*ka;return n.subarray(r,r+ka)},ah=i=>{let t=0,e=0;for(let n of i)n>15&&t++,n>e&&(e=n);return[t*.25,e/50]},G_=(i,t=1)=>i.toFixed(t).replace(".",",");function mp(){let i=[3,2,1,0].map(t=>{let[e,n]=ah(fc(te.house,t));return`<button class="row" data-f="${t}" aria-pressed="${U.k===te.house&&U.f===t&&U.mode==="eye"}"><b>${["\u0421\u0430\u0434","1-\u0439 \u044D\u0442\u0430\u0436","2-\u0439 \u044D\u0442\u0430\u0436","\u0422\u0435\u0440\u0440\u0430\u0441\u0430"][t]}</b><i><u style="width:${(e/112*100).toFixed(1)}%"></u></i><span>${Math.round(e)}\xB0</span></button>`});Gt("rows").innerHTML=i.join(""),document.querySelectorAll("#houses button").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.k===te.house)),gp()}function gp(){let i=U.mode==="eye"&&U.f!==void 0?U.f:3,t=fc(te.house,i),e=Gt("chart"),n=e.clientWidth||280,r=92,s=4.2,a=x=>x/(ka-1)*n,o=x=>74-x/s*62,l="M0 74";for(let x=0;x<ka;x+=2)l+=`L${a(x).toFixed(1)} ${o(t[x]/50).toFixed(1)}`;l+=`L${n} 74Z`;let[c,h]=ah(t),f=0,p=0;for(let x=90;x<260;x++)t[x]<5&&(f+=x,p++);let v=p>24?`<text x="${a(f/p).toFixed(0)}" y="66" text-anchor="middle" class="h">\u0433\u043E\u0440\u0430</text>`:"";e.setAttribute("viewBox",`0 0 ${n} ${r}`),e.innerHTML=`<rect id="fovBox" y="8" height="66" class="f"/><path d="${l}" class="s"/><path d="M0 74H${n}" class="b"/>${v}`+[[227.2,"\u042E\u0417","start"],[272.2,"\u0417","middle"],[317.2,"\u0421\u0417","middle"],[359,"\u0421","end"]].map(([x,w,m])=>`<text x="${a((x-225)*4).toFixed(0)}" y="89" text-anchor="${m}">${w}</text>`).join(""),Gt("sum").textContent=`\u0414\u043E\u043C ${te.house}, ${L_[i]}: \u043C\u043E\u0440\u0435 \u0432\u0438\u0434\u043D\u043E \u0432 \u0441\u0435\u043A\u0442\u043E\u0440\u0435 \u043E\u043A\u043E\u043B\u043E ${Math.round(c)}\xB0, \u043F\u043E\u043B\u043E\u0441\u0430 \u0432\u043E\u0434\u044B \u0434\u043E ${G_(h)}\xB0 \u0432\u044B\u0441\u043E\u0442\u043E\u0439.`,vp()}function vp(){let i=Gt("fovBox");if(!i)return;if(U.mode!=="eye"){i.setAttribute("width",0);return}let t=Gt("chart").clientWidth||280,e=Math.atan(Math.tan(U.fov*Qe/2)*Xe.aspect)/Qe,n=U.yaw;n<90&&(n+=360);let r=ve((n-e-225)/136,0,1),s=ve((n+e-225)/136,0,1);i.setAttribute("x",r*t),i.setAttribute("width",Math.max(0,(s-r)*t))}var Nd=i=>`${String(Math.floor(i)).padStart(2,"0")}:${String(Math.round(i%1*60)%60).padStart(2,"0")}`;function oh(i){let t=12,e=24;for(let n=0;n<30;n++){let r=(t+e)/2;uc(i,r).h>-.25?t=r:e=r}return t}function Hr(){let i=oh(te.day),t=uc(te.day,i),e=t.az+Gd,n=te.house,r=fc(n,3),s=Math.round((e-225)*4),a=s>=0&&s<ka&&r[s]>5;Gt("clock").textContent=Nd(te.hour),Gt("sunset").textContent=`\u0417\u0430\u043A\u0430\u0442 \u0432 ${Nd(i)}: \u0441 \u0442\u0435\u0440\u0440\u0430\u0441\u044B \u0434\u043E\u043C\u0430 ${n} \u0441\u043E\u043B\u043D\u0446\u0435 \u0441\u0430\u0434\u0438\u0442\u0441\u044F ${a?"\u0432 \u043C\u043E\u0440\u0435":"\u0437\u0430 \u0433\u043E\u0440\u0443"}.`}var Ud="";function lh(){let i=document.body.dataset.in,t=i&&Bi[U.n]?U.n:"";document.querySelectorAll("#views button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.v===te.view||e.dataset.v==="inside"&&(!!Ls[i]||i==="lestnitsa"))),t&&t!==Ud&&(Ud=t,Gt("list").innerHTML=[...Object.entries(Ls).filter(([,e])=>e[0]===t).map(([e,n])=>[e,n[2]]),[Bi[t].out,/terrasa/.test(Bi[t].out)?"\u0422\u0435\u0440\u0440\u0430\u0441\u0430":"\u0411\u0430\u043B\u043A\u043E\u043D"]].map(([e,n])=>`<button data-r="${e}">${n}</button>`).join("")),document.querySelectorAll("#floors button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.n===t)),document.querySelectorAll("#list button").forEach(e=>{let n=e.dataset.r===i;if(e.setAttribute("aria-pressed",n),n){let r=Gt("rooms"),s=Gt("floors").offsetWidth+6,a=e.offsetLeft-r.offsetLeft;r.scrollWidth>r.clientWidth&&(a-s<r.scrollLeft||a+e.offsetWidth>r.scrollLeft+r.clientWidth)&&(r.scrollLeft=a-s-Math.max(0,r.clientWidth-s-e.offsetWidth)/2)}}),Ke&&mp()}var Xu={sad:0,1:1,2:2,terrasa:3};function wr(i,t){if(ac[i])return te.view=i,za(ac[i](),t),!0;let e=/^dom([123])-([a-z0-9-]+)$/.exec(i),n=e&&+e[1],r=e?.[2];return r==="rumtur"?(hp(n,t),!0):!e||!(r in Xu)&&!Ls[r]&&!/^(niz|krysha)-terrasa$/.test(r)?!1:(te.house=n,te.view=i,za(r in Xu?Ba(n,Xu[r]):ep(n,r),t),Hr(),!0)}var La=(i,t)=>`dom${i}-${["sad","1","2","terrasa"][t]}`,th=!1,Es=i=>{if(location.hash.slice(1)!==i){th=!0;try{history.replaceState(null,"","#"+i)}catch{}th=!1}};function V_(){Gt("views").onclick=t=>{let e=t.target.closest("button")?.dataset.v;e==="inside"&&(e=`dom${te.house}-gostinaya`),e==="tour"&&(e=`dom${te.house}-rumtur`),e&&(wr(e),Es(e))};let i=t=>{let e=t==="balkon"?La(te.house,1):t==="verh-balkon"?La(te.house,2):`dom${te.house}-${t==="terrasa"?"krysha-terrasa":t}`;wr(e),Es(e)};Gt("rooms").onclick=t=>{let e=t.target.closest("button"),n=document.body.dataset.in;if(e?.dataset.r)i(e.dataset.r);else if(e){let r=e.dataset.n;i(P_.find(s=>s.includes(n))?.[Bi[r].f]||Bi[r].main)}},Gt("houses").onclick=t=>{let e=+t.target.closest("button")?.dataset.k;if(e){te.house=e;let n=document.body.dataset.in,r=U.mode==="eye"&&U.f!==void 0?U.f:3,s=Ls[n]||n==="niz-terrasa"?`dom${e}-${n}`:/krysha-terrasa$/.test(te.view)?`dom${e}-krysha-terrasa`:La(e,r);wr(s),Es(s),Hr()}},Gt("play").onclick=()=>{Ct.run?Xr():sh()},Gt("quit").onclick=()=>{Ga(),Es(te.view)},Gt("legs").onclick=t=>{let e=t.target.closest("button");e&&fp(lc.indexOf(e))},Gt("sound").onclick=()=>Si.toggle(Ct.t),Gt("rows").onclick=t=>{let e=t.target.closest("button");if(e){let n=La(te.house,+e.dataset.f);wr(n),Es(n)}},Gt("trees").onchange=t=>{te.trees=+t.target.value,Zu(),mp(),Hr()},Gt("hour").oninput=t=>{te.hour=+t.target.value,Na(),Hr()},Gt("season").onchange=t=>{te.day=+t.target.value,Na(),Hr()},Gt("dusk").onclick=()=>{te.hour=Math.round((oh(te.day)-.12)*20)/20,Gt("hour").value=te.hour,Na(),Hr()},Gt("names").onchange=t=>{te.names=t.target.checked,Ln()},Gt("edge").onchange=t=>{te.edge=t.target.checked,Ln()},Gt("fold").onclick=()=>{let t=document.body.classList.toggle("folded");Gt("fold").setAttribute("aria-expanded",!t),Gt("fold").textContent=t?"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C":"\u0421\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C",Tr()},addEventListener("hashchange",()=>{th||wr(location.hash.slice(1))}),addEventListener("resize",Tr),new ResizeObserver(()=>Ke&&gp()).observe(Gt("chart"))}var Cs=0,Is=0,tr=Math.min(devicePixelRatio||1,Sn?1.6:2),qu=tr,kr=0,Ra=0,Fd=0,Jl=0,Da=0;function Tr(){let i=gn.parentElement.getBoundingClientRect();Cs=Math.max(1,i.width|0),Is=Math.max(1,i.height|0),Je.setPixelRatio(tr),Je.setSize(Cs,Is,!1);let t=ip(U.mode);U.view&&!fe&&Da&&t!==Da&&(U.fov=ve(U.fov*t/Da,14,78)),Da=t,Ln()}function Ql(){Xe.aspect=zr.aspect=Cs/Is,Xe.fov=zr.fov=U.fov;let i=Math.max(1.2,Xe.position.y);Xe.near=U.mode==="eye"||fe?.cut?.08:ve(U.r*.02,.15,8),Xe.updateProjectionMatrix(),zr.near=ve(i*.6,1,60),zr.updateProjectionMatrix(),zr.position.copy(Xe.position),zr.quaternion.copy(Xe.quaternion),ue&&(Xe.updateMatrixWorld(),ue.mirror(Xe,gn.width,gn.height)),br.visible=te.edge&&U.mode==="orbit",Je.clear(),Je.render(Vr,zr),Je.clearDepth(),Je.render(pn,Xe),H_(),vp()}function xp(i){requestAnimationFrame(xp);let t=(i-Fd)/1e3||.016,e=Math.min(.1,t);Fd=i,document.hidden||_p(e,t<.4)}function _p(i,t=!0){let e=Ku(),n=fn.wait&&!e;if(e!==fn.wait&&(fn.wait=e,e&&(fn.el.textContent=Ns)),fn.v<=0&&!e&&fn.el.firstChild&&(fn.el.textContent=""),fe?.cut){let r=fe.cut;fe.t=Math.min(r[0],fe.t+i/fe.T),e=(r[0]-fe.t)*fe.T<.16,fe.t>=r[0]&&fn.v>=1&&(fe.t=r[1],fe.cut=null,n=!0)}else fe&&(fe.t+=i/fe.T);if(Ct?.jump>=0&&(e=!0,fn.v>=1&&(Ct.t=Ct.jump,Ct.jump=-1,Ct.rate=0,Si.at(Ct.t),dp(),Ar(),Ln(),n=!Ku())),(e?fn.v<1:fn.v>0)&&(fn.set(ve(fn.v+(e?i/.16:-i/.3),0,1)),Ln()),fe){let r=ve(fe.t,0,1),s=r*r*(3-2*r),{a,e:o}=fe;Xe.position.copy(sp(fe,r)),Xe.quaternion.slerpQuaternions(a.q,o.q,s),U.fov=Bn(a.f,fe.f,s),r>=1&&(fe=null,Wr()),jn=2}else{let r=(li.KeyW||li.ArrowUp?1:0)-(li.KeyS||li.ArrowDown?1:0)+As.f,s=(li.KeyD?1:0)-(li.KeyA?1:0)+As.s,a=(li.ArrowRight?1:0)-(li.ArrowLeft?1:0);Ct&&(Ct.run&&(r||s||a)&&Xr(!0),(Ct.run||Ct.rate>0)&&B_(i,e)),a&&(U.mode==="eye"?U.yaw=(U.yaw+a*55*i+360)%360:U.az=(U.az+a*45*i+360)%360,Ln()),(r||s)&&(ap(r,s,i),Ln()),jn&&Wr()}if(Si.step(i),Od||(Jl+=i,Jl>(Sn?.066:.033)&&(on.uTime.value+=Jl,Jl=0,jn=Math.max(jn,1))),U.walk&&!Ju&&!fe&&[1,2,3].some(r=>{let s=Dn(r);return Math.hypot(U.pos.x-s.x,-U.pos.z-s.y)<13})&&Ds(),n)for(let r=0;r<6;r++)sc(0);if(sc(i),jn>0){jn--;let r=performance.now();Ql();let s=performance.now()-r;t&&(Ra=Bn(Ra,i*1e3,.08)),Ra>44&&tr>.8&&s<200?(tr=Math.max(.8,tr*.85),kr<0&&(qu=tr),kr=0,Ra=20,Tr()):Ra<19?(kr+=i,kr>1.5&&tr<qu*.99&&(tr=Math.min(qu,tr/.85),kr=-2.5,Tr())):kr>0&&(kr=0)}}try{await T_(),V_(),Kd(),Na(),Zu(),Tr(),wr(location.hash.slice(1),!0)||wr("overview",!0),Hr(),Jd(),Ql(),document.body.classList.add("ready"),requestAnimationFrame(xp),globalThis.SCENE={KEYS:Ca,M:ae,C:U,U:on,state:te,cam:Xe,renderer:Je,near:pn,far:Vr,open:wr,go:za,draw:Ql,advance:_p,place:Wr,setTime:Na,setTrees:Zu,floorView:Ba,groundAt:er,strip:fc,stat:ah,house:Dn,local:zi,look:oc,dirOf:Ha,resize:Tr,sunAt:uc,sunset:oh,rooms:Ds,get IN(){return ue},step:ap,toLocal:Kn,solid:ju,roomsFrame:sc,tour:hp,leap:fp,endTour:Ga,rest:Xr,onwards:sh,get T(){return Ct},MUS:Si,fix:i=>{Object.assign(U,i),fe=null,Wr();for(let t=0;t<8;t++)sc(0);Ql()}}}catch(i){console.error(i),Gt("say").textContent="\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0446\u0435\u043D\u0443. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",Gt("pct").textContent=""}
/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.4
*/
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
