(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Da="172",ss={ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bh=0,Qa=1,Th=2,Ec=1,wc=2,Hn=3,si=0,an=1,_n=2,ni=0,rs=1,tl=2,el=3,nl=4,Ah=5,vi=100,Rh=101,Ch=102,Ph=103,Dh=104,Lh=200,Ih=201,Uh=202,zh=203,ko=204,Ho=205,Nh=206,Fh=207,Oh=208,Bh=209,kh=210,Hh=211,Gh=212,Vh=213,Wh=214,Go=0,Vo=1,Wo=2,ls=3,Xo=4,Yo=5,qo=6,Zo=7,bc=0,Xh=1,Yh=2,ii=0,qh=1,Zh=2,Kh=3,Tc=4,$h=5,jh=6,Jh=7,Ac=300,cs=301,hs=302,Ko=303,$o=304,Gr=306,us=1e3,yi=1001,jo=1002,bn=1003,Qh=1004,Ys=1005,Cn=1006,to=1007,Mi=1008,Yn=1009,Rc=1010,Cc=1011,Fs=1012,La=1013,Si=1014,Vn=1015,Gs=1016,Ia=1017,Ua=1018,ds=1020,Pc=35902,Dc=1021,Lc=1022,wn=1023,Ic=1024,Uc=1025,os=1026,fs=1027,zc=1028,za=1029,Nc=1030,Na=1031,Fa=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,Jo=35840,Qo=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37808,oa=37809,aa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,_a=37820,va=37821,Dr=36492,xa=36494,ya=36495,Fc=36283,Ma=36284,Sa=36285,Ea=36286,tu=3200,eu=3201,Oc=0,nu=1,Gn="",tn="srgb",ps="srgb-linear",zr="linear",Ae="srgb",Pi=7680,il=519,iu=512,su=513,ru=514,Bc=515,ou=516,au=517,lu=518,cu=519,wa=35044,sl="300 es",Wn=2e3,Nr=2001;class Ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rl=1234567;const Ds=Math.PI/180,Os=180/Math.PI;function Pn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Oa(i,t){return(i%t+t)%t}function hu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function uu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function du(i,t,e,n){return Ls(i,t,1-Math.exp(-e*n))}function fu(i,t=1){return t-Math.abs(Oa(i,t*2)-t)}function pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _u(i,t){return i+Math.random()*(t-i)}function vu(i){return i*(.5-Math.random())}function xu(i){i!==void 0&&(rl=i);let t=rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yu(i){return i*Ds}function Mu(i){return i*Os}function Su(i){return(i&i-1)===0&&i!==0}function Eu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ke={DEG2RAD:Ds,RAD2DEG:Os,generateUUID:Pn,clamp:le,euclideanModulo:Oa,mapLinear:hu,inverseLerp:uu,lerp:Ls,damp:du,pingpong:fu,smoothstep:pu,smootherstep:mu,randInt:gu,randFloat:_u,randFloatSpread:vu,seededRandom:xu,degToRad:yu,radToDeg:Mu,isPowerOfTwo:Su,ceilPowerOfTwo:Eu,floorPowerOfTwo:wu,setQuaternionFromProperEuler:bu,normalize:Te,denormalize:En};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,e,n,s,r,a,o,l,c){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],w=s[1],y=s[4],v=s[7],U=s[2],R=s[5],P=s[8];return r[0]=a*_+o*w+l*U,r[3]=a*m+o*y+l*R,r[6]=a*f+o*v+l*P,r[1]=c*_+u*w+h*U,r[4]=c*m+u*y+h*R,r[7]=c*f+u*v+h*P,r[2]=d*_+p*w+g*U,r[5]=d*m+p*y+g*R,r[8]=d*f+p*v+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=e*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(eo.makeScale(t,e)),this}rotate(t){return this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new he;function kc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){const i=Fr("canvas");return i.style.display="block",i}const ol={};function ts(i){i in ol||(ol[i]=!0,console.warn(i))}function Au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ru(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const al=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){const i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?zr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:al,fromXYZ:ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:al,fromXYZ:ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const _e=Pu();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Di;class Du{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Fr("canvas")),Di.width=t.width,Di.height=t.height;const n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lu=0;class Hc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(no(s[a].image)):r.push(no(s[a]))}else r=no(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function no(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Du.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Iu=0;class en extends Ti{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,n=yi,s=yi,r=Cn,a=Mi,o=wn,l=Yn,c=en.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Pn(),this.name="",this.source=new Hc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Ac;en.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,n=0,s=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(p+1)/2,U=(f+1)/2,R=(u+d)/4,P=(h+_)/4,I=(g+m)/4;return y>v&&y>U?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=P/n):v>U?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=P/r,s=I/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-_)/w,this.z=(d-u)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uu extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Hc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Uu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gc extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zu extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==p||u!==g){let m=1-o;const f=l*d+c*p+u*g+h*_,w=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const U=Math.sqrt(y),R=Math.atan2(U,f*w);m=Math.sin(m*R)/U,o=Math.sin(o*R)/U}const v=o*w;if(l=l*m+d*v,c=c*m+p*v,u=u*m+g*v,h=h*m+_*v,m===1-o){const U=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=U,c*=U,u*=U,h*=U}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*p-c*d,t[e+1]=l*g+u*d+c*h-o*p,t[e+2]=c*g+u*p+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new A,cl=new wi;class Vs{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),Zs.subVectors(this.max,vs),Li.subVectors(t.a,vs),Ii.subVectors(t.b,vs),Ui.subVectors(t.c,vs),qn.subVectors(Ii,Li),Zn.subVectors(Ui,Ii),ci.subVectors(Li,Ui);let e=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-ci.z,ci.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,ci.z,0,-ci.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-ci.y,ci.x,0];return!so(e,Li,Ii,Ui,Zs)||(e=[1,0,0,0,1,0,0,0,1],!so(e,Li,Ii,Ui,Zs))?!1:(Ks.crossVectors(qn,Zn),e=[Ks.x,Ks.y,Ks.z],so(e,Li,Ii,Ui,Zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new A,new A,new A,new A,new A,new A,new A,new A],yn=new A,qs=new Vs,Li=new A,Ii=new A,Ui=new A,qn=new A,Zn=new A,ci=new A,vs=new A,Zs=new A,Ks=new A,hi=new A;function so(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);const o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Nu=new Vs,xs=new A,ro=new A;class Vr{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(ro)),this.expandByPoint(xs.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new A,oo=new A,$s=new A,Kn=new A,ao=new A,js=new A,lo=new A;class Wr{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oo.copy(t).add(e).multiplyScalar(.5),$s.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(oo);const r=t.distanceTo(e)*.5,a=-this.direction.dot($s),o=Kn.dot(this.direction),l=-Kn.dot($s),c=Kn.lengthSq(),u=Math.abs(1-a*a);let h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(oo).addScaledVector($s,d),p}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){ao.subVectors(e,t),js.subVectors(n,t),lo.crossVectors(ao,js);let a=this.direction.dot(lo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(js.crossVectors(Kn,js));if(l<0)return null;const c=o*this.direction.dot(ao.cross(Kn));if(c<0||l+c>a)return null;const u=-o*Kn.dot(lo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pe{constructor(t,e,n,s,r,a,o,l,c,u,h,d,p,g,_,m){Pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,p,g,_,m)}set(t,e,n,s,r,a,o,l,c,u,h,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),a=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,p=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;e[0]=d-_*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,p=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=a*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,Ou)}lookAt(t,e,n){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),$n.crossVectors(n,cn),$n.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),$n.crossVectors(n,cn)),$n.normalize(),Js.crossVectors(cn,$n),s[0]=$n.x,s[4]=Js.x,s[8]=cn.x,s[1]=$n.y,s[5]=Js.y,s[9]=cn.y,s[2]=$n.z,s[6]=Js.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],w=n[3],y=n[7],v=n[11],U=n[15],R=s[0],P=s[4],I=s[8],E=s[12],M=s[1],C=s[5],k=s[9],N=s[13],Z=s[2],Y=s[6],q=s[10],Q=s[14],W=s[3],xt=s[7],it=s[11],yt=s[15];return r[0]=a*R+o*M+l*Z+c*W,r[4]=a*P+o*C+l*Y+c*xt,r[8]=a*I+o*k+l*q+c*it,r[12]=a*E+o*N+l*Q+c*yt,r[1]=u*R+h*M+d*Z+p*W,r[5]=u*P+h*C+d*Y+p*xt,r[9]=u*I+h*k+d*q+p*it,r[13]=u*E+h*N+d*Q+p*yt,r[2]=g*R+_*M+m*Z+f*W,r[6]=g*P+_*C+m*Y+f*xt,r[10]=g*I+_*k+m*q+f*it,r[14]=g*E+_*N+m*Q+f*yt,r[3]=w*R+y*M+v*Z+U*W,r[7]=w*P+y*C+v*Y+U*xt,r[11]=w*I+y*k+v*q+U*it,r[15]=w*E+y*N+v*Q+U*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*p-n*l*p)+_*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+m*(+e*c*h-e*o*p-r*a*h+n*a*p+r*o*u-n*c*u)+f*(-s*o*u-e*l*h+e*o*d+s*a*h-n*a*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],w=h*m*c-_*d*c+_*l*p-o*m*p-h*l*f+o*d*f,y=g*d*c-u*m*c-g*l*p+a*m*p+u*l*f-a*d*f,v=u*_*c-g*h*c+g*o*p-a*_*p-u*o*f+a*h*f,U=g*h*l-u*_*l-g*o*d+a*_*d+u*o*m-a*h*m,R=e*w+n*y+s*v+r*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return t[0]=w*P,t[1]=(_*d*r-h*m*r-_*s*p+n*m*p+h*s*f-n*d*f)*P,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*P,t[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*p-n*l*p)*P,t[4]=y*P,t[5]=(u*m*r-g*d*r+g*s*p-e*m*p-u*s*f+e*d*f)*P,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*P,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*p+e*l*p)*P,t[8]=v*P,t[9]=(g*h*r-u*_*r-g*n*p+e*_*p+u*n*f-e*h*f)*P,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*f+e*o*f)*P,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*p-e*o*p)*P,t[12]=U*P,t[13]=(u*_*s-g*h*s+g*n*d-e*_*d-u*n*m+e*h*m)*P,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*P,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*d+e*o*d)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,_=a*u,m=a*h,f=o*h,w=l*c,y=l*u,v=l*h,U=n.x,R=n.y,P=n.z;return s[0]=(1-(_+f))*U,s[1]=(p+v)*U,s[2]=(g-y)*U,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(d+f))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+y)*P,s[9]=(m-w)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=zi.set(s[0],s[1],s[2]).length();const a=zi.set(s[4],s[5],s[6]).length(),o=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const c=1/r,u=1/a,h=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(o===Wn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Nr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),d=(e+t)*c,p=(n+s)*u;let g,_;if(o===Wn)g=(a+r)*h,_=-2*h;else if(o===Nr)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new A,Mn=new Pe,Fu=new A(0,0,0),Ou=new A(1,1,1),$n=new A,Js=new A,cn=new A,hl=new Pe,ul=new wi;class Dn{constructor(t=0,e=0,n=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Ba{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bu=0;const dl=new A,Ni=new wi,Nn=new Pe,Qs=new A,ys=new A,ku=new A,Hu=new wi,fl=new A(1,0,0),pl=new A(0,1,0),ml=new A(0,0,1),gl={type:"added"},Gu={type:"removed"},Fi={type:"childadded",child:null},co={type:"childremoved",child:null};class Be extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new A,e=new Dn,n=new wi,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new he}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(fl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,e){return dl.copy(t).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ys,Qs,this.up):Nn.lookAt(Qs,ys,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gl),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gl),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Be.DEFAULT_UP=new A(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new A,Fn=new A,ho=new A,On=new A,Oi=new A,Bi=new A,_l=new A,uo=new A,fo=new A,po=new A,mo=new Ce,go=new Ce,_o=new Ce;class vn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Fn.subVectors(n,e),ho.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(Fn),l=Sn.dot(ho),c=Fn.dot(Fn),u=Fn.dot(ho),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mo.setScalar(0),go.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(_o,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Fn.subVectors(t,e),Sn.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Sn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),uo.subVectors(t,n);const l=Oi.dot(uo),c=Bi.dot(uo);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,s);const u=Oi.dot(fo),h=Bi.dot(fo);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Oi,a);po.subVectors(t,r);const p=Oi.dot(po),g=Bi.dot(po);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bi,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return _l.subVectors(r,s),o=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(_l,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class fe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Oa(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vo(a,r,t+1/3),this.g=vo(a,r,t),this.b=vo(a,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=Vc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return _e.fromWorkingColorSpace(qe.copy(this),t),Math.round(le(qe.r*255,0,255))*65536+Math.round(le(qe.g*255,0,255))*256+Math.round(le(qe.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(qe.copy(this),e);const n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=tn){_e.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,s=qe.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(tr);const n=Ls(jn.h,tr.h,e),s=Ls(jn.s,tr.s,e),r=Ls(jn.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new fe;fe.NAMES=Vc;let Vu=0;class Ai extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=rs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Ho,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xr extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new A,er=new pt;class Tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}}class Wc extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xc extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ze extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wu=0;const mn=new Pe,xo=new Be,ki=new A,hn=new Vs,Ms=new Vs,Ge=new A;class nn extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kc(t)?Xc:Wc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ze(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(hn.min,Ms.min),hn.expandByPoint(Ge),Ge.addVectors(hn.max,Ms.max),hn.expandByPoint(Ge)):(hn.expandByPoint(Ms.min),hn.expandByPoint(Ms.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ge.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(t,c),Ge.add(ki)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new A,l[I]=new A;const c=new A,u=new A,h=new A,d=new pt,p=new pt,g=new pt,_=new A,m=new A;function f(I,E,M){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),o[I].add(_),o[E].add(_),o[M].add(_),l[I].add(m),l[E].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,E=w.length;I<E;++I){const M=w[I],C=M.start,k=M.count;for(let N=C,Z=C+k;N<Z;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new A,v=new A,U=new A,R=new A;function P(I){U.fromBufferAttribute(s,I),R.copy(U);const E=o[I];y.copy(E),y.sub(U.multiplyScalar(U.dot(E))).normalize(),v.crossVectors(R,E);const C=v.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,C)}for(let I=0,E=w.length;I<E;++I){const M=w[I],C=M.start,k=M.count;for(let N=C,Z=C+k;N<Z;N+=3)P(t.getX(N+0)),P(t.getX(N+1)),P(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,u=new A,h=new A;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Tn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new Pe,ui=new Wr,nr=new Vr,xl=new A,ir=new A,sr=new A,rr=new A,yo=new A,or=new A,yl=new A,ar=new A;class Xt extends Be{constructor(t=new nn,e=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(yo.fromBufferAttribute(h,t),a?or.addScaledVector(yo,u):or.addScaledVector(yo.sub(e),u))}e.add(or)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(nr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(nr,xl)===null||ui.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(vl.copy(r).invert(),ui.copy(t.ray).applyMatrix4(vl),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,U=y;v<U;v+=3){const R=o.getX(v),P=o.getX(v+1),I=o.getX(v+2);s=lr(this,f,t,n,c,u,h,R,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const w=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=lr(this,a,t,n,c,u,h,w,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,U=y;v<U;v+=3){const R=v,P=v+1,I=v+2;s=lr(this,f,t,n,c,u,h,R,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const w=m,y=m+1,v=m+2;s=lr(this,a,t,n,c,u,h,w,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Xu(i,t,e,n,s,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;ar.copy(o),ar.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ar);return c<e.near||c>e.far?null:{distance:c,point:ar.clone(),object:i}}function lr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ir),i.getVertexPosition(l,sr),i.getVertexPosition(c,rr);const u=Xu(i,t,e,n,ir,sr,rr,yl);if(u){const h=new A;vn.getBarycoord(yl,ir,sr,rr,h),s&&(u.uv=vn.getInterpolatedAttribute(s,o,l,c,h,new pt)),r&&(u.uv1=vn.getInterpolatedAttribute(r,o,l,c,h,new pt)),a&&(u.normal=vn.getInterpolatedAttribute(a,o,l,c,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new A,materialIndex:0};vn.getNormal(ir,sr,rr,d.normal),u.face=d,u.barycoord=h}return u}class ie extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2));function g(_,m,f,w,y,v,U,R,P,I,E){const M=v/P,C=U/I,k=v/2,N=U/2,Z=R/2,Y=P+1,q=I+1;let Q=0,W=0;const xt=new A;for(let it=0;it<q;it++){const yt=it*C-N;for(let Ht=0;Ht<Y;Ht++){const st=Ht*M-k;xt[_]=st*w,xt[m]=yt*y,xt[f]=Z,c.push(xt.x,xt.y,xt.z),xt[_]=0,xt[m]=0,xt[f]=R>0?1:-1,u.push(xt.x,xt.y,xt.z),h.push(Ht/P),h.push(1-it/I),Q+=1}}for(let it=0;it<I;it++)for(let yt=0;yt<P;yt++){const Ht=d+yt+Y*it,st=d+yt+Y*(it+1),z=d+(yt+1)+Y*(it+1),K=d+(yt+1)+Y*it;l.push(Ht,st,K),l.push(st,z,K),W+=6}o.addGroup(p,W,E),p+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(i){const t={};for(let e=0;e<i.length;e++){const n=ms(i[e]);for(const s in n)t[s]=n[s]}return t}function Yu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const qu={clone:ms,merge:Qe};var Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qc extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new A,Ml=new pt,Sl=new pt;class un extends qc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,Ml,Sl),e.subVectors(Sl,Ml)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Gi=1;class $u extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(Hi,Gi,t,e);s.layers=this.layers,this.add(s);const r=new un(Hi,Gi,t,e);r.layers=this.layers,this.add(r);const a=new un(Hi,Gi,t,e);a.layers=this.layers,this.add(a);const o=new un(Hi,Gi,t,e);o.layers=this.layers,this.add(o);const l=new un(Hi,Gi,t,e);l.layers=this.layers,this.add(l);const c=new un(Hi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zc extends en{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:cs,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ju extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ie(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ni});r.uniforms.tEquirect.value=e;const a=new Xt(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Cn),new $u(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ka{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(t),this.near=e,this.far=n}clone(){return new ka(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ju extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wa,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new A;class Or{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Or(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Kc extends Ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const Ss=new A,Wi=new A,Xi=new A,Yi=new pt,Es=new pt,$c=new Pe,cr=new A,ws=new A,hr=new A,El=new pt,Mo=new pt,wl=new pt;class td extends Be{constructor(t=new Kc){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new nn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qu(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Or(n,3,0,!1)),Vi.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),$c.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ur(cr.set(-.5,-.5,0),Xi,a,Wi,s,r),ur(ws.set(.5,-.5,0),Xi,a,Wi,s,r),ur(hr.set(.5,.5,0),Xi,a,Wi,s,r),El.set(0,0),Mo.set(1,0),wl.set(1,1);let o=t.ray.intersectTriangle(cr,ws,hr,!1,Ss);if(o===null&&(ur(ws.set(-.5,.5,0),Xi,a,Wi,s,r),Mo.set(0,1),o=t.ray.intersectTriangle(cr,hr,ws,!1,Ss),o===null))return;const l=t.ray.origin.distanceTo(Ss);l<t.near||l>t.far||e.push({distance:l,point:Ss.clone(),uv:vn.getInterpolation(Ss,cr,ws,hr,El,Mo,wl,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ur(i,t,e,n,s,r){Yi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Es.x=r*Yi.x-s*Yi.y,Es.y=s*Yi.x+r*Yi.y):Es.copy(Yi),i.copy(t),i.x+=Es.x,i.y+=Es.y,i.applyMatrix4($c)}const So=new A,ed=new A,nd=new he;class ti{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=So.subVectors(n,e).cross(ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(So),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nd.getNormalMatrix(t),s=this.coplanarPoint(So).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new Vr,dr=new A;class Ha{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],w=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-p,v-f).normalize(),n[1].setComponents(l+r,d+c,m+p,v+f).normalize(),n[2].setComponents(l+a,d+u,m+g,v+w).normalize(),n[3].setComponents(l-a,d-u,m-g,v-w).normalize(),n[4].setComponents(l-o,d-h,m-_,v-y).normalize(),e===Wn)n[5].setComponents(l+o,d+h,m+_,v+y).normalize();else if(e===Nr)n[5].setComponents(o,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(dr.x=s.normal.x>0?t.max.x:t.min.x,dr.y=s.normal.y>0?t.max.y:t.min.y,dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jc extends Ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Br=new A,kr=new A,bl=new Pe,bs=new Wr,fr=new Vr,Eo=new A,Tl=new A;class id extends Be{constructor(t=new nn,e=new jc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Br.fromBufferAttribute(e,s-1),kr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Br.distanceTo(kr);t.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(s),fr.radius+=r,t.ray.intersectsSphere(fr)===!1)return;bl.copy(s).invert(),bs.copy(t.ray).applyMatrix4(bl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=u.getX(_),w=u.getX(_+1),y=pr(this,t,bs,l,f,w);y&&e.push(y)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),f=pr(this,t,bs,l,_,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=pr(this,t,bs,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=pr(this,t,bs,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function pr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Br.fromBufferAttribute(a,s),kr.fromBufferAttribute(a,r),e.distanceSqToSegment(Br,kr,Eo,Tl)>n)return;Eo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Eo);if(!(l<t.near||l>t.far))return{distance:l,point:Tl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class re extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ga extends en{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jc extends en{constructor(t,e,n,s,r,a,o,l,c,u=os){if(u!==os&&u!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===os&&(n=Si),n===void 0&&u===fs&&(n=ds),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],r=[],a=[],o=new A,l=new Pe;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(le(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(le(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Va extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sd extends Va{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const mr=new A,wo=new Wa,bo=new Wa,To=new Wa;class Xa extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(mr.subVectors(s[0],s[1]).add(s[0]),c=mr);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),wo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),bo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),To.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),bo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),To.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(wo.calc(l),bo.calc(l),To.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Al(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function rd(i,t){const e=1-i;return e*e*t}function od(i,t){return 2*(1-i)*i*t}function ad(i,t){return i*i*t}function Is(i,t,e,n){return rd(i,t)+od(i,e)+ad(i,n)}function ld(i,t){const e=1-i;return e*e*e*t}function cd(i,t){const e=1-i;return 3*e*e*i*t}function hd(i,t){return 3*(1-i)*i*i*t}function ud(i,t){return i*i*i*t}function Us(i,t,e,n,s){return ld(i,t)+cd(i,e)+hd(i,n)+ud(i,s)}class Qc extends Ln{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dd extends Ln{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y),Us(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class th extends Ln{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends Ln{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends Ln{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nh extends Ln{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y),Is(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ih extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Al(o,l.x,c.x,u.x,h.x),Al(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var Hr=Object.freeze({__proto__:null,ArcCurve:sd,CatmullRomCurve3:Xa,CubicBezierCurve:Qc,CubicBezierCurve3:dd,EllipseCurve:Va,LineCurve:th,LineCurve3:fd,QuadraticBezierCurve:eh,QuadraticBezierCurve3:nh,SplineCurve:ih});class pd extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Hr[s.type]().fromJSON(s))}return this}}class Rl extends pd{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new th(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new eh(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Qc(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ih(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Va(t,e,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yr extends nn{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,h=new A,d=new pt,p=new A,g=new A,_=new A;let m=0,f=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let w=0;w<=e;w++){const y=n+w*u*s,v=Math.sin(y),U=Math.cos(y);for(let R=0;R<=t.length-1;R++){h.x=t[R].x*v,h.y=t[R].y,h.z=t[R].x*U,a.push(h.x,h.y,h.z),d.x=w/e,d.y=R/(t.length-1),o.push(d.x,d.y);const P=l[3*R+0]*v,I=l[3*R+1],E=l[3*R+0]*U;c.push(P,I,E)}}for(let w=0;w<e;w++)for(let y=0;y<t.length-1;y++){const v=y+w*t.length,U=v,R=v+t.length,P=v+t.length+1,I=v+1;r.push(U,R,I),r.push(P,I,R)}this.setIndex(r),this.setAttribute("position",new ze(a,3)),this.setAttribute("uv",new ze(o,2)),this.setAttribute("normal",new ze(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.points,t.segments,t.phiStart,t.phiLength)}}class Ws extends nn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;w(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(p,2));function w(){const v=new A,U=new A;let R=0;const P=(e-t)/n;for(let I=0;I<=r;I++){const E=[],M=I/r,C=M*(e-t)+t;for(let k=0;k<=s;k++){const N=k/s,Z=N*l+o,Y=Math.sin(Z),q=Math.cos(Z);U.x=C*Y,U.y=-M*n+m,U.z=C*q,h.push(U.x,U.y,U.z),v.set(Y,P,q).normalize(),d.push(v.x,v.y,v.z),p.push(N,1-M),E.push(g++)}_.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){const M=_[E][I],C=_[E+1][I],k=_[E+1][I+1],N=_[E][I+1];(t>0||E!==0)&&(u.push(M,C,N),R+=3),(e>0||E!==r-1)&&(u.push(C,k,N),R+=3)}c.addGroup(f,R,0),f+=R}function y(v){const U=g,R=new pt,P=new A;let I=0;const E=v===!0?t:e,M=v===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const C=g;for(let k=0;k<=s;k++){const Z=k/s*l+o,Y=Math.cos(Z),q=Math.sin(Z);P.x=E*q,P.y=m*M,P.z=E*Y,h.push(P.x,P.y,P.z),d.push(0,M,0),R.x=Y*.5+.5,R.y=q*.5*M+.5,p.push(R.x,R.y),g++}for(let k=0;k<s;k++){const N=U+k,Z=C+k;v===!0?u.push(Z,Z+1,N):u.push(Z+1,Z,N),I+=3}c.addGroup(f,I,v===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sh extends Rl{constructor(t){super(t),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Rl().fromJSON(s))}return this}}const md={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=rh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,p;if(n&&(r=yd(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)h=i[g],d=i[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return Bs(r,a,e,o,l,p,0),a}};function rh(i,t,e,n,s){let r,a;if(s===Dd(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Cl(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Cl(r,i[r],i[r+1],a);return a&&qr(a,a.next)&&(Hs(a),a=a.next),a}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||Le(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&bd(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?_d(i,n,s,r):gd(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Hs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vd(bi(i),t,e),Bs(i,t,e,n,s,r,2)):a===2&&xd(i,t,e,n,s,r):Bs(bi(i),t,e,n,s,r,1);break}}}function gd(i){const t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&ns(s,o,r,l,a,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _d(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,_=o>l?o>c?o:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,f=ba(p,g,t,e,n),w=ba(_,m,t,e,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=f&&v&&v.z<=w;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&ns(o,u,l,h,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ns(o,u,l,h,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&ns(o,u,l,h,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ns(o,u,l,h,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function vd(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!qr(s,r)&&oh(s,n,n.next,r)&&ks(s,r)&&ks(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Hs(n),Hs(n.next),n=i=r),n=n.next}while(n!==i);return bi(n)}function xd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rd(a,o)){let l=ah(a,o);a=bi(a,a.next),l=bi(l,l.next),Bs(a,t,e,n,s,r,0),Bs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yd(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=rh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ad(c));for(s.sort(Md),r=0;r<s.length;r++)e=Sd(s[r],e);return e}function Md(i,t){return i.x-t.x}function Sd(i,t){const e=Ed(i,t);if(!e)return t;const n=ah(e,i);return bi(n,n.next),bi(e,e.next)}function Ed(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ns(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(h=Math.abs(a-e.y)/(r-e.x),ks(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&wd(s,e)))&&(s=e,u=h)),e=e.next;while(e!==o);return s}function wd(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function bd(i,t,e,n){let s=i;do s.z===0&&(s.z=ba(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Td(s)}function Td(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function ba(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ad(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ns(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Rd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cd(i,t)&&(ks(i,t)&&ks(t,i)&&Pd(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||qr(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qr(i,t){return i.x===t.x&&i.y===t.y}function oh(i,t,e,n){const s=_r(Le(i,t,e)),r=_r(Le(i,t,n)),a=_r(Le(e,n,i)),o=_r(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&gr(i,e,t)||r===0&&gr(i,n,t)||a===0&&gr(e,i,n)||o===0&&gr(e,t,n))}function gr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _r(i){return i>0?1:i<0?-1:0}function Cd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&oh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ks(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function Pd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ah(i,t){const e=new Ta(i.i,i.x,i.y),n=new Ta(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cl(i,t,e,n){const s=new Ta(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ta(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class zs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return zs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Pl(t),Dl(n,t);let a=t.length;e.forEach(Pl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Dl(n,e[l]);const o=md.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Pl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ya extends nn{constructor(t=new sh([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ld;let y,v=!1,U,R,P,I;f&&(y=f.getSpacedPoints(u),v=!0,d=!1,U=f.computeFrenetFrames(u,!1),R=new A,P=new A,I=new A),d||(m=0,p=0,g=0,_=0);const E=o.extractPoints(c);let M=E.shape;const C=E.holes;if(!zs.isClockWise(M)){M=M.reverse();for(let $=0,dt=C.length;$<dt;$++){const T=C[$];zs.isClockWise(T)&&(C[$]=T.reverse())}}const N=zs.triangulateShape(M,C),Z=M;for(let $=0,dt=C.length;$<dt;$++){const T=C[$];M=M.concat(T)}function Y($,dt,T){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(dt,T)}const q=M.length,Q=N.length;function W($,dt,T){let Dt,rt,Ct;const vt=$.x-dt.x,Vt=$.y-dt.y,Rt=T.x-$.x,b=T.y-$.y,x=vt*vt+Vt*Vt,X=vt*b-Vt*Rt;if(Math.abs(X)>Number.EPSILON){const nt=Math.sqrt(x),mt=Math.sqrt(Rt*Rt+b*b),et=dt.x-Vt/nt,Yt=dt.y+vt/nt,At=T.x-b/mt,Lt=T.y+Rt/mt,ce=((At-et)*b-(Lt-Yt)*Rt)/(vt*b-Vt*Rt);Dt=et+vt*ce-$.x,rt=Yt+Vt*ce-$.y;const St=Dt*Dt+rt*rt;if(St<=2)return new pt(Dt,rt);Ct=Math.sqrt(St/2)}else{let nt=!1;vt>Number.EPSILON?Rt>Number.EPSILON&&(nt=!0):vt<-Number.EPSILON?Rt<-Number.EPSILON&&(nt=!0):Math.sign(Vt)===Math.sign(b)&&(nt=!0),nt?(Dt=-Vt,rt=vt,Ct=Math.sqrt(x)):(Dt=vt,rt=Vt,Ct=Math.sqrt(x/2))}return new pt(Dt/Ct,rt/Ct)}const xt=[];for(let $=0,dt=Z.length,T=dt-1,Dt=$+1;$<dt;$++,T++,Dt++)T===dt&&(T=0),Dt===dt&&(Dt=0),xt[$]=W(Z[$],Z[T],Z[Dt]);const it=[];let yt,Ht=xt.concat();for(let $=0,dt=C.length;$<dt;$++){const T=C[$];yt=[];for(let Dt=0,rt=T.length,Ct=rt-1,vt=Dt+1;Dt<rt;Dt++,Ct++,vt++)Ct===rt&&(Ct=0),vt===rt&&(vt=0),yt[Dt]=W(T[Dt],T[Ct],T[vt]);it.push(yt),Ht=Ht.concat(yt)}for(let $=0;$<m;$++){const dt=$/m,T=p*Math.cos(dt*Math.PI/2),Dt=g*Math.sin(dt*Math.PI/2)+_;for(let rt=0,Ct=Z.length;rt<Ct;rt++){const vt=Y(Z[rt],xt[rt],Dt);ut(vt.x,vt.y,-T)}for(let rt=0,Ct=C.length;rt<Ct;rt++){const vt=C[rt];yt=it[rt];for(let Vt=0,Rt=vt.length;Vt<Rt;Vt++){const b=Y(vt[Vt],yt[Vt],Dt);ut(b.x,b.y,-T)}}}const st=g+_;for(let $=0;$<q;$++){const dt=d?Y(M[$],Ht[$],st):M[$];v?(P.copy(U.normals[0]).multiplyScalar(dt.x),R.copy(U.binormals[0]).multiplyScalar(dt.y),I.copy(y[0]).add(P).add(R),ut(I.x,I.y,I.z)):ut(dt.x,dt.y,0)}for(let $=1;$<=u;$++)for(let dt=0;dt<q;dt++){const T=d?Y(M[dt],Ht[dt],st):M[dt];v?(P.copy(U.normals[$]).multiplyScalar(T.x),R.copy(U.binormals[$]).multiplyScalar(T.y),I.copy(y[$]).add(P).add(R),ut(I.x,I.y,I.z)):ut(T.x,T.y,h/u*$)}for(let $=m-1;$>=0;$--){const dt=$/m,T=p*Math.cos(dt*Math.PI/2),Dt=g*Math.sin(dt*Math.PI/2)+_;for(let rt=0,Ct=Z.length;rt<Ct;rt++){const vt=Y(Z[rt],xt[rt],Dt);ut(vt.x,vt.y,h+T)}for(let rt=0,Ct=C.length;rt<Ct;rt++){const vt=C[rt];yt=it[rt];for(let Vt=0,Rt=vt.length;Vt<Rt;Vt++){const b=Y(vt[Vt],yt[Vt],Dt);v?ut(b.x,b.y+y[u-1].y,y[u-1].x+T):ut(b.x,b.y,h+T)}}}z(),K();function z(){const $=s.length/3;if(d){let dt=0,T=q*dt;for(let Dt=0;Dt<Q;Dt++){const rt=N[Dt];B(rt[2]+T,rt[1]+T,rt[0]+T)}dt=u+m*2,T=q*dt;for(let Dt=0;Dt<Q;Dt++){const rt=N[Dt];B(rt[0]+T,rt[1]+T,rt[2]+T)}}else{for(let dt=0;dt<Q;dt++){const T=N[dt];B(T[2],T[1],T[0])}for(let dt=0;dt<Q;dt++){const T=N[dt];B(T[0]+q*u,T[1]+q*u,T[2]+q*u)}}n.addGroup($,s.length/3-$,0)}function K(){const $=s.length/3;let dt=0;ct(Z,dt),dt+=Z.length;for(let T=0,Dt=C.length;T<Dt;T++){const rt=C[T];ct(rt,dt),dt+=rt.length}n.addGroup($,s.length/3-$,1)}function ct($,dt){let T=$.length;for(;--T>=0;){const Dt=T;let rt=T-1;rt<0&&(rt=$.length-1);for(let Ct=0,vt=u+m*2;Ct<vt;Ct++){const Vt=q*Ct,Rt=q*(Ct+1),b=dt+Dt+Vt,x=dt+rt+Vt,X=dt+rt+Rt,nt=dt+Dt+Rt;lt(b,x,X,nt)}}}function ut($,dt,T){l.push($),l.push(dt),l.push(T)}function B($,dt,T){ht($),ht(dt),ht(T);const Dt=s.length/3,rt=w.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Gt(rt[0]),Gt(rt[1]),Gt(rt[2])}function lt($,dt,T,Dt){ht($),ht(dt),ht(Dt),ht(dt),ht(T),ht(Dt);const rt=s.length/3,Ct=w.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Gt(Ct[0]),Gt(Ct[1]),Gt(Ct[3]),Gt(Ct[1]),Gt(Ct[2]),Gt(Ct[3])}function ht($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Gt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Id(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hr[s.type]().fromJSON(s)),new Ya(n,t.options)}}const Ld={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-h),new pt(d,1-g),new pt(_,1-f)]:[new pt(o,1-l),new pt(u,1-h),new pt(p,1-g),new pt(m,1-f)]}};function Id(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zr extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const w=f*d-a;for(let y=0;y<c;y++){const v=y*h-r;g.push(v,-w,0),_.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){const y=w+c*f,v=w+c*(f+1),U=w+1+c*(f+1),R=w+1+c*f;p.push(y,v,R),p.push(v,U,R)}this.setIndex(p),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Kr extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new A,d=new A,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const w=[],y=f/n;let v=0;f===0&&a===0?v=.5/e:f===n&&l===Math.PI&&(v=-.5/e);for(let U=0;U<=e;U++){const R=U/e;h.x=-t*Math.cos(s+R*r)*Math.sin(a+y*o),h.y=t*Math.cos(a+y*o),h.z=t*Math.sin(s+R*r)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(R+v,1-y),w.push(c++)}u.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){const y=u[f][w+1],v=u[f][w],U=u[f+1][w],R=u[f+1][w+1];(f!==0||a>0)&&p.push(y,v,R),(f!==n-1||l<Math.PI)&&p.push(v,U,R)}this.setIndex(p),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $r extends nn{constructor(t=new nh(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new A,l=new A,c=new pt;let u=new A;const h=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(p,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),w(),f()}function m(y){u=t.getPointAt(y/e,u);const v=a.normals[y],U=a.binormals[y];for(let R=0;R<=s;R++){const P=R/s*Math.PI*2,I=Math.sin(P),E=-Math.cos(P);l.x=E*v.x+I*U.x,l.y=E*v.y+I*U.y,l.z=E*v.z+I*U.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function f(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){const U=(s+1)*(y-1)+(v-1),R=(s+1)*y+(v-1),P=(s+1)*y+v,I=(s+1)*(y-1)+v;g.push(U,R,I),g.push(R,P,I)}}function w(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $r(new Hr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class be extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ud extends be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class zd extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nd extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qa extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fd extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ao=new Pe,Ll=new A,Il=new A;class lh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Il),e.updateMatrixWorld(),Ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ul=new Pe,Ts=new A,Ro=new A;class Od extends lh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ts),Ro.copy(n.position),Ro.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ro),n.updateMatrixWorld(),s.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Ul.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul)}}class ch extends qa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Od}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hh extends qc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bd extends lh{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kd extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Bd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hd extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Gd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zl(){return performance.now()}const Nl=new Pe;class Vd{constructor(t,e,n=0,s=1/0){this.ray=new Wr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nl),this}intersectObject(t,e=!0,n=[]){return Aa(t,this,n,e),n.sort(Fl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Aa(t[s],this,n,e);return n.sort(Fl),n}}function Fl(i,t){return i.distance-t.distance}function Aa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Aa(r[a],t,e,!0)}}class Ol{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Wd extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Bl(i,t,e,n){const s=Xd(n);switch(e){case Dc:return i*t;case Ic:return i*t;case Uc:return i*t*2;case zc:return i*t/s.components*s.byteLength;case za:return i*t/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case Na:return i*t*2/s.components*s.byteLength;case Lc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Fa:return i*t*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case ea:return Math.max(i,16)*Math.max(t,8)/4;case Jo:case ta:return Math.max(i,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dr:case xa:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fc:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xd(i){switch(i){case Yn:case Rc:return{byteLength:1,components:1};case Fs:case Cc:case Gs:return{byteLength:2,components:1};case Ia:case Ua:return{byteLength:2,components:4};case Si:case La:case Vn:return{byteLength:4,components:1};case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,lf=`#ifdef USE_BUMPMAP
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_f=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,vf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,kf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Yf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Lp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,e0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,u0=`#define MATCAP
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
}`,d0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,p0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,x0=`#define TOON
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
}`,y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,M0=`uniform float size;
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
}`,S0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,w0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,b0=`uniform float rotation;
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
}`,T0=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:qd,alphahash_pars_fragment:Zd,alphamap_fragment:Kd,alphamap_pars_fragment:$d,alphatest_fragment:jd,alphatest_pars_fragment:Jd,aomap_fragment:Qd,aomap_pars_fragment:tf,batching_pars_vertex:ef,batching_vertex:nf,begin_vertex:sf,beginnormal_vertex:rf,bsdfs:of,iridescence_fragment:af,bumpmap_pars_fragment:lf,clipping_planes_fragment:cf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:uf,clipping_planes_vertex:df,color_fragment:ff,color_pars_fragment:pf,color_pars_vertex:mf,color_vertex:gf,common:_f,cube_uv_reflection_fragment:vf,defaultnormal_vertex:xf,displacementmap_pars_vertex:yf,displacementmap_vertex:Mf,emissivemap_fragment:Sf,emissivemap_pars_fragment:Ef,colorspace_fragment:wf,colorspace_pars_fragment:bf,envmap_fragment:Tf,envmap_common_pars_fragment:Af,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:kf,envmap_vertex:Pf,fog_vertex:Df,fog_pars_vertex:Lf,fog_fragment:If,fog_pars_fragment:Uf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Of,lights_pars_begin:Bf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:Yf,lights_fragment_begin:qf,lights_fragment_maps:Zf,lights_fragment_end:Kf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Qf,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:sp,metalnessmap_pars_fragment:rp,morphinstance_vertex:op,morphcolor_vertex:ap,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:dp,normal_pars_fragment:fp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:xp,iridescence_pars_fragment:yp,opaque_fragment:Mp,packing:Sp,premultiplied_alpha_fragment:Ep,project_vertex:wp,dithering_fragment:bp,dithering_pars_fragment:Tp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Lp,skinbase_vertex:Ip,skinning_pars_vertex:Up,skinning_vertex:zp,skinnormal_vertex:Np,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:kp,transmission_fragment:Hp,transmission_pars_fragment:Gp,uv_pars_fragment:Vp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:Yp,background_vert:qp,background_frag:Zp,backgroundCube_vert:Kp,backgroundCube_frag:$p,cube_vert:jp,cube_frag:Jp,depth_vert:Qp,depth_frag:t0,distanceRGBA_vert:e0,distanceRGBA_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:o0,meshbasic_vert:a0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:d0,meshnormal_vert:f0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:_0,meshphysical_frag:v0,meshtoon_vert:x0,meshtoon_frag:y0,points_vert:M0,points_frag:S0,shadow_vert:E0,shadow_frag:w0,sprite_vert:b0,sprite_frag:T0},Nt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Rn={basic:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Qe([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Qe([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Qe([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Qe([Nt.points,Nt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Qe([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Qe([Nt.common,Nt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Qe([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Qe([Nt.sprite,Nt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Qe([Nt.common,Nt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Qe([Nt.lights,Nt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Rn.physical={uniforms:Qe([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const vr={r:0,b:0,g:0},fi=new Dn,A0=new Pe;function R0(i,t,e,n,s,r,a){const o=new fe(0);let l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const U=g(y);U===null?f(o,l):U&&U.isColor&&(f(U,1),v=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){const U=g(v);U&&(U.isCubeTexture||U.mapping===Gr)?(u===void 0&&(u=new Xt(new ie(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:ms(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fi.copy(v.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),u.material.uniforms.envMap.value=U,u.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(fi)),u.material.toneMapped=_e.getTransfer(U.colorSpace)!==Ae,(h!==U||d!==U.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=U,d=U.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):U&&U.isTexture&&(c===void 0&&(c=new Xt(new Zr(2,2),new ri({name:"BackgroundMaterial",uniforms:ms(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=_e.getTransfer(U.colorSpace)!==Ae,U.matrixAutoUpdate===!0&&U.updateMatrix(),c.material.uniforms.uvTransform.value.copy(U.matrix),(h!==U||d!==U.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=U,d=U.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,v){y.getRGB(vr,Yc(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,v,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:_,addToRenderList:m,dispose:w}}function C0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,C,k,N,Z){let Y=!1;const q=h(N,k,C);r!==q&&(r=q,c(r.object)),Y=p(M,N,k,Z),Y&&g(M,N,k,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(M,C,k,N),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,C,k){const N=k.wireframe===!0;let Z=n[M.id];Z===void 0&&(Z={},n[M.id]=Z);let Y=Z[C.id];Y===void 0&&(Y={},Z[C.id]=Y);let q=Y[N];return q===void 0&&(q=d(l()),Y[N]=q),q}function d(M){const C=[],k=[],N=[];for(let Z=0;Z<e;Z++)C[Z]=0,k[Z]=0,N[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,C,k,N){const Z=r.attributes,Y=C.attributes;let q=0;const Q=k.getAttributes();for(const W in Q)if(Q[W].location>=0){const it=Z[W];let yt=Y[W];if(yt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),it===void 0||it.attribute!==yt||yt&&it.data!==yt.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function g(M,C,k,N){const Z={},Y=C.attributes;let q=0;const Q=k.getAttributes();for(const W in Q)if(Q[W].location>=0){let it=Y[W];it===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));const yt={};yt.attribute=it,it&&it.data&&(yt.data=it.data),Z[W]=yt,q++}r.attributes=Z,r.attributesNum=q,r.index=N}function _(){const M=r.newAttributes;for(let C=0,k=M.length;C<k;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){const k=r.newAttributes,N=r.enabledAttributes,Z=r.attributeDivisors;k[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),Z[M]!==C&&(i.vertexAttribDivisor(M,C),Z[M]=C)}function w(){const M=r.newAttributes,C=r.enabledAttributes;for(let k=0,N=C.length;k<N;k++)C[k]!==M[k]&&(i.disableVertexAttribArray(k),C[k]=0)}function y(M,C,k,N,Z,Y,q){q===!0?i.vertexAttribIPointer(M,C,k,Z,Y):i.vertexAttribPointer(M,C,k,N,Z,Y)}function v(M,C,k,N){_();const Z=N.attributes,Y=k.getAttributes(),q=C.defaultAttributeValues;for(const Q in Y){const W=Y[Q];if(W.location>=0){let xt=Z[Q];if(xt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),xt!==void 0){const it=xt.normalized,yt=xt.itemSize,Ht=t.get(xt);if(Ht===void 0)continue;const st=Ht.buffer,z=Ht.type,K=Ht.bytesPerElement,ct=z===i.INT||z===i.UNSIGNED_INT||xt.gpuType===La;if(xt.isInterleavedBufferAttribute){const ut=xt.data,B=ut.stride,lt=xt.offset;if(ut.isInstancedInterleavedBuffer){for(let ht=0;ht<W.locationSize;ht++)f(W.location+ht,ut.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ht=0;ht<W.locationSize;ht++)y(W.location+ht,yt/W.locationSize,z,it,B*K,(lt+yt/W.locationSize*ht)*K,ct)}else{if(xt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)f(W.location+ut,xt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ut=0;ut<W.locationSize;ut++)y(W.location+ut,yt/W.locationSize,z,it,yt*K,yt/W.locationSize*ut*K,ct)}}else if(q!==void 0){const it=q[Q];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}w()}function U(){I();for(const M in n){const C=n[M];for(const k in C){const N=C[k];for(const Z in N)u(N[Z].object),delete N[Z];delete C[k]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const k in C){const N=C[k];for(const Z in N)u(N[Z].object),delete N[Z];delete C[k]}delete n[M.id]}function P(M){for(const C in n){const k=n[C];if(k[M.id]===void 0)continue;const N=k[M.id];for(const Z in N)u(N[Z].object),delete N[Z];delete k[M.id]}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function P0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,n,1)}function l(c,u,h,d){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function D0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==wn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const I=P===Gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Yn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Vn&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:U,maxSamples:R}}function L0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ti,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const w=r?0:n,y=w*4;let v=f.clippingState||null;l.value=v,v=u(g,d,y,p);for(let U=0;U!==y;++U)v[U]=e[U];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,v=p;y!==_;++y,v+=4)a.copy(h[y]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function I0(i){let t=new WeakMap;function e(a,o){return o===Ko?a.mapping=cs:o===$o&&(a.mapping=hs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ko||o===$o)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ju(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const is=4,kl=[.125,.215,.35,.446,.526,.582],xi=20,Co=new hh,Hl=new fe;let Po=null,Do=0,Lo=0,Io=!1;const _i=(1+Math.sqrt(5))/2,qi=1/_i,Gl=[new A(-_i,qi,0),new A(_i,qi,0),new A(-qi,0,_i),new A(qi,0,_i),new A(0,_i,-qi),new A(0,_i,qi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Vl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Po=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Po,Do,Lo),this._renderer.xr.enabled=Io,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Po=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Gs,format:wn,colorSpace:ps,depthBuffer:!1},s=Wl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(r)),this._blurMaterial=z0(r,t,e)}return s}_compileMaterial(t){const e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Co)}_sceneToCubeUV(t,e,n,s){const o=new un(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Hl),u.toneMapping=ii,u.autoClear=!1;const p=new Xr({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Xt(new ie,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Hl),_=!0);for(let f=0;f<6;f++){const w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const y=this._cubeSize;xr(s,w*y,f>2?y:0,y,y),u.setRenderTarget(s),_&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===cs||t.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Co)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gl[(s-r-1)%Gl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Xt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const f=[];let w=0;for(let P=0;P<xi;++P){const I=P/_,E=Math.exp(-I*I/2);f.push(E),P===0?w+=E:P<m&&(w+=2*E)}for(let P=0;P<f.length;P++)f[P]=f[P]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const v=this._sizeLods[s],U=3*v*(s>y-is?s-y+is:0),R=4*(this._cubeSize-v);xr(e,U,R,3*v,2*v),l.setRenderTarget(e),l.render(h,Co)}}function U0(i){const t=[],e=[],n=[];let s=i;const r=i-is+1+kl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-is?l=kl[a-i+is-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let R=0;R<p;R++){const P=R%3*2/3-1,I=R>2?0:-1,E=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];w.set(E,_*g*R),y.set(d,m*g*R);const M=[R,R,R,R,R,R];v.set(M,f*g*R)}const U=new nn;U.setAttribute("position",new Tn(w,_)),U.setAttribute("uv",new Tn(y,m)),U.setAttribute("faceIndex",new Tn(v,f)),t.push(U),s>is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wl(i,t,e){const n=new Ei(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function z0(i,t,e){const n=new Float32Array(xi),s=new A(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Xl(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Yl(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Za(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function N0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ko||l===$o,u=l===cs||l===hs;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Vl(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Vl(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function F0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,t,e,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let y=0,v=w.length;y<v;y+=3){const U=w[y+0],R=w[y+1],P=w[y+2];d.push(U,R,R,P,P,U)}}else if(g!==void 0){const w=g.array;_=g.version;for(let y=0,v=w.length/3-1;y<v;y+=3){const U=y+0,R=y+1,P=y+2;d.push(U,R,R,P,P,U)}}else return;const m=new(kc(d)?Xc:Wc)(d,1);m.version=_;const f=r.get(h);f&&t.remove(f),r.set(h,m)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function B0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function u(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function h(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*_[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function k0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H0(i,t,e){const n=new WeakMap,s=new Ce;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let U=o.attributes.position.count*v,R=1;U>t.maxTextureSize&&(R=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const P=new Float32Array(U*R*4*h),I=new Gc(P,U,R,h);I.type=Vn,I.needsUpdate=!0;const E=v*4;for(let C=0;C<h;C++){const k=f[C],N=w[C],Z=y[C],Y=U*R*4*C;for(let q=0;q<k.count;q++){const Q=q*E;g===!0&&(s.fromBufferAttribute(k,q),P[Y+Q+0]=s.x,P[Y+Q+1]=s.y,P[Y+Q+2]=s.z,P[Y+Q+3]=0),_===!0&&(s.fromBufferAttribute(N,q),P[Y+Q+4]=s.x,P[Y+Q+5]=s.y,P[Y+Q+6]=s.z,P[Y+Q+7]=0),m===!0&&(s.fromBufferAttribute(Z,q),P[Y+Q+8]=s.x,P[Y+Q+9]=s.y,P[Y+Q+10]=s.z,P[Y+Q+11]=Z.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new pt(U,R)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function G0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const dh=new en,ql=new Jc(1,1),fh=new Gc,ph=new zu,mh=new Zc,Zl=[],Kl=[],$l=new Float32Array(16),jl=new Float32Array(9),Jl=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Zl[s];if(r===void 0&&(r=new Float32Array(s),Zl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jr(i,t){let e=Kl[t];e===void 0&&(e=new Int32Array(t),Kl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Jl.set(n),i.uniformMatrix2fv(this.addr,!1,Jl),He(e,n)}}function Z0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;jl.set(n),i.uniformMatrix3fv(this.addr,!1,jl),He(e,n)}}function K0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;$l.set(n),i.uniformMatrix4fv(this.addr,!1,$l),He(e,n)}}function $0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=Bc,r=ql):r=dh,e.setTexture2D(t||r,s)}function rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ph,s)}function om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mh,s)}function am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fh,s)}function lm(i){switch(i){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return Y0;case 35674:return q0;case 35675:return Z0;case 35676:return K0;case 5124:case 35670:return $0;case 35667:case 35671:return j0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return tm;case 36294:return em;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return am}}function cm(i,t){i.uniform1fv(this.addr,t)}function hm(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function um(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function dm(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function fm(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pm(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mm(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gm(i,t){i.uniform1iv(this.addr,t)}function _m(i,t){i.uniform2iv(this.addr,t)}function vm(i,t){i.uniform3iv(this.addr,t)}function xm(i,t){i.uniform4iv(this.addr,t)}function ym(i,t){i.uniform1uiv(this.addr,t)}function Mm(i,t){i.uniform2uiv(this.addr,t)}function Sm(i,t){i.uniform3uiv(this.addr,t)}function Em(i,t){i.uniform4uiv(this.addr,t)}function wm(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||dh,r[a])}function bm(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ph,r[a])}function Tm(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mh,r[a])}function Am(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fh,r[a])}function Rm(i){switch(i){case 5126:return cm;case 35664:return hm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return _m;case 35668:case 35672:return vm;case 35669:case 35673:return xm;case 5125:return ym;case 36294:return Mm;case 36295:return Sm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Am}}class Cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lm(e.type)}}class Pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rm(e.type)}}class Dm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function Ql(i,t){i.seq.push(t),i.map[t.id]=t}function Lm(i,t,e){const n=i.name,s=n.length;for(Uo.lastIndex=0;;){const r=Uo.exec(n),a=Uo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ql(e,c===void 0?new Cm(o,i,t):new Pm(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Dm(o),Ql(e,h)),e=h}}}class Lr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Lm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function tc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Im=37297;let Um=0;function zm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ec=new he;function Nm(i){_e._getMatrix(ec,_e.workingColorSpace,i);const t=`mat3( ${ec.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zm(i.getShaderSource(t),a)}else return s}function Fm(i,t){const e=Nm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Om(i,t){let e;switch(t){case qh:e="Linear";break;case Zh:e="Reinhard";break;case Kh:e="Cineon";break;case Tc:e="ACESFilmic";break;case jh:e="AgX";break;case Jh:e="Neutral";break;case $h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yr=new A;function Bm(){_e.getLuminanceCoefficients(yr);const i=yr.x.toFixed(4),t=yr.y.toFixed(4),e=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function Hm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ps(i){return i!==""}function ic(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(i){return i.replace(Vm,Xm)}const Wm=new Map;function Xm(i,t){let e=ue[t];if(e===void 0){const n=Wm.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(i){return i.replace(Ym,qm)}function qm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cs:case hs:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $m(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hs:t="ENVMAP_MODE_REFRACTION";break}return t}function jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bc:t="ENVMAP_BLENDING_MULTIPLY";break;case Xh:t="ENVMAP_BLENDING_MIX";break;case Yh:t="ENVMAP_BLENDING_ADD";break}return t}function Jm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Zm(e),c=Km(e),u=$m(e),h=jm(e),d=Jm(e),p=km(e),g=Hm(r),_=s.createProgram();let m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ps).join(`
`),f.length>0&&(f+=`
`)):(m=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),f=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ue.tonemapping_pars_fragment:"",e.toneMapping!==ii?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Fm("linearToOutputTexel",e.outputColorSpace),Bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),a=Ra(a),a=ic(a,e),a=sc(a,e),o=Ra(o),o=ic(o,e),o=sc(o,e),a=rc(a),o=rc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=w+m+a,v=w+f+o,U=tc(s,s.VERTEX_SHADER,y),R=tc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,U),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(C){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(U).trim(),Z=s.getShaderInfoLog(R).trim();let Y=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,U,R);else{const Q=nc(s,U,"vertex"),W=nc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+Q+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||Z==="")&&(q=!1);q&&(C.diagnostics={runnable:Y,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(U),s.deleteShader(R),I=new Lr(s,_),E=Gm(s,_)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Im)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Um++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=R,this}let tg=0;class eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ng(t),e.set(t,n)),n}}class ng{constructor(t){this.id=tg++,this.code=t,this.usedTimes=0}}function ig(i,t,e,n,s,r,a){const o=new Ba,l=new eg,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,C,k,N){const Z=k.fog,Y=N.geometry,q=E.isMeshStandardMaterial?k.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||q),W=Q&&Q.mapping===Gr?Q.image.height:null,xt=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const it=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=it!==void 0?it.length:0;let Ht=0;Y.morphAttributes.position!==void 0&&(Ht=1),Y.morphAttributes.normal!==void 0&&(Ht=2),Y.morphAttributes.color!==void 0&&(Ht=3);let st,z,K,ct;if(xt){const Et=Rn[xt];st=Et.vertexShader,z=Et.fragmentShader}else st=E.vertexShader,z=E.fragmentShader,l.update(E),K=l.getVertexShaderID(E),ct=l.getFragmentShaderID(E);const ut=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),lt=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,Gt=!!E.map,$=!!E.matcap,dt=!!Q,T=!!E.aoMap,Dt=!!E.lightMap,rt=!!E.bumpMap,Ct=!!E.normalMap,vt=!!E.displacementMap,Vt=!!E.emissiveMap,Rt=!!E.metalnessMap,b=!!E.roughnessMap,x=E.anisotropy>0,X=E.clearcoat>0,nt=E.dispersion>0,mt=E.iridescence>0,et=E.sheen>0,Yt=E.transmission>0,At=x&&!!E.anisotropyMap,Lt=X&&!!E.clearcoatMap,ce=X&&!!E.clearcoatNormalMap,St=X&&!!E.clearcoatRoughnessMap,Ft=mt&&!!E.iridescenceMap,Jt=mt&&!!E.iridescenceThicknessMap,Qt=et&&!!E.sheenColorMap,It=et&&!!E.sheenRoughnessMap,jt=!!E.specularMap,$t=!!E.specularColorMap,de=!!E.specularIntensityMap,F=Yt&&!!E.transmissionMap,_t=Yt&&!!E.thicknessMap,tt=!!E.gradientMap,ft=!!E.alphaMap,Ot=E.alphaTest>0,L=!!E.alphaHash,ot=!!E.extensions;let at=ii;E.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(at=i.toneMapping);const V={shaderID:xt,shaderType:E.type,shaderName:E.name,vertexShader:st,fragmentShader:z,defines:E.defines,customVertexShaderID:K,customFragmentShaderID:ct,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:lt,instancingColor:lt&&N.instanceColor!==null,instancingMorph:lt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ps,alphaToCoverage:!!E.alphaToCoverage,map:Gt,matcap:$,envMap:dt,envMapMode:dt&&Q.mapping,envMapCubeUVHeight:W,aoMap:T,lightMap:Dt,bumpMap:rt,normalMap:Ct,displacementMap:d&&vt,emissiveMap:Vt,normalMapObjectSpace:Ct&&E.normalMapType===nu,normalMapTangentSpace:Ct&&E.normalMapType===Oc,metalnessMap:Rt,roughnessMap:b,anisotropy:x,anisotropyMap:At,clearcoat:X,clearcoatMap:Lt,clearcoatNormalMap:ce,clearcoatRoughnessMap:St,dispersion:nt,iridescence:mt,iridescenceMap:Ft,iridescenceThicknessMap:Jt,sheen:et,sheenColorMap:Qt,sheenRoughnessMap:It,specularMap:jt,specularColorMap:$t,specularIntensityMap:de,transmission:Yt,transmissionMap:F,thicknessMap:_t,gradientMap:tt,opaque:E.transparent===!1&&E.blending===rs&&E.alphaToCoverage===!1,alphaMap:ft,alphaTest:Ot,alphaHash:L,combine:E.combine,mapUv:Gt&&_(E.map.channel),aoMapUv:T&&_(E.aoMap.channel),lightMapUv:Dt&&_(E.lightMap.channel),bumpMapUv:rt&&_(E.bumpMap.channel),normalMapUv:Ct&&_(E.normalMap.channel),displacementMapUv:vt&&_(E.displacementMap.channel),emissiveMapUv:Vt&&_(E.emissiveMap.channel),metalnessMapUv:Rt&&_(E.metalnessMap.channel),roughnessMapUv:b&&_(E.roughnessMap.channel),anisotropyMapUv:At&&_(E.anisotropyMap.channel),clearcoatMapUv:Lt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(E.sheenRoughnessMap.channel),specularMapUv:jt&&_(E.specularMap.channel),specularColorMapUv:$t&&_(E.specularColorMap.channel),specularIntensityMapUv:de&&_(E.specularIntensityMap.channel),transmissionMapUv:F&&_(E.transmissionMap.channel),thicknessMapUv:_t&&_(E.thicknessMap.channel),alphaMapUv:ft&&_(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ct||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(Gt||ft),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:B,skinning:N.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Gt&&E.map.isVideoTexture===!0&&_e.getTransfer(E.map.colorSpace)===Ae,decodeVideoTextureEmissive:Vt&&E.emissiveMap.isVideoTexture===!0&&_e.getTransfer(E.emissiveMap.colorSpace)===Ae,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_n,flipSided:E.side===an,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ot&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&E.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V}function f(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)M.push(C),M.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(w(M,E),y(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function w(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function y(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const M=g[E.type];let C;if(M){const k=Rn[M];C=qu.clone(k.uniforms)}else C=E.uniforms;return C}function U(E,M){let C;for(let k=0,N=u.length;k<N;k++){const Z=u[k];if(Z.cacheKey===M){C=Z,++C.usedTimes;break}}return C===void 0&&(C=new Qm(i,M,E,r),u.push(C)),C}function R(E){if(--E.usedTimes===0){const M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function P(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:U,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:I}}function sg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ac(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),t++,f}function o(h,d,p,g,_,m){const f=a(h,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(h,d,p,g,_,m){const f=a(h,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||rg),n.length>1&&n.sort(d||ac),s.length>1&&s.sort(d||ac)}function u(){for(let h=t,d=i.length;h<d;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function og(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new lc,i.set(n,[a])):s>=r.length?(a=new lc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new fe};break;case"SpotLight":e={position:new A,direction:new A,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function lg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let cg=0;function hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ug(i){const t=new ag,e=lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new Pe,a=new Pe;function o(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,w=0,y=0,v=0,U=0,R=0,P=0;c.sort(hg);for(let E=0,M=c.length;E<M;E++){const C=c[E],k=C.color,N=C.intensity,Z=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=k.r*N,h+=k.g*N,d+=k.b*N;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],N);P++}else if(C.isDirectionalLight){const q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=q,p++}else if(C.isSpotLight){const q=t.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(k).multiplyScalar(N),q.distance=Z,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[_]=q;const Q=C.shadow;if(C.map&&(n.spotLightMap[U]=C.map,U++,Q.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[_]=Q.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=Y,v++}_++}else if(C.isRectAreaLight){const q=t.get(C);q.color.copy(k).multiplyScalar(N),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=q,m++}else if(C.isPointLight){const q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){const Q=C.shadow,W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=q,g++}else if(C.isHemisphereLight){const q=t.get(C);q.skyColor.copy(C.color).multiplyScalar(N),q.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[f]=q,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==w||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==U||I.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+U-R,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=w,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=U,I.numLightProbes=P,n.version=cg++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){const y=c[f];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(y.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function cc(i){const t=new ug(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function dg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new cc(i),t.set(s,[o])):r>=a.length?(o=new cc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mg(i,t,e){let n=new Ha;const s=new pt,r=new pt,a=new Ce,o=new zd({depthPacking:eu}),l=new Nd,c={},u=e.maxTextureSize,h={[si]:an,[an]:si,[_n]:_n},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:fg,fragmentShader:pg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new nn;g.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let f=this.type;this.render=function(R,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ni),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=f!==Hn&&this.type===Hn,Z=f===Hn&&this.type!==Hn;for(let Y=0,q=R.length;Y<q;Y++){const Q=R[Y],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const xt=W.getFrameExtents();if(s.multiply(xt),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xt.x),s.x=r.x*xt.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xt.y),s.y=r.y*xt.y,W.mapSize.y=r.y)),W.map===null||N===!0||Z===!0){const yt=this.type!==Hn?{minFilter:bn,magFilter:bn}:{};W.map!==null&&W.map.dispose(),W.map=new Ei(s.x,s.y,yt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const it=W.getViewportCount();for(let yt=0;yt<it;yt++){const Ht=W.getViewport(yt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),k.viewport(a),W.updateMatrices(Q,yt),n=W.getFrustum(),v(P,I,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Hn&&w(W,I),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,C)};function w(R,P){const I=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ei(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,I,d,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,I,p,_,null)}function y(R,P,I,E){let M=null;const C=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const k=M.uuid,N=P.uuid;let Z=c[k];Z===void 0&&(Z={},c[k]=Z);let Y=Z[N];Y===void 0&&(Y=M.clone(),Z[N]=Y,P.addEventListener("dispose",U)),M=Y}if(M.visible=P.visible,M.wireframe=P.wireframe,E===Hn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:h[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=I}return M}function v(R,P,I,E,M){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Hn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const N=t.update(R),Z=R.material;if(Array.isArray(Z)){const Y=N.groups;for(let q=0,Q=Y.length;q<Q;q++){const W=Y[q],xt=Z[W.materialIndex];if(xt&&xt.visible){const it=y(R,xt,E,M);R.onBeforeShadow(i,R,P,I,N,it,W),i.renderBufferDirect(I,null,N,it,R,W),R.onAfterShadow(i,R,P,I,N,it,W)}}}else if(Z.visible){const Y=y(R,Z,E,M);R.onBeforeShadow(i,R,P,I,N,Y,null),i.renderBufferDirect(I,null,N,Y,R,null),R.onAfterShadow(i,R,P,I,N,Y,null)}}const k=R.children;for(let N=0,Z=k.length;N<Z;N++)v(k[N],P,I,E,M)}function U(R){R.target.removeEventListener("dispose",U);for(const I in c){const E=c[I],M=R.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const gg={[Go]:Vo,[Wo]:qo,[Xo]:Zo,[ls]:Yo,[Vo]:Go,[qo]:Wo,[Zo]:Xo,[Yo]:ls};function _g(i,t){function e(){let F=!1;const _t=new Ce;let tt=null;const ft=new Ce(0,0,0,0);return{setMask:function(Ot){tt!==Ot&&!F&&(i.colorMask(Ot,Ot,Ot,Ot),tt=Ot)},setLocked:function(Ot){F=Ot},setClear:function(Ot,L,ot,at,V){V===!0&&(Ot*=at,L*=at,ot*=at),_t.set(Ot,L,ot,at),ft.equals(_t)===!1&&(i.clearColor(Ot,L,ot,at),ft.copy(_t))},reset:function(){F=!1,tt=null,ft.set(-1,0,0,0)}}}function n(){let F=!1,_t=!1,tt=null,ft=null,Ot=null;return{setReversed:function(L){if(_t!==L){const ot=t.get("EXT_clip_control");_t?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const at=Ot;Ot=null,this.setClear(at)}_t=L},getReversed:function(){return _t},setTest:function(L){L?ut(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(L){tt!==L&&!F&&(i.depthMask(L),tt=L)},setFunc:function(L){if(_t&&(L=gg[L]),ft!==L){switch(L){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=L}},setLocked:function(L){F=L},setClear:function(L){Ot!==L&&(_t&&(L=1-L),i.clearDepth(L),Ot=L)},reset:function(){F=!1,tt=null,ft=null,Ot=null,_t=!1}}}function s(){let F=!1,_t=null,tt=null,ft=null,Ot=null,L=null,ot=null,at=null,V=null;return{setTest:function(Et){F||(Et?ut(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(Et){_t!==Et&&!F&&(i.stencilMask(Et),_t=Et)},setFunc:function(Et,wt,D){(tt!==Et||ft!==wt||Ot!==D)&&(i.stencilFunc(Et,wt,D),tt=Et,ft=wt,Ot=D)},setOp:function(Et,wt,D){(L!==Et||ot!==wt||at!==D)&&(i.stencilOp(Et,wt,D),L=Et,ot=wt,at=D)},setLocked:function(Et){F=Et},setClear:function(Et){V!==Et&&(i.clearStencil(Et),V=Et)},reset:function(){F=!1,_t=null,tt=null,ft=null,Ot=null,L=null,ot=null,at=null,V=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,y=null,v=null,U=null,R=null,P=new fe(0,0,0),I=0,E=!1,M=null,C=null,k=null,N=null,Z=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Q>=2);let xt=null,it={};const yt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),st=new Ce().fromArray(yt),z=new Ce().fromArray(Ht);function K(F,_t,tt,ft){const Ot=new Uint8Array(4),L=i.createTexture();i.bindTexture(F,L),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<tt;ot++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(_t+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return L}const ct={};ct[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(ls),rt(!1),Ct(Qa),ut(i.CULL_FACE),T(ni);function ut(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function B(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function lt(F,_t){return h[F]!==_t?(i.bindFramebuffer(F,_t),h[F]=_t,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_t),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function ht(F,_t){let tt=p,ft=!1;if(F){tt=d.get(_t),tt===void 0&&(tt=[],d.set(_t,tt));const Ot=F.textures;if(tt.length!==Ot.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let L=0,ot=Ot.length;L<ot;L++)tt[L]=i.COLOR_ATTACHMENT0+L;tt.length=Ot.length,ft=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(tt)}function Gt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const $={[vi]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};$[Ph]=i.MIN,$[Dh]=i.MAX;const dt={[Lh]:i.ZERO,[Ih]:i.ONE,[Uh]:i.SRC_COLOR,[ko]:i.SRC_ALPHA,[kh]:i.SRC_ALPHA_SATURATE,[Oh]:i.DST_COLOR,[Nh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Vh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function T(F,_t,tt,ft,Ot,L,ot,at,V,Et){if(F===ni){_===!0&&(B(i.BLEND),_=!1);return}if(_===!1&&(ut(i.BLEND),_=!0),F!==Ah){if(F!==m||Et!==E){if((f!==vi||v!==vi)&&(i.blendEquation(i.FUNC_ADD),f=vi,v=vi),Et)switch(F){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.ONE,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,y=null,U=null,R=null,P.set(0,0,0),I=0,m=F,E=Et}return}Ot=Ot||_t,L=L||tt,ot=ot||ft,(_t!==f||Ot!==v)&&(i.blendEquationSeparate($[_t],$[Ot]),f=_t,v=Ot),(tt!==w||ft!==y||L!==U||ot!==R)&&(i.blendFuncSeparate(dt[tt],dt[ft],dt[L],dt[ot]),w=tt,y=ft,U=L,R=ot),(at.equals(P)===!1||V!==I)&&(i.blendColor(at.r,at.g,at.b,V),P.copy(at),I=V),m=F,E=!1}function Dt(F,_t){F.side===_n?B(i.CULL_FACE):ut(i.CULL_FACE);let tt=F.side===an;_t&&(tt=!tt),rt(tt),F.blending===rs&&F.transparent===!1?T(ni):T(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const ft=F.stencilWrite;o.setTest(ft),ft&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Ct(F){F!==bh?(ut(i.CULL_FACE),F!==C&&(F===Qa?i.cullFace(i.BACK):F===Th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),C=F}function vt(F){F!==k&&(q&&i.lineWidth(F),k=F)}function Vt(F,_t,tt){F?(ut(i.POLYGON_OFFSET_FILL),(N!==_t||Z!==tt)&&(i.polygonOffset(_t,tt),N=_t,Z=tt)):B(i.POLYGON_OFFSET_FILL)}function Rt(F){F?ut(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function b(F){F===void 0&&(F=i.TEXTURE0+Y-1),xt!==F&&(i.activeTexture(F),xt=F)}function x(F,_t,tt){tt===void 0&&(xt===null?tt=i.TEXTURE0+Y-1:tt=xt);let ft=it[tt];ft===void 0&&(ft={type:void 0,texture:void 0},it[tt]=ft),(ft.type!==F||ft.texture!==_t)&&(xt!==tt&&(i.activeTexture(tt),xt=tt),i.bindTexture(F,_t||ct[F]),ft.type=F,ft.texture=_t)}function X(){const F=it[xt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Jt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(F){st.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),st.copy(F))}function It(F){z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),z.copy(F))}function jt(F,_t){let tt=c.get(_t);tt===void 0&&(tt=new WeakMap,c.set(_t,tt));let ft=tt.get(F);ft===void 0&&(ft=i.getUniformBlockIndex(_t,F.name),tt.set(F,ft))}function $t(F,_t){const ft=c.get(_t).get(F);l.get(_t)!==ft&&(i.uniformBlockBinding(_t,ft,F.__bindingPointIndex),l.set(_t,ft))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},xt=null,it={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,y=null,v=null,U=null,R=null,P=new fe(0,0,0),I=0,E=!1,M=null,C=null,k=null,N=null,Z=null,st.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:B,bindFramebuffer:lt,drawBuffers:ht,useProgram:Gt,setBlending:T,setMaterial:Dt,setFlipSided:rt,setCullFace:Ct,setLineWidth:vt,setPolygonOffset:Vt,setScissorTest:Rt,activeTexture:b,bindTexture:x,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:mt,texImage2D:Ft,texImage3D:Jt,updateUBOMapping:jt,uniformBlockBinding:$t,texStorage2D:ce,texStorage3D:St,texSubImage2D:et,texSubImage3D:Yt,compressedTexSubImage2D:At,compressedTexSubImage3D:Lt,scissor:Qt,viewport:It,reset:de}}function vg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return p?new OffscreenCanvas(b,x):Fr("canvas")}function _(b,x,X){let nt=1;const mt=Rt(b);if((mt.width>X||mt.height>X)&&(nt=X/Math.max(mt.width,mt.height)),nt<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const et=Math.floor(nt*mt.width),Yt=Math.floor(nt*mt.height);h===void 0&&(h=g(et,Yt));const At=x?g(et,Yt):h;return At.width=et,At.height=Yt,At.getContext("2d").drawImage(b,0,0,et,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+et+"x"+Yt+")."),At}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(b,x,X,nt,mt=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let et=x;if(x===i.RED&&(X===i.FLOAT&&(et=i.R32F),X===i.HALF_FLOAT&&(et=i.R16F),X===i.UNSIGNED_BYTE&&(et=i.R8)),x===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.R8UI),X===i.UNSIGNED_SHORT&&(et=i.R16UI),X===i.UNSIGNED_INT&&(et=i.R32UI),X===i.BYTE&&(et=i.R8I),X===i.SHORT&&(et=i.R16I),X===i.INT&&(et=i.R32I)),x===i.RG&&(X===i.FLOAT&&(et=i.RG32F),X===i.HALF_FLOAT&&(et=i.RG16F),X===i.UNSIGNED_BYTE&&(et=i.RG8)),x===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RG8UI),X===i.UNSIGNED_SHORT&&(et=i.RG16UI),X===i.UNSIGNED_INT&&(et=i.RG32UI),X===i.BYTE&&(et=i.RG8I),X===i.SHORT&&(et=i.RG16I),X===i.INT&&(et=i.RG32I)),x===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGB8UI),X===i.UNSIGNED_SHORT&&(et=i.RGB16UI),X===i.UNSIGNED_INT&&(et=i.RGB32UI),X===i.BYTE&&(et=i.RGB8I),X===i.SHORT&&(et=i.RGB16I),X===i.INT&&(et=i.RGB32I)),x===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),X===i.UNSIGNED_INT&&(et=i.RGBA32UI),X===i.BYTE&&(et=i.RGBA8I),X===i.SHORT&&(et=i.RGBA16I),X===i.INT&&(et=i.RGBA32I)),x===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),x===i.RGBA){const Yt=mt?zr:_e.getTransfer(nt);X===i.FLOAT&&(et=i.RGBA32F),X===i.HALF_FLOAT&&(et=i.RGBA16F),X===i.UNSIGNED_BYTE&&(et=Yt===Ae?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(b,x){let X;return b?x===null||x===Si||x===ds?X=i.DEPTH24_STENCIL8:x===Vn?X=i.DEPTH32F_STENCIL8:x===Fs&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Si||x===ds?X=i.DEPTH_COMPONENT24:x===Vn?X=i.DEPTH_COMPONENT32F:x===Fs&&(X=i.DEPTH_COMPONENT16),X}function U(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==bn&&b.minFilter!==Cn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function R(b){const x=b.target;x.removeEventListener("dispose",R),I(x),x.isVideoTexture&&u.delete(x)}function P(b){const x=b.target;x.removeEventListener("dispose",P),M(x)}function I(b){const x=n.get(b);if(x.__webglInit===void 0)return;const X=b.source,nt=d.get(X);if(nt){const mt=nt[x.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&E(b),Object.keys(nt).length===0&&d.delete(X)}n.remove(b)}function E(b){const x=n.get(b);i.deleteTexture(x.__webglTexture);const X=b.source,nt=d.get(X);delete nt[x.__cacheKey],a.memory.textures--}function M(b){const x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(x.__webglFramebuffer[nt]))for(let mt=0;mt<x.__webglFramebuffer[nt].length;mt++)i.deleteFramebuffer(x.__webglFramebuffer[nt][mt]);else i.deleteFramebuffer(x.__webglFramebuffer[nt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[nt])}else{if(Array.isArray(x.__webglFramebuffer))for(let nt=0;nt<x.__webglFramebuffer.length;nt++)i.deleteFramebuffer(x.__webglFramebuffer[nt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let nt=0;nt<x.__webglColorRenderbuffer.length;nt++)x.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[nt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const X=b.textures;for(let nt=0,mt=X.length;nt<mt;nt++){const et=n.get(X[nt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(X[nt])}n.remove(b)}let C=0;function k(){C=0}function N(){const b=C;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),C+=1,b}function Z(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function Y(b,x){const X=n.get(b);if(b.isVideoTexture&&vt(b),b.isRenderTargetTexture===!1&&b.version>0&&X.__version!==b.version){const nt=b.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(X,b,x);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+x)}function q(b,x){const X=n.get(b);if(b.version>0&&X.__version!==b.version){z(X,b,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+x)}function Q(b,x){const X=n.get(b);if(b.version>0&&X.__version!==b.version){z(X,b,x);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+x)}function W(b,x){const X=n.get(b);if(b.version>0&&X.__version!==b.version){K(X,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+x)}const xt={[us]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},it={[bn]:i.NEAREST,[Qh]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},yt={[iu]:i.NEVER,[cu]:i.ALWAYS,[su]:i.LESS,[Bc]:i.LEQUAL,[ru]:i.EQUAL,[lu]:i.GEQUAL,[ou]:i.GREATER,[au]:i.NOTEQUAL};function Ht(b,x){if(x.type===Vn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Cn||x.magFilter===to||x.magFilter===Ys||x.magFilter===Mi||x.minFilter===Cn||x.minFilter===to||x.minFilter===Ys||x.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,xt[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,xt[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,xt[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,it[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,it[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bn||x.minFilter!==Ys&&x.minFilter!==Mi||x.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function st(b,x){let X=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",R));const nt=x.source;let mt=d.get(nt);mt===void 0&&(mt={},d.set(nt,mt));const et=Z(x);if(et!==b.__cacheKey){mt[et]===void 0&&(mt[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),mt[et].usedTimes++;const Yt=mt[b.__cacheKey];Yt!==void 0&&(mt[b.__cacheKey].usedTimes--,Yt.usedTimes===0&&E(x)),b.__cacheKey=et,b.__webglTexture=mt[et].texture}return X}function z(b,x,X){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);const mt=st(b,x),et=x.source;e.bindTexture(nt,b.__webglTexture,i.TEXTURE0+X);const Yt=n.get(et);if(et.version!==Yt.__version||mt===!0){e.activeTexture(i.TEXTURE0+X);const At=_e.getPrimaries(_e.workingColorSpace),Lt=x.colorSpace===Gn?null:_e.getPrimaries(x.colorSpace),ce=x.colorSpace===Gn||At===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let St=_(x.image,!1,s.maxTextureSize);St=Vt(x,St);const Ft=r.convert(x.format,x.colorSpace),Jt=r.convert(x.type);let Qt=y(x.internalFormat,Ft,Jt,x.colorSpace,x.isVideoTexture);Ht(nt,x);let It;const jt=x.mipmaps,$t=x.isVideoTexture!==!0,de=Yt.__version===void 0||mt===!0,F=et.dataReady,_t=U(x,St);if(x.isDepthTexture)Qt=v(x.format===fs,x.type),de&&($t?e.texStorage2D(i.TEXTURE_2D,1,Qt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,Qt,St.width,St.height,0,Ft,Jt,null));else if(x.isDataTexture)if(jt.length>0){$t&&de&&e.texStorage2D(i.TEXTURE_2D,_t,Qt,jt[0].width,jt[0].height);for(let tt=0,ft=jt.length;tt<ft;tt++)It=jt[tt],$t?F&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,It.width,It.height,Ft,Jt,It.data):e.texImage2D(i.TEXTURE_2D,tt,Qt,It.width,It.height,0,Ft,Jt,It.data);x.generateMipmaps=!1}else $t?(de&&e.texStorage2D(i.TEXTURE_2D,_t,Qt,St.width,St.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Ft,Jt,St.data)):e.texImage2D(i.TEXTURE_2D,0,Qt,St.width,St.height,0,Ft,Jt,St.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){$t&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Qt,jt[0].width,jt[0].height,St.depth);for(let tt=0,ft=jt.length;tt<ft;tt++)if(It=jt[tt],x.format!==wn)if(Ft!==null)if($t){if(F)if(x.layerUpdates.size>0){const Ot=Bl(It.width,It.height,x.format,x.type);for(const L of x.layerUpdates){const ot=It.data.subarray(L*Ot/It.data.BYTES_PER_ELEMENT,(L+1)*Ot/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,L,It.width,It.height,1,Ft,ot)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,It.width,It.height,St.depth,Ft,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Qt,It.width,It.height,St.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,It.width,It.height,St.depth,Ft,Jt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Qt,It.width,It.height,St.depth,0,Ft,Jt,It.data)}else{$t&&de&&e.texStorage2D(i.TEXTURE_2D,_t,Qt,jt[0].width,jt[0].height);for(let tt=0,ft=jt.length;tt<ft;tt++)It=jt[tt],x.format!==wn?Ft!==null?$t?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,It.width,It.height,Ft,It.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Qt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?F&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,It.width,It.height,Ft,Jt,It.data):e.texImage2D(i.TEXTURE_2D,tt,Qt,It.width,It.height,0,Ft,Jt,It.data)}else if(x.isDataArrayTexture)if($t){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Qt,St.width,St.height,St.depth),F)if(x.layerUpdates.size>0){const tt=Bl(St.width,St.height,x.format,x.type);for(const ft of x.layerUpdates){const Ot=St.data.subarray(ft*tt/St.data.BYTES_PER_ELEMENT,(ft+1)*tt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,St.width,St.height,1,Ft,Jt,Ot)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ft,Jt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,St.width,St.height,St.depth,0,Ft,Jt,St.data);else if(x.isData3DTexture)$t?(de&&e.texStorage3D(i.TEXTURE_3D,_t,Qt,St.width,St.height,St.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ft,Jt,St.data)):e.texImage3D(i.TEXTURE_3D,0,Qt,St.width,St.height,St.depth,0,Ft,Jt,St.data);else if(x.isFramebufferTexture){if(de)if($t)e.texStorage2D(i.TEXTURE_2D,_t,Qt,St.width,St.height);else{let tt=St.width,ft=St.height;for(let Ot=0;Ot<_t;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,Qt,tt,ft,0,Ft,Jt,null),tt>>=1,ft>>=1}}else if(jt.length>0){if($t&&de){const tt=Rt(jt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Qt,tt.width,tt.height)}for(let tt=0,ft=jt.length;tt<ft;tt++)It=jt[tt],$t?F&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ft,Jt,It):e.texImage2D(i.TEXTURE_2D,tt,Qt,Ft,Jt,It);x.generateMipmaps=!1}else if($t){if(de){const tt=Rt(St);e.texStorage2D(i.TEXTURE_2D,_t,Qt,tt.width,tt.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Jt,St)}else e.texImage2D(i.TEXTURE_2D,0,Qt,Ft,Jt,St);m(x)&&f(nt),Yt.__version=et.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function K(b,x,X){if(x.image.length!==6)return;const nt=st(b,x),mt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+X);const et=n.get(mt);if(mt.version!==et.__version||nt===!0){e.activeTexture(i.TEXTURE0+X);const Yt=_e.getPrimaries(_e.workingColorSpace),At=x.colorSpace===Gn?null:_e.getPrimaries(x.colorSpace),Lt=x.colorSpace===Gn||Yt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const ce=x.isCompressedTexture||x.image[0].isCompressedTexture,St=x.image[0]&&x.image[0].isDataTexture,Ft=[];for(let ft=0;ft<6;ft++)!ce&&!St?Ft[ft]=_(x.image[ft],!0,s.maxCubemapSize):Ft[ft]=St?x.image[ft].image:x.image[ft],Ft[ft]=Vt(x,Ft[ft]);const Jt=Ft[0],Qt=r.convert(x.format,x.colorSpace),It=r.convert(x.type),jt=y(x.internalFormat,Qt,It,x.colorSpace),$t=x.isVideoTexture!==!0,de=et.__version===void 0||nt===!0,F=mt.dataReady;let _t=U(x,Jt);Ht(i.TEXTURE_CUBE_MAP,x);let tt;if(ce){$t&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,jt,Jt.width,Jt.height);for(let ft=0;ft<6;ft++){tt=Ft[ft].mipmaps;for(let Ot=0;Ot<tt.length;Ot++){const L=tt[Ot];x.format!==wn?Qt!==null?$t?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot,0,0,L.width,L.height,Qt,L.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot,jt,L.width,L.height,0,L.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot,0,0,L.width,L.height,Qt,It,L.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot,jt,L.width,L.height,0,Qt,It,L.data)}}}else{if(tt=x.mipmaps,$t&&de){tt.length>0&&_t++;const ft=Rt(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,jt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(St){$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ft[ft].width,Ft[ft].height,Qt,It,Ft[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,jt,Ft[ft].width,Ft[ft].height,0,Qt,It,Ft[ft].data);for(let Ot=0;Ot<tt.length;Ot++){const ot=tt[Ot].image[ft].image;$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot+1,0,0,ot.width,ot.height,Qt,It,ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot+1,jt,ot.width,ot.height,0,Qt,It,ot.data)}}else{$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Qt,It,Ft[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,jt,Qt,It,Ft[ft]);for(let Ot=0;Ot<tt.length;Ot++){const L=tt[Ot];$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot+1,0,0,Qt,It,L.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot+1,jt,Qt,It,L.image[ft])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),et.__version=mt.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ct(b,x,X,nt,mt,et){const Yt=r.convert(X.format,X.colorSpace),At=r.convert(X.type),Lt=y(X.internalFormat,Yt,At,X.colorSpace),ce=n.get(x),St=n.get(X);if(St.__renderTarget=x,!ce.__hasExternalTextures){const Ft=Math.max(1,x.width>>et),Jt=Math.max(1,x.height>>et);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,et,Lt,Ft,Jt,x.depth,0,Yt,At,null):e.texImage2D(mt,et,Lt,Ft,Jt,0,Yt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),Ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,mt,St.__webglTexture,0,rt(x)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,mt,St.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(b,x,X){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){const nt=x.depthTexture,mt=nt&&nt.isDepthTexture?nt.type:null,et=v(x.stencilBuffer,mt),Yt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=rt(x);Ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,et,x.width,x.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,et,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,b)}else{const nt=x.textures;for(let mt=0;mt<nt.length;mt++){const et=nt[mt],Yt=r.convert(et.format,et.colorSpace),At=r.convert(et.type),Lt=y(et.internalFormat,Yt,At,et.colorSpace),ce=rt(x);X&&Ct(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Lt,x.width,x.height):Ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Lt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(x.depthTexture);nt.__renderTarget=x,(!nt.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);const mt=nt.__webglTexture,et=rt(x);if(x.depthTexture.format===os)Ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(x.depthTexture.format===fs)Ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function lt(b){const x=n.get(b),X=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const nt=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){const mt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",mt)};nt.addEventListener("dispose",mt),x.__depthDisposeCallback=mt}x.__boundDepthTexture=nt}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");B(x.__webglFramebuffer,b)}else if(X){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),ut(x.__webglDepthbuffer[nt],b,!1);else{const mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ut(x.__webglDepthbuffer,b,!1);else{const nt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(b,x,X){const nt=n.get(b);x!==void 0&&ct(nt.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&lt(b)}function Gt(b){const x=b.texture,X=n.get(b),nt=n.get(x);b.addEventListener("dispose",P);const mt=b.textures,et=b.isWebGLCubeRenderTarget===!0,Yt=mt.length>1;if(Yt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),et){X.__webglFramebuffer=[];for(let At=0;At<6;At++)if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer[At]=[];for(let Lt=0;Lt<x.mipmaps.length;Lt++)X.__webglFramebuffer[At][Lt]=i.createFramebuffer()}else X.__webglFramebuffer[At]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer=[];for(let At=0;At<x.mipmaps.length;At++)X.__webglFramebuffer[At]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Yt)for(let At=0,Lt=mt.length;At<Lt;At++){const ce=n.get(mt[At]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Ct(b)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let At=0;At<mt.length;At++){const Lt=mt[At];X.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[At]);const ce=r.convert(Lt.format,Lt.colorSpace),St=r.convert(Lt.type),Ft=y(Lt.internalFormat,ce,St,Lt.colorSpace,b.isXRRenderTarget===!0),Jt=rt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ft,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,X.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(X.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,x);for(let At=0;At<6;At++)if(x.mipmaps&&x.mipmaps.length>0)for(let Lt=0;Lt<x.mipmaps.length;Lt++)ct(X.__webglFramebuffer[At][Lt],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Lt);else ct(X.__webglFramebuffer[At],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let At=0,Lt=mt.length;At<Lt;At++){const ce=mt[At],St=n.get(ce);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),Ht(i.TEXTURE_2D,ce),ct(X.__webglFramebuffer,b,ce,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),m(ce)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(At=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,nt.__webglTexture),Ht(At,x),x.mipmaps&&x.mipmaps.length>0)for(let Lt=0;Lt<x.mipmaps.length;Lt++)ct(X.__webglFramebuffer[Lt],b,x,i.COLOR_ATTACHMENT0,At,Lt);else ct(X.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,At,0);m(x)&&f(At),e.unbindTexture()}b.depthBuffer&&lt(b)}function $(b){const x=b.textures;for(let X=0,nt=x.length;X<nt;X++){const mt=x[X];if(m(mt)){const et=w(b),Yt=n.get(mt).__webglTexture;e.bindTexture(et,Yt),f(et),e.unbindTexture()}}}const dt=[],T=[];function Dt(b){if(b.samples>0){if(Ct(b)===!1){const x=b.textures,X=b.width,nt=b.height;let mt=i.COLOR_BUFFER_BIT;const et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=n.get(b),At=x.length>1;if(At)for(let Lt=0;Lt<x.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Lt=0;Lt<x.length;Lt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[Lt]);const ce=n.get(x[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,X,nt,0,0,X,nt,mt,i.NEAREST),l===!0&&(dt.length=0,T.length=0,dt.push(i.COLOR_ATTACHMENT0+Lt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(dt.push(et),T.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Lt=0;Lt<x.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[Lt]);const ce=n.get(x[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,ce,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function rt(b){return Math.min(s.maxSamples,b.samples)}function Ct(b){const x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function vt(b){const x=a.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function Vt(b,x){const X=b.colorSpace,nt=b.format,mt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||X!==ps&&X!==Gn&&(_e.getTransfer(X)===Ae?(nt!==wn||mt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),x}function Rt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=ht,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Ct}function xg(i,t){function e(n,s=Gn){let r;const a=_e.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===wn)return i.RGBA;if(n===Ic)return i.LUMINANCE;if(n===Uc)return i.LUMINANCE_ALPHA;if(n===os)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===za)return i.RED_INTEGER;if(n===Nc)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Pr)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Qo||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dr||n===xa||n===ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dr)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Ma||n===Sa||n===Ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const yg={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`;class Eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ri({vertexShader:Mg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Zr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wg extends Ti{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=new Eg,m=e.getContextAttributes();let f=null,w=null;const y=[],v=[],U=new pt;let R=null;const P=new un;P.viewport=new Ce;const I=new un;I.viewport=new Ce;const E=[P,I],M=new Hd;let C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=y[z];return K===void 0&&(K=new zo,y[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=y[z];return K===void 0&&(K=new zo,y[z]=K),K.getGripSpace()},this.getHand=function(z){let K=y[z];return K===void 0&&(K=new zo,y[z]=K),K.getHandSpace()};function N(z){const K=v.indexOf(z.inputSource);if(K===-1)return;const ct=y[K];ct!==void 0&&(ct.update(z.inputSource,z.frame,c||a),ct.dispatchEvent({type:z.type,data:z.inputSource}))}function Z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",Y);for(let z=0;z<y.length;z++){const K=v[z];K!==null&&(v[z]=null,y[z].disconnect(K))}C=null,k=null,_.reset(),t.setRenderTarget(f),p=null,d=null,h=null,s=null,w=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(U),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ct=null,ut=null,B=null;m.depth&&(B=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?fs:os,ut=m.stencil?ds:Si);const lt={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Ei(d.textureWidth,d.textureHeight,{format:wn,type:Yn,depthTexture:new Jc(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Ei(p.framebufferWidth,p.framebufferHeight,{format:wn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(z){for(let K=0;K<z.removed.length;K++){const ct=z.removed[K],ut=v.indexOf(ct);ut>=0&&(v[ut]=null,y[ut].disconnect(ct))}for(let K=0;K<z.added.length;K++){const ct=z.added[K];let ut=v.indexOf(ct);if(ut===-1){for(let lt=0;lt<y.length;lt++)if(lt>=v.length){v.push(ct),ut=lt;break}else if(v[lt]===null){v[lt]=ct,ut=lt;break}if(ut===-1)break}const B=y[ut];B&&B.connect(ct)}}const q=new A,Q=new A;function W(z,K,ct){q.setFromMatrixPosition(K.matrixWorld),Q.setFromMatrixPosition(ct.matrixWorld);const ut=q.distanceTo(Q),B=K.projectionMatrix.elements,lt=ct.projectionMatrix.elements,ht=B[14]/(B[10]-1),Gt=B[14]/(B[10]+1),$=(B[9]+1)/B[5],dt=(B[9]-1)/B[5],T=(B[8]-1)/B[0],Dt=(lt[8]+1)/lt[0],rt=ht*T,Ct=ht*Dt,vt=ut/(-T+Dt),Vt=vt*-T;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Vt),z.translateZ(vt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),B[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Rt=ht+vt,b=Gt+vt,x=rt-Vt,X=Ct+(ut-Vt),nt=$*Gt/b*Rt,mt=dt*Gt/b*Rt;z.projectionMatrix.makePerspective(x,X,nt,mt,Rt,b),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function xt(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,ct=z.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(ct=_.depthFar)),M.near=I.near=P.near=K,M.far=I.far=P.far=ct,(C!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,k=M.far),P.layers.mask=z.layers.mask|2,I.layers.mask=z.layers.mask|4,M.layers.mask=P.layers.mask|I.layers.mask;const ut=z.parent,B=M.cameras;xt(M,ut);for(let lt=0;lt<B.length;lt++)xt(B[lt],ut);B.length===2?W(M,P,I):M.projectionMatrix.copy(P.projectionMatrix),it(z,M,ut)};function it(z,K,ct){ct===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(ct.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Os*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let yt=null;function Ht(z,K){if(u=K.getViewerPose(c||a),g=K,u!==null){const ct=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let ut=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let lt=0;lt<ct.length;lt++){const ht=ct[lt];let Gt=null;if(p!==null)Gt=p.getViewport(ht);else{const dt=h.getViewSubImage(d,ht);Gt=dt.viewport,lt===0&&(t.setRenderTargetTextures(w,dt.colorTexture,d.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(w))}let $=E[lt];$===void 0&&($=new un,$.layers.enable(lt),$.viewport=new Ce,E[lt]=$),$.matrix.fromArray(ht.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ht.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),lt===0&&(M.matrix.copy($.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push($)}const B=s.enabledFeatures;if(B&&B.includes("depth-sensing")){const lt=h.getDepthInformation(ct[0]);lt&&lt.isValid&&lt.texture&&_.init(t,lt,s.renderState)}}for(let ct=0;ct<y.length;ct++){const ut=v[ct],B=y[ct];ut!==null&&B!==void 0&&B.update(ut,K,c||a)}yt&&yt(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const st=new uh;st.setAnimationLoop(Ht),this.setAnimationLoop=function(z){yt=z},this.dispose=function(){}}}const pi=new Dn,bg=new Pe;function Tg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Yc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===an&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===an&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const w=t.get(f),y=w.envMap,v=w.envMapRotation;y&&(m.envMap.value=y,pi.copy(v),pi.x*=-1,pi.y*=-1,pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(pi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===an&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ag(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){const v=y.program;n.uniformBlockBinding(w,v)}function c(w,y){let v=s[w.id];v===void 0&&(g(w),v=u(w),s[w.id]=v,w.addEventListener("dispose",m));const U=y.program;n.updateUBOMapping(w,U);const R=t.render.frame;r[w.id]!==R&&(d(w),r[w.id]=R)}function u(w){const y=h();w.__bindingPointIndex=y;const v=i.createBuffer(),U=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,U,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=s[w.id],v=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,P=v.length;R<P;R++){const I=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,M=I.length;E<M;E++){const C=I[E];if(p(C,R,E,U)===!0){const k=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let Z=0;for(let Y=0;Y<N.length;Y++){const q=N[Y],Q=_(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,k+Z,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,Z),Z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,y,v,U){const R=w.value,P=y+"_"+v;if(U[P]===void 0)return typeof R=="number"||typeof R=="boolean"?U[P]=R:U[P]=R.clone(),!0;{const I=U[P];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return U[P]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(w){const y=w.uniforms;let v=0;const U=16;for(let P=0,I=y.length;P<I;P++){const E=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,C=E.length;M<C;M++){const k=E[M],N=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,Y=N.length;Z<Y;Z++){const q=N[Z],Q=_(q),W=v%U,xt=W%Q.boundary,it=W+xt;v+=xt,it!==0&&U-it<Q.storage&&(v+=U-it),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=Q.storage}}}const R=v%U;return R>0&&(v+=U-R),w.__size=v,w.__cache={},this}function _(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){const y=w.target;y.removeEventListener("dispose",m);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(const w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Rg{constructor(t={}){const{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=ii,this.toneMappingExposure=1;const v=this;let U=!1,R=0,P=0,I=null,E=-1,M=null;const C=new Ce,k=new Ce;let N=null;const Z=new fe(0);let Y=0,q=e.width,Q=e.height,W=1,xt=null,it=null;const yt=new Ce(0,0,q,Q),Ht=new Ce(0,0,q,Q);let st=!1;const z=new Ha;let K=!1,ct=!1;this.transmissionResolutionScale=1;const ut=new Pe,B=new Pe,lt=new A,ht=new Ce,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function dt(){return I===null?W:1}let T=n;function Dt(S,H){return e.getContext(S,H)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Da}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",L,!1),T===null){const H="webgl2";if(T=Dt(H,S),T===null)throw Dt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let rt,Ct,vt,Vt,Rt,b,x,X,nt,mt,et,Yt,At,Lt,ce,St,Ft,Jt,Qt,It,jt,$t,de,F;function _t(){rt=new F0(T),rt.init(),$t=new xg(T,rt),Ct=new D0(T,rt,t,$t),vt=new _g(T,rt),Ct.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Vt=new k0(T),Rt=new sg,b=new vg(T,rt,vt,Rt,Ct,$t,Vt),x=new I0(v),X=new N0(v),nt=new Yd(T),de=new C0(T,nt),mt=new O0(T,nt,Vt,de),et=new G0(T,mt,nt,Vt),Qt=new H0(T,Ct,b),St=new L0(Rt),Yt=new ig(v,x,X,rt,Ct,de,St),At=new Tg(v,Rt),Lt=new og,ce=new dg(rt),Jt=new R0(v,x,X,vt,et,p,l),Ft=new mg(v,et,Ct),F=new Ag(T,Vt,Ct,vt),It=new P0(T,rt,Vt),jt=new B0(T,rt,Vt),Vt.programs=Yt.programs,v.capabilities=Ct,v.extensions=rt,v.properties=Rt,v.renderLists=Lt,v.shadowMap=Ft,v.state=vt,v.info=Vt}_t();const tt=new wg(v,T);this.xr=tt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const S=rt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=rt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(q,Q,!1))},this.getSize=function(S){return S.set(q,Q)},this.setSize=function(S,H,j=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,Q=H,e.width=Math.floor(S*W),e.height=Math.floor(H*W),j===!0&&(e.style.width=S+"px",e.style.height=H+"px"),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(q*W,Q*W).floor()},this.setDrawingBufferSize=function(S,H,j){q=S,Q=H,W=j,e.width=Math.floor(S*j),e.height=Math.floor(H*j),this.setViewport(0,0,S,H)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(yt)},this.setViewport=function(S,H,j,J){S.isVector4?yt.set(S.x,S.y,S.z,S.w):yt.set(S,H,j,J),vt.viewport(C.copy(yt).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Ht)},this.setScissor=function(S,H,j,J){S.isVector4?Ht.set(S.x,S.y,S.z,S.w):Ht.set(S,H,j,J),vt.scissor(k.copy(Ht).multiplyScalar(W).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(S){vt.setScissorTest(st=S)},this.setOpaqueSort=function(S){xt=S},this.setTransparentSort=function(S){it=S},this.getClearColor=function(S){return S.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(S=!0,H=!0,j=!0){let J=0;if(S){let G=!1;if(I!==null){const bt=I.texture.format;G=bt===Fa||bt===Na||bt===za}if(G){const bt=I.texture.type,kt=bt===Yn||bt===Si||bt===Fs||bt===ds||bt===Ia||bt===Ua,qt=Jt.getClearColor(),Zt=Jt.getClearAlpha(),oe=qt.r,ae=qt.g,ee=qt.b;kt?(g[0]=oe,g[1]=ae,g[2]=ee,g[3]=Zt,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=oe,_[1]=ae,_[2]=ee,_[3]=Zt,T.clearBufferiv(T.COLOR,0,_))}else J|=T.COLOR_BUFFER_BIT}H&&(J|=T.DEPTH_BUFFER_BIT),j&&(J|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",L,!1),Jt.dispose(),Lt.dispose(),ce.dispose(),Rt.dispose(),x.dispose(),X.dispose(),et.dispose(),de.dispose(),F.dispose(),Yt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",gt),tt.removeEventListener("sessionend",Tt),Pt.stop()};function ft(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const S=Vt.autoReset,H=Ft.enabled,j=Ft.autoUpdate,J=Ft.needsUpdate,G=Ft.type;_t(),Vt.autoReset=S,Ft.enabled=H,Ft.autoUpdate=j,Ft.needsUpdate=J,Ft.type=G}function L(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ot(S){const H=S.target;H.removeEventListener("dispose",ot),at(H)}function at(S){V(S),Rt.remove(S)}function V(S){const H=Rt.get(S).programs;H!==void 0&&(H.forEach(function(j){Yt.releaseProgram(j)}),S.isShaderMaterial&&Yt.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,j,J,G,bt){H===null&&(H=Gt);const kt=G.isMesh&&G.matrixWorld.determinant()<0,qt=Xe(S,H,j,J,G);vt.setMaterial(J,kt);let Zt=j.index,oe=1;if(J.wireframe===!0){if(Zt=mt.getWireframeAttribute(j),Zt===void 0)return;oe=2}const ae=j.drawRange,ee=j.attributes.position;let me=ae.start*oe,Se=(ae.start+ae.count)*oe;bt!==null&&(me=Math.max(me,bt.start*oe),Se=Math.min(Se,(bt.start+bt.count)*oe)),Zt!==null?(me=Math.max(me,0),Se=Math.min(Se,Zt.count)):ee!=null&&(me=Math.max(me,0),Se=Math.min(Se,ee.count));const Ne=Se-me;if(Ne<0||Ne===1/0)return;de.setup(G,J,qt,j,Zt);let Ue,ge=It;if(Zt!==null&&(Ue=nt.get(Zt),ge=jt,ge.setIndex(Ue)),G.isMesh)J.wireframe===!0?(vt.setLineWidth(J.wireframeLinewidth*dt()),ge.setMode(T.LINES)):ge.setMode(T.TRIANGLES);else if(G.isLine){let ne=J.linewidth;ne===void 0&&(ne=1),vt.setLineWidth(ne*dt()),G.isLineSegments?ge.setMode(T.LINES):G.isLineLoop?ge.setMode(T.LINE_LOOP):ge.setMode(T.LINE_STRIP)}else G.isPoints?ge.setMode(T.POINTS):G.isSprite&&ge.setMode(T.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ge.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ge.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const ne=G._multiDrawStarts,We=G._multiDrawCounts,Ee=G._multiDrawCount,xn=Zt?nt.get(Zt).bytesPerElement:1,Ci=Rt.get(J).currentProgram.getUniforms();for(let ln=0;ln<Ee;ln++)Ci.setValue(T,"_gl_DrawID",ln),ge.render(ne[ln]/xn,We[ln])}else if(G.isInstancedMesh)ge.renderInstances(me,Ne,G.count);else if(j.isInstancedBufferGeometry){const ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,We=Math.min(j.instanceCount,ne);ge.renderInstances(me,Ne,We)}else ge.render(me,Ne)};function Et(S,H,j){S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,ve(S,H,j),S.side=si,S.needsUpdate=!0,ve(S,H,j),S.side=_n):ve(S,H,j)}this.compile=function(S,H,j=null){j===null&&(j=S),f=ce.get(j),f.init(H),y.push(f),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),S!==j&&S.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();const J=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const bt=G.material;if(bt)if(Array.isArray(bt))for(let kt=0;kt<bt.length;kt++){const qt=bt[kt];Et(qt,j,G),J.add(qt)}else Et(bt,j,G),J.add(bt)}),y.pop(),f=null,J},this.compileAsync=function(S,H,j=null){const J=this.compile(S,H,j);return new Promise(G=>{function bt(){if(J.forEach(function(kt){Rt.get(kt).currentProgram.isReady()&&J.delete(kt)}),J.size===0){G(S);return}setTimeout(bt,10)}rt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let wt=null;function D(S){wt&&wt(S)}function gt(){Pt.stop()}function Tt(){Pt.start()}const Pt=new uh;Pt.setAnimationLoop(D),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(S){wt=S,tt.setAnimationLoop(S),S===null?Pt.stop():Pt.start()},tt.addEventListener("sessionstart",gt),tt.addEventListener("sessionend",Tt),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(H),H=tt.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,H,I),f=ce.get(S,y.length),f.init(H),y.push(f),B.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z.setFromProjectionMatrix(B),ct=this.localClippingEnabled,K=St.init(this.clippingPlanes,ct),m=Lt.get(S,w.length),m.init(),w.push(m),tt.enabled===!0&&tt.isPresenting===!0){const bt=v.xr.getDepthSensingMesh();bt!==null&&zt(bt,H,-1/0,v.sortObjects)}zt(S,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(xt,it),$=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,$&&Jt.addToRenderList(m,S),this.info.render.frame++,K===!0&&St.beginShadows();const j=f.state.shadowsArray;Ft.render(j,S,H),K===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,G=m.transmissive;if(f.setupLights(),H.isArrayCamera){const bt=H.cameras;if(G.length>0)for(let kt=0,qt=bt.length;kt<qt;kt++){const Zt=bt[kt];Wt(J,G,S,Zt)}$&&Jt.render(S);for(let kt=0,qt=bt.length;kt<qt;kt++){const Zt=bt[kt];Bt(m,S,Zt,Zt.viewport)}}else G.length>0&&Wt(J,G,S,H),$&&Jt.render(S),Bt(m,S,H);I!==null&&P===0&&(b.updateMultisampleRenderTarget(I),b.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,H),de.resetDefaultState(),E=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],K===!0&&St.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function zt(S,H,j,J){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||z.intersectsSprite(S)){J&&ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(B);const kt=et.update(S),qt=S.material;qt.visible&&m.push(S,kt,qt,j,ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||z.intersectsObject(S))){const kt=et.update(S),qt=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ht.copy(S.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ht.copy(kt.boundingSphere.center)),ht.applyMatrix4(S.matrixWorld).applyMatrix4(B)),Array.isArray(qt)){const Zt=kt.groups;for(let oe=0,ae=Zt.length;oe<ae;oe++){const ee=Zt[oe],me=qt[ee.materialIndex];me&&me.visible&&m.push(S,kt,me,j,ht.z,ee)}}else qt.visible&&m.push(S,kt,qt,j,ht.z,null)}}const bt=S.children;for(let kt=0,qt=bt.length;kt<qt;kt++)zt(bt[kt],H,j,J)}function Bt(S,H,j,J){const G=S.opaque,bt=S.transmissive,kt=S.transparent;f.setupLightsView(j),K===!0&&St.setGlobalState(v.clippingPlanes,j),J&&vt.viewport(C.copy(J)),G.length>0&&te(G,H,j),bt.length>0&&te(bt,H,j),kt.length>0&&te(kt,H,j),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Wt(S,H,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Ei(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Gs:Yn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));const bt=f.state.transmissionRenderTarget[J.id],kt=J.viewport||C;bt.setSize(kt.z*v.transmissionResolutionScale,kt.w*v.transmissionResolutionScale);const qt=v.getRenderTarget();v.setRenderTarget(bt),v.getClearColor(Z),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),$&&Jt.render(j);const Zt=v.toneMapping;v.toneMapping=ii;const oe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),K===!0&&St.setGlobalState(v.clippingPlanes,J),te(S,j,J),b.updateMultisampleRenderTarget(bt),b.updateRenderTargetMipmap(bt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let ee=0,me=H.length;ee<me;ee++){const Se=H[ee],Ne=Se.object,Ue=Se.geometry,ge=Se.material,ne=Se.group;if(ge.side===_n&&Ne.layers.test(J.layers)){const We=ge.side;ge.side=an,ge.needsUpdate=!0,se(Ne,j,J,Ue,ge,ne),ge.side=We,ge.needsUpdate=!0,ae=!0}}ae===!0&&(b.updateMultisampleRenderTarget(bt),b.updateRenderTargetMipmap(bt))}v.setRenderTarget(qt),v.setClearColor(Z,Y),oe!==void 0&&(J.viewport=oe),v.toneMapping=Zt}function te(S,H,j){const J=H.isScene===!0?H.overrideMaterial:null;for(let G=0,bt=S.length;G<bt;G++){const kt=S[G],qt=kt.object,Zt=kt.geometry,oe=J===null?kt.material:J,ae=kt.group;qt.layers.test(j.layers)&&se(qt,H,j,Zt,oe,ae)}}function se(S,H,j,J,G,bt){S.onBeforeRender(v,H,j,J,G,bt),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(v,H,j,J,S,bt),G.transparent===!0&&G.side===_n&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,v.renderBufferDirect(j,H,J,G,S,bt),G.side=si,G.needsUpdate=!0,v.renderBufferDirect(j,H,J,G,S,bt),G.side=_n):v.renderBufferDirect(j,H,J,G,S,bt),S.onAfterRender(v,H,j,J,G,bt)}function ve(S,H,j){H.isScene!==!0&&(H=Gt);const J=Rt.get(S),G=f.state.lights,bt=f.state.shadowsArray,kt=G.state.version,qt=Yt.getParameters(S,G.state,bt,H,j),Zt=Yt.getProgramCacheKey(qt);let oe=J.programs;J.environment=S.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(S.isMeshStandardMaterial?X:x).get(S.envMap||J.environment),J.envMapRotation=J.environment!==null&&S.envMap===null?H.environmentRotation:S.envMapRotation,oe===void 0&&(S.addEventListener("dispose",ot),oe=new Map,J.programs=oe);let ae=oe.get(Zt);if(ae!==void 0){if(J.currentProgram===ae&&J.lightsStateVersion===kt)return Ie(S,qt),ae}else qt.uniforms=Yt.getUniforms(S),S.onBeforeCompile(qt,v),ae=Yt.acquireProgram(qt,Zt),oe.set(Zt,ae),J.uniforms=qt.uniforms;const ee=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ee.clippingPlanes=St.uniform),Ie(S,qt),J.needsLights=dn(S),J.lightsStateVersion=kt,J.needsLights&&(ee.ambientLightColor.value=G.state.ambient,ee.lightProbe.value=G.state.probe,ee.directionalLights.value=G.state.directional,ee.directionalLightShadows.value=G.state.directionalShadow,ee.spotLights.value=G.state.spot,ee.spotLightShadows.value=G.state.spotShadow,ee.rectAreaLights.value=G.state.rectArea,ee.ltc_1.value=G.state.rectAreaLTC1,ee.ltc_2.value=G.state.rectAreaLTC2,ee.pointLights.value=G.state.point,ee.pointLightShadows.value=G.state.pointShadow,ee.hemisphereLights.value=G.state.hemi,ee.directionalShadowMap.value=G.state.directionalShadowMap,ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ee.spotShadowMap.value=G.state.spotShadowMap,ee.spotLightMatrix.value=G.state.spotLightMatrix,ee.spotLightMap.value=G.state.spotLightMap,ee.pointShadowMap.value=G.state.pointShadowMap,ee.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=ae,J.uniformsList=null,ae}function we(S){if(S.uniformsList===null){const H=S.currentProgram.getUniforms();S.uniformsList=Lr.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function Ie(S,H){const j=Rt.get(S);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Xe(S,H,j,J,G){H.isScene!==!0&&(H=Gt),b.resetTextureUnits();const bt=H.fog,kt=J.isMeshStandardMaterial?H.environment:null,qt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ps,Zt=(J.isMeshStandardMaterial?X:x).get(J.envMap||kt),oe=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ae=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ee=!!j.morphAttributes.position,me=!!j.morphAttributes.normal,Se=!!j.morphAttributes.color;let Ne=ii;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ne=v.toneMapping);const Ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ge=Ue!==void 0?Ue.length:0,ne=Rt.get(J),We=f.state.lights;if(K===!0&&(ct===!0||S!==M)){const $e=S===M&&J.id===E;St.setState(J,S,$e)}let Ee=!1;J.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==We.state.version||ne.outputColorSpace!==qt||G.isBatchedMesh&&ne.batching===!1||!G.isBatchedMesh&&ne.batching===!0||G.isBatchedMesh&&ne.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ne.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ne.instancing===!1||!G.isInstancedMesh&&ne.instancing===!0||G.isSkinnedMesh&&ne.skinning===!1||!G.isSkinnedMesh&&ne.skinning===!0||G.isInstancedMesh&&ne.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ne.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ne.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ne.instancingMorph===!1&&G.morphTexture!==null||ne.envMap!==Zt||J.fog===!0&&ne.fog!==bt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==St.numPlanes||ne.numIntersection!==St.numIntersection)||ne.vertexAlphas!==oe||ne.vertexTangents!==ae||ne.morphTargets!==ee||ne.morphNormals!==me||ne.morphColors!==Se||ne.toneMapping!==Ne||ne.morphTargetsCount!==ge)&&(Ee=!0):(Ee=!0,ne.__version=J.version);let xn=ne.currentProgram;Ee===!0&&(xn=ve(J,H,G));let Ci=!1,ln=!1,_s=!1;const De=xn.getUniforms(),fn=ne.uniforms;if(vt.useProgram(xn.program)&&(Ci=!0,ln=!0,_s=!0),J.id!==E&&(E=J.id,ln=!0),Ci||M!==S){vt.buffers.depth.getReversed()?(ut.copy(S.projectionMatrix),Ru(ut),Cu(ut),De.setValue(T,"projectionMatrix",ut)):De.setValue(T,"projectionMatrix",S.projectionMatrix),De.setValue(T,"viewMatrix",S.matrixWorldInverse);const sn=De.map.cameraPosition;sn!==void 0&&sn.setValue(T,lt.setFromMatrixPosition(S.matrixWorld)),Ct.logarithmicDepthBuffer&&De.setValue(T,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&De.setValue(T,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,ln=!0,_s=!0)}if(G.isSkinnedMesh){De.setOptional(T,G,"bindMatrix"),De.setOptional(T,G,"bindMatrixInverse");const $e=G.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),De.setValue(T,"boneTexture",$e.boneTexture,b))}G.isBatchedMesh&&(De.setOptional(T,G,"batchingTexture"),De.setValue(T,"batchingTexture",G._matricesTexture,b),De.setOptional(T,G,"batchingIdTexture"),De.setValue(T,"batchingIdTexture",G._indirectTexture,b),De.setOptional(T,G,"batchingColorTexture"),G._colorsTexture!==null&&De.setValue(T,"batchingColorTexture",G._colorsTexture,b));const pn=j.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Qt.update(G,j,xn),(ln||ne.receiveShadow!==G.receiveShadow)&&(ne.receiveShadow=G.receiveShadow,De.setValue(T,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(fn.envMap.value=Zt,fn.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(fn.envMapIntensity.value=H.environmentIntensity),ln&&(De.setValue(T,"toneMappingExposure",v.toneMappingExposure),ne.needsLights&&Ve(fn,_s),bt&&J.fog===!0&&At.refreshFogUniforms(fn,bt),At.refreshMaterialUniforms(fn,J,W,Q,f.state.transmissionRenderTarget[S.id]),Lr.upload(T,we(ne),fn,b)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Lr.upload(T,we(ne),fn,b),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&De.setValue(T,"center",G.center),De.setValue(T,"modelViewMatrix",G.modelViewMatrix),De.setValue(T,"normalMatrix",G.normalMatrix),De.setValue(T,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const $e=J.uniformsGroups;for(let sn=0,Qr=$e.length;sn<Qr;sn++){const li=$e[sn];F.update(li,xn),F.bind(li,xn)}}return xn}function Ve(S,H){S.ambientLightColor.needsUpdate=H,S.lightProbe.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function dn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,H,j){Rt.get(S.texture).__webglTexture=H,Rt.get(S.depthTexture).__webglTexture=j;const J=Rt.get(S);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,H){const j=Rt.get(S);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};const ai=T.createFramebuffer();this.setRenderTarget=function(S,H=0,j=0){I=S,R=H,P=j;let J=!0,G=null,bt=!1,kt=!1;if(S){const Zt=Rt.get(S);if(Zt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(T.FRAMEBUFFER,null),J=!1;else if(Zt.__webglFramebuffer===void 0)b.setupRenderTarget(S);else if(Zt.__hasExternalTextures)b.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const ee=S.depthTexture;if(Zt.__boundDepthTexture!==ee){if(ee!==null&&Rt.has(ee)&&(S.width!==ee.image.width||S.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(S)}}const oe=S.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(kt=!0);const ae=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ae[H])?G=ae[H][j]:G=ae[H],bt=!0):S.samples>0&&b.useMultisampledRTT(S)===!1?G=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(ae)?G=ae[j]:G=ae,C.copy(S.viewport),k.copy(S.scissor),N=S.scissorTest}else C.copy(yt).multiplyScalar(W).floor(),k.copy(Ht).multiplyScalar(W).floor(),N=st;if(j!==0&&(G=ai),vt.bindFramebuffer(T.FRAMEBUFFER,G)&&J&&vt.drawBuffers(S,G),vt.viewport(C),vt.scissor(k),vt.setScissorTest(N),bt){const Zt=Rt.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+H,Zt.__webglTexture,j)}else if(kt){const Zt=Rt.get(S.texture),oe=H;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Zt.__webglTexture,j,oe)}else if(S!==null&&j!==0){const Zt=Rt.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Zt.__webglTexture,j)}E=-1},this.readRenderTargetPixels=function(S,H,j,J,G,bt,kt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&kt!==void 0&&(qt=qt[kt]),qt){vt.bindFramebuffer(T.FRAMEBUFFER,qt);try{const Zt=S.texture,oe=Zt.format,ae=Zt.type;if(!Ct.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-J&&j>=0&&j<=S.height-G&&T.readPixels(H,j,J,G,$t.convert(oe),$t.convert(ae),bt)}finally{const Zt=I!==null?Rt.get(I).__webglFramebuffer:null;vt.bindFramebuffer(T.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(S,H,j,J,G,bt,kt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&kt!==void 0&&(qt=qt[kt]),qt){const Zt=S.texture,oe=Zt.format,ae=Zt.type;if(!Ct.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=S.width-J&&j>=0&&j<=S.height-G){vt.bindFramebuffer(T.FRAMEBUFFER,qt);const ee=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ee),T.bufferData(T.PIXEL_PACK_BUFFER,bt.byteLength,T.STREAM_READ),T.readPixels(H,j,J,G,$t.convert(oe),$t.convert(ae),0);const me=I!==null?Rt.get(I).__webglFramebuffer:null;vt.bindFramebuffer(T.FRAMEBUFFER,me);const Se=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Au(T,Se,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ee),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,bt),T.deleteBuffer(ee),T.deleteSync(Se),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,H=null,j=0){S.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1]);const J=Math.pow(2,-j),G=Math.floor(S.image.width*J),bt=Math.floor(S.image.height*J),kt=H!==null?H.x:0,qt=H!==null?H.y:0;b.setTexture2D(S,0),T.copyTexSubImage2D(T.TEXTURE_2D,j,0,0,kt,qt,G,bt),vt.unbindTexture()};const Xs=T.createFramebuffer(),Jr=T.createFramebuffer();this.copyTextureToTexture=function(S,H,j=null,J=null,G=0,bt=null){S.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,S=arguments[1],H=arguments[2],bt=arguments[3]||0,j=null),bt===null&&(G!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=G,G=0):bt=0);let kt,qt,Zt,oe,ae,ee,me,Se,Ne;const Ue=S.isCompressedTexture?S.mipmaps[bt]:S.image;if(j!==null)kt=j.max.x-j.min.x,qt=j.max.y-j.min.y,Zt=j.isBox3?j.max.z-j.min.z:1,oe=j.min.x,ae=j.min.y,ee=j.isBox3?j.min.z:0;else{const pn=Math.pow(2,-G);kt=Math.floor(Ue.width*pn),qt=Math.floor(Ue.height*pn),S.isDataArrayTexture?Zt=Ue.depth:S.isData3DTexture?Zt=Math.floor(Ue.depth*pn):Zt=1,oe=0,ae=0,ee=0}J!==null?(me=J.x,Se=J.y,Ne=J.z):(me=0,Se=0,Ne=0);const ge=$t.convert(H.format),ne=$t.convert(H.type);let We;H.isData3DTexture?(b.setTexture3D(H,0),We=T.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(b.setTexture2DArray(H,0),We=T.TEXTURE_2D_ARRAY):(b.setTexture2D(H,0),We=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,H.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,H.unpackAlignment);const Ee=T.getParameter(T.UNPACK_ROW_LENGTH),xn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ci=T.getParameter(T.UNPACK_SKIP_PIXELS),ln=T.getParameter(T.UNPACK_SKIP_ROWS),_s=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ue.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ue.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,oe),T.pixelStorei(T.UNPACK_SKIP_ROWS,ae),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ee);const De=S.isDataArrayTexture||S.isData3DTexture,fn=H.isDataArrayTexture||H.isData3DTexture;if(S.isDepthTexture){const pn=Rt.get(S),$e=Rt.get(H),sn=Rt.get(pn.__renderTarget),Qr=Rt.get($e.__renderTarget);vt.bindFramebuffer(T.READ_FRAMEBUFFER,sn.__webglFramebuffer),vt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let li=0;li<Zt;li++)De&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.get(S).__webglTexture,G,ee+li),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.get(H).__webglTexture,bt,Ne+li)),T.blitFramebuffer(oe,ae,kt,qt,me,Se,kt,qt,T.DEPTH_BUFFER_BIT,T.NEAREST);vt.bindFramebuffer(T.READ_FRAMEBUFFER,null),vt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Rt.has(S)){const pn=Rt.get(S),$e=Rt.get(H);vt.bindFramebuffer(T.READ_FRAMEBUFFER,Xs),vt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Jr);for(let sn=0;sn<Zt;sn++)De?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pn.__webglTexture,G,ee+sn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,pn.__webglTexture,G),fn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,$e.__webglTexture,bt,Ne+sn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,$e.__webglTexture,bt),G!==0?T.blitFramebuffer(oe,ae,kt,qt,me,Se,kt,qt,T.COLOR_BUFFER_BIT,T.NEAREST):fn?T.copyTexSubImage3D(We,bt,me,Se,Ne+sn,oe,ae,kt,qt):T.copyTexSubImage2D(We,bt,me,Se,oe,ae,kt,qt);vt.bindFramebuffer(T.READ_FRAMEBUFFER,null),vt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else fn?S.isDataTexture||S.isData3DTexture?T.texSubImage3D(We,bt,me,Se,Ne,kt,qt,Zt,ge,ne,Ue.data):H.isCompressedArrayTexture?T.compressedTexSubImage3D(We,bt,me,Se,Ne,kt,qt,Zt,ge,Ue.data):T.texSubImage3D(We,bt,me,Se,Ne,kt,qt,Zt,ge,ne,Ue):S.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,bt,me,Se,kt,qt,ge,ne,Ue.data):S.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,bt,me,Se,Ue.width,Ue.height,ge,Ue.data):T.texSubImage2D(T.TEXTURE_2D,bt,me,Se,kt,qt,ge,ne,Ue);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ee),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,xn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ci),T.pixelStorei(T.UNPACK_SKIP_ROWS,ln),T.pixelStorei(T.UNPACK_SKIP_IMAGES,_s),bt===0&&H.generateMipmaps&&T.generateMipmap(We),vt.unbindTexture()},this.copyTextureToTexture3D=function(S,H,j=null,J=null,G=0){return S.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,S=arguments[2],H=arguments[3],G=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,H,j,J,G)},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&b.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?b.setTextureCube(S,0):S.isData3DTexture?b.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?b.setTexture2DArray(S,0):b.setTexture2D(S,0),vt.unbindTexture()},this.resetState=function(){R=0,P=0,I=null,vt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}const gh=191,_h=140,Kt=4.5,ei=4,on=.25,Ze=.15,As=1.5,Rs=1.2,Cg=1.1,Pg=1.2,An=2.15,Qn=2.45,hc=3.2,Ut={x1:-26,z1:-6,x2:24,z2:40},oi=[{id:"paint",name:"Малярный участок",bounds:{x1:0,z1:0,x2:14.5,z2:7},areaM2:101.5,powerKw:73,spawnPoint:{x:7.25,z:5.2,yaw:0},orbitTarget:{x:7.25,y:1.5,z:3},floorType:"epoxy",ceilingHeight:Kt,description:"Участок порошковой окраски: две печи полимеризации по 24 кВт, камера напыления с монорельсом и приточно-вытяжная вентиляция 25 кВт.",color:"#ef4444"},{id:"office",name:"Кабинет",bounds:{x1:14.5,z1:0,x2:18,z2:7},areaM2:24.5,powerKw:0,spawnPoint:{x:16.25,z:4.5,yaw:0},orbitTarget:{x:16.25,y:1.2,z:3.5},floorType:"tile",ceilingHeight:Kt,description:"Административно-инженерный кабинет технолога и мастера участка.",color:"#3b82f6"},{id:"receiving",name:"Приемка деталей и коридор",bounds:{x1:0,z1:7,x2:18,z2:15},subRects:[{x1:0,z1:7,x2:8,z2:15},{x1:8,z1:12,x2:18,z2:15}],areaM2:94,powerKw:0,spawnPoint:{x:6.2,z:13.4,yaw:Math.PI/2},orbitTarget:{x:5.5,y:1.2,z:11},floorType:"concrete",ceilingHeight:Kt,description:"Зона приемки заготовок с погрузочными воротами 3600 мм, боковым входом 1400 мм и распределительным коридором.",color:"#64748b"},{id:"sandblast",name:"Пескоструйная камера",bounds:{x1:8,z1:7,x2:13,z2:12},areaM2:25,powerKw:2.2,spawnPoint:{x:10.5,z:10.9,yaw:0},orbitTarget:{x:10.5,y:1.4,z:9.2},floorType:"concrete",ceilingHeight:Kt,description:"Абразивоструйная очистка металлических деталей перед нанесением покрытий.",color:"#f59e0b"},{id:"phosphating",name:"Линия фосфатирования",bounds:{x1:13,z1:7,x2:18,z2:12},areaM2:25,powerKw:6,spawnPoint:{x:15.5,z:10.9,yaw:0},orbitTarget:{x:15.5,y:1.3,z:9.2},floorType:"epoxy",ceilingHeight:Kt,description:"Химическая подготовка поверхности и фосфатирование (6 кВт).",color:"#10b981"},{id:"shower",name:"Душ",bounds:{x1:0,z1:15,x2:2,z2:17.2},areaM2:4.4,powerKw:0,spawnPoint:{x:1.1,z:16,yaw:Math.PI/2},orbitTarget:{x:1,y:1.2,z:16.1},floorType:"tile",ceilingHeight:Kt,description:"Душевая кабина для персонала. На северо-западном углу установлен электрощит ЭЩ.",color:"#06b6d4"},{id:"toilet",name:"Туалет",bounds:{x1:0,z1:17.2,x2:2,z2:19.5},areaM2:4.6,powerKw:0,spawnPoint:{x:1.1,z:18.1,yaw:Math.PI/2},orbitTarget:{x:1,y:1.1,z:18.35},floorType:"tile",ceilingHeight:Kt,description:"Санитарный узел персонала.",color:"#0ea5e9"},{id:"locker",name:"Раздевалка",bounds:{x1:2,z1:15,x2:5,z2:19.5},areaM2:13.5,powerKw:0,spawnPoint:{x:3.5,z:17.25,yaw:Math.PI},orbitTarget:{x:3.5,y:1.2,z:17.25},floorType:"tile",ceilingHeight:Kt,description:"Гардеробная комната со шкафчиками и проходом между коридором и цехом диссольверов.",color:"#6366f1"},{id:"warehouse",name:"Склад",bounds:{x1:5,z1:15,x2:13,z2:19.5},areaM2:36,powerKw:0,spawnPoint:{x:6.7,z:17.25,yaw:-Math.PI/2},orbitTarget:{x:9,y:1.4,z:17.25},floorType:"concrete",ceilingHeight:Kt,description:"Закрытый склад комплектующих и тары с воротами 2100 мм.",color:"#8b5cf6"},{id:"video",name:"Съемка Видео",bounds:{x1:13,z1:15,x2:18,z2:19.5},areaM2:22.5,powerKw:0,spawnPoint:{x:14.5,z:17.25,yaw:-Math.PI/2},orbitTarget:{x:15.5,y:1.3,z:17.25},floorType:"epoxy",ceilingHeight:Kt,description:"Студия фото- и видеосъемки готовых изделий и образцов покрытий.",color:"#ec4899"},{id:"mixing",name:"Цех диссольверов и миксера",bounds:{x1:0,z1:19.5,x2:18,z2:30},subRects:[{x1:0,z1:19.5,x2:13,z2:30},{x1:13,z1:22,x2:18,z2:27}],areaM2:161.5,powerKw:70.5,spawnPoint:{x:6,z:24,yaw:Math.PI},orbitTarget:{x:6.5,y:1.5,z:25},floorType:"epoxy",ceilingHeight:Kt,description:"Основной производственный цех смешивания: планетарный миксер 20 кВт, три диссольвера (15 / 7,5 / 3 кВт), раковина и вентиляция 25 кВт.",color:"#f97316"},{id:"consumables",name:"Хранение расходных материалов",bounds:{x1:13,z1:19.5,x2:18,z2:22},areaM2:12.5,powerKw:0,spawnPoint:{x:14.3,z:20.8,yaw:-Math.PI/2},orbitTarget:{x:15.5,y:1.2,z:20.75},floorType:"concrete",ceilingHeight:Kt,description:"Кладовая расходных материалов и пигментов рядом с миксерной зоной.",color:"#eab308"},{id:"otk",name:"Оперативный ОТК",bounds:{x1:13,z1:27,x2:18,z2:30},areaM2:15,powerKw:0,spawnPoint:{x:15.5,z:28.5,yaw:0},orbitTarget:{x:15.5,y:1.2,z:28.5},floorType:"tile",ceilingHeight:Kt,description:"Лаборатория оперативного контроля качества со смотровым окном в цех диссольверов.",color:"#14b8a6"},{id:"compressor",name:"Компрессорная",bounds:{x1:12.5,z1:30,x2:18,z2:34},areaM2:22,powerKw:31,spawnPoint:{x:14.1,z:32,yaw:-Math.PI/2},orbitTarget:{x:16,y:1.3,z:32},floorType:"concrete",ceilingHeight:ei,description:"Отдельная пристройка пневмоснабжения: винтовой компрессор 30 кВт, осушитель 1 кВт и вертикальный ресивер.",color:"#84cc16"},{id:"packaging",name:"Фасовочный участок",bounds:{x1:-9,z1:19.5,x2:0,z2:27},areaM2:67.5,powerKw:0,spawnPoint:{x:-4.5,z:23.25,yaw:Math.PI/2},orbitTarget:{x:-4.5,y:1.3,z:23.25},floorType:"epoxy",ceilingHeight:Kt,description:"Участок розлива и фасовки продукции с проемами 2100 мм к цеху и складу.",color:"#a855f7"},{id:"racking",name:"Зона приемки и стеллажное хранение",bounds:{x1:-18,z1:19.5,x2:-9,z2:27},areaM2:67.5,powerKw:0,spawnPoint:{x:-13.5,z:23.25,yaw:Math.PI/2},orbitTarget:{x:-13.5,y:1.6,z:23.25},floorType:"concrete",ceilingHeight:Kt,description:"Западный складской терминал с двумя рядами паллетных стеллажей и отгрузочными воротами 3600 мм.",color:"#22c55e"},{id:"exterior",name:"Улица / Септик",bounds:Ut,areaM2:1450,powerKw:0,spawnPoint:{x:-5.5,z:11,yaw:-Math.PI/3},orbitTarget:{x:2,y:2,z:16},floorType:"asphalt",ceilingHeight:0,description:"Прилегающая территория, подъездные пути к воротам 3600 мм и наружный септик Ø2,6 м.",color:"#475569"}],vh=[{id:"wall-north-ext",x1:0,z1:0,x2:18,z2:0,height:Kt,thickness:on,isExterior:!0,materialType:"panel",openings:[{id:"paint-north-door",type:"door",offsetAlongWall:13,width:1.05,sillY:0,height:An,swingDir:"out",label:"Дверь 1050 (малярный участок)"},{id:"office-north-window",type:"window",offsetAlongWall:15.4,width:1.9,sillY:As,height:Rs,label:"Окно (кабинет)"}]},{id:"wall-z7-paint-south",x1:0,z1:7,x2:18,z2:7,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[{id:"paint-south-opening",type:"double_door",offsetAlongWall:4.65,width:2.1,sillY:0,height:Qn,swingDir:"none",label:"Проем 2100"}]},{id:"wall-z12-chambers-south",x1:8,z1:12,x2:18,z2:12,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[{id:"sandblast-south-door",type:"double_door",offsetAlongWall:1.45,width:2.1,sillY:0,height:Qn,swingDir:"out",label:"Ворота 2100 (пескоструйная)"},{id:"phosphating-south-door",type:"double_door",offsetAlongWall:6.45,width:2.1,sillY:0,height:Qn,swingDir:"out",label:"Ворота 2100 (фосфатирование)"}]},{id:"wall-z15-corridor-south",x1:0,z1:15,x2:18,z2:15,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[{id:"locker-north-door",type:"door",offsetAlongWall:2.05,width:1.05,sillY:0,height:An,swingDir:"in",label:"Дверь 1050 (раздевалка)"},{id:"warehouse-north-door",type:"double_door",offsetAlongWall:5.6,width:2.1,sillY:0,height:Qn,swingDir:"in",label:"Ворота 2100 (склад)"},{id:"video-north-door",type:"door",offsetAlongWall:13.5,width:1.05,sillY:0,height:An,swingDir:"in",label:"Дверь 1050 (съемка видео)"}]},{id:"wall-z172-shower-toilet",x1:0,z1:17.2,x2:2,z2:17.2,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-z195-wing-north",x1:-18,z1:19.5,x2:0,z2:19.5,height:Kt,thickness:on,isExterior:!0,materialType:"panel",openings:[{id:"packaging-north-window",type:"window",offsetAlongWall:10.8,width:5.4,sillY:As,height:Rs,label:"Окно (фасовочный участок)"}]},{id:"wall-z195-main-mid",x1:0,z1:19.5,x2:18,z2:19.5,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[{id:"locker-south-door",type:"door",offsetAlongWall:2.05,width:1.05,sillY:0,height:An,swingDir:"out",label:"Дверь 1050 (выход в цех)"}]},{id:"wall-z22-consumables-south",x1:13,z1:22,x2:18,z2:22,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[{id:"consumables-south-door",type:"door",offsetAlongWall:.5,width:1.05,sillY:0,height:An,swingDir:"in",label:"Дверь 1050 (расходные материалы)"}]},{id:"wall-z27-wing-south",x1:-18,z1:27,x2:0,z2:27,height:Kt,thickness:on,isExterior:!0,materialType:"panel",openings:[{id:"packaging-south-window",type:"window",offsetAlongWall:10.8,width:5.4,sillY:As,height:Rs,label:"Окно (фасовочный участок)"}]},{id:"wall-z27-otk-north",x1:13,z1:27,x2:18,z2:27,height:Kt,thickness:Ze,isExterior:!1,materialType:"glass_partition",openings:[{id:"otk-north-door",type:"door",offsetAlongWall:.5,width:1.05,sillY:0,height:An,swingDir:"in",label:"Дверь 1050 (ОТК)"},{id:"otk-obs-window",type:"interior_window",offsetAlongWall:2,width:2.4,sillY:Cg,height:Pg,label:"Смотровое окно ОТК"}]},{id:"wall-z30-main-south-west",x1:0,z1:30,x2:12.5,z2:30,height:Kt,thickness:on,isExterior:!0,materialType:"panel",openings:[{id:"mixing-south-window",type:"window",offsetAlongWall:5.8,width:3.6,sillY:As,height:Rs,label:"Окно (цех диссольверов)"},{id:"mixing-south-door",type:"door",offsetAlongWall:10.8,width:1.05,sillY:0,height:An,swingDir:"out",label:"Дверь 1050 (южный выход)"}]},{id:"wall-z30-main-south-comp",x1:12.5,z1:30,x2:18,z2:30,height:Kt,thickness:on,isExterior:!0,materialType:"concrete",openings:[]},{id:"wall-z34-comp-south",x1:12.5,z1:34,x2:18,z2:34,height:ei,thickness:on,isExterior:!0,materialType:"concrete",openings:[]},{id:"wall-x-18-wing-west",x1:-18,z1:19.5,x2:-18,z2:27,height:Kt,thickness:on,isExterior:!0,materialType:"panel",openings:[{id:"racking-west-gate",type:"gate",offsetAlongWall:1.95,width:3.6,sillY:0,height:hc,swingDir:"none",label:"Ворота 3600 (зона приемки)"}]},{id:"wall-x-9-wing-mid",x1:-9,z1:19.5,x2:-9,z2:27,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[{id:"wing-mid-opening",type:"double_door",offsetAlongWall:2.75,width:2.1,sillY:0,height:Qn,swingDir:"none",label:"Проем 2100"}]},{id:"wall-x0-west-north",x1:0,z1:0,x2:0,z2:19.5,height:Kt,thickness:on,isExterior:!0,materialType:"panel",openings:[{id:"paint-west-window",type:"window",offsetAlongWall:1,width:4.8,sillY:As,height:Rs,label:"Окно (малярный участок)"},{id:"receiving-west-gate",type:"gate",offsetAlongWall:8.2,width:3.6,sillY:0,height:hc,swingDir:"none",label:"Ворота 3600 (приемка деталей)"},{id:"receiving-west-door",type:"double_door",offsetAlongWall:12.8,width:1.4,sillY:0,height:Qn,swingDir:"out",label:"Дверь 1400"}]},{id:"wall-x0-wing-join",x1:0,z1:19.5,x2:0,z2:27,height:Kt,thickness:on,isExterior:!1,materialType:"concrete",openings:[{id:"packaging-east-opening",type:"double_door",offsetAlongWall:2.75,width:2.1,sillY:0,height:Qn,swingDir:"none",label:"Проем 2100 (фасовка - цех)"}]},{id:"wall-x0-west-south",x1:0,z1:27,x2:0,z2:30,height:Kt,thickness:on,isExterior:!0,materialType:"panel",openings:[]},{id:"wall-x2-sanitary-east",x1:2,z1:15,x2:2,z2:19.5,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[{id:"shower-east-door",type:"door",offsetAlongWall:.6,width:.8,sillY:0,height:An,swingDir:"in",label:"Дверь 800 (душ)"},{id:"toilet-east-door",type:"door",offsetAlongWall:2.5,width:.8,sillY:0,height:An,swingDir:"in",label:"Дверь 800 (туалет)"}]},{id:"wall-x5-locker-east",x1:5,z1:15,x2:5,z2:19.5,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x8-sandblast-west",x1:8,z1:7,x2:8,z2:12,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x125-comp-west",x1:12.5,z1:30,x2:12.5,z2:34,height:ei,thickness:on,isExterior:!0,materialType:"concrete",openings:[{id:"compressor-west-door",type:"double_door",offsetAlongWall:1,width:2.1,sillY:0,height:Qn,swingDir:"out",label:"Ворота 2100 (компрессорная)"}]},{id:"wall-x13-chambers-mid",x1:13,z1:7,x2:13,z2:12,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x13-warehouse-east",x1:13,z1:15,x2:13,z2:19.5,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x13-consumables-west",x1:13,z1:19.5,x2:13,z2:22,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x13-otk-west",x1:13,z1:27,x2:13,z2:30,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x145-office-west",x1:14.5,z1:0,x2:14.5,z2:7,height:Kt,thickness:Ze,isExterior:!1,materialType:"partition",openings:[{id:"paint-office-door",type:"door",offsetAlongWall:4.05,width:1.05,sillY:0,height:An,swingDir:"in",label:"Дверь 1050 (кабинет)"}]},{id:"wall-x18-main-east",x1:18,z1:0,x2:18,z2:30,height:Kt,thickness:on,isExterior:!0,materialType:"panel",openings:[]},{id:"wall-x18-comp-east",x1:18,z1:30,x2:18,z2:34,height:ei,thickness:on,isExterior:!0,materialType:"concrete",openings:[]}],Ka=[{id:"eq-paint-oven-left",name:"Печь 24 кВт (левая)",roomId:"paint",powerKw:24,position:{x:3.4,y:0,z:1.8},size:{w:3.2,h:2.4,d:1.6},description:"Термопечь полимеризации порошковой краски (левая камера), тепловая мощность 24 кВт.",category:"oven"},{id:"eq-paint-oven-right",name:"Печь 24 кВт (правая)",roomId:"paint",powerKw:24,position:{x:11.1,y:0,z:1.8},size:{w:3.2,h:2.4,d:1.6},description:"Термопечь полимеризации порошковой краски (правая камера), тепловая мощность 24 кВт.",category:"oven"},{id:"eq-paint-booth",name:"Камера порошковой покраски и монорельс",roomId:"paint",powerKw:0,position:{x:7.25,y:0,z:1.9},size:{w:3.7,h:2.8,d:2},description:"Окрасочная камера с системой рекуперации порошка и подвесным транспортным монорельсом.",category:"surface_prep"},{id:"eq-hvac-north",name:"Приточно-вытяжная вентиляция 25 кВт (север)",roomId:"paint",powerKw:25,position:{x:7.25,y:0,z:-.1},size:{w:2.5,h:2.2,d:1},description:"Северная приточно-вытяжная вентиляционная установка малярного участка, 25 кВт.",category:"hvac"},{id:"eq-receiving-bay",name:"Площадка приемки деталей",roomId:"receiving",powerKw:0,position:{x:3,y:0,z:9.8},size:{w:4.4,h:.16,d:3.6},description:"Разгрузочно-сортировочная зона у ворот 3600 мм для приемки поступающих деталей.",category:"utility"},{id:"eq-sandblast-booth",name:"Пескоструйная камера 2,2 кВт",roomId:"sandblast",powerKw:2.2,position:{x:10.5,y:0,z:8.9},size:{w:3.4,h:2.6,d:2.4},description:"Обитаемая / проходная пескоструйная камера с фильтровентиляционным агрегатом 2,2 кВт.",category:"surface_prep"},{id:"eq-phosphating-line",name:"Линия фосфатирования 6 кВт",roomId:"phosphating",powerKw:6,position:{x:15.5,y:0,z:8.9},size:{w:3.6,h:2,d:2.4},description:"Ванны обезжиривания, промывки и фосфатирования с подогревом раствора 6 кВт.",category:"surface_prep"},{id:"eq-electrical-panel",name:"ЭЩ — электрический щиток",roomId:"shower",powerKw:0,position:{x:.525,y:.4,z:15.2},size:{w:.75,h:1.6,d:.4},rotationY:Math.PI,description:"Главный распределительный электрощит (ЭЩ) с доступом со стороны коридора.",category:"electrical"},{id:"eq-sink",name:"Раковина",roomId:"mixing",powerKw:0,position:{x:.85,y:0,z:20.35},size:{w:1.1,h:.9,d:1.1},description:"Технологическая мойка / раковина Ø1,1 м для промывки тары и инструмента.",category:"plumbing"},{id:"eq-planetary-mixer",name:"Планетарный миксер 20 кВт",roomId:"mixing",powerKw:20,position:{x:10.3,y:0,z:21.5},size:{w:2.2,h:2.6,d:1.8},description:"Высоковязкий планетарный смеситель с дежой и гидроподъемником, привод 20 кВт.",category:"mixer"},{id:"eq-dissolver-jacketed",name:"Диссольвер с рубашкой 15 кВт",roomId:"mixing",powerKw:15,position:{x:1.6,y:0,z:27.8},size:{w:1.2,h:2.6,d:2},description:"Диссольвер с термостатируемой рубашкой охлаждения/нагрева, мощность 15 кВт.",category:"dissolver"},{id:"eq-dissolver-80l",name:"Диссольвер 80л 7,5 кВт",roomId:"mixing",powerKw:7.5,position:{x:4.7,y:0,z:28},size:{w:1.4,h:2.2,d:1.6},description:"Диссольвер лабораторно-промышленный объемом 80 л, привод фрезы 7,5 кВт.",category:"dissolver"},{id:"eq-dissolver-40l",name:"Диссольвер 40л 3 кВт",roomId:"mixing",powerKw:3,position:{x:8,y:0,z:28.1},size:{w:1.2,h:1.9,d:1.4},description:"Компактный диссольвер объемом 40 л для опытных партий, 3 кВт.",category:"dissolver"},{id:"eq-hvac-south",name:"Приточно-вытяжная вентиляция 25 кВт (юг)",roomId:"mixing",powerKw:25,position:{x:3.3,y:0,z:30.1},size:{w:2.2,h:2.2,d:1},description:"Южная приточно-вытяжная вентиляционная установка цеха диссольверов, 25 кВт.",category:"hvac"},{id:"eq-dryer",name:"Осушитель 1 кВт",roomId:"compressor",powerKw:1,position:{x:16.5,y:0,z:30.9},size:{w:1.4,h:1.4,d:.8},description:"Рефрижераторный осушитель сжатого воздуха с точкой росы +3 °C, 1 кВт.",category:"compressor"},{id:"eq-air-receiver",name:"Воздушный ресивер",roomId:"compressor",powerKw:0,position:{x:16.5,y:0,z:32.1},size:{w:.84,h:2.2,d:.84},description:"Вертикальный воздухосборник (ресивер) диаметром 0,84 м для стабилизации давления.",category:"compressor"},{id:"eq-compressor",name:"Компрессор 30 кВт",roomId:"compressor",powerKw:30,position:{x:16.5,y:0,z:33.15},size:{w:1.8,h:1.7,d:.9},description:"Винтовой воздушный компрессор промышленного класса, мощность привода 30 кВт.",category:"compressor"},{id:"eq-rack-north",name:"Стеллажное хранение (северный ряд)",roomId:"racking",powerKw:0,position:{x:-13.5,y:0,z:20.45},size:{w:7.8,h:3.2,d:1.3},description:"Многоярусные паллетные стеллажи для хранения готовой продукции и сырья.",category:"racking"},{id:"eq-rack-south",name:"Стеллажное хранение (южный ряд)",roomId:"racking",powerKw:0,position:{x:-13.5,y:0,z:26.05},size:{w:7.8,h:3.2,d:1.3},description:"Многоярусные паллетные стеллажи для хранения сырья и комплектующих.",category:"racking"},{id:"eq-septic",name:"Септик Ø2,6 м",roomId:"exterior",powerKw:0,position:{x:-3.6,y:0,z:16.5},size:{w:2.6,h:.55,d:2.6},description:"Наружный подземный септик с люком обслуживания диаметром 2,6 м.",category:"plumbing"}],mi=1e-4;function Mr(i,t,e,n,s,r){return{wallId:i.id,x1:t?i.x1+e:i.x1,z1:t?i.z1:i.z1+e,x2:t?i.x1+n:i.x2,z2:t?i.z2:i.z1+n,yMin:s,yMax:r,thickness:i.thickness,isExterior:i.isExterior,materialType:i.materialType}}function No(i,t,e,n,s){const r=i.thickness*.5;return t?{minX:i.x1+e,maxX:i.x1+n,minZ:i.z1-r,maxZ:i.z1+r,label:`${i.id}:${s}`}:{minX:i.x1-r,maxX:i.x1+r,minZ:i.z1+e,maxZ:i.z1+n,label:`${i.id}:${s}`}}function xh(i=vh){const t=[],e=[];for(const n of i){const s=n.x2-n.x1,r=n.z2-n.z1,a=Math.abs(r)<mi,o=a?s:r;if(o<=mi)continue;const l=[...n.openings].sort((u,h)=>u.offsetAlongWall-h.offsetAlongWall);let c=0;for(const u of l){const h=Math.max(c,u.offsetAlongWall),d=Math.min(o,u.offsetAlongWall+u.width);if(h-c>mi&&(t.push(Mr(n,a,c,h,0,n.height)),e.push(No(n,a,c,h,`solid-${c.toFixed(2)}`))),d-h>mi){u.sillY>mi&&(t.push(Mr(n,a,h,d,0,u.sillY)),u.sillY>.3&&e.push(No(n,a,h,d,`sill-${u.id}`)));const p=u.sillY+u.height;n.height-p>mi&&t.push(Mr(n,a,h,d,p,n.height))}c=Math.max(c,d)}o-c>mi&&(t.push(Mr(n,a,c,o,0,n.height)),e.push(No(n,a,c,o,`tail-${c.toFixed(2)}`)))}return{segments:t,colliders:e}}function Fo(i,t,e){return i>=e.x1&&i<=e.x2&&t>=e.z1&&t<=e.z2}function Ns(i){return oi.find(t=>t.id===i)}function Ca(i,t){for(const n of oi)if(n.id!=="exterior"){if(n.subRects&&n.subRects.length>0){if(n.subRects.some(s=>Fo(i,t,s)))return n}else if(Fo(i,t,n.bounds))return n}const e=Ns("exterior");if(e&&Fo(i,t,e.bounds))return e}function ye(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("Failed to create 2D canvas context for procedural texture");return[e,n]}function In(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Me(i,t,e=1,n=1){const s=new Ga(i);return s.wrapS=us,s.wrapT=us,s.repeat.set(e,n),s.anisotropy=8,s.colorSpace=t?tn:Gn,s.needsUpdate=!0,s}function Dg(){const[t,e]=ye(512,512),[n,s]=ye(512,512),r=In(101);e.fillStyle="#c9d4e0",e.fillRect(0,0,512,512),s.fillStyle="#484848",s.fillRect(0,0,512,512);for(let a=0;a<65;a++){const o=r()*512,l=r()*512,c=30+r()*75,u=e.createRadialGradient(o,l,2,o,l,c),h=r()>.5?"rgba(220, 232, 245, 0.08)":"rgba(155, 172, 192, 0.08)";u.addColorStop(0,h),u.addColorStop(1,"rgba(200, 212, 224, 0)"),e.fillStyle=u,e.fillRect(o-c,l-c,c*2,c*2)}for(let a=0;a<1800;a++){const o=r()*512,l=r()*512,c=1+r()*1.6,u=r();e.fillStyle=u>.65?"rgba(244, 248, 252, 0.28)":u>.3?"rgba(130, 145, 165, 0.22)":"rgba(90, 105, 125, 0.16)",e.fillRect(o,l,c,c),s.fillStyle=u>.5?"rgba(95, 95, 95, 0.25)":"rgba(55, 55, 55, 0.25)",s.fillRect(o,l,c,c)}return e.strokeStyle="rgba(108, 122, 140, 0.52)",e.lineWidth=2,e.strokeRect(1,1,510,510),e.beginPath(),e.moveTo(512/2,0),e.lineTo(512/2,512),e.moveTo(0,512/2),e.lineTo(512,512/2),e.stroke(),s.strokeStyle="#a0a0a0",s.lineWidth=2,s.strokeRect(1,1,510,510),{map:Me(t,!0),roughnessMap:Me(n,!1)}}function Lg(){const[t,e]=ye(512,512),[n,s]=ye(512,512),[r,a]=ye(512,512),o=In(202);e.fillStyle="#8b9199",e.fillRect(0,0,512,512),s.fillStyle="#c8c8c8",s.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let l=0;l<120;l++){const c=o()*512,u=o()*512,h=20+o()*65,d=e.createRadialGradient(c,u,4,c,u,h),p=Math.floor(118+o()*38);d.addColorStop(0,`rgba(${p}, ${p+2}, ${p+5}, 0.14)`),d.addColorStop(1,"rgba(139, 145, 153, 0)"),e.fillStyle=d,e.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<4500;l++){const c=o()*512,u=o()*512,h=1+o()*2,d=o()>.5;e.fillStyle=d?"rgba(65, 70, 76, 0.16)":"rgba(195, 200, 206, 0.14)",e.fillRect(c,u,h,h),a.fillStyle=d?"rgba(95, 95, 95, 0.35)":"rgba(160, 160, 160, 0.35)",a.fillRect(c,u,h,h)}return e.strokeStyle="rgba(55, 60, 68, 0.65)",e.lineWidth=3,e.beginPath(),e.moveTo(0,1),e.lineTo(512,1),e.moveTo(1,0),e.lineTo(1,512),e.moveTo(0,512/2),e.lineTo(512,512/2),e.moveTo(512/2,0),e.lineTo(512/2,512),e.stroke(),a.strokeStyle="#383838",a.lineWidth=3,a.beginPath(),a.moveTo(0,512/2),a.lineTo(512,512/2),a.moveTo(512/2,0),a.lineTo(512/2,512),a.stroke(),{map:Me(t,!0),roughnessMap:Me(n,!1),bumpMap:Me(r,!1)}}function uc(i){const[e,n]=ye(512,512),[s,r]=ye(512,512),[a,o]=ye(512,512),l=In(i?303:304),c=4,u=i?8:4,h=512/c,d=512/u,p=3;n.fillStyle=i?"#cbd5e1":"#64748b",n.fillRect(0,0,512,512),r.fillStyle="#e0e0e0",r.fillRect(0,0,512,512),o.fillStyle="#404040",o.fillRect(0,0,512,512);for(let g=0;g<u;g++){const _=i&&g%2===1?h*.5:0;for(let m=-1;m<=c;m++){const f=m*h+_+p*.5,w=g*d+p*.5,y=h-p,v=d-p,U=Math.floor((l()-.5)*10);i?n.fillStyle=`rgb(${238+U}, ${243+U}, ${248+U})`:n.fillStyle=`rgb(${186+U}, ${196+U}, ${208+U})`,n.fillRect(f,w,y,v),n.strokeStyle="rgba(255,255,255,0.45)",n.lineWidth=1,n.strokeRect(f+.5,w+.5,y-1,v-1),r.fillStyle=i?"#323232":"#585858",r.fillRect(f,w,y,v),o.fillStyle="#c8c8c8",o.fillRect(f,w,y,v)}}return{map:Me(e,!0),roughnessMap:Me(s,!1),bumpMap:Me(a,!1)}}function Ig(){const[t,e]=ye(512,512),[n,s]=ye(512,512),[r,a]=ye(512,512),o=In(404);e.fillStyle="#333942",e.fillRect(0,0,512,512),s.fillStyle="#dcdcdc",s.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let l=0;l<45;l++){const c=o()*512,u=o()*512,h=24+o()*64,d=e.createRadialGradient(c,u,4,c,u,h),p=Math.floor(42+o()*24);d.addColorStop(0,`rgba(${p}, ${p+4}, ${p+9}, 0.25)`),d.addColorStop(1,"rgba(51, 57, 66, 0)"),e.fillStyle=d,e.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<8e3;l++){const c=o()*512,u=o()*512,h=1+o()*1.8,d=o();e.fillStyle=d>.72?"rgba(130, 138, 148, 0.28)":d>.35?"rgba(72, 78, 88, 0.32)":"rgba(22, 26, 32, 0.38)",e.fillRect(c,u,h,h),a.fillStyle=d>.5?"rgba(180,180,180,0.4)":"rgba(75,75,75,0.4)",a.fillRect(c,u,h,h)}return{map:Me(t,!0),roughnessMap:Me(n,!1),bumpMap:Me(r,!1)}}function Ug(){const[t,e]=ye(256,256),[n,s]=ye(256,256),r=In(409);e.fillStyle="#9aa1aa",e.fillRect(0,0,256,256),s.fillStyle="#808080",s.fillRect(0,0,256,256);for(let a=0;a<256;a+=2){const o=Math.floor(142+r()*22);e.fillStyle=`rgba(${o}, ${o+3}, ${o+7}, 0.22)`,e.fillRect(0,a,256,1)}for(let a=0;a<1400;a++){const o=r()*256,l=r()*256;e.fillStyle=r()>.5?"rgba(220,224,230,0.16)":"rgba(85,90,98,0.18)",e.fillRect(o,l,2,1),s.fillStyle=r()>.5?"rgba(155,155,155,0.3)":"rgba(95,95,95,0.3)",s.fillRect(o,l,2,1)}return e.strokeStyle="rgba(70, 76, 84, 0.5)",e.lineWidth=2,e.strokeRect(1,1,254,254),{map:Me(t,!0),bumpMap:Me(n,!1)}}function zg(){const[t,e]=ye(512,512),[n,s]=ye(512,512),[r,a]=ye(512,512);e.fillStyle="#dce2ea",e.fillRect(0,0,512,512),s.fillStyle="#7c7c7c",s.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let o=0;o<512;o+=32)e.fillStyle="rgba(165, 178, 194, 0.32)",e.fillRect(0,o,512,3),e.fillStyle="rgba(255, 255, 255, 0.35)",e.fillRect(0,o+3,512,2),a.fillStyle="#555555",a.fillRect(0,o,512,3),a.fillStyle="#b8b8b8",a.fillRect(0,o+3,512,3);for(let o=0;o<512;o+=256)e.fillStyle="rgba(98, 110, 126, 0.65)",e.fillRect(0,o,512,4),a.fillStyle="#303030",a.fillRect(0,o,512,4);return{map:Me(t,!0),roughnessMap:Me(n,!1),bumpMap:Me(r,!1)}}function Ng(){const[t,e]=ye(256,256),[n,s]=ye(256,256),r=In(505);e.fillStyle="#eef2f6",e.fillRect(0,0,256,256),s.fillStyle="#d4d4d4",s.fillRect(0,0,256,256);for(let a=0;a<2e3;a++){const o=r()*256,l=r()*256;e.fillStyle=r()>.5?"rgba(255,255,255,0.22)":"rgba(180,192,206,0.14)",e.fillRect(o,l,2,2)}return{map:Me(t,!0),roughnessMap:Me(n,!1)}}function Fg(){const[t,e]=ye(512,512),[n,s]=ye(512,512),r=In(606);e.fillStyle="#a3aab3",e.fillRect(0,0,512,512),s.fillStyle="#808080",s.fillRect(0,0,512,512);const a=8,o=4,l=512/o,c=512/a;for(let u=0;u<a;u++){const h=u%2===1?l*.5:0;for(let d=-1;d<=o;d++){const p=d*l+h,g=u*c,_=Math.floor(156+r()*18);e.fillStyle=`rgb(${_}, ${_+4}, ${_+9})`,e.fillRect(p+2,g+2,l-4,c-4),s.fillStyle="#9c9c9c",s.fillRect(p+2,g+2,l-4,c-4)}}for(let u=0;u<2600;u++){const h=r()*512,d=r()*512;e.fillStyle=r()>.5?"rgba(70,76,84,0.15)":"rgba(220,224,228,0.12)",e.fillRect(h,d,2,2)}return{map:Me(t,!0),bumpMap:Me(n,!1)}}function Og(){const[t,e]=ye(256,256),[n,s]=ye(256,256),[r,a]=ye(256,256);e.fillStyle="#181c24",e.fillRect(0,0,256,256),a.fillStyle="#f0f0f0",a.fillRect(0,0,256,256),s.fillStyle="#202020",s.fillRect(0,0,256,256);const o=4,l=256/o;for(let c=0;c<o;c++)for(let u=0;u<o;u++){const h=u*l,d=c*l,p=(c+u)%2===0,g=6;for(let _=0;_<g;_++){const m=_%2===0?"#262d38":"#13171e",f=_%2===0?"#d8d8d8":"#323232";p?(e.fillStyle=m,e.fillRect(h+_*l/g,d+2,l/g,l-4),s.fillStyle=f,s.fillRect(h+_*l/g,d+2,l/g,l-4)):(e.fillStyle=m,e.fillRect(h+2,d+_*l/g,l-4,l/g),s.fillStyle=f,s.fillRect(h+2,d+_*l/g,l-4,l/g))}e.strokeStyle="#0d1016",e.lineWidth=2,e.strokeRect(h+1,d+1,l-2,l-2)}return{map:Me(t,!0),roughnessMap:Me(r,!1),bumpMap:Me(n,!1)}}function Bg(){const[t,e]=ye(256,256);e.fillStyle="#f5b700",e.fillRect(0,0,256,256),e.fillStyle="#18181b";const n=64;for(let s=-256;s<256*2;s+=n)e.beginPath(),e.moveTo(s,0),e.lineTo(s+n*.5,0),e.lineTo(s+n*.5-256,256),e.lineTo(s-256,256),e.closePath(),e.fill();return Me(t,!0)}function kg(){const[t,e]=ye(256,256),[n,s]=ye(256,256),r=In(707);e.fillStyle="#9aa3ad",e.fillRect(0,0,256,256),s.fillStyle="#5a5a5a",s.fillRect(0,0,256,256);for(let a=0;a<256;a++){const o=Math.floor((r()-.5)*28);e.fillStyle=`rgb(${154+o}, ${163+o}, ${173+o})`,e.fillRect(0,a,256,1);const l=Math.floor(86+(r()-.5)*34);s.fillStyle=`rgb(${l}, ${l}, ${l})`,s.fillRect(0,a,256,1)}return{map:Me(t,!0),roughnessMap:Me(n,!1)}}function Hg(){const[t,e]=ye(256,256),[n,s]=ye(256,256),r=In(808);e.fillStyle="#b9895a",e.fillRect(0,0,256,256),s.fillStyle="#969696",s.fillRect(0,0,256,256);for(let a=0;a<256;a+=2){const o=Math.floor((r()-.5)*26);e.fillStyle=`rgb(${182+o}, ${135+Math.floor(o*.8)}, ${88+Math.floor(o*.6)})`,e.fillRect(a,0,2,256)}e.strokeStyle="rgba(115, 76, 40, 0.22)",e.lineWidth=1.2;for(let a=0;a<24;a++){const o=r()*256;e.beginPath(),e.moveTo(o,0),e.bezierCurveTo(o+6,256*.33,o-6,256*.66,o,256),e.stroke()}return{map:Me(t,!0),roughnessMap:Me(n,!1)}}function Gg(){const[t,e]=ye(256,256),[n,s]=ye(256,256),r=In(909);e.fillStyle="#b4bcc4",e.fillRect(0,0,256,256),s.fillStyle="#6e6e6e",s.fillRect(0,0,256,256);for(let a=0;a<240;a++){const o=r()*256,l=r()*256,c=6+r()*14,u=6+r()*14,h=Math.floor(165+r()*35);e.fillStyle=`rgba(${h}, ${h+4}, ${h+8}, 0.35)`,e.fillRect(o,l,c,u);const d=Math.floor(85+r()*55);s.fillStyle=`rgba(${d}, ${d}, ${d}, 0.4)`,s.fillRect(o,l,c,u)}return e.strokeStyle="rgba(80, 88, 96, 0.5)",e.lineWidth=2,e.beginPath(),e.moveTo(0,128),e.lineTo(256,128),e.stroke(),{map:Me(t,!0),roughnessMap:Me(n,!1)}}function Vg(){const[t,e]=ye(256,256);e.fillStyle="#dff2ff",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle="rgba(255, 255, 255, 0.45)",e.fillRect(n,0,4,256),e.fillStyle="rgba(148, 197, 232, 0.32)",e.fillRect(n+4,0,4,256);return Me(t,!0)}function Wg(){const i=Dg(),t=Lg(),e=uc(!1),n=uc(!0),s=Ig(),r=Ug(),a=zg(),o=Ng(),l=Fg(),c=Og(),u=Bg(),h=kg(),d=Hg(),p=Gg(),g=Vg(),_=[i,t,e,n,s,r,a,o,l,c,h,d,p];return{epoxyFloor:i,concreteFloor:t,ceramicTileFloor:e,ceramicTileWall:n,asphaltCourtyard:s,apronConcrete:r,sandwichPanel:a,interiorWall:o,concreteWall:l,acousticFoam:c,hazardStripe:u,brushedSteel:h,woodDoor:d,galvanizedMetal:p,skylightPanel:g,dispose:()=>{var m,f;for(const w of _)w.map.dispose(),(m=w.roughnessMap)==null||m.dispose(),(f=w.bumpMap)==null||f.dispose();u.dispose(),g.dispose()}}}const Je=1e-4,Zi=Ke.degToRad(102);function Bn(i,t,e,n,s,r,a=0,o=0,l=0){const c=i.attributes.position,u=i.attributes.normal,h=i.attributes.uv;for(let d=0;d<c.count;d++){const p=c.getX(d)+a,g=c.getY(d)+o,_=c.getZ(d)+l,m=Math.abs(u.getX(d)),f=Math.abs(u.getY(d));m>.5?h.setXY(d,(_+n*.5)/s,(g+e*.5)/r):f>.5?h.setXY(d,(p+t*.5)/s,(_+n*.5)/r):h.setXY(d,(p+t*.5)/s,(g+e*.5)/r)}return h.needsUpdate=!0,i}function Xg(i,t){const e=document.createElement("canvas");e.width=256,e.height=t?96:72;const n=e.getContext("2d");n.clearRect(0,0,e.width,e.height);const s=14;n.fillStyle="rgba(15, 23, 42, 0.88)",n.strokeStyle="rgba(56, 189, 248, 0.85)",n.lineWidth=3,n.beginPath(),n.roundRect(8,8,e.width-16,e.height-16,s),n.fill(),n.stroke(),n.fillStyle="#f8fafc",n.font="700 32px Inter, -apple-system, BlinkMacSystemFont, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,e.width/2,t?38:e.height/2+1),t&&(n.fillStyle="#94a3b8",n.font="600 18px Inter, -apple-system, BlinkMacSystemFont, sans-serif",n.fillText(t,e.width/2,68));const r=new Ga(e);r.colorSpace=tn,r.anisotropy=4;const a=new Kc({map:r,transparent:!0,depthTest:!0,depthWrite:!1}),o=new td(a);return o.scale.set(1.65,t?.62:.46,1),{sprite:o,texture:r,material:a}}function Yg(){const i=Wg(),t=[],e=[],n=[],s=L=>(t.push(L),L),r=L=>(e.push(L),L),a=new re;a.name="workshop-architecture";const o=new re;o.name="workshop-floors",a.add(o);const l=new re;l.name="workshop-floor-markings",a.add(l);const c=new re;c.name="workshop-walls",a.add(c);const u=new re;u.name="workshop-openings",a.add(u);const h=new re;h.name="workshop-exterior",a.add(h);const d=new re;d.name="workshop-roof",a.add(d);const p=new re;p.name="dimensionsGroup",a.add(p);const g=r(new be({map:i.epoxyFloor.map,roughnessMap:i.epoxyFloor.roughnessMap,roughness:.42,metalness:.08})),_=r(new be({map:i.concreteFloor.map,roughnessMap:i.concreteFloor.roughnessMap,bumpMap:i.concreteFloor.bumpMap,bumpScale:.015,roughness:.88,metalness:.04})),m=r(new be({map:i.ceramicTileFloor.map,roughnessMap:i.ceramicTileFloor.roughnessMap,bumpMap:i.ceramicTileFloor.bumpMap,bumpScale:.01,roughness:.45,metalness:.05})),f=r(new be({map:i.ceramicTileWall.map,roughnessMap:i.ceramicTileWall.roughnessMap,bumpMap:i.ceramicTileWall.bumpMap,bumpScale:.008,roughness:.3,metalness:.04})),w=r(new be({map:i.asphaltCourtyard.map,roughnessMap:i.asphaltCourtyard.roughnessMap,bumpMap:i.asphaltCourtyard.bumpMap,bumpScale:.025,roughness:.94,metalness:.02})),y=r(new be({map:i.apronConcrete.map,bumpMap:i.apronConcrete.bumpMap,bumpScale:.015,roughness:.85,metalness:.03})),v=r(new be({map:i.sandwichPanel.map,roughnessMap:i.sandwichPanel.roughnessMap,bumpMap:i.sandwichPanel.bumpMap,bumpScale:.015,roughness:.55,metalness:.22})),U=r(new be({map:i.interiorWall.map,roughnessMap:i.interiorWall.roughnessMap,roughness:.82,metalness:.02})),R=r(new be({map:i.concreteWall.map,bumpMap:i.concreteWall.bumpMap,bumpScale:.02,roughness:.88,metalness:.04})),P=r(new be({map:i.acousticFoam.map,roughnessMap:i.acousticFoam.roughnessMap,bumpMap:i.acousticFoam.bumpMap,bumpScale:.03,roughness:.96,metalness:.02})),I=r(new be({map:i.hazardStripe,roughness:.55,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-1})),E=r(new be({map:i.brushedSteel.map,roughnessMap:i.brushedSteel.roughnessMap,color:12108492,roughness:.38,metalness:.78})),M=r(new be({map:i.brushedSteel.map,roughnessMap:i.brushedSteel.roughnessMap,color:3359061,roughness:.45,metalness:.72})),C=r(new be({map:i.brushedSteel.map,color:6583435,roughness:.48,metalness:.45})),k=r(new be({map:i.woodDoor.map,roughnessMap:i.woodDoor.roughnessMap,roughness:.65,metalness:.05})),N=r(new be({map:i.galvanizedMetal.map,roughnessMap:i.galvanizedMetal.roughnessMap,roughness:.42,metalness:.78})),Z=r(new Ud({color:12314367,transparent:!0,opacity:.34,roughness:.08,metalness:.12,reflectivity:.85,depthWrite:!1,side:_n})),Y=r(new be({color:16103168,roughness:.52,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-1})),q=r(new be({color:15857145,roughness:.6,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1})),Q=r(new be({color:1483594,roughness:.62,metalness:.05,transparent:!0,opacity:.35,polygonOffset:!0,polygonOffsetFactor:-1})),W=r(new be({color:4674921,roughness:.45,metalness:.72})),xt=r(new be({map:i.sandwichPanel.map,color:13358561,roughness:.6,metalness:.3,transparent:!0,opacity:.82,side:_n})),it=r(new be({map:i.skylightPanel,color:14742270,roughness:.25,metalness:.05,transparent:!0,opacity:.38,depthWrite:!1,side:_n})),yt=r(new be({color:16777215,emissive:14412542,emissiveIntensity:1.5,roughness:.2})),Ht=Ut.x2-Ut.x1,st=Ut.z2-Ut.z1,z=(Ut.x1+Ut.x2)*.5,K=(Ut.z1+Ut.z2)*.5,ct=Bn(s(new ie(Ht,.06,st)),Ht,.06,st,4,4,z,0,K),ut=new Xt(ct,w);ut.position.set(z,-.05,K),ut.receiveShadow=!0,ut.name="floor-exterior-asphalt",o.add(ut);const B={epoxy:g,concrete:_,tile:m,asphalt:w},lt={epoxy:2,concrete:2.5,tile:1.2,asphalt:4};for(const L of oi){if(L.id==="exterior")continue;const ot=L.subRects&&L.subRects.length>0?L.subRects:[L.bounds],at=B[L.floorType],V=lt[L.floorType];ot.forEach((Et,wt)=>{const D=Et.x2-Et.x1,gt=Et.z2-Et.z1,Tt=(Et.x1+Et.x2)*.5,Pt=(Et.z1+Et.z2)*.5,zt=.025,Bt=Bn(s(new ie(D,zt,gt)),D,zt,gt,V,V,Tt,0,Pt),Wt=new Xt(Bt,at);Wt.position.set(Tt,-zt*.5,Pt),Wt.receiveShadow=!0,Wt.name=`floor-${L.id}-${wt}`,o.add(Wt)})}const ht=(L,ot,at,V,Et,wt=.004,D=1)=>{const gt=Math.abs(at-L),Tt=Math.abs(V-ot);if(gt<Je||Tt<Je)return;const Pt=(L+at)*.5,zt=(ot+V)*.5,Bt=Bn(s(new ie(gt,.004,Tt)),gt,.004,Tt,D,D,Pt,0,zt),Wt=new Xt(Bt,Et);Wt.position.set(Pt,wt,zt),Wt.receiveShadow=!0,l.add(Wt)},Gt=(L,ot,at,V,Et,wt,D,gt,Tt=.005,Pt=.8)=>{const zt=at-L,Bt=V-ot,Wt=Math.hypot(zt,Bt);if(Wt<Je)return;const te=zt/Wt,se=Bt/Wt,ve=Math.abs(Bt)<Je;let we=0;for(;we<Wt;){const Ie=Math.min(Wt,we+wt),Xe=L+te*we,Ve=ot+se*we,dn=L+te*Ie,ai=ot+se*Ie;ve?ht(Xe,Ve-Et*.5,dn,ai+Et*.5,gt,Tt,Pt):ht(Xe-Et*.5,Ve,dn+Et*.5,ai,gt,Tt,Pt),we+=wt+D}},$=(L,ot,at,V,Et,wt,D,gt,Tt=.005)=>{Gt(L,ot,at,ot,Et,wt,D,gt,Tt),Gt(L,V,at,V,Et,wt,D,gt,Tt),Gt(L,ot,L,V,Et,wt,D,gt,Tt),Gt(at,ot,at,V,Et,wt,D,gt,Tt)};$(.72,7.92,5.28,11.68,.16,.42,.2,I,.006),ht(-.14,8.2,.2,11.8,I,.006,.7),ht(.25,9.88,.68,10.12,Y,.006),ht(-18.14,21.45,-17.8,25.05,I,.006,.7),ht(-17.8,21.8,-9.05,21.9,Y,.005),ht(-17.8,24.6,-9.05,24.7,Y,.005),Gt(-17.4,23.25,-9.3,23.25,.08,.45,.45,q,.005),$(-17.55,19.72,-9.45,21.2,.09,.4,.25,Y,.005),$(-17.55,25.3,-9.45,26.78,.09,.4,.25,Y,.005),$(1.5,.65,13,3.15,.1,.45,.25,Y,.005),ht(4.65,3.8,4.74,6.88,Y,.005),ht(6.66,3.8,6.75,6.88,Y,.005),ht(4.74,3.8,6.66,3.89,Y,.005),ht(4.74,3.89,6.66,6.88,Q,.004),ht(-9.1,22.25,-8.9,24.35,I,.006,.65),ht(-.15,22.25,.15,24.35,I,.006,.65),ht(4.65,6.9,6.75,7.1,I,.006,.65),$(.65,26.5,9,29.1,.09,.45,.25,Y,.005),$(8.9,20.3,11.7,22.7,.09,.35,.2,Y,.005);const{segments:dt,colliders:T}=xh(),Dt=L=>{switch(L.materialType){case"panel":return v;case"concrete":return R;case"glass_partition":case"partition":default:return U}};for(const L of dt){const ot=L.x2-L.x1,at=L.z2-L.z1,V=Math.abs(at)<Je,Et=V?ot:at,wt=L.yMax-L.yMin;if(Et<Je||wt<Je)continue;const D=V?Et:L.thickness,gt=V?L.thickness:Et,Tt=(L.x1+L.x2)*.5,Pt=(L.yMin+L.yMax)*.5,zt=(L.z1+L.z2)*.5,Bt=L.materialType==="panel"?2.4:2,Wt=L.materialType==="panel"?2.4:2,te=Bn(s(new ie(D,wt,gt)),D,wt,gt,Bt,Wt,Tt,Pt,zt),se=new Xt(te,Dt(L));if(se.position.set(Tt,Pt,zt),se.castShadow=!0,se.receiveShadow=!0,se.name=`wall-${L.wallId}`,c.add(se),L.isExterior&&L.yMin<Je){const we=s(new ie(D+.02,.14,gt+.02)),Ie=new Xt(we,M);Ie.position.set(Tt,.14*.5,zt),Ie.receiveShadow=!0,c.add(Ie)}}const rt=(L,ot,at,V,Et,wt,D,gt,Tt)=>{const Pt=Math.abs(at-L),zt=Math.abs(V-ot),Bt=zt<Je,Wt=Bt?Pt:D,te=Bt?D:zt,se=wt-Et,ve=(L+at)*.5,we=(Et+wt)*.5,Ie=(ot+V)*.5,Xe=Bn(s(new ie(Wt,se,te)),Wt,se,te,Tt,Tt,ve,we,Ie),Ve=new Xt(Xe,gt);Ve.position.set(ve,we,Ie),Ve.receiveShadow=!0,c.add(Ve)};rt(17.86,15.12,17.86,19.38,.15,3.6,.02,P,1),rt(13.12,19.41,17.85,19.41,.15,3.6,.02,P,1),rt(13.09,15.12,13.09,19.38,.15,3.6,.02,P,1),rt(14.7,15.09,17.85,15.09,.15,3.6,.02,P,1),rt(.14,15.1,.14,17.1,0,2.5,.015,f,1),rt(.14,17.3,.14,19.4,0,2.5,.015,f,1),rt(.15,15.09,1.9,15.09,0,2.5,.015,f,1),rt(.15,17.11,1.9,17.11,0,2.5,.015,f,1),rt(.15,17.29,1.9,17.29,0,2.5,.015,f,1),rt(.15,19.41,1.9,19.41,0,2.5,.015,f,1),rt(1.91,15.1,1.91,15.58,0,2.5,.015,f,1),rt(1.91,16.42,1.91,17.1,0,2.5,.015,f,1),rt(1.91,17.3,1.91,17.48,0,2.5,.015,f,1),rt(1.91,18.32,1.91,19.4,0,2.5,.015,f,1);const Ct=[],vt=(L,ot,at)=>{const V=ot.swingDir??"in";return at?L.id==="wall-north-ext"?V==="out"?1:-1:L.id==="wall-z30-main-south-west"?V==="out"?-1:1:L.id==="wall-z195-main-mid"||L.id==="wall-z22-consumables-south"?1:-1:L.id==="wall-x0-west-north"||L.id==="wall-x125-comp-west"?V==="out"?-1:1:L.id==="wall-x2-sanitary-east"?-1:L.id==="wall-x145-office-west"||V==="in"?1:-1},Vt=(L,ot,at,V,Et)=>{const wt=new re,D=.045,gt=L-.03,Tt=ot-.03,Pt=at?k:C,zt=V==="x"?gt:D,Bt=V==="x"?D:gt,Wt=Bn(s(new ie(zt,Tt,Bt)),zt,Tt,Bt,1,2.1),te=new Xt(Wt,Pt);te.position.set(V==="x"?Et*(gt*.5):0,Tt*.5+.015,V==="z"?Et*(gt*.5):0),te.castShadow=!0,te.receiveShadow=!0,wt.add(te);const se=Et*(gt-.12),ve=s(new ie(V==="x"?.13:.1,.03,V==="z"?.13:.1)),we=new Xt(ve,E);we.position.set(V==="x"?se:0,1.02,V==="z"?se:0),wt.add(we);const Ie=s(new ie(V==="x"?gt-.04:D+.008,.18,V==="z"?gt-.04:D+.008)),Xe=new Xt(Ie,E);return Xe.position.set(V==="x"?Et*(gt*.5):0,.11,V==="z"?Et*(gt*.5):0),wt.add(Xe),wt},Rt=(L,ot,at,V,Et,wt,D)=>{const Tt=Et+.04,Pt=at*.5;if(wt){const zt=new Xt(s(new ie(.045,V,Tt)),D);zt.position.set(L-Pt+.045*.5,V*.5,ot),zt.castShadow=!0,u.add(zt);const Bt=new Xt(s(new ie(.045,V,Tt)),D);Bt.position.set(L+Pt-.045*.5,V*.5,ot),Bt.castShadow=!0,u.add(Bt);const Wt=new Xt(s(new ie(at,.045,Tt)),D);Wt.position.set(L,V-.045*.5,ot),u.add(Wt);const te=new Xt(s(new ie(at,.008,Tt)),E);te.position.set(L,.004,ot),u.add(te)}else{const zt=new Xt(s(new ie(Tt,V,.045)),D);zt.position.set(L,V*.5,ot-Pt+.045*.5),zt.castShadow=!0,u.add(zt);const Bt=new Xt(s(new ie(Tt,V,.045)),D);Bt.position.set(L,V*.5,ot+Pt-.045*.5),Bt.castShadow=!0,u.add(Bt);const Wt=new Xt(s(new ie(Tt,.045,at)),D);Wt.position.set(L,V-.045*.5,ot),u.add(Wt);const te=new Xt(s(new ie(Tt,.008,at)),E);te.position.set(L,.004,ot),u.add(te)}};for(const L of vh){const ot=L.z2-L.z1,at=Math.abs(ot)<Je;for(const V of L.openings){const Et=V.offsetAlongWall+V.width*.5,wt=at?L.x1+Et:L.x1,D=at?L.z1:L.z1+Et,gt=V.sillY+V.height*.5;if(Ct.push({wallId:L.id,opening:V,worldCenter:new A(wt,gt,D),isHorizontal:at}),V.type==="door"){const Tt=L.id==="wall-x145-office-west"||L.id==="wall-x2-sanitary-east"||L.id==="wall-z15-corridor-south"||L.id==="wall-z195-main-mid"||L.id==="wall-z27-otk-north";Rt(wt,D,V.width,V.height,L.thickness,at,M);const Pt=vt(L,V,at),zt=V.id==="paint-office-door",Bt=Vt(V.width,V.height,Tt,at?"x":"z",zt?-1:1);if(at){const Wt=zt?wt+V.width*.5-.03:wt-V.width*.5+.03;Bt.position.set(Wt,0,D),Bt.rotation.y=(zt?-1:1)*Pt*Zi}else{const Wt=zt?D+V.width*.5-.03:D-V.width*.5+.03;Bt.position.set(wt,0,Wt),Bt.rotation.y=(zt?-1:1)*Pt*Zi}u.add(Bt)}else if(V.type==="double_door"){const Tt=V.swingDir==="none";if(Rt(wt,D,V.width,V.height,L.thickness,at,Tt?I:M),!Tt){const Pt=vt(L,V,at),zt=V.width*.5-.02,Bt=Vt(zt,V.height,!1,at?"x":"z",1),Wt=Vt(zt,V.height,!1,at?"x":"z",-1);at?(Bt.position.set(wt-V.width*.5+.03,0,D),Bt.rotation.y=Pt*Zi,Wt.position.set(wt+V.width*.5-.03,0,D),Wt.rotation.y=-Pt*Zi):(Bt.position.set(wt,0,D-V.width*.5+.03),Bt.rotation.y=Pt*Zi,Wt.position.set(wt,0,D+V.width*.5-.03),Wt.rotation.y=-Pt*Zi),u.add(Bt,Wt)}}else if(V.type==="gate"){const Pt=L.thickness+.08,zt=V.width*.5,Bt=at?[[wt-zt+.1*.5,D],[wt+zt-.1*.5,D]]:[[wt,D-zt+.1*.5],[wt,D+zt-.1*.5]];for(const[Ve,dn]of Bt){const ai=at?.1:Pt,Xs=at?Pt:.1,Jr=Bn(s(new ie(ai,V.height,Xs)),ai,V.height,Xs,.7,.7),S=new Xt(Jr,I);S.position.set(Ve,V.height*.5,dn),S.castShadow=!0,u.add(S)}const Wt=Bn(s(new ie(at?V.width:Pt,.14,at?Pt:V.width)),at?V.width:Pt,.14,at?Pt:V.width,.7,.7),te=new Xt(Wt,I);te.position.set(wt,V.height-.07,D),u.add(te);const se=2.95,ve=V.height-se,we=new Xt(s(new ie(at?V.width-.16:.07,ve,at?.07:V.width-.16)),N);we.position.set(wt,se+ve*.5,D),we.castShadow=!0,u.add(we);const Ie=1,Xe=new Xt(s(new ie(2.4,.06,V.width-.2)),N);Xe.position.set(wt+Ie*1.25,3.28,D),u.add(Xe);for(const Ve of[-zt+.08,zt-.08]){const dn=new Xt(s(new ie(2.5,.06,.05)),M);dn.position.set(wt+Ie*1.25,3.26,D+Ve),u.add(dn)}}else if(V.type==="window"||V.type==="interior_window"){const Pt=L.thickness+.03,zt=L.thickness+.09,Bt=V.type==="interior_window"?M:E,Wt=new Xt(s(new ie(at?V.width:zt,.04,at?zt:V.width)),Bt);Wt.position.set(wt,V.sillY+.02,D),u.add(Wt);const te=new Xt(s(new ie(at?V.width:Pt,.05,at?Pt:V.width)),Bt);te.position.set(wt,V.sillY+V.height-.05*.5,D),u.add(te);const se=Math.max(1,Math.round(V.width/1.2));for(let we=0;we<=se;we++){const Ie=-.5+we/se,Xe=at?wt+Ie*(V.width-.05):wt,Ve=at?D:D+Ie*(V.width-.05),dn=new Xt(s(new ie(at?.05:Pt,V.height,at?Pt:.05)),Bt);dn.position.set(Xe,gt,Ve),u.add(dn)}const ve=new Xt(s(new ie(at?V.width-.05:.02,V.height-.05*1.5,at?.02:V.width-.05)),Z);ve.position.set(wt,gt,D),u.add(ve)}}}const b=(L,ot,at,V)=>{const Et=at-L,wt=V-ot,D=(L+at)*.5,gt=(ot+V)*.5,Tt=Bn(s(new ie(Et,.022,wt)),Et,.022,wt,2.5,2.5,D,0,gt),Pt=new Xt(Tt,y);Pt.position.set(D,-.011,gt),Pt.receiveShadow=!0,h.add(Pt)};b(-5.8,7.6,0,12.4),b(-2.4,12.4,0,14.6),b(-23.8,20.8,-18,25.8),b(10,30,12.5,33.6),b(12.4,-2,14.6,0);const x=new Xt(s(new Ws(1.45,1.55,.05,32)),y);x.position.set(-3.6,.005,16.5),x.receiveShadow=!0,x.name="exterior-septic-pad",h.add(x),Gt(-5.8,8.2,-.2,8.2,.1,.5,.35,Y,-.014),Gt(-5.8,11.8,-.2,11.8,.1,.5,.35,Y,-.014),Gt(-23.8,21.45,-18.2,21.45,.1,.5,.35,Y,-.014),Gt(-23.8,25.05,-18.2,25.05,.1,.5,.35,Y,-.014);const X=(L,ot,at,V)=>{const Et=at-L,wt=V-ot,D=Math.hypot(Et,wt);if(D<Je)return;const gt=Math.abs(wt)<Je,Tt=(L+at)*.5,Pt=(ot+V)*.5,zt=new Xt(s(new ie(gt?D:.22,.18,gt?.22:D)),R);zt.position.set(Tt,.07,Pt),zt.receiveShadow=!0,h.add(zt);for(const te of[.55,1.05]){const se=new Xt(s(new ie(gt?D:.04,.04,gt?.04:D)),M);se.position.set(Tt,te,Pt),h.add(se)}const Bt=Math.max(2,Math.ceil(D/3.5)+1),Wt=s(new ie(.07,1.12,.07));for(let te=0;te<Bt;te++){const se=te/(Bt-1),ve=new Xt(Wt,M);ve.position.set(L+Et*se,.56,ot+wt*se),h.add(ve)}};X(Ut.x1,Ut.z1,Ut.x2,Ut.z1),X(Ut.x2,Ut.z1,Ut.x2,Ut.z2),X(Ut.x1,Ut.z2,Ut.x2,Ut.z2),X(Ut.x1,Ut.z1,Ut.x1,7),X(Ut.x1,13,Ut.x1,20),X(Ut.x1,26,Ut.x1,Ut.z2);const nt=(L,ot,at,V,Et)=>{const D=new A().subVectors(ot,L).length();if(D<Je)return;const gt=new Xt(s(new ie(at,at,D)),V);gt.position.copy(L).add(ot).multiplyScalar(.5),gt.lookAt(ot),Et.add(gt)},mt=[.4,4.5,9,13.5,18,22.5,27,29.6],et=Kt+.85;for(const L of mt){const ot=new A(.2,Kt-.06,L),at=new A(17.8,Kt-.06,L),V=new A(9,et,L);nt(ot,at,.09,W,d),nt(ot,V,.09,W,d),nt(V,at,.09,W,d);const Et=6;for(let wt=1;wt<Et;wt++){const D=wt/Et,gt=Ke.lerp(.2,17.8,D),Tt=D<=.5?Ke.lerp(Kt-.06,et,D*2):Ke.lerp(et,Kt-.06,(D-.5)*2),Pt=new A(gt,Kt-.06,L),zt=new A(gt,Tt,L);if(nt(Pt,zt,.055,W,d),wt<Et-1){const Bt=(wt+1)/Et,Wt=Ke.lerp(.2,17.8,Bt),te=Bt<=.5?Ke.lerp(Kt-.06,et,Bt*2):Ke.lerp(et,Kt-.06,(Bt-.5)*2),se=wt%2===0?new A(Wt,te,L):new A(Wt,Kt-.06,L),ve=wt%2===0?Pt:zt;nt(ve,se,.045,W,d)}}}const Yt=[1.5,4.5,7.5,9,10.5,13.5,16.5];for(const L of Yt){const ot=Math.abs(L-9)/8.8,at=Ke.lerp(et,Kt-.02,ot)+.06,V=new Xt(s(new ie(.07,.07,30)),N);V.position.set(L,at,15),d.add(V)}const At=Math.atan2(et-Kt,9),Lt=Math.hypot(9.1,et-Kt),ce=L=>{const ot=new Xt(s(new ie(3.4,.03,29.8)),it),at=9+L*4.5,V=(et+Kt)*.5+.09;ot.position.set(at,V,15),ot.rotation.z=-L*At,d.add(ot);for(const Et of[-2.8,2.8]){const wt=at+Et,D=Math.abs(wt-9)/9,gt=Ke.lerp(et,Kt,D)+.09,Tt=(Lt-3.4)*.5,Pt=new Xt(s(new ie(Tt,.035,30)),xt);Pt.position.set(wt,gt,15),Pt.rotation.z=-L*At,d.add(Pt)}};ce(-1),ce(1);const St=[-17.6,-13.5,-9,-4.5,-.4],Ft=Kt+.55;for(const L of St){const ot=new A(L,Kt-.06,19.65),at=new A(L,Kt-.06,26.85),V=new A(L,Ft,23.25);nt(ot,at,.08,W,d),nt(ot,V,.08,W,d),nt(V,at,.08,W,d),nt(new A(L,Kt-.06,23.25),V,.05,W,d)}for(const L of[20.5,23.25,26]){const ot=Math.abs(L-23.25)/3.6,at=Ke.lerp(Ft,Kt,ot)+.06,V=new Xt(s(new ie(18,.07,.07)),N);V.position.set(-9,at,L),d.add(V)}const Jt=new Xt(s(new ie(17.8,.03,3.2)),it);Jt.position.set(-9,Ft+.02,23.25),d.add(Jt);const Qt=Math.atan2(Ft-Kt,3.75);for(const L of[-1,1]){const ot=new Xt(s(new ie(18,.035,2.35)),xt);ot.position.set(-9,Kt+.28,23.25+L*2.65),ot.rotation.x=L*Qt,d.add(ot)}for(const L of[12.75,15.25,17.75])nt(new A(L,ei+.16,30.1),new A(L,ei-.04,33.9),.08,W,d);const It=new Xt(s(new ie(5.6,.04,4.1)),xt);It.position.set(15.25,ei+.12,32),It.rotation.x=Math.atan2(.2,4),d.add(It);const jt=(L,ot,at,V,Et=!0)=>{const wt=Et?V:.22,D=Et?.22:V,gt=new Xt(s(new ie(wt,.07,D)),M);gt.position.set(L,ot,at),d.add(gt);const Tt=new Xt(s(new ie(wt*.94,.025,D*.85)),yt);Tt.position.set(L,ot-.04,at),d.add(Tt)};jt(3.6,4.28,4.6,2.4),jt(7.25,4.28,4.6,2.4),jt(11,4.28,4.6,2.4),jt(16.25,4.28,3.5,1.8,!1),jt(4,4.28,10.2,2.4),jt(4,4.28,13.5,2.4),jt(11.5,4.28,13.5,2.4),jt(10.5,4.28,9.5,1.8),jt(15.5,4.28,9.5,1.8),jt(3.5,4.28,17.25,1.8,!1),jt(9,4.28,17.25,2.4),jt(15.5,4.28,17.25,2),jt(4,4.28,22.8,2.6),jt(9.5,4.28,24.5,2.6),jt(4.5,4.28,26.5,2.6),jt(15.5,4.28,24.5,2),jt(15.5,4.28,28.5,1.8),jt(-4.5,4.28,23.25,2.8),jt(-13.5,4.28,23.25,2.8),jt(15.25,ei-.16,32,2);const $t=[[7.25,4,3.8],[4.5,4,12],[6.5,4,24],[-9,4,23.25],[15.25,3.6,32]];for(const[L,ot,at]of $t){const V=new ch(16317180,10,18,1.4);V.position.set(L,ot,at),d.add(V)}const de=(L,ot,at,V,Et,wt,D,gt)=>{const Tt=Math.abs(V-L),Pt=Math.abs(wt-at),zt=Tt>=Pt,Bt=Math.max(Tt,Pt,.2),Wt=new Xt(s(new ie(zt?Bt:D,gt,zt?D:Bt)),N);Wt.position.set((L+V)*.5,(ot+Et)*.5,(at+wt)*.5),d.add(Wt)};de(7.25,3.85,-.1,7.25,3.85,4.8,.55,.42),de(2.6,3.85,4.8,12.2,3.85,4.8,.45,.36),de(3.4,3.65,2.8,3.4,3.65,4.8,.32,.28),de(11.1,3.65,2.8,11.1,3.65,4.8,.32,.28),de(3.3,3.85,30.1,3.3,3.85,22.8,.55,.42),de(1.6,3.85,26,11,3.85,26,.45,.36),de(10.3,3.7,22.5,10.3,3.7,26,.34,.3);const F=r(new Xr({color:3718648,transparent:!0,opacity:.9})),_t=(L,ot,at,V,Et,wt,D=.08)=>{const gt=at-L,Tt=V-ot,Pt=Math.hypot(gt,Tt);if(Pt<Je)return;const zt=Math.abs(Tt)<Je,Bt=(L+at)*.5,Wt=(ot+V)*.5,te=new Xt(s(new ie(zt?Pt:.045,.015,zt?.045:Pt)),F);te.position.set(Bt,D,Wt),p.add(te);for(const[Ie,Xe]of[[L,ot],[at,V]]){const Ve=new Xt(s(new ie(zt?.045:.32,.015,zt?.32:.045)),F);Ve.position.set(Ie,D,Xe),p.add(Ve)}const{sprite:se,texture:ve,material:we}=Xg(Et,wt);n.push(ve),e.push(we),se.position.set(Bt,D+.35,Wt),p.add(se)};_t(0,-1.6,18,-1.6,"18000","Главный корпус"),_t(19.8,0,19.8,30,"30000","Длина блока"),_t(18.7,0,18.7,7,"7000"),_t(18.7,7,18.7,12,"5000"),_t(18.7,12,18.7,15,"3000"),_t(18.7,15,18.7,19.5,"4500"),_t(18.7,30,18.7,34,"4000"),_t(12.5,35.1,18,35.1,"5500","Компрессорная"),_t(-18,28.4,0,28.4,"18000","Западное крыло"),_t(-9,27.6,0,27.6,"9000","Фасовка"),_t(-19.5,19.5,-19.5,27,"7500"),_t(-18.6,21.45,-18.6,25.05,"3600","Ворота"),_t(-1.2,0,-1.2,7,"7000"),_t(-1.2,8.2,-1.2,11.8,"3600","Ворота"),_t(-1.2,15,-1.2,19.5,"4500"),_t(14.5,6.4,18,6.4,"3500"),_t(8,11.4,13,11.4,"5000"),_t(13,11.4,18,11.4,"5000"),_t(0,14.3,5,14.3,"5000"),_t(5,14.3,13,14.3,"8000"),_t(13,26.4,18,26.4,"5000"),_t(17.4,27,17.4,30,"3000");const tt=on,ft=[{minX:Ut.x1-tt,maxX:Ut.x1,minZ:Ut.z1,maxZ:Ut.z2,label:"world-west"},{minX:Ut.x2,maxX:Ut.x2+tt,minZ:Ut.z1,maxZ:Ut.z2,label:"world-east"},{minX:Ut.x1,maxX:Ut.x2,minZ:Ut.z1-tt,maxZ:Ut.z1,label:"world-north"},{minX:Ut.x1,maxX:Ut.x2,minZ:Ut.z2,maxZ:Ut.z2+tt,label:"world-south"}],Ot=[...T,...ft];return{group:a,colliders:Ot,roofGroup:d,openings:Ct,dimensionsGroup:p,setRoofVisible:L=>{d.visible=L},setDimensionsVisible:L=>{p.visible=L},dispose:()=>{for(const L of t)L.dispose();for(const L of e)L.dispose();for(const L of n)L.dispose();i.dispose()}}}function qg(){const i=[],t=[],e=[],n=[],s=[],r=c=>(i.push(c),c),a=c=>(t.push(c),c);return{geometries:i,materials:t,textures:e,rotors:n,colliders:s,trackGeo:r,trackMat:a,trackTex:c=>(e.push(c),c),makeMat:c=>a(new be(c))}}function Ri(i,t,e,n){const s=document.createElement("canvas");s.width=t,s.height=e;const r=s.getContext("2d");r&&n(r,t,e);const a=new Ga(s);return a.colorSpace=tn,a.needsUpdate=!0,i.trackTex(a)}function $a(i,t,e,n,s="#22c55e"){return Ri(i,256,128,(r,a,o)=>{r.fillStyle="#0f172a",r.fillRect(0,0,a,o),r.strokeStyle="#334155",r.lineWidth=6,r.strokeRect(4,4,a-8,o-8),r.fillStyle="#94a3b8",r.font="bold 18px sans-serif",r.fillText(t,18,30),r.fillStyle=s,r.font="bold 46px monospace",r.fillText(e,18,82),r.fillStyle="#f59e0b",r.font="bold 18px monospace",r.fillText(n,18,110),r.fillStyle="#22c55e",r.beginPath(),r.arc(a-28,32,7,0,Math.PI*2),r.fill(),r.fillStyle="#ef4444",r.beginPath(),r.arc(a-28,56,7,0,Math.PI*2),r.fill()})}function yh(i,t,e,n){return Ri(i,192,192,(s,r,a)=>{const o=r/2,l=a/2,c=r*.44;s.fillStyle="#1e293b",s.fillRect(0,0,r,a),s.fillStyle="#f8fafc",s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.fill(),s.strokeStyle="#334155",s.lineWidth=6,s.stroke(),s.lineWidth=8,s.strokeStyle="#22c55e",s.beginPath(),s.arc(o,l,c-14,Math.PI*.75,Math.PI*1.85),s.stroke(),s.strokeStyle="#ef4444",s.beginPath(),s.arc(o,l,c-14,Math.PI*1.85,Math.PI*2.25),s.stroke(),s.strokeStyle="#0f172a",s.lineWidth=2;for(let h=0;h<=10;h++){const d=Math.PI*.75+h/10*Math.PI*1.5;s.beginPath(),s.moveTo(o+Math.cos(d)*(c-22),l+Math.sin(d)*(c-22)),s.lineTo(o+Math.cos(d)*(c-8),l+Math.sin(d)*(c-8)),s.stroke()}s.fillStyle="#0f172a",s.font="bold 20px sans-serif",s.textAlign="center",s.fillText(t,o,l+36),s.font="14px monospace",s.fillText(n,o,l-24);const u=Math.PI*.75+e*Math.PI*1.5;s.strokeStyle="#dc2626",s.lineWidth=4,s.beginPath(),s.moveTo(o,l),s.lineTo(o+Math.cos(u)*(c-16),l+Math.sin(u)*(c-16)),s.stroke(),s.fillStyle="#0f172a",s.beginPath(),s.arc(o,l,7,0,Math.PI*2),s.fill()})}function Zg(i,t,e){return Ri(i,256,256,(n,s,r)=>{n.fillStyle="#eab308",n.fillRect(0,0,s,r),n.strokeStyle="#0f172a",n.lineWidth=10,n.strokeRect(8,8,s-16,r-16),n.beginPath(),n.moveTo(s/2,28),n.lineTo(s-36,174),n.lineTo(36,174),n.closePath(),n.lineWidth=12,n.stroke(),n.fillStyle="#0f172a",n.beginPath(),n.moveTo(s/2+6,62),n.lineTo(s/2-20,114),n.lineTo(s/2+2,114),n.lineTo(s/2-12,158),n.lineTo(s/2+22,102),n.lineTo(s/2,102),n.closePath(),n.fill(),n.font="bold 24px sans-serif",n.textAlign="center",n.fillText(t,s/2,206),n.font="bold 20px sans-serif",n.fillText(e,s/2,234)})}function ja(i,t,e){return Ri(i,256,192,(n,s,r)=>{n.fillStyle="#0b192c",n.fillRect(0,0,s,r),n.fillStyle="#0284c7",n.fillRect(0,0,s,34),n.fillStyle="#ffffff",n.font="bold 17px sans-serif",n.fillText(t,12,23),n.font="15px monospace",e.forEach((a,o)=>{n.fillStyle=o===0?"#38bdf8":"#e2e8f0",n.fillText(a,12,62+o*26)}),n.fillStyle="#16a34a",n.fillRect(14,r-38,96,26),n.fillStyle="#dc2626",n.fillRect(126,r-38,96,26),n.fillStyle="#ffffff",n.font="bold 14px sans-serif",n.fillText("ПУСК",42,r-20),n.fillText("СТОП",154,r-20)})}function Mh(i,t){return Ri(i,256,160,(e,n,s)=>{e.fillStyle="#0f172a",e.fillRect(0,0,n,s),e.fillStyle="#1e293b",e.fillRect(0,0,n,24),e.fillStyle="#38bdf8",e.font="bold 13px sans-serif",e.fillText(t==="cad"?"CAD ПЛАН ЦЕХА · 191 кВт":"ОТК · ВЯЗКОСТЬ И ЦВЕТ",10,16),t==="cad"?(e.strokeStyle="#38bdf8",e.lineWidth=2,e.strokeRect(24,38,120,96),e.strokeRect(144,58,70,56),e.strokeStyle="#f59e0b",e.strokeRect(40,48,34,18),e.strokeRect(94,48,34,18),e.fillStyle="#22c55e",e.fillRect(160,124,72,18)):(["#ef4444","#f59e0b","#10b981","#3b82f6","#8b5cf6"].forEach((a,o)=>{e.fillStyle=a;const l=40+o*23%55;e.fillRect(24+o*42,130-l,26,l)}),e.fillStyle="#e2e8f0",e.font="12px monospace",e.fillText("dE: 0.24   PASS",24,46))})}function Kg(i){return Ri(i,512,256,(t,e,n)=>{t.fillStyle="#f8fafc",t.fillRect(0,0,e,n),t.strokeStyle="#cbd5e1",t.lineWidth=8,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#1e293b",t.font="bold 20px sans-serif",t.fillText("ПЛАН СМЕНЫ · ТЕХПРОЦЕСС",24,38),t.strokeStyle="#2563eb",t.lineWidth=3,t.strokeRect(26,62,110,56),t.strokeRect(178,62,120,56),t.strokeRect(342,62,130,56),t.beginPath(),t.moveTo(136,90),t.lineTo(178,90),t.moveTo(298,90),t.lineTo(342,90),t.stroke(),t.fillStyle="#0f172a",t.font="15px sans-serif",t.fillText("Пескоструй",38,95),t.fillText("Фосфат 60°C",192,95),t.fillText("Печь 195°C",362,95),t.fillStyle="#dc2626",t.font="bold 16px sans-serif",t.fillText("ОТК: Партия #48 -> OK",26,165),t.fillStyle="#0f766e",t.fillText("Расход порошка: норма",26,198),t.fillText("Давление: 8.0 bar",26,228)})}function $g(i){return Ri(i,256,64,(t,e,n)=>{t.fillStyle="#eab308",t.fillRect(0,0,e,n),t.fillStyle="#111827";for(let s=-n;s<e+n;s+=32)t.beginPath(),t.moveTo(s,0),t.lineTo(s+16,0),t.lineTo(s+16-n,n),t.lineTo(s-n,n),t.closePath(),t.fill()})}function O(i,t,e,n,s,r,a,o,l,c=0){const u=i.trackGeo(new ie(e,n,s)),h=new Xt(u,l);return h.position.set(r,a,o),c!==0&&(h.rotation.y=c),h.castShadow=!0,h.receiveShadow=!0,t.add(h),h}function Mt(i,t,e,n,s,r,a,o,l,c=20,u=0,h=0){const d=i.trackGeo(new Ws(e,n,s,c)),p=new Xt(d,l);return p.position.set(r,a,o),u!==0&&(p.rotation.x=u),h!==0&&(p.rotation.z=h),p.castShadow=!0,p.receiveShadow=!0,t.add(p),p}function gn(i,t,e,n,s,r){const a=new A().subVectors(n,e),o=a.length(),l=i.trackGeo(new Ws(s,s,o,12)),c=new Xt(l,r);return c.position.copy(e).add(n).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new A(0,1,0),a.normalize()),c.castShadow=!0,c.receiveShadow=!0,t.add(c),c}function pe(i,t,e,n,s,r){i.colliders.push({minX:t-n*.5,maxX:t+n*.5,minZ:e-s*.5,maxZ:e+s*.5,label:r})}function jg(i){return{steelLight:i.makeMat({color:13358561,roughness:.45,metalness:.45}),steelDark:i.makeMat({color:3359061,roughness:.55,metalness:.6}),stainless:i.makeMat({color:14410474,roughness:.25,metalness:.88}),chrome:i.makeMat({color:15857145,roughness:.14,metalness:.95}),galvanized:i.makeMat({color:9741240,roughness:.38,metalness:.72}),blueIndustrial:i.makeMat({color:1920728,roughness:.42,metalness:.35}),tealIndustrial:i.makeMat({color:1013358,roughness:.42,metalness:.35}),orangeSafety:i.makeMat({color:15357964,roughness:.45,metalness:.25}),yellowSafety:i.makeMat({color:15381256,roughness:.45,metalness:.25}),redSafety:i.makeMat({color:14427686,roughness:.4,metalness:.25}),rubberBlack:i.makeMat({color:1120295,roughness:.85,metalness:.1}),wood:i.makeMat({color:11830352,roughness:.8,metalness:.05}),cardboard:i.makeMat({color:12753761,roughness:.88,metalness:.02}),concrete:i.makeMat({color:10265519,roughness:.92,metalness:.05}),ceramic:i.makeMat({color:16317180,roughness:.18,metalness:.05}),glass:i.makeMat({color:9684477,roughness:.1,metalness:.1,transparent:!0,opacity:.36}),brass:i.makeMat({color:14251782,roughness:.3,metalness:.85}),whiteGloss:i.makeMat({color:15857145,roughness:.3,metalness:.1}),copper:i.makeMat({color:11817737,roughness:.32,metalness:.85})}}function Jg(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size;O(i,n,s,.12,a,0,.06,0,t.steelDark),O(i,n,s-.04,r-.22,a-.06,0,.12+(r-.22)/2,0,t.steelLight),O(i,n,s+.06,.1,a+.06,0,r-.05,0,t.steelDark);const o=(s-.55)/2,l=r-.36,c=a*.5-.01;[-o*.5-.12,o*.5-.1].forEach((p,g)=>{O(i,n,o-.04,l,.05,p,.16+l/2,c,t.galvanized);const _=g===0?p+o*.38:p-o*.38;Mt(i,n,.018,.018,.85,_,1.2,c+.055,t.chrome,12),O(i,n,.04,.05,.06,_,1.56,c+.03,t.steelDark),O(i,n,.04,.05,.06,_,.84,c+.03,t.steelDark)});const u=s*.5-.22;O(i,n,.38,1.35,.16,u,1.35,c+.05,t.steelDark);const h=$a(i,"ПЕЧЬ 24 кВт","195 °C","SET 200 °C","#22c55e"),d=i.makeMat({map:h,emissive:988970,emissiveMap:h,emissiveIntensity:.7});return O(i,n,.3,.16,.02,u,1.78,c+.135,d),Mt(i,n,.028,.028,.04,u-.08,1.48,c+.14,t.redSafety,12,Math.PI/2),Mt(i,n,.025,.025,.04,u+.08,1.48,c+.14,t.yellowSafety,12,Math.PI/2),Mt(i,n,.14,.16,1.15,-.8,r+.55,-.35,t.galvanized,18),Mt(i,n,.22,.22,.06,-.8,r+1.15,-.35,t.steelDark,18),O(i,n,.85,.34,.7,.45,r+.17,-.2,t.steelDark),pe(i,e.position.x,e.position.z,s,a,e.id),n}function Qg(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size;O(i,n,s,r-.3,.16,0,(r-.3)/2,-a/2+.08,t.steelLight),O(i,n,.14,r-.3,a-.1,-s/2+.07,(r-.3)/2,0,t.blueIndustrial),O(i,n,.14,r-.3,a-.1,s/2-.07,(r-.3)/2,0,t.blueIndustrial),O(i,n,s,.18,a,0,r-.39,0,t.steelDark);const o=i.makeMat({color:16317180,emissive:14742270,emissiveIntensity:.9});O(i,n,s*.65,.04,.22,0,r-.5,.15,o),[-.95,0,.95].forEach(u=>{Mt(i,n,.22,.22,1.4,u,1.15,-a/2+.35,t.whiteGloss,16),O(i,n,.52,.08,.5,u,1.88,-a/2+.35,t.steelDark)});const l=s/2+.35;Mt(i,n,.28,.28,.75,l,1.85,-.3,t.blueIndustrial,20),Mt(i,n,.28,.08,.75,l,1.1,-.3,t.blueIndustrial,20),Mt(i,n,.22,.2,.55,l,.28,-.3,t.stainless,18),gn(i,n,new A(s/2-.1,2,-.3),new A(l,2.05,-.3),.11,t.galvanized);const c=r-.12;return O(i,n,9.6,.12,.1,0,c,.15,t.yellowSafety),O(i,n,.1,.25,.1,-3.5,c+.16,.15,t.steelDark),O(i,n,.1,.25,.1,0,c+.16,.15,t.steelDark),O(i,n,.1,.25,.1,3.5,c+.16,.15,t.steelDark),[-.8,.35].forEach((u,h)=>{O(i,n,.14,.1,.14,u,c-.08,.15,t.steelDark),Mt(i,n,.012,.012,.65,u,c-.42,.15,t.chrome,8);const d=h===0?t.orangeSafety:t.tealIndustrial;O(i,n,.46,.65,.05,u,c-1.02,.15,d),O(i,n,.32,.05,.26,u,c-.72,.15,d)}),O(i,n,.42,.7,.42,-s/2-.32,.38,.55,t.redSafety),Mt(i,n,.16,.16,.5,-s/2-.32,.9,.55,t.stainless,16),pe(i,e.position.x,e.position.z-.1,s,a-.25,e.id),n}function dc(i,t,e,n){const s=new re,{w:r,h:a,d:o}=e.size,l=n?-1:1,c=l*.55;O(i,s,r+.2,.12,o+.25,0,.06,c,t.concrete),O(i,s,r,a-.25,o,0,.12+(a-.25)/2,c,t.galvanized),O(i,s,r+.08,.08,o+.08,0,a-.09,c,t.steelDark);const u=c+l*(o*.5+.02);O(i,s,r*.42,a*.55,.05,-r*.22,1.1,u,t.steelDark);for(let p=0;p<6;p++)O(i,s,r*.38,.025,.07,-r*.22,.65+p*.17,u+l*.015,t.steelLight);const h=r*.24;Mt(i,s,.4,.4,.2,h,1.2,u+l*.06,t.steelDark,24,Math.PI/2);const d=new re;d.position.set(h,1.2,u+l*.08),Mt(i,d,.09,.09,.08,0,0,0,t.orangeSafety,12,Math.PI/2);for(let p=0;p<5;p++){const g=O(i,d,.09,.32,.02,0,0,0,t.chrome);g.rotation.z=p/5*Math.PI*2,g.position.set(Math.cos(g.rotation.z)*.18,Math.sin(g.rotation.z)*.18,0)}return s.add(d),i.rotors.push({object:d,axis:"z",speed:4.5}),Mt(i,s,.28,.28,.65,-r*.2,1.5,c-l*.48,t.galvanized,20,Math.PI/2),Mt(i,s,.28,.28,.65,r*.2,1.5,c-l*.48,t.galvanized,20,Math.PI/2),O(i,s,.36,.48,.18,r*.5+.16,1.1,c,t.steelDark),pe(i,e.position.x,e.position.z+c,r,o,e.id),s}function t_(i,t,e){const n=new re,{w:s,d:r}=e.size,a=$g(i);a.wrapS=us,a.repeat.set(8,1);const o=i.makeMat({map:a,roughness:.7});O(i,n,s,.014,r,0,.007,0,t.concrete),O(i,n,s,.018,.12,0,.009,-r/2+.06,o),O(i,n,s,.018,.12,0,.009,r/2-.06,o),O(i,n,.12,.018,r,-s/2+.06,.009,0,o),O(i,n,.12,.018,r,s/2-.06,.009,0,o),[-1.05,.95].forEach((d,p)=>{O(i,n,1.2,.04,.9,d,.12,-.85,t.wood),[-.48,0,.48].forEach(_=>{O(i,n,.12,.1,.9,d+_,.05,-.85,t.wood)}),O(i,n,1.05,.42,.78,d,.35,-.85,p===0?t.steelDark:t.blueIndustrial),O(i,n,.95,.36,.7,d,.74,-.85,p===0?t.cardboard:t.steelLight)});const l=-.7,c=.85;O(i,n,.16,.06,1.1,l-.18,.06,c,t.orangeSafety),O(i,n,.16,.06,1.1,l+.18,.06,c,t.orangeSafety),O(i,n,.54,.25,.25,l,.18,c+.58,t.orangeSafety),Mt(i,n,.025,.025,.95,l,.7,c+.65,t.steelDark,10,-.2),O(i,n,.28,.06,.06,l,1.12,c+.74,t.rubberBlack);const u=4.25,h=-.7;return O(i,n,.85,.05,1.6,u,.86,h,t.wood),[[-.36,-.7],[.36,-.7],[-.36,.7],[.36,.7]].forEach(([d,p])=>{O(i,n,.05,.84,.05,u+d,.42,h+p,t.steelDark)}),O(i,n,.4,.18,.45,u,.98,h-.25,t.steelLight),pe(i,e.position.x-1.05,e.position.z-.85,1.25,.95,`${e.id}:pallet1`),pe(i,e.position.x+.95,e.position.z-.85,1.25,.95,`${e.id}:pallet2`),pe(i,e.position.x+u,e.position.z+h,.9,1.65,`${e.id}:bench`),n}function e_(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size,o=2.3,l=-.45;O(i,n,o,.1,a,l,.05,0,t.steelDark),O(i,n,o,r-.1,.14,l,r/2,-a/2+.07,t.steelDark),O(i,n,.14,r-.1,a,l-o/2+.07,r/2,0,t.steelDark),O(i,n,.14,r-.1,a,l+o/2-.07,r/2,0,t.steelDark),O(i,n,o,.14,a,l,r-.07,0,t.steelDark);const c=a/2-.06;O(i,n,o-.16,r-.24,.08,l,r/2,c,t.steelLight),O(i,n,o-.22,.1,.1,l,r-.24,c,t.orangeSafety),O(i,n,.84,.54,.11,l,1.55,c,t.rubberBlack),O(i,n,.74,.44,.13,l,1.55,c,t.glass),Mt(i,n,.1,.1,.08,l-.42,1.1,c+.04,t.rubberBlack,16,Math.PI/2),Mt(i,n,.1,.1,.08,l+.42,1.1,c+.04,t.rubberBlack,16,Math.PI/2);const u=1.18,h=-.35;Mt(i,n,.42,.42,.95,u,1.9,h,t.orangeSafety,20),Mt(i,n,.42,.1,.85,u,1,h,t.orangeSafety,20),O(i,n,.72,.55,.72,u,.28,h,t.steelDark),Mt(i,n,.22,.22,.36,u,r-.02,h,t.blueIndustrial,16),gn(i,n,new A(l+o/2,2,h),new A(u,2.05,h),.13,t.galvanized);const d=1.15,p=.65;Mt(i,n,.28,.28,.85,d,.55,p,t.yellowSafety,18);const g=i.trackGeo(new Kr(.28,16,10,0,Math.PI*2,0,Math.PI/2)),_=new Xt(g,t.yellowSafety);_.position.set(d,.97,p),_.castShadow=!0,n.add(_);const m=yh(i,"bar",.62,"10 bar"),f=i.makeMat({map:m});Mt(i,n,.08,.08,.04,d,1.25,p+.14,f,16,Math.PI/2);const w=new Xa([new A(d,.25,p+.1),new A(d-.35,.14,p+.45),new A(l+o/2-.05,.65,p+.2)]),y=i.trackGeo(new $r(w,16,.032,8,!1)),v=new Xt(y,t.rubberBlack);return v.castShadow=!0,n.add(v),pe(i,e.position.x,e.position.z,s,a,e.id),n}function n_(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size,o=[959977,3718648,1096065,16096779],l=.72,c=1.35,u=1.02,h=.1;O(i,n,s-.2,.12,c+.2,0,.06,h,t.steelDark),o.forEach((g,_)=>{const m=-1.24+_*.82;O(i,n,l,u,c,m,.12+u/2,h,t.stainless),O(i,n,l+.06,.06,c+.06,m,.12+u,h,t.steelDark);const f=i.makeMat({color:g,roughness:.15,metalness:.1,transparent:!0,opacity:.85});O(i,n,l-.08,.04,c-.08,m,.12+u+.02,h,f)}),gn(i,n,new A(-1.6,.85,-.72),new A(1.6,.85,-.72),.045,t.stainless),O(i,n,s-.15,.28,c+.15,0,1.82,h,t.galvanized),[-.9,.9].forEach(g=>{Mt(i,n,.15,.15,.9,g,2.35,h-.2,t.galvanized,16)}),O(i,n,s+.2,.12,.1,0,r+.25,h,t.yellowSafety),O(i,n,.1,2.25,.1,-s/2+.06,1.12,h,t.steelDark),O(i,n,.1,2.25,.1,s/2-.06,1.12,h,t.steelDark),O(i,n,.34,.2,.28,-.4,r+.15,h,t.orangeSafety),Mt(i,n,.014,.014,.65,-.4,r-.22,h,t.chrome,8),O(i,n,.5,.28,.5,-.4,1.38,h,t.steelLight),O(i,n,.42,1.45,.5,s/2-.22,.72,.85,t.steelLight);const d=ja(i,"ФОСФАТ 6 кВт",["T1: 55°C  T3: 62°C","ТАЙМЕР: 04:20","НАГРЕВ: ВКЛ"]),p=i.makeMat({map:d,emissive:727340,emissiveMap:d,emissiveIntensity:.65});return O(i,n,.28,.2,.02,s/2-.22,1.2,1.11,p),pe(i,e.position.x,e.position.z,s,a,e.id),n}function i_(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size,o=.22;O(i,n,s,r,a,0,r/2,o,t.steelLight),O(i,n,s-.06,r-.1,.04,0,r/2,o+a/2+.01,t.galvanized);const l=Zg(i,"ЭЩ · 380В","ОПАСНО"),c=i.makeMat({map:l});O(i,n,.26,.26,.015,0,r*.78,o+a/2+.03,c),O(i,n,.45,.36,.02,0,r*.46,o+a/2+.025,t.steelDark);for(let d=0;d<6;d++)O(i,n,.045,.08,.03,-.15+d*.06,r*.46,o+a/2+.04,t.rubberBlack);O(i,n,.1,.1,.03,-.22,r*.24,o+a/2+.03,t.redSafety);const u=i.makeMat({color:2278750,emissive:2278750,emissiveIntensity:1.2}),h=i.makeMat({color:15680580,emissive:15680580,emissiveIntensity:1.1});return Mt(i,n,.018,.018,.03,.14,r*.25,o+a/2+.03,u,10,Math.PI/2),Mt(i,n,.018,.018,.03,.21,r*.25,o+a/2+.03,h,10,Math.PI/2),[-.2,0,.2].forEach(d=>{Mt(i,n,.024,.024,.85,d,r+.42,o-.06,t.galvanized,10)}),pe(i,e.position.x,e.position.z-o,s,a,e.id),n}function s_(i,t,e){const n=new re,s=e.size.w*.5;Mt(i,n,s*.58,s*.65,.62,0,.31,0,t.steelDark,24);const r=[new pt(0,.62),new pt(s*.86,.62),new pt(s,.72),new pt(s,.9),new pt(s-.05,.9),new pt(s-.06,.68),new pt(0,.66)],a=i.trackGeo(new Yr(r,28)),o=new Xt(a,t.stainless);o.castShadow=!0,o.receiveShadow=!0,n.add(o),Mt(i,n,.07,.07,.015,0,.668,0,t.steelDark,14);const l=new Xa([new A(0,.9,-s+.08),new A(0,1.24,-s+.08),new A(0,1.32,-s+.22),new A(0,1.18,-s+.32)]),c=i.trackGeo(new $r(l,16,.018,10,!1)),u=new Xt(c,t.chrome);return u.castShadow=!0,n.add(u),O(i,n,.16,.03,.04,0,.96,-s+.08,t.chrome),pe(i,e.position.x,e.position.z,e.size.w,e.size.d,e.id),n}function r_(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size;O(i,n,1.5,.12,1.55,-.15,.06,0,t.steelDark),O(i,n,.52,r-.45,.55,-.15,(r-.45)/2+.1,-.45,t.tealIndustrial),Mt(i,n,.11,.11,1.1,-.15,1.75,-.45,t.chrome,16),O(i,n,.95,.38,1.25,-.15,r-.45,-.05,t.tealIndustrial),Mt(i,n,.24,.24,.58,-.15,r-.05,-.35,t.blueIndustrial,20),O(i,n,.44,.14,.44,-.15,r+.25,-.35,t.steelDark);const o=.25;Mt(i,n,.58,.55,.88,-.15,.56,o,t.stainless,28),Mt(i,n,.62,.62,.06,-.15,1,o,t.steelDark,28);const l=i.makeMat({color:4674921,roughness:.35,metalness:.15});Mt(i,n,.53,.53,.04,-.15,.92,o,l,24);const c=new re;c.position.set(-.15,r-.65,o),Mt(i,c,.36,.36,.12,0,0,0,t.steelDark,20),[-.2,.2].forEach((p,g)=>{const _=new re;_.position.set(p,-.5,0),Mt(i,_,.028,.028,.9,0,0,0,t.chrome,12),O(i,_,.22,.05,.04,0,-.32,0,t.stainless),O(i,_,.18,.05,.04,0,-.12,0,t.stainless,Math.PI/3),c.add(_),i.rotors.push({object:_,axis:"y",speed:g===0?-4.2:4.2})}),n.add(c),i.rotors.push({object:c,axis:"y",speed:1.4});const u=s*.5-.25;O(i,n,.42,1.38,.42,u,.69,.25,t.steelLight);const h=ja(i,"МИКСЕР 20 кВт",["ОБОРОТЫ: 42 RPM","ТОК: 28.4 A","ДАВЛЕНИЕ: OK"]),d=i.makeMat({map:h,emissive:727340,emissiveMap:h,emissiveIntensity:.65});return O(i,n,.3,.22,.02,u,1.18,.47,d),O(i,n,.16,.16,.08,u,.9,.49,t.yellowSafety),Mt(i,n,.036,.036,.05,u,.9,.54,t.redSafety,14,Math.PI/2),pe(i,e.position.x,e.position.z,s,a,e.id),n}function o_(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size;O(i,n,s-.1,.12,a-.1,0,.06,0,t.steelDark),Mt(i,n,.16,.18,1.85,0,1,-.62,t.steelDark,18),O(i,n,.56,.32,1.1,0,r-.42,-.15,t.blueIndustrial),Mt(i,n,.2,.2,.52,0,r-.05,-.45,t.blueIndustrial,18);const o=.25;Mt(i,n,.48,.48,1.35,0,.85,o,t.stainless,28),[.45,.85,1.25].forEach(c=>{Mt(i,n,.505,.505,.05,0,c,o,t.steelDark,28)}),Mt(i,n,.11,.11,.08,0,1.32,o+.47,t.brass,16,Math.PI/2),Mt(i,n,.08,.08,.09,0,1.32,o+.47,t.glass,16,Math.PI/2),gn(i,n,new A(-.46,.45,o),new A(-.56,.45,-.55),.032,t.copper),gn(i,n,new A(.46,1.22,o),new A(.56,1.22,-.55),.032,t.blueIndustrial),Mt(i,n,.05,.05,.04,-.52,.45,.05,t.redSafety,12,0,Math.PI/2);const l=new re;l.position.set(0,1.55,o),Mt(i,l,.03,.03,1.2,0,.1,0,t.chrome,12),Mt(i,l,.18,.18,.025,0,-.42,0,t.orangeSafety,16);for(let c=0;c<8;c++){const u=c/8*Math.PI*2;O(i,l,.04,.04,.02,Math.cos(u)*.18,-.42,Math.sin(u)*.18,t.chrome,u)}return n.add(l),i.rotors.push({object:l,axis:"y",speed:10}),pe(i,e.position.x,e.position.z,s,a,e.id),n}function fc(i,t,e,n,s,r,a){const o=new re,{w:l,h:c,d:u}=e.size;O(i,o,l-.15,.1,u-.15,0,.05,0,t.steelDark),Mt(i,o,.13,.15,c*.72,0,c*.38,-u*.28,t.steelLight,16),O(i,o,.46,.24,u*.62,0,c-.34,-.05,t.blueIndustrial),Mt(i,o,.16,.16,.42,0,c-.04,-u*.26,t.steelDark,16);const h=.22;Mt(i,o,n,n*.96,s,0,.12+s/2,h,t.stainless,24);const d=i.makeMat({color:a,roughness:.3,metalness:.1});Mt(i,o,n-.04,n-.04,.04,0,.12+s-.06,h,d,20),O(i,o,.06,.06,.35,-n-.04,.45,.05,t.orangeSafety),O(i,o,.06,.06,.35,n+.04,.45,.05,t.orangeSafety);const p=new re;p.position.set(0,c-.45,h),Mt(i,p,.025,.025,c-.65,0,-(c-.65)/2,0,t.chrome,12);const g=-(c-.45)+.12+s-.03;Mt(i,p,n*.42,n*.42,.02,0,g,0,t.chrome,14);for(let _=0;_<6;_++){const m=_/6*Math.PI*2;O(i,p,.035,.03,.015,Math.cos(m)*n*.42,g,Math.sin(m)*n*.42,t.orangeSafety,m)}return o.add(p),i.rotors.push({object:p,axis:"y",speed:r}),O(i,o,.26,.45,.22,l*.36,1.15,-u*.18,t.steelDark),pe(i,e.position.x,e.position.z,l,u,e.id),o}function a_(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size;O(i,n,s,.08,a,0,.04,0,t.steelDark),O(i,n,s-.04,r-.08,a-.04,0,.08+(r-.08)/2,0,t.steelLight),O(i,n,s*.45,r-.1,a-.02,-s*.26,r/2,0,t.blueIndustrial);for(let c=0;c<6;c++)O(i,n,.04,.03,a*.65,-s/2-.01,.35+c*.14,0,t.steelDark);const o=$a(i,"ОСУШИТЕЛЬ","+3.0 °C","1 кВт  OK","#38bdf8"),l=i.makeMat({map:o,emissive:988970,emissiveMap:o,emissiveIntensity:.7});return O(i,n,.02,.14,.26,-s/2-.01,1.15,0,l),Mt(i,n,.05,.05,.18,.25,r+.08,-.15,t.blueIndustrial,12),Mt(i,n,.05,.05,.18,.25,r+.08,.15,t.blueIndustrial,12),pe(i,e.position.x,e.position.z,s,a,e.id),n}function l_(i,t,e){const n=new re,s=e.size.w*.5,r=e.size.h;for(let h=0;h<3;h++){const d=h/3*Math.PI*2;O(i,n,.07,.34,.07,Math.cos(d)*(s-.08),.17,Math.sin(d)*(s-.08),t.steelDark)}const a=[new pt(0,.26),new pt(s*.75,.3),new pt(s,.42),new pt(s,r-.32),new pt(s*.75,r-.12),new pt(0,r-.04)],o=i.trackGeo(new Yr(a,28)),l=new Xt(o,t.blueIndustrial);l.castShadow=!0,l.receiveShadow=!0,n.add(l),Mt(i,n,.035,.04,.18,0,r+.04,0,t.brass,12);const c=yh(i,"bar",.72,"12 bar"),u=i.makeMat({map:c});return Mt(i,n,.09,.09,.04,-s-.04,1.45,0,u,16,0,Math.PI/2),pe(i,e.position.x,e.position.z,e.size.w,e.size.d,e.id),n}function c_(i,t,e){const n=new re,{w:s,h:r,d:a}=e.size;O(i,n,s,.1,a,0,.05,0,t.steelDark),O(i,n,s,r-.1,a,0,.1+(r-.1)/2,0,t.blueIndustrial),O(i,n,s*.38,r-.12,a+.02,-s*.3,r/2+.04,0,t.steelDark);for(let g=0;g<5;g++)O(i,n,.03,.04,a*.65,-s/2-.01,.45+g*.16,0,t.steelLight);const o=new re;o.position.set(.25,r+.02,0),Mt(i,o,.24,.24,.04,0,0,0,t.steelDark,20);for(let g=0;g<4;g++){const _=O(i,o,.36,.02,.06,0,.02,0,t.chrome,g/4*Math.PI);_.castShadow=!1}n.add(o),i.rotors.push({object:o,axis:"y",speed:6});const l=ja(i,"КОМПРЕССОР 30кВт",["ДАВЛЕНИЕ: 8.1 bar","МАСЛО: 82 °C","НАГРУЗКА: 86%"]),c=i.makeMat({map:l,emissive:727340,emissiveMap:l,emissiveIntensity:.65});O(i,n,.02,.2,.3,-s/2-.015,1.25,-.15,c),Mt(i,n,.035,.035,.04,-s/2-.02,1,.12,t.redSafety,12,0,Math.PI/2);const u=new A(.15,1.85,0),h=new A(.15,1.85,-1.05),d=new A(.15,1.85,-2.25),p=new A(.15,2.35,-3);return gn(i,n,new A(.15,r,0),u,.04,t.blueIndustrial),gn(i,n,u,h,.04,t.blueIndustrial),gn(i,n,h,new A(0,2,-1.05),.04,t.blueIndustrial),gn(i,n,h,d,.04,t.blueIndustrial),gn(i,n,d,new A(.25,1.48,-2.1),.04,t.blueIndustrial),gn(i,n,d,p,.04,t.blueIndustrial),pe(i,e.position.x,e.position.z,s,a,e.id),n}function pc(i,t,e,n){const s=new re,{w:r,h:a,d:o}=e.size,l=3,c=r/l;for(let h=0;h<=l;h++){const d=-r/2+h*c;O(i,s,.08,a,.08,d,a/2,-o/2+.05,t.blueIndustrial),O(i,s,.08,a,.08,d,a/2,o/2-.05,t.blueIndustrial),[.4,1.4,2.4].forEach(p=>{O(i,s,.05,.05,o-.1,d,p,0,t.blueIndustrial)})}return[.22,1.25,2.25].forEach((h,d)=>{O(i,s,r,.1,.07,0,h,-o/2+.05,t.orangeSafety),O(i,s,r,.1,.07,0,h,o/2-.05,t.orangeSafety);for(let p=0;p<l;p++){const g=-r/2+(p+.5)*c;O(i,s,c-.12,.03,o-.12,g,h+.04,0,t.galvanized),[-.65,.65].forEach((_,m)=>{const f=g+_;O(i,s,1.05,.09,1,f,h+.1,0,t.wood),n==="finished"?(d+p+m)%2===0?[-.25,.25].forEach(w=>{[-.22,.22].forEach(y=>{Mt(i,s,.16,.14,.36,f+w,h+.33,y,t.whiteGloss,14),Mt(i,s,.165,.165,.04,f+w,h+.52,y,t.blueIndustrial,14)})}):O(i,s,.92,.62,.88,f,h+.45,0,t.cardboard):(d+p+m)%2===0?(Mt(i,s,.26,.26,.78,f-.27,h+.53,0,t.blueIndustrial,16),Mt(i,s,.26,.26,.78,f+.27,h+.53,0,t.tealIndustrial,16)):(O(i,s,.9,.68,.85,f,h+.48,0,t.whiteGloss),O(i,s,.94,.05,.89,f,h+.48,0,t.steelDark))})}}),pe(i,e.position.x,e.position.z,r,o,e.id),s}function h_(i,t,e){const n=new re,s=e.size.w*.5;return Mt(i,n,s,s+.06,.26,0,.13,0,t.concrete,32),Mt(i,n,.52,.68,.22,0,.37,0,t.concrete,28),Mt(i,n,.45,.46,.07,0,.5,0,t.steelDark,24),O(i,n,.72,.025,.04,0,.54,0,t.rubberBlack),O(i,n,.04,.025,.72,0,.54,0,t.rubberBlack),Mt(i,n,.055,.055,.88,.85,.55,-.35,t.galvanized,14),Mt(i,n,.13,.15,.08,.85,1,-.35,t.galvanized,16),pe(i,e.position.x,e.position.z,e.size.w,e.size.d,e.id),n}function u_(i,t,e){const n=new re;O(i,n,1.8,.05,.75,16.7,.74,1,t.wood),O(i,n,.65,.05,1.35,17.35,.74,1.65,t.wood),[[15.85,.7],[17.55,.7],[17.55,2.25],[17.1,2.25]].forEach(([l,c])=>{O(i,n,.05,.72,.05,l,.36,c,t.steelDark)}),O(i,n,.58,.36,.03,16.65,1.04,.82,t.rubberBlack);const s=Mh(i,"cad"),r=i.makeMat({map:s,emissive:988970,emissiveMap:s,emissiveIntensity:.75});O(i,n,.54,.32,.015,16.65,1.04,.838,r),O(i,n,.06,.14,.06,16.65,.82,.82,t.steelDark),O(i,n,.42,.02,.14,16.65,.77,1.05,t.rubberBlack),Mt(i,n,.28,.28,.04,16.55,.06,1.68,t.steelDark,5),Mt(i,n,.03,.03,.38,16.55,.26,1.68,t.chrome,10),O(i,n,.46,.07,.46,16.55,.46,1.68,t.rubberBlack),O(i,n,.42,.54,.07,16.55,.76,1.9,t.rubberBlack),O(i,n,.52,1.45,.62,17.52,.725,5.8,t.steelLight);for(let l=0;l<4;l++)O(i,n,.03,.28,.54,17.25,.24+l*.34,5.8,t.galvanized);const a=Kg(i),o=i.makeMat({map:a});O(i,n,.04,.95,1.7,17.84,1.62,4.3,t.steelDark),O(i,n,.02,.87,1.62,17.82,1.62,4.3,o),e.add(n),pe(i,16.75,1.35,1.9,1.5,"prop:office-desk"),pe(i,17.52,5.8,.55,.65,"prop:office-cabinet")}function d_(i,t,e){const n=new re;O(i,n,.85,.08,.85,.58,.04,16.68,t.ceramic),O(i,n,.82,1.95,.03,.58,1,16.25,t.glass),Mt(i,n,.016,.016,1.2,.18,1.5,16.7,t.chrome,10),Mt(i,n,.09,.04,.05,.28,2.08,16.7,t.chrome,14),O(i,n,.36,.42,.48,.35,.21,18.88,t.ceramic),Mt(i,n,.19,.15,.12,.55,.4,18.88,t.ceramic,16),O(i,n,.18,.44,.4,.24,.64,18.88,t.ceramic),O(i,n,.44,.16,.32,1.35,.82,19.22,t.ceramic),O(i,n,.4,.55,.02,1.35,1.35,19.38,t.chrome);for(let s=0;s<6;s++){const r=15.65+s*.62;O(i,n,.46,1.82,.58,4.69,.91,r,t.steelLight),O(i,n,.02,1.72,.52,4.45,.91,r,t.blueIndustrial)}O(i,n,.34,.05,2.5,4.05,.45,17.25,t.wood),[16.2,17.25,18.3].forEach(s=>{O(i,n,.28,.42,.06,4.05,.21,s,t.steelDark)}),e.add(n),pe(i,4.69,17.25,.48,3.7,"prop:lockers"),pe(i,4.05,17.25,.36,2.5,"prop:locker-bench")}function f_(i,t,e){const n=new re,s=(r,a,o,l,c)=>{const u=[.22,1.15,2.05];[[-o/2+.05,-l/2+.05],[o/2-.05,-l/2+.05],[-o/2+.05,l/2-.05],[o/2-.05,l/2-.05]].forEach(([h,d])=>{O(i,n,.06,2.6,.06,r+h,1.3,a+d,t.blueIndustrial)}),u.forEach((h,d)=>{O(i,n,o,.07,l,r,h,a,t.orangeSafety);const p=r-o*.26;(d+c)%2===0?(O(i,n,.72,.48,.65,p,h+.28,a,t.cardboard),Mt(i,n,.2,.2,.62,r+o*.24,h+.35,a,t.blueIndustrial,14)):(O(i,n,.36,.44,.36,p,h+.26,a,t.whiteGloss),O(i,n,.68,.45,.62,r+o*.22,h+.26,a,t.cardboard))})};s(7.2,18.8,3.2,.95,0),s(10.8,18.8,3.2,.95,1),s(10.6,15.65,3.6,.95,2),O(i,n,1,.1,1,12.25,.05,17.25,t.wood),Mt(i,n,.24,.24,.8,12.05,.5,17.05,t.redSafety,14),Mt(i,n,.24,.24,.8,12.45,.5,17.45,t.tealIndustrial,14),e.add(n),pe(i,9,18.8,7,1,"prop:warehouse-south-rack"),pe(i,10.6,15.65,3.6,1,"prop:warehouse-ne-rack"),pe(i,12.25,17.25,1.05,1.05,"prop:warehouse-pallet")}function p_(i,t,e){const n=new re,s=new sh;s.moveTo(0,0),s.lineTo(1.3,0),s.lineTo(1.3,2.8),s.lineTo(1.22,2.8),s.lineTo(1.22,.75),s.quadraticCurveTo(1.22,.08,.55,.08),s.lineTo(0,.08),s.closePath();const r=i.trackGeo(new Ya(s,{depth:3.1,bevelEnabled:!1,curveSegments:16})),a=new Xt(r,t.whiteGloss);a.position.set(16.45,0,15.7),a.receiveShadow=!0,a.castShadow=!0,n.add(a),O(i,n,.9,.04,1.1,16.2,.78,17.25,t.whiteGloss),[[-.38,-.48],[.38,-.48],[-.38,.48],[.38,.48]].forEach(([u,h])=>{Mt(i,n,.025,.025,.76,16.2+u,.38,17.25+h,t.chrome,10)}),Mt(i,n,.14,.13,.28,16.2,.94,17.15,t.orangeSafety,16),O(i,n,.24,.2,.08,16.2,.9,17.45,t.blueIndustrial);const o=15.05,l=17.25;for(let u=0;u<3;u++){const h=u/3*Math.PI*2;gn(i,n,new A(o,1.25,l),new A(o+Math.cos(h)*.35,0,l+Math.sin(h)*.35),.018,t.rubberBlack)}O(i,n,.24,.18,.18,o,1.35,l,t.rubberBlack),Mt(i,n,.06,.05,.18,o+.18,1.35,l,t.steelDark,14,0,Math.PI/2);const c=i.makeMat({color:16777215,emissive:16710083,emissiveIntensity:1.4});[16,18.5].forEach(u=>{Mt(i,n,.02,.025,1.75,15.35,.88,u,t.steelDark,10),Mt(i,n,.32,.06,.04,15.35,.02,u,t.rubberBlack,6);const d=u<17.25?-.45:.45;O(i,n,.14,.56,.68,15.35+.06,1.82,u,t.rubberBlack,d),O(i,n,.02,.5,.62,15.35+.13,1.82,u,c,d)}),e.add(n),pe(i,16.2,17.25,.95,1.15,"prop:video-table")}function m_(i,t,e){const n=new re;O(i,n,2.4,.05,.9,-6.2,.86,20.3,t.stainless),[[-7.3,19.9],[-5.1,19.9],[-7.3,20.7],[-5.1,20.7]].forEach(([a,o])=>{O(i,n,.05,.84,.05,a,.42,o,t.steelDark)}),[-6.8,-6.3,-5.8].forEach((a,o)=>{Mt(i,n,.15,.13,.34,a,1.05,20.3,t.whiteGloss,14),Mt(i,n,.155,.155,.04,a,1.23,20.3,o===1?t.orangeSafety:t.blueIndustrial,14)}),O(i,n,1.4,.08,.65,-4.3,.74,20.3,t.steelDark);for(let a=0;a<8;a++)Mt(i,n,.03,.03,.58,-4.92+a*.175,.79,20.3,t.chrome,10,Math.PI/2);O(i,n,.05,.72,.55,-4.9,.36,20.3,t.steelDark),O(i,n,.05,.72,.55,-3.7,.36,20.3,t.steelDark),O(i,n,1,.82,.85,-3,.41,20.35,t.stainless),O(i,n,.35,1.15,.42,-3,1.38,20.1,t.steelLight),Mt(i,n,.32,.1,.52,-3,1.85,20.35,t.stainless,18),Mt(i,n,.025,.02,.25,-3,1.18,20.42,t.chrome,10),Mt(i,n,.15,.13,.34,-3,.99,20.42,t.whiteGloss,14),O(i,n,2.6,.05,.9,-5.8,.86,26.1,t.stainless),[[-7,25.7],[-4.6,25.7],[-7,26.5],[-4.6,26.5]].forEach(([a,o])=>{O(i,n,.05,.84,.05,a,.42,o,t.steelDark)}),O(i,n,.65,.42,.55,-6.4,1.09,26.1,t.cardboard),O(i,n,.85,.07,.85,-2.8,.035,25.9,t.steelDark),Mt(i,n,.025,.025,1.05,-2.8,.56,26.32,t.chrome,10);const s=$a(i,"ВЕСЫ","25.0 кг","ТАРА: 1.2 кг","#38bdf8"),r=i.makeMat({map:s,emissive:988970,emissiveMap:s,emissiveIntensity:.7});O(i,n,.28,.16,.06,-2.8,1.12,26.32,r),O(i,n,1.1,.1,1,-1.4,.05,25.8,t.wood),[-1.65,-1.15].forEach(a=>{[-.22,.22].forEach(o=>{Mt(i,n,.15,.13,.34,a,.27,25.8+o,t.whiteGloss,12),Mt(i,n,.15,.13,.34,a,.62,25.8+o,t.blueIndustrial,12)})}),e.add(n),pe(i,-5,20.32,4.9,.95,"prop:packaging-north-line"),pe(i,-5.8,26.1,2.65,.95,"prop:packaging-south-table"),pe(i,-1.4,25.8,1.15,1.05,"prop:packaging-pallet")}function g_(i,t,e){const n=new re;O(i,n,3.4,.04,.55,16,.35,19.85,t.steelLight),O(i,n,3.4,.04,.55,16,1.05,19.85,t.steelLight),O(i,n,3.4,.04,.55,16,1.75,19.85,t.steelLight),[14.35,16,17.65].forEach(o=>{O(i,n,.05,2.1,.55,o,1.05,19.85,t.steelDark)}),[t.redSafety,t.yellowSafety,t.blueIndustrial,t.tealIndustrial,t.orangeSafety].forEach((o,l)=>{Mt(i,n,.14,.12,.32,14.7+l*.62,.53,19.85,o,12),O(i,n,.42,.34,.4,14.7+l*.62,1.24,19.85,l%2===0?t.cardboard:t.whiteGloss)}),O(i,n,2.5,.05,.72,16.35,.86,27.45,t.whiteGloss),[15.15,17.55].forEach(o=>{O(i,n,.05,.84,.68,o,.42,27.45,t.steelDark)}),O(i,n,.24,.04,.24,15.65,.9,27.45,t.steelDark),Mt(i,n,.015,.015,.45,15.65,1.12,27.45,t.chrome,10),O(i,n,.16,.14,.16,15.65,1.28,27.4,t.blueIndustrial),O(i,n,.28,.06,.26,16.25,.91,27.45,t.stainless),[0,1,2].forEach(o=>{Mt(i,n,.05,.05,.14,16.72+o*.15,.95,27.45,t.glass,12)}),O(i,n,.5,.42,.42,17.28,1.09,27.45,t.steelLight),O(i,n,1.4,.05,.65,16.8,.74,29.45,t.wood),O(i,n,.05,.72,.6,16.15,.36,29.45,t.steelDark),O(i,n,.05,.72,.6,17.45,.36,29.45,t.steelDark);const r=Mh(i,"otk"),a=i.makeMat({map:r,emissive:988970,emissiveMap:r,emissiveIntensity:.75});O(i,n,.54,.34,.03,16.8,1.04,29.58,t.rubberBlack),O(i,n,.5,.3,.015,16.8,1.04,29.56,a),Mt(i,n,.18,.18,.05,16.8,.48,28.88,t.rubberBlack,14),Mt(i,n,.025,.025,.46,16.8,.23,28.88,t.chrome,10),O(i,n,1,.1,1.6,17.25,.05,24.5,t.wood),Mt(i,n,.26,.26,.82,17.25,.51,24.1,t.blueIndustrial,16),Mt(i,n,.26,.26,.82,17.25,.51,24.9,t.stainless,16),e.add(n),pe(i,16,19.85,3.45,.6,"prop:consumables-rack"),pe(i,16.35,27.45,2.55,.75,"prop:otk-bench"),pe(i,16.8,29.45,1.45,.7,"prop:otk-desk"),pe(i,17.25,24.5,1.05,1.65,"prop:mixing-drums")}function __(i,t,e){const n=new re;n.position.set(-10.6,0,21.78),O(i,n,1.1,.85,.78,.25,.52,0,t.yellowSafety),O(i,n,.45,.35,.76,.55,1.05,0,t.steelDark),O(i,n,.9,.05,.72,.2,1.95,0,t.steelDark),[[-.2,-.32],[.6,-.32],[-.2,.32],[.6,.32]].forEach(([s,r])=>{O(i,n,.04,1.05,.04,s,1.44,r,t.steelDark)}),O(i,n,.1,2.35,.08,-.35,1.2,-.26,t.steelDark),O(i,n,.1,2.35,.08,-.35,1.2,.26,t.steelDark),O(i,n,.95,.04,.1,-.82,.12,-.22,t.steelLight),O(i,n,.95,.04,.1,-.82,.12,.22,t.steelLight),[[-.22,-.36],[.62,-.36],[-.22,.36],[.62,.36]].forEach(([s,r])=>{Mt(i,n,.18,.18,.12,s,.18,r,t.rubberBlack,14,Math.PI/2)}),e.add(n),pe(i,-10.75,21.78,1.9,.85,"prop:electric-stacker")}function v_(){const i=qg(),t=jg(i),e=new re;e.name="workshop-equipment";const n=[],s=new Map,r=new Map,a=m=>{switch(m.id){case"eq-paint-oven-left":case"eq-paint-oven-right":return Jg(i,t,m);case"eq-paint-booth":return Qg(i,t,m);case"eq-hvac-north":return dc(i,t,m,!0);case"eq-hvac-south":return dc(i,t,m,!1);case"eq-receiving-bay":return t_(i,t,m);case"eq-sandblast-booth":return e_(i,t,m);case"eq-phosphating-line":return n_(i,t,m);case"eq-electrical-panel":return i_(i,t,m);case"eq-sink":return s_(i,t,m);case"eq-planetary-mixer":return r_(i,t,m);case"eq-dissolver-jacketed":return o_(i,t,m);case"eq-dissolver-80l":return fc(i,t,m,.42,.72,12,3718648);case"eq-dissolver-40l":return fc(i,t,m,.34,.58,14,16096779);case"eq-dryer":return a_(i,t,m);case"eq-air-receiver":return l_(i,t,m);case"eq-compressor":return c_(i,t,m);case"eq-rack-north":return pc(i,t,m,"finished");case"eq-rack-south":return pc(i,t,m,"raw");case"eq-septic":return h_(i,t,m);default:{const f=new re;return O(i,f,m.size.w,m.size.h,m.size.d,0,m.size.h/2,0,t.steelLight),pe(i,m.position.x,m.position.z,m.size.w,m.size.d,m.id),f}}};for(const m of Ka){const f=a(m);f.name=m.id,f.position.set(m.position.x,m.position.y,m.position.z),m.rotationY&&(f.rotation.y=m.rotationY);const w=[],y=new Map;f.traverse(v=>{v instanceof Xt&&(v.userData.equipmentId=m.id,n.push(v),s.set(v,m),w.push(v),v.material instanceof be&&y.set(v,{color:v.material.emissive.getHex(),intensity:v.material.emissiveIntensity}))}),r.set(m.id,{meshes:w,originalEmissives:y}),e.add(f)}const o=new re;o.name="workshop-room-props",u_(i,t,o),d_(i,t,o),f_(i,t,o),p_(i,t,o),m_(i,t,o),g_(i,t,o),__(i,t,o),e.add(o);let l=null;const c=new Set,u=m=>{if(c.has(m))return;const f=r.get(m);if(f){for(const w of f.meshes)if(w.material instanceof be){const y=i.trackMat(w.material.clone());w.material=y}c.add(m)}},h=m=>{if(!m)return;const f=r.get(m);if(f)for(const w of f.meshes){const y=f.originalEmissives.get(w);y&&w.material instanceof be&&(w.material.emissive.setHex(y.color),w.material.emissiveIntensity=y.intensity)}},d=(m,f)=>{if(!m)return;const w=r.get(m);if(w){u(m);for(const y of w.meshes)if(y.material instanceof be){const v=w.originalEmissives.get(y);v&&v.intensity>.5?(y.material.emissive.setHex(v.color),y.material.emissiveIntensity=v.intensity):(y.material.emissive.setHex(3718648),y.material.emissiveIntensity=f)}}},p=m=>{l!==m&&(h(l),l=m,d(l,.35))},g=(m,f)=>{for(const w of i.rotors)w.object.rotation[w.axis]+=m*w.speed;if(l){const w=.25+.16*Math.sin(f*4.5);d(l,w)}},_=()=>{for(const m of i.geometries)m.dispose();for(const m of i.materials)m.dispose();for(const m of i.textures)m.dispose()};return{group:e,colliders:i.colliders,interactiveMeshes:n,equipmentByMesh:s,setHighlighted:p,update:g,dispose:_}}const mc={type:"change"},Ja={type:"start"},Sh={type:"end"},Sr=new Wr,gc=new ti,x_=Math.cos(70*Ke.DEG2RAD),Oe=new A,rn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oo=1e-6;class y_ extends Wd{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ss.ROTATE,MIDDLE:ss.DOLLY,RIGHT:ss.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new wi,this._lastTargetPosition=new A,this._quat=new wi().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ol,this._sphericalDelta=new Ol,this._scale=1,this._panOffset=new A,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new A,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=S_.bind(this),this._onPointerDown=M_.bind(this),this._onPointerUp=E_.bind(this),this._onContextMenu=P_.bind(this),this._onMouseWheel=T_.bind(this),this._onKeyDown=A_.bind(this),this._onTouchStart=R_.bind(this),this._onTouchMove=C_.bind(this),this._onMouseDown=w_.bind(this),this._onMouseMove=b_.bind(this),this._interceptControlDown=D_.bind(this),this._interceptControlUp=L_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mc),this.update(),this.state=Re.NONE}update(t=null){const e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Oe.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Sr.origin.copy(this.object.position),Sr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sr.direction))<x_?this.object.lookAt(this.target):(gc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sr.intersectPlane(gc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Oo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oo||this._lastTargetPosition.distanceToSquared(this.target)>Oo?(this.dispatchEvent(mc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Oe.copy(s).sub(this.target);let r=Oe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function M_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function S_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function E_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sh),this.state=Re.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function w_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case ss.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case ss.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Ja)}function b_(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function T_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(Ja),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sh))}function A_(i){this.enabled!==!1&&this._handleKeyDown(i)}function R_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Ja)}function C_(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function P_(i){this.enabled!==!1&&i.preventDefault()}function D_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function L_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const gi=.28,kn=1.68,I_=3.6,U_=1.75,z_=.08,Er=.0032,_c=.0022,Ki=-Math.PI*.44,$i=Math.PI*.44,Cs=65,Pa=36,wr=new A(-14,24,42),br=new A(2,.5,16),ji=new A(0,0,16.5);function xe(i,t,e){return i<t?t:i>e?e:i}function N_(i,t){let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function vc(i){const t=1-xe(i,0,1);return 1-t*t*t}function Bo(i){const t=Math.tan(Ke.degToRad(Pa*.5)),e=19.5/t,n=20.5/(Math.max(i,.35)*t);return xe(Math.max(e,n),42,145)}function Ji(i,t,e){const n=t*t;for(let s=0;s<2;s++)for(let r=0;r<e.length;r++){const a=e[r];if(i.x+t<=a.minX||i.x-t>=a.maxX||i.z+t<=a.minZ||i.z-t>=a.maxZ)continue;const o=xe(i.x,a.minX,a.maxX),l=xe(i.z,a.minZ,a.maxZ),c=i.x-o,u=i.z-l,h=c*c+u*u;if(!(h>=n))if(h>1e-8){const d=Math.sqrt(h),p=t-d;i.x+=c/d*p,i.z+=u/d*p}else{const d=Math.abs(i.x-a.minX),p=Math.abs(a.maxX-i.x),g=Math.abs(i.z-a.minZ),_=Math.abs(a.maxZ-i.z),m=Math.min(d,p,g,_);m===d?i.x=a.minX-t:m===p?i.x=a.maxX+t:m===g?i.z=a.minZ-t:i.z=a.maxZ+t}}}function F_(i,t,e,n){if(i<Ut.x1+.5||i>Ut.x2-.5||t<Ut.z1+.5||t>Ut.z2-.5)return!1;const s=e*e;for(let r=0;r<n.length;r++){const a=n[r],o=xe(i,a.minX,a.maxX),l=xe(t,a.minZ,a.maxZ),c=i-o,u=t-l;if(c*c+u*u<s)return!1}return!0}function O_(i,t,e){let n="orbit",s=e,r=1;const a=Ns("paint"),o={x:(a==null?void 0:a.spawnPoint.x)??7.25,y:kn,z:(a==null?void 0:a.spawnPoint.z)??5.2,yaw:(a==null?void 0:a.spawnPoint.yaw)??0,pitch:0};i.rotation.order="YXZ",i.up.set(0,1,0);const l=new y_(i,t);l.enableDamping=!0,l.dampingFactor=.08,l.rotateSpeed=.75,l.panSpeed=.85,l.zoomSpeed=1.05;const c={active:!1,elapsed:0,duration:.45,kind:"orbit",fromPos:new A,toPos:new A,fromYaw:0,toYaw:0,fromPitch:0,toPitch:0,fromTarget:new A,toTarget:new A},u=new Set;let h=0,d=0,p=!1,g=null,_=0,m=0;function f(){i.position.set(o.x,o.y,o.z),i.rotation.order="YXZ",i.rotation.set(o.pitch,o.yaw,0,"YXZ")}function w(){if(c.active&&(c.active=!1,c.kind==="walk")){const st={x:i.position.x,z:i.position.z};Ji(st,gi,s),o.x=xe(st.x,Ut.x1+.5,Ut.x2-.5),o.z=xe(st.z,Ut.z1+.5,Ut.z2-.5),o.y=kn,o.yaw=i.rotation.y,o.pitch=xe(i.rotation.x,Ki,$i)}}function y(st){st==="orbit"?(l.enabled=!0,l.enableRotate=!0,l.enablePan=!0,l.enableZoom=!0,l.screenSpacePanning=!1,l.minPolarAngle=.08,l.maxPolarAngle=Math.PI*.47,l.minAzimuthAngle=-1/0,l.maxAzimuthAngle=1/0,l.minDistance=3,l.maxDistance=95):st==="plan"?(l.enabled=!0,l.enableRotate=!1,l.enablePan=!0,l.enableZoom=!0,l.screenSpacePanning=!0,l.minPolarAngle=.001,l.maxPolarAngle=.001,l.minAzimuthAngle=0,l.maxAzimuthAngle=0,l.minDistance=8,l.maxDistance=160):l.enabled=!1}function v(st,z){const K=l.enableDamping;l.enableDamping=!1,i.position.copy(st),l.target.copy(z),l.update(),l.enableDamping=K}function U(st,z,K,ct=0,ut=.42){const B={x:st,z};Ji(B,gi,s),B.x=xe(B.x,Ut.x1+.5,Ut.x2-.5),B.z=xe(B.z,Ut.z1+.5,Ut.z2-.5),c.active=!0,c.elapsed=0,c.duration=ut,c.kind="walk",c.fromPos.copy(i.position),c.toPos.set(B.x,kn,B.z),c.fromYaw=o.yaw,c.toYaw=K,c.fromPitch=o.pitch,c.toPitch=xe(ct,Ki,$i),o.x=B.x,o.y=kn,o.z=B.z,o.yaw=K,o.pitch=c.toPitch}function R(st,z,K=.52){c.active=!0,c.elapsed=0,c.duration=K,c.kind="orbit",c.fromPos.copy(i.position),c.toPos.copy(st),c.fromTarget.copy(l.target),c.toTarget.copy(z)}y("orbit"),i.fov=Cs,i.updateProjectionMatrix(),v(wr,br);function P(st){var z;if(st===n){if(st==="orbit")R(wr,br,.5);else if(st==="plan"){const K=Bo(i.aspect);R(new A(ji.x,K,ji.z+K*.001),ji,.5)}return}if(c.active=!1,p=!1,g=null,n==="walk"&&document.pointerLockElement===t&&((z=document.exitPointerLock)==null||z.call(document)),n=st,st==="walk"){y("walk"),i.fov!==Cs&&(i.fov=Cs,i.updateProjectionMatrix());const K={x:o.x,z:o.z};Ji(K,gi,s),o.x=K.x,o.y=kn,o.z=K.z,f()}else if(st==="orbit")i.fov!==Cs&&(i.fov=Cs,i.updateProjectionMatrix()),y("orbit"),v(wr,br);else{i.fov!==Pa&&(i.fov=Pa,i.updateProjectionMatrix()),y("plan");const K=Bo(i.aspect);v(new A(ji.x,K,ji.z+K*.001),ji)}}function I(st){const z=Ns(st);if(z)if(o.x=z.spawnPoint.x,o.y=kn,o.z=z.spawnPoint.z,o.yaw=z.spawnPoint.yaw,o.pitch=0,n==="walk")U(z.spawnPoint.x,z.spawnPoint.z,z.spawnPoint.yaw,0);else if(n==="orbit")if(z.id==="exterior")R(wr,br);else{const K=new A(z.orbitTarget.x,z.orbitTarget.y,z.orbitTarget.z),ct=Math.max(z.bounds.x2-z.bounds.x1,z.bounds.z2-z.bounds.z1),ut=xe(ct*.75,5.5,13),B=new A(K.x-ut*.55,K.y+ut*.85,K.z+ut*.85);R(B,K)}else{const K=new A(z.orbitTarget.x,0,z.orbitTarget.z),ct=z.id==="exterior"?Bo(i.aspect):xe(Math.max(z.bounds.x2-z.bounds.x1,z.bounds.z2-z.bounds.z1)*2.2,16,46);R(new A(K.x,ct,K.z+ct*.001),K)}}function E(st,z,K){const ct={x:xe(st,Ut.x1+.5,Ut.x2-.5),z:xe(z,Ut.z1+.5,Ut.z2-.5)};Ji(ct,gi,s);const ut=K!==void 0?K:o.yaw;if(o.x=ct.x,o.y=kn,o.z=ct.z,o.yaw=ut,o.pitch=0,n==="walk")U(ct.x,ct.z,ut,0,.35);else if(n==="orbit"){const B=i.position.clone().sub(l.target),lt=new A(ct.x,1,ct.z);B.length()<4&&B.set(-6,8,9),R(lt.clone().add(B),lt,.45)}else{const B=Math.max(i.position.y,14),lt=new A(ct.x,0,ct.z);R(new A(ct.x,B,ct.z+B*.001),lt,.4)}}function M(st){const z=st.position.x,K=st.position.y+st.size.h*.5,ct=st.position.z,ut=Math.max(st.size.w,st.size.d,st.size.h);if(n==="walk"){const B=Math.max(st.size.w,st.size.d)*.5+1.85,lt=Ns(st.roomId),ht=[],Gt=lt?lt.spawnPoint.x:o.x,$=lt?lt.spawnPoint.z:o.z,dt=Gt-z,T=$-ct,Dt=Math.hypot(dt,T);Dt>.1&&ht.push({x:z+dt/Dt*B,z:ct+T/Dt*B}),ht.push({x:z,z:ct+B},{x:z,z:ct-B},{x:z-B,z:ct},{x:z+B,z:ct});let rt=lt?{x:lt.spawnPoint.x,z:lt.spawnPoint.z}:{x:o.x,z:o.z};for(const x of ht)if(F_(x.x,x.z,gi+.06,s)){rt=x;break}const Ct=z-rt.x,vt=ct-rt.z,Vt=Math.max(Math.hypot(Ct,vt),.1),Rt=Math.atan2(-Ct,-vt),b=xe(Math.atan2(K-kn,Vt),Ki,$i);U(rt.x,rt.z,Rt,b,.5)}else if(n==="orbit"){const B=new A(z,K,ct),lt=xe(ut*1.9+2.5,4.5,16),ht=new A(z-lt*.55,K+lt*.65,ct+lt*.78);R(ht,B,.55)}else{const B=new A(z,0,ct),lt=xe(ut*4+8,14,48);R(new A(z,lt,ct+lt*.001),B,.45)}}const C=()=>{n!=="walk"&&(c.active=!1)};l.addEventListener("start",C);const k=st=>{const z=document.activeElement;z&&(z.tagName==="INPUT"||z.tagName==="TEXTAREA"||z.tagName==="SELECT")||u.add(st.code)},N=st=>{u.delete(st.code)},Z=()=>{u.clear(),h=0,d=0,p=!1,g=null},Y=st=>{n==="walk"&&document.pointerLockElement!==t&&(st.button!==0&&st.pointerType==="mouse"||(w(),p=!0,g=st.pointerId,_=st.clientX,m=st.clientY))},q=st=>{if(n!=="walk"||document.pointerLockElement===t||!p||st.pointerId!==g)return;const z=st.clientX-_,K=st.clientY-m;_=st.clientX,m=st.clientY,o.yaw-=z*Er,o.pitch=xe(o.pitch-K*Er,Ki,$i),f()},Q=st=>{st.pointerId===g&&(p=!1,g=null)},W=st=>{n==="walk"&&document.pointerLockElement===t&&(w(),o.yaw-=st.movementX*_c,o.pitch=xe(o.pitch-st.movementY*_c,Ki,$i),f())},xt=()=>{var st,z;n==="walk"&&(document.pointerLockElement===t?(st=document.exitPointerLock)==null||st.call(document):(z=t.requestPointerLock)==null||z.call(t))};window.addEventListener("keydown",k),window.addEventListener("keyup",N),window.addEventListener("blur",Z),t.addEventListener("pointerdown",Y),window.addEventListener("pointermove",q),window.addEventListener("pointerup",Q),window.addEventListener("pointercancel",Q),document.addEventListener("mousemove",W),t.addEventListener("dblclick",xt);function it(st){if(c.active&&c.kind==="walk")if(u.has("KeyW")||u.has("ArrowUp")||u.has("KeyS")||u.has("ArrowDown")||u.has("KeyA")||u.has("ArrowLeft")||u.has("KeyD")||u.has("ArrowRight")||Math.abs(h)>.05||Math.abs(d)>.05)w();else{c.elapsed+=st;const B=vc(c.elapsed/c.duration),lt=Ke.lerp(c.fromPos.x,c.toPos.x,B),ht=Ke.lerp(c.fromPos.y,c.toPos.y,B),Gt=Ke.lerp(c.fromPos.z,c.toPos.z,B),$=c.fromYaw+N_(c.fromYaw,c.toYaw)*B,dt=Ke.lerp(c.fromPitch,c.toPitch,B);i.position.set(lt,ht,Gt),i.rotation.set(dt,$,0,"YXZ"),c.elapsed>=c.duration&&(c.active=!1,f());return}let z=0,K=0;(u.has("KeyW")||u.has("ArrowUp"))&&(z+=1),(u.has("KeyS")||u.has("ArrowDown"))&&(z-=1),(u.has("KeyD")||u.has("ArrowRight"))&&(K+=1),(u.has("KeyA")||u.has("ArrowLeft"))&&(K-=1),z+=d,K+=h;const ct=Math.hypot(z,K);if(ct>1e-4){ct>1&&(z/=ct,K/=ct);const ut=u.has("ShiftLeft")||u.has("ShiftRight"),B=I_*r*(ut?U_:1),lt=Math.sin(o.yaw),ht=Math.cos(o.yaw),Gt=(-lt*z+ht*K)*B,$=(-ht*z-lt*K)*B,dt=Gt*st,T=$*st,Dt=Math.hypot(dt,T),rt=Math.max(1,Math.ceil(Dt/z_)),Ct=dt/rt,vt=T/rt,Vt={x:o.x,z:o.z};for(let Rt=0;Rt<rt;Rt++)Vt.x+=Ct,Ji(Vt,gi,s),Vt.z+=vt,Ji(Vt,gi,s),Vt.x=xe(Vt.x,Ut.x1+.5,Ut.x2-.5),Vt.z=xe(Vt.z,Ut.z1+.5,Ut.z2-.5);o.x=Vt.x,o.y=kn,o.z=Vt.z}f()}function yt(st){if(c.active&&c.kind==="orbit"){c.elapsed+=st;const z=vc(c.elapsed/c.duration),K=new A().lerpVectors(c.fromPos,c.toPos,z),ct=new A().lerpVectors(c.fromTarget,c.toTarget,z);v(K,ct),c.elapsed>=c.duration&&(c.active=!1);return}l.update(),l.target.x=xe(l.target.x,Ut.x1,Ut.x2),l.target.z=xe(l.target.z,Ut.z1,Ut.z2),l.target.y=xe(l.target.y,0,8)}return{get mode(){return n},setMode:P,teleportToRoom:I,teleportToPoint:E,focusEquipment:M,getPlayerPosition(){return{x:o.x,y:o.y,z:o.z,yaw:o.yaw,pitch:o.pitch}},setSpeedMultiplier(st){r=xe(st,.25,4)},setColliderList(st){s=st},isPointerLocked(){return document.pointerLockElement===t},requestWalkLock(){var st;n!=="walk"&&P("walk"),(st=t.requestPointerLock)==null||st.call(t)},applyMobileInput(st,z,K,ct){h=xe(st,-1,1),d=xe(z,-1,1),n==="walk"&&(K!==0||ct!==0)&&(w(),o.yaw-=K*Er,o.pitch=xe(o.pitch-ct*Er,Ki,$i),f())},update(st){const z=xe(st,0,.1);n==="walk"?it(z):yt(z)},dispose(){window.removeEventListener("keydown",k),window.removeEventListener("keyup",N),window.removeEventListener("blur",Z),t.removeEventListener("pointerdown",Y),window.removeEventListener("pointermove",q),window.removeEventListener("pointerup",Q),window.removeEventListener("pointercancel",Q),document.removeEventListener("mousemove",W),t.removeEventListener("dblclick",xt),l.removeEventListener("start",C),l.dispose()}}}const B_={oven:"Термооборудование",hvac:"Вентиляция",mixer:"Смешивание",dissolver:"Диссольвер",compressor:"Пневмосистема",surface_prep:"Подготовка поверхности",racking:"Складская система",plumbing:"Водоснабжение",electrical:"Электроснабжение",utility:"Технологическая зона"},xc=[.6,1,1.6,2.2];function Qi(i){return Number.isInteger(i)?String(i):i.toFixed(2).replace(/0$/,"")}function Tr(i){return Number.isInteger(i)?String(i):i.toFixed(1).replace(".",",")}function k_(i){var t;return(t=navigator.clipboard)!=null&&t.writeText?navigator.clipboard.writeText(i).then(()=>!0).catch(()=>yc(i)):Promise.resolve(yc(i))}function yc(i){try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.left="-9999px",document.body.appendChild(t),t.select();const e=document.execCommand("copy");return t.remove(),e}catch{return!1}}function H_(i,t={}){var wt;const e=document.createElement("div");e.className="hud-root";let n={mode:"orbit",playerPos:{x:7.25,z:5.2,yaw:0}},s=!0,r=!0,a=!1,o=!1,l=1,c=window.innerWidth<=768,u=null,h=null,d=null,p,g=null,_=null,m=null,f="",w=null;const y=document.createElement("header");y.className="hud-topbar";const v=document.createElement("div");v.className="hud-brand-group";const U=document.createElement("button");U.type="button",U.className="hud-icon-btn hud-sidebar-mobile-btn",U.title="Список помещений",U.innerHTML="☰";const R=document.createElement("div");R.className="hud-title-badge",R.innerHTML='<span class="hud-title-dot"></span><span>3D-модель цеха</span>';const P=document.createElement("div");P.className="hud-power-badge",P.textContent=`${gh} кВт макс. · ${_h} кВт с коэфф.`,v.append(U,R,P);const I=document.createElement("div");I.className="hud-mode-group",I.setAttribute("role","tablist"),I.setAttribute("aria-label","Режим камеры");const E=[{mode:"walk",label:"Прогулка"},{mode:"orbit",label:"Обзор 3D"},{mode:"plan",label:"План 2D"}],M=new Map;for(const D of E){const gt=document.createElement("button");gt.type="button",gt.className="hud-seg-btn",gt.textContent=D.label,gt.dataset.mode=D.mode,gt.addEventListener("click",()=>{var Tt;(Tt=t.onModeChange)==null||Tt.call(t,D.mode)}),M.set(D.mode,gt),I.appendChild(gt)}const C=document.createElement("div");C.className="hud-actions-group";const k=(D,gt)=>{const Tt=document.createElement("button");return Tt.type="button",Tt.className="hud-chip-btn",Tt.textContent=D,Tt.classList.toggle("is-active",gt),Tt.setAttribute("aria-pressed",String(gt)),Tt},N=k("Крыша",s);N.addEventListener("click",()=>{var D;s=!s,N.classList.toggle("is-active",s),N.setAttribute("aria-pressed",String(s)),(D=t.onRoofToggle)==null||D.call(t,s)});const Z=k("Подписи",r);Z.addEventListener("click",()=>{var D;r=!r,Z.classList.toggle("is-active",r),Z.setAttribute("aria-pressed",String(r)),(D=t.onLabelsToggle)==null||D.call(t,r)});const Y=k("Размеры",a);Y.addEventListener("click",()=>{var D;a=!a,Y.classList.toggle("is-active",a),Y.setAttribute("aria-pressed",String(a)),(D=t.onDimensionsToggle)==null||D.call(t,a)});const q=k("Линейка",o);q.addEventListener("click",()=>{var D;o=!o,q.classList.toggle("is-active",o),q.setAttribute("aria-pressed",String(o)),(D=t.onMeasureToggle)==null||D.call(t,o)});const Q=document.createElement("button");Q.type="button",Q.className="hud-chip-btn hud-speed-btn",Q.title="Скорость ходьбы",Q.textContent="1×",Q.addEventListener("click",()=>{var gt;l=(l+1)%xc.length;const D=xc[l];Q.textContent=`${D}×`,(gt=t.onSpeedChange)==null||gt.call(t,D)});const W=document.createElement("button");W.type="button",W.className="hud-chip-btn",W.textContent="Сброс",W.title="Сбросить вид",W.addEventListener("click",()=>{var D;t.onResetView?t.onResetView():(D=t.onModeChange)==null||D.call(t,"orbit")});const xt=document.createElement("button");xt.type="button",xt.className="hud-chip-btn hud-share-btn",xt.textContent="Поделиться",xt.addEventListener("click",()=>{var Bt;const D=(Bt=t.onShareLink)==null?void 0:Bt.call(t),gt=n.playerPos,Tt=`#mode=${n.mode}&x=${gt.x.toFixed(2)}&z=${gt.z.toFixed(2)}&yaw=${gt.yaw.toFixed(3)}`,Pt=window.location.href.split("#")[0],zt=typeof D=="string"&&D.length>0?D:`${Pt}${Tt}`;try{window.history.replaceState(null,"",Tt)}catch{}k_(zt).then(()=>{ce("Ссылка скопирована — можно отправить коллеге!")})}),C.append(N,Z,Y,q,Q,W,xt),y.append(v,I,C);const it=document.createElement("div");it.className="hud-room-banner";const yt=document.createElement("span");yt.className="hud-room-banner-name";const Ht=document.createElement("span");Ht.className="hud-room-banner-meta";const st=document.createElement("button");st.type="button",st.className="hud-walklock-btn",st.textContent="Захват мыши",st.title="Двойной клик по сцене или нажмите для захвата курсора",st.hidden=!0,st.addEventListener("click",()=>{var D;(D=t.onWalkLockRequest)==null||D.call(t)}),it.append(yt,Ht,st);const z=oi.filter(D=>D.id!=="exterior"),K=oi.find(D=>D.id==="exterior"),ct=document.createElement("aside");ct.className="hud-sidebar",c&&ct.classList.add("is-collapsed");const ut=document.createElement("div");ut.className="hud-sidebar-header";const B=document.createElement("span");B.className="hud-sidebar-title",B.textContent=`Помещения (${z.length})`;const lt=document.createElement("button");lt.type="button",lt.className="hud-icon-btn",lt.title="Свернуть панель",lt.textContent=c?"▶":"◀",ut.append(B,lt);const ht=document.createElement("div");ht.className="hud-room-list";const Gt=new Map,$=D=>{const gt=document.createElement("button");gt.type="button",gt.className="hud-room-item",gt.dataset.roomId=D.id;const Tt=document.createElement("span");Tt.className="hud-room-dot",Tt.style.backgroundColor=D.color??"#64748b";const Pt=document.createElement("span");Pt.className="hud-room-text";const zt=document.createElement("span");zt.className="hud-room-name",zt.textContent=D.name;const Bt=document.createElement("span");Bt.className="hud-room-meta";const Wt=D.id==="exterior"?"Территория":`${Qi(D.areaM2)} м²`;if(Bt.textContent=Wt,Pt.append(zt,Bt),gt.append(Tt,Pt),D.powerKw>0){const te=document.createElement("span");te.className="hud-room-kw",te.textContent=`${Tr(D.powerKw)} кВт`,gt.appendChild(te)}return gt.addEventListener("click",()=>{var te;(te=t.onRoomSelect)==null||te.call(t,D.id),window.innerWidth<=768&&!c&&T(!0)}),Gt.set(D.id,gt),gt};for(const D of z)ht.appendChild($(D));if(K){const D=document.createElement("div");D.className="hud-sidebar-divider",ht.appendChild(D),ht.appendChild($(K))}ct.append(ut,ht);const dt=document.createElement("button");dt.type="button",dt.className="hud-sidebar-expand-tab",dt.textContent="Помещения ▶",dt.hidden=!c;function T(D){c=D,ct.classList.toggle("is-collapsed",D),lt.textContent=D?"▶":"◀",dt.hidden=!D}lt.addEventListener("click",()=>{T(!c)}),U.addEventListener("click",()=>{T(!c)}),dt.addEventListener("click",()=>{T(!1)});const Dt=document.createElement("section");Dt.className="hud-inspector",Dt.hidden=!0,Dt.setAttribute("aria-label","Характеристики оборудования");const rt=document.createElement("div");rt.className="hud-inspector-head";const Ct=document.createElement("span");Ct.className="hud-inspector-category";const vt=document.createElement("button");vt.type="button",vt.className="hud-icon-btn hud-inspector-close",vt.textContent="×",vt.title="Закрыть карточку",rt.append(Ct,vt);const Vt=document.createElement("h3");Vt.className="hud-inspector-title";const Rt=document.createElement("div");Rt.className="hud-inspector-badges";const b=document.createElement("span");b.className="hud-inspector-badge is-power";const x=document.createElement("span");x.className="hud-inspector-badge",Rt.append(b,x);const X=document.createElement("div");X.className="hud-inspector-size";const nt=document.createElement("p");nt.className="hud-inspector-desc";const mt=document.createElement("div");mt.className="hud-inspector-footer";const et=document.createElement("button");et.type="button",et.className="hud-primary-btn",et.textContent="Подлететь",mt.appendChild(et),Dt.append(rt,Vt,Rt,X,nt,mt);function Yt(D){if(u=D,!D){Dt.hidden=!0;return}Ct.textContent=B_[D.category]??"Оборудование",Vt.textContent=D.name,D.powerKw>0?(b.textContent=`⚡ ${Tr(D.powerKw)} кВт`,b.classList.add("is-power")):(b.textContent="Без силовой нагрузки",b.classList.remove("is-power"));const gt=Ns(D.roomId);x.textContent=gt?gt.name:D.roomId,X.textContent=`Габариты: ${Qi(D.size.w)} × ${Qi(D.size.d)} × ${Qi(D.size.h)} м`,nt.textContent=D.description,Dt.hidden=!1}vt.addEventListener("click",()=>{var D;Yt(null),(D=t.onCloseEquipment)==null||D.call(t)}),et.addEventListener("click",()=>{var D;u&&((D=t.onEquipmentFocus)==null||D.call(t,u))});const At=document.createElement("div");At.className="hud-hover-tooltip",At.hidden=!0;const Lt=document.createElement("div");Lt.className="hud-toast",Lt.hidden=!0;function ce(D){Lt.textContent=D,Lt.hidden=!1,Lt.classList.add("is-visible"),w!==null&&window.clearTimeout(w),w=window.setTimeout(()=>{Lt.classList.remove("is-visible"),w=window.setTimeout(()=>{Lt.hidden=!0},220)},2800)}const St=document.createElement("div");St.className="hud-hint-wrap";const Ft=document.createElement("div");Ft.className="hud-hint";const Jt=document.createElement("span");Jt.className="hud-hint-text",Jt.textContent="WASD / Стрелки — ходьба · Зажмите мышь — осмотр · Клик по станку — характеристики · Колесо — зум";const Qt=document.createElement("button");Qt.type="button",Qt.className="hud-icon-btn hud-hint-close",Qt.textContent="×",Qt.title="Скрыть подсказку",Ft.append(Jt,Qt);const It=document.createElement("button");It.type="button",It.className="hud-hint-restore",It.textContent="?",It.title="Показать подсказку управления",It.hidden=!0,Qt.addEventListener("click",()=>{Ft.hidden=!0,It.hidden=!1}),It.addEventListener("click",()=>{Ft.hidden=!1,It.hidden=!0}),St.append(Ft,It);const jt=((wt=window.matchMedia)==null?void 0:wt.call(window,"(pointer: coarse)").matches)||"ontouchstart"in window,$t=document.createElement("div");$t.className="hud-joystick",$t.hidden=!0;const de=document.createElement("div");de.className="hud-joystick-knob",$t.appendChild(de);let F=null;const _t=38,tt=(D,gt)=>{var we;const Tt=$t.getBoundingClientRect(),Pt=Tt.left+Tt.width*.5,zt=Tt.top+Tt.height*.5;let Bt=D-Pt,Wt=gt-zt;const te=Math.hypot(Bt,Wt);te>_t&&(Bt=Bt/te*_t,Wt=Wt/te*_t),de.style.transform=`translate(${Bt}px, ${Wt}px)`;const se=Bt/_t,ve=-Wt/_t;(we=t.onMobileInput)==null||we.call(t,se,ve,0,0)},ft=()=>{var D;F=null,de.style.transform="translate(0px, 0px)",(D=t.onMobileInput)==null||D.call(t,0,0,0,0)},Ot=D=>{var gt;D.stopPropagation(),F=D.pointerId,(gt=$t.setPointerCapture)==null||gt.call($t,D.pointerId),tt(D.clientX,D.clientY)},L=D=>{D.pointerId===F&&(D.stopPropagation(),tt(D.clientX,D.clientY))},ot=D=>{D.pointerId===F&&(D.stopPropagation(),ft())};$t.addEventListener("pointerdown",Ot),$t.addEventListener("pointermove",L),$t.addEventListener("pointerup",ot),$t.addEventListener("pointercancel",ot);const at=document.createElement("div");at.className="hud-top-stack",at.append(y,it);let V=null;const Et=()=>{const D=y.getBoundingClientRect(),gt=Math.max(66,Math.round(D.bottom+8));e.style.setProperty("--hud-top-offset",`${gt}px`)};return typeof ResizeObserver<"u"&&(V=new ResizeObserver(Et),V.observe(y)),e.append(at,ct,dt,Dt,At,Lt,St,$t),i.appendChild(e),Et(),{update(D){var Bt,Wt,te;if(n=D,D.mode!==d){d=D.mode;for(const[se,ve]of M)ve.classList.toggle("is-active",se===D.mode);st.hidden=D.mode!=="walk",$t.hidden=!(jt&&D.mode==="walk"),D.mode!=="walk"&&F!==null&&ft()}D.roofVisible!==g&&(g=D.roofVisible,s=D.roofVisible,N.classList.toggle("is-active",s),N.setAttribute("aria-pressed",String(s)));const gt=`${D.totalMaxPowerKw}/${D.simultaneousPowerKw}`;gt!==f&&(f=gt,P.textContent=`${D.totalMaxPowerKw} кВт макс. · ${D.simultaneousPowerKw} кВт с коэфф.`),D.speedMultiplier!==m&&(m=D.speedMultiplier,Q.textContent=`${Qi(D.speedMultiplier)}×`);const Tt=((Bt=D.currentRoom)==null?void 0:Bt.id)??null;if(Tt!==p){p=Tt;for(const[se,ve]of Gt)ve.classList.toggle("is-active",se===Tt);if(D.currentRoom){it.hidden=!1,yt.textContent=D.currentRoom.name;const se=[];D.currentRoom.id!=="exterior"&&se.push(`${Qi(D.currentRoom.areaM2)} м²`),D.currentRoom.powerKw>0&&se.push(`${Tr(D.currentRoom.powerKw)} кВт`),Ht.textContent=se.join(" · ")}else it.hidden=!0}const Pt=((Wt=D.selectedEquipment)==null?void 0:Wt.id)??null;Pt!==h&&(h=Pt,Yt(D.selectedEquipment));const zt=((te=D.hoveredEquipment)==null?void 0:te.id)??null;if(zt!==_)if(_=zt,D.hoveredEquipment&&D.hoveredEquipment.id!==(u==null?void 0:u.id)){const se=D.hoveredEquipment.powerKw>0?` · ${Tr(D.hoveredEquipment.powerKw)} кВт`:"";At.textContent=`${D.hoveredEquipment.name}${se}`,At.hidden=!1}else At.hidden=!0},showEquipmentInfo(D){Yt(D)},setRoofToggleState(D){s=D,g=D,N.classList.toggle("is-active",D),N.setAttribute("aria-pressed",String(D))},dispose(){V==null||V.disconnect(),w!==null&&window.clearTimeout(w),$t.removeEventListener("pointerdown",Ot),$t.removeEventListener("pointermove",L),$t.removeEventListener("pointerup",ot),$t.removeEventListener("pointercancel",ot),e.remove()}}}const Ir=-19.8,Eh=19.8,Ur=-2.2,wh=35.8,Mc=Eh-Ir,Sc=wh-Ur,G_={paint:{text:"Малярный",x:7.25,z:4.5},office:{text:"Каб.",x:16.25,z:3.5},receiving:{text:"Приемка",x:4.2,z:11.4},sandblast:{text:"Пескостр.",x:10.5,z:9.5},phosphating:{text:"Фосфат.",x:15.5,z:9.5},shower:{text:"Д",x:1,z:16.1},toilet:{text:"Т",x:1,z:18.35},locker:{text:"Раздев.",x:3.5,z:17.25},warehouse:{text:"Склад",x:9,z:17.25},video:{text:"Видео",x:15.5,z:17.25},mixing:{text:"Цех диссольв.",x:6.8,z:24.6},consumables:{text:"Расх.",x:15.5,z:20.75},otk:{text:"ОТК",x:15.5,z:28.5},compressor:{text:"Компресс.",x:15.25,z:32},packaging:{text:"Фасовка",x:-4.5,z:23.25},racking:{text:"Стеллажи",x:-13.5,z:23.25},exterior:{text:"",x:0,z:0}};function V_(i,t){if(!i||!i.startsWith("#")||i.length!==7&&i.length!==4)return`rgba(100, 116, 139, ${t})`;let e=100,n=116,s=139;return i.length===7?(e=parseInt(i.slice(1,3),16),n=parseInt(i.slice(3,5),16),s=parseInt(i.slice(5,7),16)):(e=parseInt(i[1]+i[1],16),n=parseInt(i[2]+i[2],16),s=parseInt(i[3]+i[3],16)),`rgba(${e}, ${n}, ${s}, ${t})`}function W_(i,t,e){const n=xh().segments.filter(C=>C.yMin<1),s=document.createElement("section");s.className="minimap-panel",s.setAttribute("aria-label","Миникарта цеха");const r=document.createElement("div");r.className="minimap-header";const a=document.createElement("span");a.className="minimap-title",a.textContent="План цеха · клик для перехода";const o=document.createElement("button");o.type="button",o.className="minimap-toggle-btn",o.title="Свернуть / развернуть миникарту",o.textContent="−",r.append(a,o);const l=document.createElement("div");l.className="minimap-body";const c=document.createElement("canvas");c.className="minimap-canvas",c.width=248,c.height=236;const u=document.createElement("div");u.className="minimap-hover-label",u.hidden=!0,l.append(c,u),s.append(r,l),i.appendChild(s);const h=c.getContext("2d");let d=window.innerWidth<=640;d&&(s.classList.add("is-collapsed"),o.textContent="+");let p=7.25,g=5.2,_=0,m=null,f=null,w=!0;const y=()=>{const C=c.clientWidth||248,k=c.clientHeight||236,N=10,Z=Math.max(10,C-N*2),Y=Math.max(10,k-N*2),q=Math.min(Z/Mc,Y/Sc),Q=(C-Mc*q)*.5,W=(k-Sc*q)*.5;return{cssW:C,cssH:k,scale:q,offsetX:Q,offsetY:W}},v=(C,k,N)=>({x:N.offsetX+(C-Ir)*N.scale,y:N.offsetY+(k-Ur)*N.scale}),U=(C,k,N)=>({x:Ir+(C-N.offsetX)/N.scale,z:Ur+(k-N.offsetY)/N.scale}),R=()=>{if(!h||d)return;const C=Math.min(window.devicePixelRatio||1,2),k=y(),N=Math.round(k.cssW*C),Z=Math.round(k.cssH*C);(c.width!==N||c.height!==Z)&&(c.width=N,c.height=Z),h.save(),h.scale(C,C),h.clearRect(0,0,k.cssW,k.cssH),h.strokeStyle="rgba(148, 163, 184, 0.08)",h.lineWidth=1;for(let it=-20;it<=20;it+=5){const yt=v(it,Ur,k),Ht=v(it,wh,k);h.beginPath(),h.moveTo(yt.x,yt.y),h.lineTo(Ht.x,Ht.y),h.stroke()}for(let it=0;it<=35;it+=5){const yt=v(Ir,it,k),Ht=v(Eh,it,k);h.beginPath(),h.moveTo(yt.x,yt.y),h.lineTo(Ht.x,Ht.y),h.stroke()}for(const it of oi){if(it.id==="exterior")continue;const yt=it.id===m,Ht=it.id===f,st=it.subRects&&it.subRects.length>0?it.subRects:[it.bounds];h.fillStyle=V_(it.color,yt?.34:Ht?.24:.13);for(const z of st){const K=v(z.x1,z.z1,k),ct=(z.x2-z.x1)*k.scale,ut=(z.z2-z.z1)*k.scale;h.fillRect(K.x,K.y,ct,ut),yt&&(h.strokeStyle="rgba(56, 189, 248, 0.75)",h.lineWidth=1.2,h.strokeRect(K.x+.5,K.y+.5,ct-1,ut-1))}}for(const it of Ka){if(it.id==="eq-septic"){const z=v(it.position.x,it.position.z,k),K=Math.max(3,it.size.w*.5*k.scale);h.save(),h.fillStyle="rgba(14, 165, 233, 0.22)",h.strokeStyle="rgba(56, 189, 248, 0.85)",h.lineWidth=1.2,h.setLineDash([2.5,2]),h.beginPath(),h.arc(z.x,z.y,K,0,Math.PI*2),h.fill(),h.stroke(),h.restore(),h.fillStyle="rgba(125, 211, 252, 0.9)",h.font="600 8px system-ui, -apple-system, sans-serif",h.textAlign="center",h.textBaseline="top",h.fillText("Септик",z.x,z.y+K+2);continue}const yt=v(it.position.x-it.size.w*.5,it.position.z-it.size.d*.5,k),Ht=Math.max(2,it.size.w*k.scale),st=Math.max(2,it.size.d*k.scale);it.powerKw>0?(h.fillStyle="rgba(245, 158, 11, 0.38)",h.strokeStyle="rgba(251, 191, 36, 0.75)"):it.category==="racking"?(h.fillStyle="rgba(34, 197, 94, 0.28)",h.strokeStyle="rgba(74, 222, 128, 0.65)"):(h.fillStyle="rgba(148, 163, 184, 0.25)",h.strokeStyle="rgba(148, 163, 184, 0.55)"),h.lineWidth=.8,h.fillRect(yt.x,yt.y,Ht,st),h.strokeRect(yt.x,yt.y,Ht,st)}h.lineCap="square";for(const it of n){const yt=v(it.x1,it.z1,k),Ht=v(it.x2,it.z2,k);h.strokeStyle=it.isExterior?"rgba(226, 232, 240, 0.92)":"rgba(148, 163, 184, 0.78)",h.lineWidth=Math.max(it.isExterior?1.8:1.1,it.thickness*k.scale),h.beginPath(),h.moveTo(yt.x,yt.y),h.lineTo(Ht.x,Ht.y),h.stroke()}h.font="600 8.5px system-ui, -apple-system, sans-serif",h.textAlign="center",h.textBaseline="middle";for(const it of oi){if(it.id==="exterior")continue;const yt=G_[it.id];if(!(yt!=null&&yt.text))continue;const Ht=v(yt.x,yt.z,k);h.fillStyle=it.id===m?"rgba(248, 250, 252, 0.98)":"rgba(203, 213, 225, 0.78)",h.fillText(yt.text,Ht.x,Ht.y)}const Y=v(p,g,k),q=Math.atan2(-Math.cos(_),-Math.sin(_)),Q=26,W=34*Math.PI/180,xt=h.createRadialGradient(Y.x,Y.y,2,Y.x,Y.y,Q);xt.addColorStop(0,"rgba(56, 189, 248, 0.45)"),xt.addColorStop(1,"rgba(56, 189, 248, 0)"),h.fillStyle=xt,h.beginPath(),h.moveTo(Y.x,Y.y),h.arc(Y.x,Y.y,Q,q-W,q+W),h.closePath(),h.fill(),h.save(),h.translate(Y.x,Y.y),h.rotate(q),h.fillStyle="#38bdf8",h.strokeStyle="#0f172a",h.lineWidth=1.5,h.beginPath(),h.moveTo(6.5,0),h.lineTo(-4.5,-4.2),h.lineTo(-2.4,0),h.lineTo(-4.5,4.2),h.closePath(),h.fill(),h.stroke(),h.restore(),h.restore(),w=!1},P=()=>{d=!d,s.classList.toggle("is-collapsed",d),o.textContent=d?"+":"−",d||(w=!0,R())},I=C=>{const k=c.getBoundingClientRect(),N=C.clientX-k.left,Z=C.clientY-k.top,Y=y(),q=U(N,Z,Y),Q=Math.max(Ut.x1+1,Math.min(Ut.x2-1,q.x)),W=Math.max(Ut.z1+1,Math.min(Ut.z2-1,q.z));if(e){e(Q,W);return}const xt=Ca(Q,W);xt&&t&&t(xt.id)},E=C=>{const k=c.getBoundingClientRect(),N=C.clientX-k.left,Z=C.clientY-k.top,Y=y(),q=U(N,Z,Y),Q=Ca(q.x,q.z),W=Q?Q.id:null;W!==f&&(f=W,w=!0),Q?(u.hidden=!1,u.textContent=Q.name):u.hidden=!0},M=()=>{f!==null&&(f=null,w=!0),u.hidden=!0};return o.addEventListener("click",P),c.addEventListener("click",I),c.addEventListener("mousemove",E),c.addEventListener("mouseleave",M),R(),{update(C,k,N,Z){(w||Math.abs(C-p)>.02||Math.abs(k-g)>.02||Math.abs(N-_)>.01||Z!==m)&&(p=C,g=k,_=N,m=Z,R())},setVisible(C){s.hidden=!C,C&&!d&&(w=!0,R())},dispose(){o.removeEventListener("click",P),c.removeEventListener("click",I),c.removeEventListener("mousemove",E),c.removeEventListener("mouseleave",M),s.remove()}}}function X_(i){return i.id==="receiving"?new A(3.8,2.7,10.6):i.id==="mixing"?new A(6.4,2.7,24.4):new A((i.bounds.x1+i.bounds.x2)*.5,i.ceilingHeight>0?Math.min(2.7,i.ceilingHeight-.8):2,(i.bounds.z1+i.bounds.z2)*.5)}function Y_(){const i=window.location.hash.replace(/^#/,"");if(!i)return{};const t=new URLSearchParams(i),e=t.get("mode"),n=e==="walk"||e==="orbit"||e==="plan"?e:void 0,s=r=>{const a=t.get(r);if(a===null)return;const o=Number(a);return Number.isFinite(o)?o:void 0};return{mode:n,x:s("x"),z:s("z"),yaw:s("yaw")}}function q_(i){const t=new Fd(14412542,3359061,.9);i.add(t);const e=new kd(16775149,1.35);e.position.set(24,34,18),e.target.position.set(0,0,17),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.near=2,e.shadow.camera.far=95,e.shadow.camera.left=-24,e.shadow.camera.right=24,e.shadow.camera.top=24,e.shadow.camera.bottom=-24,e.shadow.bias=-5e-4,e.shadow.normalBias=.02,i.add(e),i.add(e.target);const n=[[7.25,3.8,3.5,.55,16],[16.25,3.8,3.5,.35,10],[4.5,3.8,11,.45,14],[10.5,3.8,9.5,.4,10],[15.5,3.8,9.5,.4,10],[3.5,3.8,17.25,.4,10],[9,3.8,17.25,.45,12],[15.5,3.8,17.25,.45,10],[6.5,3.8,24.5,.6,18],[15.5,3.8,28.5,.35,9],[15.25,3.4,32,.4,10],[-4.5,3.8,23.25,.5,14],[-13.5,3.8,23.25,.5,14]];for(const[s,r,a,o,l]of n){const c=new ch(16317180,o,l,1.5);c.position.set(s,r,a),i.add(c)}}function Z_(){const i=document.getElementById("app");if(!i)throw new Error("Mount element #app not found");const t=new Ju;t.background=new fe(988970),t.fog=new ka(988970,65,165);const e=new un(65,window.innerWidth/window.innerHeight,.1,250),n=new Rg({antialias:!0,powerPreference:"high-performance"});n.setSize(window.innerWidth,window.innerHeight),n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.toneMapping=Tc,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=wc,i.appendChild(n.domElement),q_(t);const s=Yg();t.add(s.group);const r=v_();t.add(r.group),s.setDimensionsVisible(!1);const a=[...s.colliders,...r.colliders],o=O_(e,n.domElement,a);let l=!0,c=!1,u=!1;const h={mode:o.mode,currentRoom:null,roofVisible:!1,selectedEquipment:null,hoveredEquipment:null,totalMaxPowerKw:gh,simultaneousPowerKw:_h,playerPos:{x:7.25,y:1.68,z:5.2,yaw:0},speedMultiplier:1,showHelp:!1},d=document.createElement("div");d.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:10;overflow:hidden;",i.appendChild(d);const p=[];for(const B of oi){if(B.id==="exterior")continue;const lt=document.createElement("div");lt.style.cssText=["position:absolute","left:0","top:0","padding:3px 8px","border-radius:999px","background:rgba(15,23,42,0.78)","border:1px solid rgba(148,163,184,0.32)","color:#f1f5f9","font-size:11px","font-weight:600","white-space:nowrap","box-shadow:0 4px 12px rgba(2,6,23,0.45)","backdrop-filter:blur(6px)","will-change:transform,opacity"].join(";");const ht=B.color??"#38bdf8",Gt=B.powerKw>0?` · ${B.powerKw} кВт`:"";lt.innerHTML=`<span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${ht};margin-right:5px;vertical-align:middle;"></span><span>${B.name}${Gt}</span>`,d.appendChild(lt),p.push({el:lt,worldPos:X_(B),kind:"room",roomId:B.id})}for(const B of Ka){if(B.powerKw<=0&&B.id!=="eq-septic"&&B.id!=="eq-paint-booth")continue;const lt=document.createElement("div");lt.style.cssText=["position:absolute","left:0","top:0","padding:2px 6px","border-radius:6px","background:rgba(15,23,42,0.72)","border:1px solid rgba(56,189,248,0.35)","color:#bae6fd","font-size:10px","font-weight:600","white-space:nowrap","will-change:transform,opacity"].join(";"),lt.textContent=B.name,d.appendChild(lt),p.push({el:lt,worldPos:new A(B.position.x,B.position.y+B.size.h+.45,B.position.z),kind:"equipment",roomId:B.roomId})}const g=new re;g.name="distance-ruler",t.add(g);const _=new Kr(.09,16,16),m=new Xr({color:2282478}),f=new Xt(_,m),w=new Xt(_,m);f.visible=!1,w.visible=!1,g.add(f,w);const y=new nn().setFromPoints([new A,new A]),v=new jc({color:3718648}),U=new id(y,v);U.visible=!1,g.add(U);const R=document.createElement("div");R.style.cssText=["position:absolute","left:0","top:0","display:none","padding:4px 9px","border-radius:8px","background:rgba(8,47,73,0.92)","border:1px solid rgba(34,211,238,0.75)","color:#ecfeff","font-size:12px","font-weight:700","pointer-events:none","z-index:15","white-space:nowrap","box-shadow:0 4px 14px rgba(2,6,23,0.5)"].join(";"),i.appendChild(R);let P=null,I=null;const E=new A,M=()=>{P=null,I=null,f.visible=!1,w.visible=!1,U.visible=!1,R.style.display="none"},C=B=>{var ht;if(c)return;const lt=B==="walk";h.roofVisible=lt,s.setRoofVisible(lt),(ht=Y.setRoofToggleState)==null||ht.call(Y,lt)},k=B=>{o.setMode(B),h.mode=B,C(B)},N=B=>{h.selectedEquipment=B,r.setHighlighted((B==null?void 0:B.id)??null),Y.showEquipmentInfo(B)},Z=W_(i,B=>{o.teleportToRoom(B)},(B,lt)=>{o.teleportToPoint(B,lt)}),Y=H_(i,{onModeChange:B=>{k(B)},onRoomSelect:B=>{o.teleportToRoom(B)},onRoofToggle:B=>{c=!0,h.roofVisible=B,s.setRoofVisible(B)},onLabelsToggle:B=>{l=B,d.style.display=B?"block":"none"},onDimensionsToggle:B=>{s.setDimensionsVisible(B)},onMeasureToggle:B=>{u=B,B||M()},onSpeedChange:B=>{h.speedMultiplier=B,o.setSpeedMultiplier(B)},onEquipmentFocus:B=>{N(B),o.focusEquipment(B)},onCloseEquipment:()=>{N(null)},onResetView:()=>{c=!1,N(null),M(),o.teleportToPoint(7.25,5.2,0),k("orbit")},onShareLink:()=>{const B=o.getPlayerPosition();return`${window.location.href.split("#")[0]}#mode=${h.mode}&x=${B.x.toFixed(2)}&z=${B.z.toFixed(2)}&yaw=${B.yaw.toFixed(3)}`},onMobileInput:(B,lt,ht,Gt)=>{var $;($=o.applyMobileInput)==null||$.call(o,B,lt,ht,Gt)},onWalkLockRequest:()=>{o.requestWalkLock()}}),q=Y_();q.x!==void 0&&q.z!==void 0&&q.x>=Ut.x1&&q.x<=Ut.x2&&q.z>=Ut.z1&&q.z<=Ut.z2&&o.teleportToPoint(q.x,q.z,q.yaw),k(q.mode??"orbit");const Q=new Vd,W=new pt;let xt=0,it=0,yt=!1;const Ht=(B,lt)=>{const ht=n.domElement.getBoundingClientRect();W.x=(B-ht.left)/ht.width*2-1,W.y=-((lt-ht.top)/ht.height)*2+1};n.domElement.addEventListener("pointerdown",B=>{B.button===0&&(xt=B.clientX,it=B.clientY,yt=!0)}),n.domElement.addEventListener("pointermove",B=>{if(o.isPointerLocked()){h.hoveredEquipment&&(h.hoveredEquipment=null),n.domElement.style.cursor="none";return}if(u){n.domElement.style.cursor="crosshair",h.hoveredEquipment=null;return}Ht(B.clientX,B.clientY),Q.setFromCamera(W,e);const lt=Q.intersectObjects(r.interactiveMeshes,!1),ht=lt.length>0?r.equipmentByMesh.get(lt[0].object)??null:null;h.hoveredEquipment=ht,n.domElement.style.cursor=ht?"pointer":""}),n.domElement.addEventListener("pointerup",B=>{if(!yt||B.button!==0||o.isPointerLocked()){yt=!1;return}yt=!1;const lt=B.clientX-xt,ht=B.clientY-it;if(lt*lt+ht*ht>36)return;if(Ht(B.clientX,B.clientY),Q.setFromCamera(W,e),u){const dt=Q.intersectObjects([s.group,r.group],!0).find(T=>T.object instanceof Xt&&T.object.visible);if(dt){const T=dt.point.clone();if(!P||P&&I)P=T,I=null,f.position.copy(T),f.visible=!0,w.visible=!1,U.visible=!1,R.style.display="none";else{I=T,w.position.copy(T),w.visible=!0,y.setFromPoints([P,I]),U.visible=!0,E.addVectors(P,I).multiplyScalar(.5);const Dt=P.distanceTo(I);R.textContent=`${Dt.toFixed(2)} м`,R.style.display="block"}}return}const Gt=Q.intersectObjects(r.interactiveMeshes,!1);if(Gt.length>0){const $=r.equipmentByMesh.get(Gt[0].object)??null;N($)}else N(null)}),window.addEventListener("keydown",B=>{var lt,ht;if(B.code==="KeyM"&&!B.ctrlKey&&!B.metaKey&&!B.altKey){const Gt=i.querySelectorAll(".hud-chip-btn");for(const $ of Gt)if(((lt=$.textContent)==null?void 0:lt.trim())==="Линейка"){$.click();break}}else if(B.code==="Escape"&&u){const Gt=i.querySelectorAll(".hud-chip-btn");for(const $ of Gt)if(((ht=$.textContent)==null?void 0:ht.trim())==="Линейка"){$.click();break}}});const st=()=>{e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",st);const z=new A,K=new Gd,ct=()=>{const B=window.innerWidth,lt=window.innerHeight;if(l){const ht=h.mode==="walk"?22:95,Gt=h.mode==="walk"?10:0;for(const $ of p){const dt=e.position.distanceTo($.worldPos),T=$.kind==="room"?ht:Gt;if(dt>T){$.el.style.display="none";continue}if(z.copy($.worldPos).project(e),z.z<-1||z.z>1){$.el.style.display="none";continue}const Dt=(z.x*.5+.5)*B,rt=(-z.y*.5+.5)*lt;if(Dt<-40||Dt>B+40||rt<50||rt>lt-20){$.el.style.display="none";continue}const Ct=T*.72,vt=dt>Ct?Math.max(0,1-(dt-Ct)/(T-Ct)):1;$.el.style.display="block",$.el.style.opacity=vt.toFixed(2),$.el.style.transform=`translate3d(${Dt.toFixed(1)}px, ${rt.toFixed(1)}px, 0) translate(-50%, -50%)`}}if(P&&I&&U.visible)if(z.copy(E).project(e),z.z>=-1&&z.z<=1){const ht=(z.x*.5+.5)*B,Gt=(-z.y*.5+.5)*lt;R.style.display="block",R.style.transform=`translate3d(${ht.toFixed(1)}px, ${Gt.toFixed(1)}px, 0) translate(-50%, -120%)`}else R.style.display="none"},ut=()=>{var Gt,$;requestAnimationFrame(ut);const B=Math.min(K.getDelta(),.1),lt=K.elapsedTime;o.update(B),(Gt=r.update)==null||Gt.call(r,B,lt);const ht=o.getPlayerPosition();h.mode=o.mode,h.playerPos={x:ht.x,y:ht.y,z:ht.z,yaw:ht.yaw},h.currentRoom=Ca(ht.x,ht.z)??null,Z.update(ht.x,ht.z,ht.yaw,(($=h.currentRoom)==null?void 0:$.id)??null),Y.update(h),ct(),n.render(t,e)};ut()}Z_();
