(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Da="172",rs={ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Th=0,Qa=1,Ah=2,bc=1,wc=2,Vn=3,ri=0,ln=1,vn=2,ii=0,os=1,el=2,tl=3,nl=4,Rh=5,yi=100,Ch=101,Ph=102,Dh=103,Lh=104,Ih=200,zh=201,Uh=202,Nh=203,ko=204,Ho=205,Fh=206,Oh=207,Bh=208,kh=209,Hh=210,Gh=211,Vh=212,Wh=213,Xh=214,Go=0,Vo=1,Wo=2,cs=3,Xo=4,Yo=5,qo=6,Zo=7,Tc=0,Yh=1,qh=2,si=0,Zh=1,Kh=2,$h=3,Ac=4,jh=5,Jh=6,Qh=7,Rc=300,hs=301,us=302,Ko=303,$o=304,Vr=306,ds=1e3,Si=1001,jo=1002,Tn=1003,eu=1004,qs=1005,Dn=1006,eo=1007,Ei=1008,Zn=1009,Cc=1010,Pc=1011,Os=1012,La=1013,bi=1014,Xn=1015,Vs=1016,Ia=1017,za=1018,fs=1020,Dc=35902,Lc=1021,Ic=1022,wn=1023,zc=1024,Uc=1025,as=1026,ps=1027,Nc=1028,Ua=1029,Fc=1030,Na=1031,Fa=1033,Rr=33776,Cr=33777,Pr=33778,Dr=33779,Jo=35840,Qo=35841,ea=35842,ta=35843,na=36196,ia=37492,sa=37496,ra=37808,oa=37809,aa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,_a=37820,va=37821,Lr=36492,xa=36494,ya=36495,Oc=36283,Ma=36284,Sa=36285,Ea=36286,tu=3200,nu=3201,Bc=0,iu=1,Wn="",nn="srgb",ms="srgb-linear",Nr="linear",Tt="srgb",Di=7680,il=519,su=512,ru=513,ou=514,kc=515,au=516,lu=517,cu=518,hu=519,ba=35044,sl="300 es",Yn=2e3,Fr=2001;class Ri{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rl=1234567;const Ls=Math.PI/180,Bs=180/Math.PI;function Ln(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Oa(i,e){return(i%e+e)%e}function uu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function du(i,e,t){return i!==e?(t-i)/(e-i):0}function Is(i,e,t){return(1-t)*i+t*e}function fu(i,e,t,n){return Is(i,e,1-Math.exp(-t*n))}function pu(i,e=1){return e-Math.abs(Oa(i,e*2)-e)}function mu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _u(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vu(i,e){return i+Math.random()*(e-i)}function xu(i){return i*(.5-Math.random())}function yu(i){i!==void 0&&(rl=i);let e=rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mu(i){return i*Ls}function Su(i){return i*Bs}function Eu(i){return(i&i-1)===0&&i!==0}function bu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tu(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $t={DEG2RAD:Ls,RAD2DEG:Bs,generateUUID:Ln,clamp:lt,euclideanModulo:Oa,mapLinear:uu,inverseLerp:du,lerp:Is,damp:fu,pingpong:pu,smoothstep:mu,smootherstep:gu,randInt:_u,randFloat:vu,randFloatSpread:xu,seededRandom:yu,degToRad:Mu,radToDeg:Su,isPowerOfTwo:Eu,ceilPowerOfTwo:bu,floorPowerOfTwo:wu,setQuaternionFromProperEuler:Tu,normalize:wt,denormalize:bn};class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ct{constructor(e,t,n,s,r,a,o,l,c){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],b=s[1],y=s[4],v=s[7],L=s[2],C=s[5],P=s[8];return r[0]=a*_+o*b+l*L,r[3]=a*m+o*y+l*C,r[6]=a*f+o*v+l*P,r[1]=c*_+u*b+h*L,r[4]=c*m+u*y+h*C,r[7]=c*f+u*v+h*P,r[2]=d*_+p*b+g*L,r[5]=d*m+p*y+g*C,r[8]=d*f+p*v+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(to.makeScale(e,t)),this}rotate(e){return this.premultiply(to.makeRotation(-e)),this}translate(e,t){return this.premultiply(to.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const to=new ct;function Hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){const i=Or("canvas");return i.style.display="block",i}const ol={};function ts(i){i in ol||(ol[i]=!0,console.warn(i))}function Ru(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Cu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const al=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Du(){const i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Nr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:al,fromXYZ:ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:al,fromXYZ:ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}const yt=Du();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class Lu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=Or("canvas")),Li.width=e.width,Li.height=e.height;const n=Li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Iu=0;class Gc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(no(s[a].image)):r.push(no(s[a]))}else r=no(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function no(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zu=0;class sn extends Ri{constructor(e=sn.DEFAULT_IMAGE,t=sn.DEFAULT_MAPPING,n=Si,s=Si,r=Dn,a=Ei,o=wn,l=Zn,c=sn.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Ln(),this.name="",this.source=new Gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Rc;sn.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,n=0,s=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,v=(p+1)/2,L=(f+1)/2,C=(u+d)/4,P=(h+_)/4,I=(g+m)/4;return y>v&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=P/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=I/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=P/r,s=I/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uu extends Ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Gc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Uu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vc extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nu extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ti{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==p||u!==g){let m=1-o;const f=l*d+c*p+u*g+h*_,b=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const L=Math.sqrt(y),C=Math.atan2(L,f*b);m=Math.sin(m*C)/L,o=Math.sin(o*C)/L}const v=o*b;if(l=l*m+d*v,c=c*m+p*v,u=u*m+g*v,h=h*m+_*v,m===1-o){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new A,cl=new Ti;class Ws{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),Ks.subVectors(this.max,xs),Ii.subVectors(e.a,xs),zi.subVectors(e.b,xs),Ui.subVectors(e.c,xs),Kn.subVectors(zi,Ii),$n.subVectors(Ui,zi),ui.subVectors(Ii,Ui);let t=[0,-Kn.z,Kn.y,0,-$n.z,$n.y,0,-ui.z,ui.y,Kn.z,0,-Kn.x,$n.z,0,-$n.x,ui.z,0,-ui.x,-Kn.y,Kn.x,0,-$n.y,$n.x,0,-ui.y,ui.x,0];return!so(t,Ii,zi,Ui,Ks)||(t=[1,0,0,0,1,0,0,0,1],!so(t,Ii,zi,Ui,Ks))?!1:($s.crossVectors(Kn,$n),t=[$s.x,$s.y,$s.z],so(t,Ii,zi,Ui,Ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Un=[new A,new A,new A,new A,new A,new A,new A,new A],Mn=new A,Zs=new Ws,Ii=new A,zi=new A,Ui=new A,Kn=new A,$n=new A,ui=new A,xs=new A,Ks=new A,$s=new A,di=new A;function so(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);const o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),u=n.dot(di);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Fu=new Ws,ys=new A,ro=new A;class Wr{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Fu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(ro)),this.expandByPoint(ys.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new A,oo=new A,js=new A,jn=new A,ao=new A,Js=new A,lo=new A;class Xr{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oo.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(oo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(js),o=jn.dot(this.direction),l=-jn.dot(js),c=jn.lengthSq(),u=Math.abs(1-a*a);let h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(oo).addScaledVector(js,d),p}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){ao.subVectors(t,e),Js.subVectors(n,e),lo.crossVectors(ao,Js);let a=this.direction.dot(lo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,e);const l=o*this.direction.dot(Js.crossVectors(jn,Js));if(l<0)return null;const c=o*this.direction.dot(ao.cross(jn));if(c<0||l+c>a)return null;const u=-o*jn.dot(lo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(e,t,n,s,r,a,o,l,c,u,h,d,p,g,_,m){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ou,e,Bu)}lookAt(e,t,n){const s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Jn.crossVectors(n,hn),Jn.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Jn.crossVectors(n,hn)),Jn.normalize(),Qs.crossVectors(hn,Jn),s[0]=Jn.x,s[4]=Qs.x,s[8]=hn.x,s[1]=Jn.y,s[5]=Qs.y,s[9]=hn.y,s[2]=Jn.z,s[6]=Qs.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],b=n[3],y=n[7],v=n[11],L=n[15],C=s[0],P=s[4],I=s[8],E=s[12],M=s[1],R=s[5],k=s[9],B=s[13],Z=s[2],j=s[6],V=s[10],ee=s[14],Y=s[3],me=s[7],te=s[11],ge=s[15];return r[0]=a*C+o*M+l*Z+c*Y,r[4]=a*P+o*R+l*j+c*me,r[8]=a*I+o*k+l*V+c*te,r[12]=a*E+o*B+l*ee+c*ge,r[1]=u*C+h*M+d*Z+p*Y,r[5]=u*P+h*R+d*j+p*me,r[9]=u*I+h*k+d*V+p*te,r[13]=u*E+h*B+d*ee+p*ge,r[2]=g*C+_*M+m*Z+f*Y,r[6]=g*P+_*R+m*j+f*me,r[10]=g*I+_*k+m*V+f*te,r[14]=g*E+_*B+m*ee+f*ge,r[3]=b*C+y*M+v*Z+L*Y,r[7]=b*P+y*R+v*j+L*me,r[11]=b*I+y*k+v*V+L*te,r[15]=b*E+y*B+v*ee+L*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*p-n*l*p)+_*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+n*a*p+r*o*u-n*c*u)+f*(-s*o*u-t*l*h+t*o*d+s*a*h-n*a*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],b=h*m*c-_*d*c+_*l*p-o*m*p-h*l*f+o*d*f,y=g*d*c-u*m*c-g*l*p+a*m*p+u*l*f-a*d*f,v=u*_*c-g*h*c+g*o*p-a*_*p-u*o*f+a*h*f,L=g*h*l-u*_*l-g*o*d+a*_*d+u*o*m-a*h*m,C=t*b+n*y+s*v+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return e[0]=b*P,e[1]=(_*d*r-h*m*r-_*s*p+n*m*p+h*s*f-n*d*f)*P,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*P,e[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*p-n*l*p)*P,e[4]=y*P,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*P,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*P,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*p+t*l*p)*P,e[8]=v*P,e[9]=(g*h*r-u*_*r-g*n*p+t*_*p+u*n*f-t*h*f)*P,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*f+t*o*f)*P,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*p-t*o*p)*P,e[12]=L*P,e[13]=(u*_*s-g*h*s+g*n*d-t*_*d-u*n*m+t*h*m)*P,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*P,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*d+t*o*d)*P,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,_=a*u,m=a*h,f=o*h,b=l*c,y=l*u,v=l*h,L=n.x,C=n.y,P=n.z;return s[0]=(1-(_+f))*L,s[1]=(p+v)*L,s[2]=(g-y)*L,s[3]=0,s[4]=(p-v)*C,s[5]=(1-(d+f))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(g+y)*P,s[9]=(m-b)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ni.set(s[0],s[1],s[2]).length();const a=Ni.set(s[4],s[5],s[6]).length(),o=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);const c=1/r,u=1/a,h=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Yn){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let p,g;if(o===Yn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Fr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yn){const l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(a-r),d=(t+e)*c,p=(n+s)*u;let g,_;if(o===Yn)g=(a+r)*h,_=-2*h;else if(o===Fr)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new A,Sn=new Ct,Ou=new A(0,0,0),Bu=new A(1,1,1),Jn=new A,Qs=new A,hn=new A,hl=new Ct,ul=new Ti;class In{constructor(e=0,t=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Ba{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ku=0;const dl=new A,Fi=new Ti,Fn=new Ct,er=new A,Ms=new A,Hu=new A,Gu=new Ti,fl=new A(1,0,0),pl=new A(0,1,0),ml=new A(0,0,1),gl={type:"added"},Vu={type:"removed"},Oi={type:"childadded",child:null},co={type:"childremoved",child:null};class kt extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new A,t=new In,n=new Ti,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ct}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ms,er,this.up):Fn.lookAt(er,Ms,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vu),co.child=e,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,Hu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}kt.DEFAULT_UP=new A(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new A,On=new A,ho=new A,Bn=new A,Bi=new A,ki=new A,_l=new A,uo=new A,fo=new A,po=new A,mo=new Rt,go=new Rt,_o=new Rt;class xn{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),On.subVectors(n,t),ho.subVectors(e,t);const a=En.dot(En),o=En.dot(On),l=En.dot(ho),c=On.dot(On),u=On.dot(ho),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return mo.setScalar(0),go.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(e,t),go.fromBufferAttribute(e,n),_o.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(_o,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),On.subVectors(e,t),En.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),On.subVectors(this.a,this.b),En.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Bi.subVectors(s,n),ki.subVectors(r,n),uo.subVectors(e,n);const l=Bi.dot(uo),c=ki.dot(uo);if(l<=0&&c<=0)return t.copy(n);fo.subVectors(e,s);const u=Bi.dot(fo),h=ki.dot(fo);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Bi,a);po.subVectors(e,r);const p=Bi.dot(po),g=ki.dot(po);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ki,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return _l.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(_l,o);const f=1/(m+_+d);return a=_*f,o=d*f,t.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function vo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ft{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Oa(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vo(a,r,e+1/3),this.g=vo(a,r,e),this.b=vo(a,r,e-1/3)}return yt.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){const n=Wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return yt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(lt(Kt.r*255,0,255))*65536+Math.round(lt(Kt.g*255,0,255))*256+Math.round(lt(Kt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.fromWorkingColorSpace(Kt.copy(this),t);const n=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=nn){yt.fromWorkingColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,s=Kt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(tr);const n=Is(Qn.h,tr.h,t),s=Is(Qn.s,tr.s,t),r=Is(Qn.l,tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new ft;ft.NAMES=Wc;let Wu=0;class Ci extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=os,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Ho,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yr extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new A,nr=new fe;class An{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ba&&(e.usage=this.usage),e}}class Xc extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yc extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ut extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Xu=0;const gn=new Ct,xo=new kt,Hi=new A,un=new Ws,Ss=new Ws,Vt=new A;class rn extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?Yc:Xc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(un.min,Ss.min),un.expandByPoint(Vt),Vt.addVectors(un.max,Ss.max),un.expandByPoint(Vt)):(un.expandByPoint(Ss.min),un.expandByPoint(Ss.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Vt.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(e,c),Vt.add(Hi)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new A,l[I]=new A;const c=new A,u=new A,h=new A,d=new fe,p=new fe,g=new fe,_=new A,m=new A;function f(I,E,M){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),p.sub(d),g.sub(d);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),o[I].add(_),o[E].add(_),o[M].add(_),l[I].add(m),l[E].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,E=b.length;I<E;++I){const M=b[I],R=M.start,k=M.count;for(let B=R,Z=R+k;B<Z;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const y=new A,v=new A,L=new A,C=new A;function P(I){L.fromBufferAttribute(s,I),C.copy(L);const E=o[I];y.copy(E),y.sub(L.multiplyScalar(L.dot(E))).normalize(),v.crossVectors(C,E);const R=v.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,E=b.length;I<E;++I){const M=b[I],R=M.start,k=M.count;for(let B=R,Z=R+k;B<Z;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new An(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new Ct,fi=new Xr,ir=new Wr,xl=new A,sr=new A,rr=new A,or=new A,yo=new A,ar=new A,yl=new A,lr=new A;class Ze extends kt{constructor(e=new rn,t=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(yo.fromBufferAttribute(h,e),a?ar.addScaledVector(yo,u):ar.addScaledVector(yo.sub(t),u))}t.add(ar)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(ir.containsPoint(fi.origin)===!1&&(fi.intersectSphere(ir,xl)===null||fi.origin.distanceToSquared(xl)>(e.far-e.near)**2))&&(vl.copy(r).invert(),fi.copy(e.ray).applyMatrix4(vl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,L=y;v<L;v+=3){const C=o.getX(v),P=o.getX(v+1),I=o.getX(v+2);s=cr(this,f,e,n,c,u,h,C,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const b=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=cr(this,a,e,n,c,u,h,b,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,L=y;v<L;v+=3){const C=v,P=v+1,I=v+2;s=cr(this,f,e,n,c,u,h,C,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const b=m,y=m+1,v=m+2;s=cr(this,a,e,n,c,u,h,b,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Yu(i,e,t,n,s,r,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ri,o),l===null)return null;lr.copy(o),lr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(lr);return c<t.near||c>t.far?null:{distance:c,point:lr.clone(),object:i}}function cr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sr),i.getVertexPosition(l,rr),i.getVertexPosition(c,or);const u=Yu(i,e,t,n,sr,rr,or,yl);if(u){const h=new A;xn.getBarycoord(yl,sr,rr,or,h),s&&(u.uv=xn.getInterpolatedAttribute(s,o,l,c,h,new fe)),r&&(u.uv1=xn.getInterpolatedAttribute(r,o,l,c,h,new fe)),a&&(u.normal=xn.getInterpolatedAttribute(a,o,l,c,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new A,materialIndex:0};xn.getNormal(sr,rr,or,d.normal),u.face=d,u.barycoord=h}return u}class it extends rn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function g(_,m,f,b,y,v,L,C,P,I,E){const M=v/P,R=L/I,k=v/2,B=L/2,Z=C/2,j=P+1,V=I+1;let ee=0,Y=0;const me=new A;for(let te=0;te<V;te++){const ge=te*R-B;for(let Ge=0;Ge<j;Ge++){const se=Ge*M-k;me[_]=se*b,me[m]=ge*y,me[f]=Z,c.push(me.x,me.y,me.z),me[_]=0,me[m]=0,me[f]=C>0?1:-1,u.push(me.x,me.y,me.z),h.push(Ge/P),h.push(1-te/I),ee+=1}}for(let te=0;te<I;te++)for(let ge=0;ge<P;ge++){const Ge=d+ge+j*te,se=d+ge+j*(te+1),z=d+(ge+1)+j*(te+1),$=d+(ge+1)+j*te;l.push(Ge,se,$),l.push(se,z,$),Y+=6}o.addGroup(p,Y,E),p+=Y,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){const e={};for(let t=0;t<i.length;t++){const n=gs(i[t]);for(const s in n)e[s]=n[s]}return e}function qu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const Zu={clone:gs,merge:tn};var Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=qu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Zc extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new A,Ml=new fe,Sl=new fe;class dn extends Zc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,Ml,Sl),t.subVectors(Sl,Ml)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gi=-90,Vi=1;class ju extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(Gi,Vi,e,t);s.layers=this.layers,this.add(s);const r=new dn(Gi,Vi,e,t);r.layers=this.layers,this.add(r);const a=new dn(Gi,Vi,e,t);a.layers=this.layers,this.add(a);const o=new dn(Gi,Vi,e,t);o.layers=this.layers,this.add(o);const l=new dn(Gi,Vi,e,t);l.layers=this.layers,this.add(l);const c=new dn(Gi,Vi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kc extends sn{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:hs,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ju extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new it(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ii});r.uniforms.tEquirect.value=t;const a=new Ze(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Dn),new ju(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ka{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(e),this.near=t,this.far=n}clone(){return new ka(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qu extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ed{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ba,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new A;class Br{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Br(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $c extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Wi;const Es=new A,Xi=new A,Yi=new A,qi=new fe,bs=new fe,jc=new Ct,hr=new A,ws=new A,ur=new A,El=new fe,Mo=new fe,bl=new fe;class td extends kt{constructor(e=new $c){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new rn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ed(t,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Br(n,3,0,!1)),Wi.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Wi,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),jc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-Yi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;dr(hr.set(-.5,-.5,0),Yi,a,Xi,s,r),dr(ws.set(.5,-.5,0),Yi,a,Xi,s,r),dr(ur.set(.5,.5,0),Yi,a,Xi,s,r),El.set(0,0),Mo.set(1,0),bl.set(1,1);let o=e.ray.intersectTriangle(hr,ws,ur,!1,Es);if(o===null&&(dr(ws.set(-.5,.5,0),Yi,a,Xi,s,r),Mo.set(0,1),o=e.ray.intersectTriangle(hr,ur,ws,!1,Es),o===null))return;const l=e.ray.origin.distanceTo(Es);l<e.near||l>e.far||t.push({distance:l,point:Es.clone(),uv:xn.getInterpolation(Es,hr,ws,ur,El,Mo,bl,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function dr(i,e,t,n,s,r){qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(bs.x=r*qi.x-s*qi.y,bs.y=s*qi.x+r*qi.y):bs.copy(qi),i.copy(e),i.x+=bs.x,i.y+=bs.y,i.applyMatrix4(jc)}const So=new A,nd=new A,id=new ct;class ti{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=So.subVectors(n,t).cross(nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(So),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||id.getNormalMatrix(e),s=this.coplanarPoint(So).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Wr,fr=new A;class Ha{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],b=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-p,v-f).normalize(),n[1].setComponents(l+r,d+c,m+p,v+f).normalize(),n[2].setComponents(l+a,d+u,m+g,v+b).normalize(),n[3].setComponents(l-a,d-u,m-g,v-b).normalize(),n[4].setComponents(l-o,d-h,m-_,v-y).normalize(),t===Yn)n[5].setComponents(l+o,d+h,m+_,v+y).normalize();else if(t===Fr)n[5].setComponents(o,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(fr.x=s.normal.x>0?e.max.x:e.min.x,fr.y=s.normal.y>0?e.max.y:e.min.y,fr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jc extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const kr=new A,Hr=new A,wl=new Ct,Ts=new Xr,pr=new Wr,Eo=new A,Tl=new A;class sd extends kt{constructor(e=new rn,t=new Jc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)kr.fromBufferAttribute(t,s-1),Hr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=kr.distanceTo(Hr);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,e.ray.intersectsSphere(pr)===!1)return;wl.copy(s).invert(),Ts.copy(e.ray).applyMatrix4(wl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=u.getX(_),b=u.getX(_+1),y=mr(this,e,Ts,l,f,b);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),f=mr(this,e,Ts,l,_,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=mr(this,e,Ts,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=mr(this,e,Ts,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function mr(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(kr.fromBufferAttribute(a,s),Hr.fromBufferAttribute(a,r),t.distanceSqToSegment(kr,Hr,Eo,Tl)>n)return;Eo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Eo);if(!(l<e.near||l>e.far))return{distance:l,point:Tl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class st extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ga extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qc extends sn{constructor(e,t,n,s,r,a,o,l,c,u=as){if(u!==as&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===as&&(n=bi),n===void 0&&u===ps&&(n=fs),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new fe:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new A,s=[],r=[],a=[],o=new A,l=new Ct;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(lt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(lt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Va extends zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rd extends Va{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const gr=new A,bo=new Wa,wo=new Wa,To=new Wa;class Xa extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(gr.subVectors(s[0],s[1]).add(s[0]),c=gr);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),bo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),wo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),To.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),wo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),To.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(bo.calc(l),wo.calc(l),To.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Al(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function od(i,e){const t=1-i;return t*t*e}function ad(i,e){return 2*(1-i)*i*e}function ld(i,e){return i*i*e}function zs(i,e,t,n){return od(i,e)+ad(i,t)+ld(i,n)}function cd(i,e){const t=1-i;return t*t*t*e}function hd(i,e){const t=1-i;return 3*t*t*i*e}function ud(i,e){return 3*(1-i)*i*i*e}function dd(i,e){return i*i*i*e}function Us(i,e,t,n,s){return cd(i,e)+hd(i,t)+ud(i,n)+dd(i,s)}class eh extends zn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(e,s.x,r.x,a.x,o.x),Us(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fd extends zn{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(e,s.x,r.x,a.x,o.x),Us(e,s.y,r.y,a.y,o.y),Us(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class th extends zn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pd extends zn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends zn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zs(e,s.x,r.x,a.x),zs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ih extends zn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zs(e,s.x,r.x,a.x),zs(e,s.y,r.y,a.y),zs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sh extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Al(o,l.x,c.x,u.x,h.x),Al(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new fe().fromArray(s))}return this}}var Gr=Object.freeze({__proto__:null,ArcCurve:rd,CatmullRomCurve3:Xa,CubicBezierCurve:eh,CubicBezierCurve3:fd,EllipseCurve:Va,LineCurve:th,LineCurve3:pd,QuadraticBezierCurve:nh,QuadraticBezierCurve3:ih,SplineCurve:sh});class md extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Gr[s.type]().fromJSON(s))}return this}}class Rl extends md{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new th(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new nh(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new eh(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new sh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Va(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qr extends rn{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new A,d=new fe,p=new A,g=new A,_=new A;let m=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let b=0;b<=t;b++){const y=n+b*u*s,v=Math.sin(y),L=Math.cos(y);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*v,h.y=e[C].y,h.z=e[C].x*L,a.push(h.x,h.y,h.z),d.x=b/t,d.y=C/(e.length-1),o.push(d.x,d.y);const P=l[3*C+0]*v,I=l[3*C+1],E=l[3*C+0]*L;c.push(P,I,E)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){const v=y+b*e.length,L=v,C=v+e.length,P=v+e.length+1,I=v+1;r.push(L,C,I),r.push(P,I,C)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.points,e.segments,e.phiStart,e.phiLength)}}class Xs extends rn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2));function b(){const v=new A,L=new A;let C=0;const P=(t-e)/n;for(let I=0;I<=r;I++){const E=[],M=I/r,R=M*(t-e)+e;for(let k=0;k<=s;k++){const B=k/s,Z=B*l+o,j=Math.sin(Z),V=Math.cos(Z);L.x=R*j,L.y=-M*n+m,L.z=R*V,h.push(L.x,L.y,L.z),v.set(j,P,V).normalize(),d.push(v.x,v.y,v.z),p.push(B,1-M),E.push(g++)}_.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){const M=_[E][I],R=_[E+1][I],k=_[E+1][I+1],B=_[E][I+1];(e>0||E!==0)&&(u.push(M,R,B),C+=3),(t>0||E!==r-1)&&(u.push(R,k,B),C+=3)}c.addGroup(f,C,0),f+=C}function y(v){const L=g,C=new fe,P=new A;let I=0;const E=v===!0?e:t,M=v===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const R=g;for(let k=0;k<=s;k++){const Z=k/s*l+o,j=Math.cos(Z),V=Math.sin(Z);P.x=E*V,P.y=m*M,P.z=E*j,h.push(P.x,P.y,P.z),d.push(0,M,0),C.x=j*.5+.5,C.y=V*.5*M+.5,p.push(C.x,C.y),g++}for(let k=0;k<s;k++){const B=L+k,Z=R+k;v===!0?u.push(Z,Z+1,B):u.push(Z+1,Z,B),I+=3}c.addGroup(f,I,v===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rh extends Rl{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Rl().fromJSON(s))}return this}}const gd={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=oh(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,p;if(n&&(r=Md(i,e,r,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let g=t;g<s;g+=t)h=i[g],d=i[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return ks(r,a,t,o,l,p,0),a}};function oh(i,e,t,n,s){let r,a;if(s===Ld(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Cl(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Cl(r,i[r],i[r+1],a);return a&&Zr(a,a.next)&&(Gs(a),a=a.next),a}function Ai(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||It(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ks(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Td(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?vd(i,n,s,r):_d(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Gs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xd(Ai(i),e,t),ks(i,e,t,n,s,r,2)):a===2&&yd(i,e,t,n,s,r):ks(Ai(i),e,t,n,s,r,1);break}}}function _d(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&is(s,o,r,l,a,c,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vd(i,e,t,n){const s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,_=o>l?o>c?o:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,f=wa(p,g,e,t,n),b=wa(_,m,e,t,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=f&&v&&v.z<=b;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&is(o,u,l,h,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&is(o,u,l,h,c,d,v.x,v.y)&&It(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&is(o,u,l,h,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&is(o,u,l,h,c,d,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xd(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Zr(s,r)&&ah(s,n,n.next,r)&&Hs(s,r)&&Hs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Gs(n),Gs(n.next),n=i=r),n=n.next}while(n!==i);return Ai(n)}function yd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cd(a,o)){let l=lh(a,o);a=Ai(a,a.next),l=Ai(l,l.next),ks(a,e,t,n,s,r,0),ks(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Md(i,e,t,n){const s=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=oh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Rd(c));for(s.sort(Sd),r=0;r<s.length;r++)t=Ed(s[r],t);return t}function Sd(i,e){return i.x-e.x}function Ed(i,e){const t=bd(i,e);if(!t)return e;const n=lh(t,i);return Ai(n,n.next),Ai(t,t.next)}function bd(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&is(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),Hs(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&wd(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function wd(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Td(i,e,t,n){let s=i;do s.z===0&&(s.z=wa(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ad(s)}function Ad(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function wa(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function is(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Cd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Pd(i,e)&&(Hs(i,e)&&Hs(e,i)&&Dd(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Zr(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function ah(i,e,t,n){const s=vr(It(i,e,t)),r=vr(It(i,e,n)),a=vr(It(t,n,i)),o=vr(It(t,n,e));return!!(s!==r&&a!==o||s===0&&_r(i,t,e)||r===0&&_r(i,n,e)||a===0&&_r(t,i,n)||o===0&&_r(t,e,n))}function _r(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vr(i){return i>0?1:i<0?-1:0}function Pd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ah(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hs(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Dd(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lh(i,e){const t=new Ta(i.i,i.x,i.y),n=new Ta(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cl(i,e,t,n){const s=new Ta(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ta(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ld(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ns{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ns.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Pl(e),Dl(n,e);let a=e.length;t.forEach(Pl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Dl(n,t[l]);const o=gd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Pl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ya extends rn{constructor(e=new rh([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Id;let y,v=!1,L,C,P,I;f&&(y=f.getSpacedPoints(u),v=!0,d=!1,L=f.computeFrenetFrames(u,!1),C=new A,P=new A,I=new A),d||(m=0,p=0,g=0,_=0);const E=o.extractPoints(c);let M=E.shape;const R=E.holes;if(!Ns.isClockWise(M)){M=M.reverse();for(let K=0,le=R.length;K<le;K++){const w=R[K];Ns.isClockWise(w)&&(R[K]=w.reverse())}}const B=Ns.triangulateShape(M,R),Z=M;for(let K=0,le=R.length;K<le;K++){const w=R[K];M=M.concat(w)}function j(K,le,w){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(le,w)}const V=M.length,ee=B.length;function Y(K,le,w){let Ce,de,Se;const ve=K.x-le.x,qe=K.y-le.y,we=w.x-K.x,T=w.y-K.y,x=ve*ve+qe*qe,X=ve*T-qe*we;if(Math.abs(X)>Number.EPSILON){const ie=Math.sqrt(x),ce=Math.sqrt(we*we+T*T),re=le.x-qe/ie,ke=le.y+ve/ie,Te=w.x-T/ce,De=w.y+we/ce,ht=((Te-re)*T-(De-ke)*we)/(ve*T-qe*we);Ce=re+ve*ht-K.x,de=ke+qe*ht-K.y;const Me=Ce*Ce+de*de;if(Me<=2)return new fe(Ce,de);Se=Math.sqrt(Me/2)}else{let ie=!1;ve>Number.EPSILON?we>Number.EPSILON&&(ie=!0):ve<-Number.EPSILON?we<-Number.EPSILON&&(ie=!0):Math.sign(qe)===Math.sign(T)&&(ie=!0),ie?(Ce=-qe,de=ve,Se=Math.sqrt(x)):(Ce=ve,de=qe,Se=Math.sqrt(x/2))}return new fe(Ce/Se,de/Se)}const me=[];for(let K=0,le=Z.length,w=le-1,Ce=K+1;K<le;K++,w++,Ce++)w===le&&(w=0),Ce===le&&(Ce=0),me[K]=Y(Z[K],Z[w],Z[Ce]);const te=[];let ge,Ge=me.concat();for(let K=0,le=R.length;K<le;K++){const w=R[K];ge=[];for(let Ce=0,de=w.length,Se=de-1,ve=Ce+1;Ce<de;Ce++,Se++,ve++)Se===de&&(Se=0),ve===de&&(ve=0),ge[Ce]=Y(w[Ce],w[Se],w[ve]);te.push(ge),Ge=Ge.concat(ge)}for(let K=0;K<m;K++){const le=K/m,w=p*Math.cos(le*Math.PI/2),Ce=g*Math.sin(le*Math.PI/2)+_;for(let de=0,Se=Z.length;de<Se;de++){const ve=j(Z[de],me[de],Ce);pe(ve.x,ve.y,-w)}for(let de=0,Se=R.length;de<Se;de++){const ve=R[de];ge=te[de];for(let qe=0,we=ve.length;qe<we;qe++){const T=j(ve[qe],ge[qe],Ce);pe(T.x,T.y,-w)}}}const se=g+_;for(let K=0;K<V;K++){const le=d?j(M[K],Ge[K],se):M[K];v?(P.copy(L.normals[0]).multiplyScalar(le.x),C.copy(L.binormals[0]).multiplyScalar(le.y),I.copy(y[0]).add(P).add(C),pe(I.x,I.y,I.z)):pe(le.x,le.y,0)}for(let K=1;K<=u;K++)for(let le=0;le<V;le++){const w=d?j(M[le],Ge[le],se):M[le];v?(P.copy(L.normals[K]).multiplyScalar(w.x),C.copy(L.binormals[K]).multiplyScalar(w.y),I.copy(y[K]).add(P).add(C),pe(I.x,I.y,I.z)):pe(w.x,w.y,h/u*K)}for(let K=m-1;K>=0;K--){const le=K/m,w=p*Math.cos(le*Math.PI/2),Ce=g*Math.sin(le*Math.PI/2)+_;for(let de=0,Se=Z.length;de<Se;de++){const ve=j(Z[de],me[de],Ce);pe(ve.x,ve.y,h+w)}for(let de=0,Se=R.length;de<Se;de++){const ve=R[de];ge=te[de];for(let qe=0,we=ve.length;qe<we;qe++){const T=j(ve[qe],ge[qe],Ce);v?pe(T.x,T.y+y[u-1].y,y[u-1].x+w):pe(T.x,T.y,h+w)}}}z(),$();function z(){const K=s.length/3;if(d){let le=0,w=V*le;for(let Ce=0;Ce<ee;Ce++){const de=B[Ce];O(de[2]+w,de[1]+w,de[0]+w)}le=u+m*2,w=V*le;for(let Ce=0;Ce<ee;Ce++){const de=B[Ce];O(de[0]+w,de[1]+w,de[2]+w)}}else{for(let le=0;le<ee;le++){const w=B[le];O(w[2],w[1],w[0])}for(let le=0;le<ee;le++){const w=B[le];O(w[0]+V*u,w[1]+V*u,w[2]+V*u)}}n.addGroup(K,s.length/3-K,0)}function $(){const K=s.length/3;let le=0;oe(Z,le),le+=Z.length;for(let w=0,Ce=R.length;w<Ce;w++){const de=R[w];oe(de,le),le+=de.length}n.addGroup(K,s.length/3-K,1)}function oe(K,le){let w=K.length;for(;--w>=0;){const Ce=w;let de=w-1;de<0&&(de=K.length-1);for(let Se=0,ve=u+m*2;Se<ve;Se++){const qe=V*Se,we=V*(Se+1),T=le+Ce+qe,x=le+de+qe,X=le+de+we,ie=le+Ce+we;ae(T,x,X,ie)}}}function pe(K,le,w){l.push(K),l.push(le),l.push(w)}function O(K,le,w){_e(K),_e(le),_e(w);const Ce=s.length/3,de=b.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);Ue(de[0]),Ue(de[1]),Ue(de[2])}function ae(K,le,w,Ce){_e(K),_e(le),_e(Ce),_e(le),_e(w),_e(Ce);const de=s.length/3,Se=b.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);Ue(Se[0]),Ue(Se[1]),Ue(Se[3]),Ue(Se[1]),Ue(Se[2]),Ue(Se[3])}function _e(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ue(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zd(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gr[s.type]().fromJSON(s)),new Ya(n,e.options)}}const Id={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new fe(r,a),new fe(o,l),new fe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-h),new fe(d,1-g),new fe(_,1-f)]:[new fe(o,1-l),new fe(u,1-h),new fe(p,1-g),new fe(m,1-f)]}};function zd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Kr extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const b=f*d-a;for(let y=0;y<c;y++){const v=y*h-r;g.push(v,-b,0),_.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){const y=b+c*f,v=b+c*(f+1),L=b+1+c*(f+1),C=b+1+c*f;p.push(y,v,C),p.push(v,L,C)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.width,e.height,e.widthSegments,e.heightSegments)}}class $r extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new A,d=new A,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const b=[],y=f/n;let v=0;f===0&&a===0?v=.5/t:f===n&&l===Math.PI&&(v=-.5/t);for(let L=0;L<=t;L++){const C=L/t;h.x=-e*Math.cos(s+C*r)*Math.sin(a+y*o),h.y=e*Math.cos(a+y*o),h.z=e*Math.sin(s+C*r)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(C+v,1-y),b.push(c++)}u.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){const y=u[f][b+1],v=u[f][b],L=u[f+1][b],C=u[f+1][b+1];(f!==0||a>0)&&p.push(y,v,C),(f!==n-1||l<Math.PI)&&p.push(v,L,C)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class jr extends rn{constructor(e=new ih(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new A,l=new A,c=new fe;let u=new A;const h=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2));function _(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),b(),f()}function m(y){u=e.getPointAt(y/t,u);const v=a.normals[y],L=a.binormals[y];for(let C=0;C<=s;C++){const P=C/s*Math.PI*2,I=Math.sin(P),E=-Math.cos(P);l.x=E*v.x+I*L.x,l.y=E*v.y+I*L.y,l.z=E*v.z+I*L.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function f(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){const L=(s+1)*(y-1)+(v-1),C=(s+1)*y+(v-1),P=(s+1)*y+v,I=(s+1)*(y-1)+v;g.push(L,C,I),g.push(C,P,I)}}function b(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new jr(new Gr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class bt extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ud extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Nd extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fd extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qa extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Od extends qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ao=new Ct,Ll=new A,Il=new A;class ch{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ll),Il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Il),t.updateMatrixWorld(),Ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zl=new Ct,As=new A,Ro=new A;class Bd extends ch{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),n.position.copy(As),Ro.copy(n.position),Ro.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ro),n.updateMatrixWorld(),s.makeTranslation(-As.x,-As.y,-As.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl)}}class hh extends qa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class uh extends Zc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kd extends ch{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hd extends qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new kd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Gd extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Vd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ul(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ul();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ul(){return performance.now()}const Nl=new Ct;class Wd{constructor(e,t,n=0,s=1/0){this.ray=new Xr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nl),this}intersectObject(e,t=!0,n=[]){return Aa(e,this,n,t),n.sort(Fl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Aa(e[s],this,n,t);return n.sort(Fl),n}}function Fl(i,e){return i.distance-e.distance}function Aa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Aa(r[a],e,t,!0)}}class Ol{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Xd extends Ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Bl(i,e,t,n){const s=Yd(n);switch(t){case Lc:return i*e;case zc:return i*e;case Uc:return i*e*2;case Nc:return i*e/s.components*s.byteLength;case Ua:return i*e/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case Na:return i*e*2/s.components*s.byteLength;case Ic:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Fa:return i*e*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case ta:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case ea:return Math.max(i,8)*Math.max(e,8)/2;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lr:case xa:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oc:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yd(i){switch(i){case Zn:case Cc:return{byteLength:1,components:1};case Os:case Pc:case Vs:return{byteLength:2,components:1};case Ia:case za:return{byteLength:2,components:4};case bi:case La:case Xn:return{byteLength:4,components:1};case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qd(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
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
#endif`,Nf=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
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
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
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
#endif`,qf=`struct PhysicalMaterial {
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
}`,Zf=`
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,n0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,a0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,M0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,T0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Zd,alphahash_pars_fragment:Kd,alphamap_fragment:$d,alphamap_pars_fragment:jd,alphatest_fragment:Jd,alphatest_pars_fragment:Qd,aomap_fragment:ef,aomap_pars_fragment:tf,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:of,bsdfs:af,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:_f,common:vf,cube_uv_reflection_fragment:xf,defaultnormal_vertex:yf,displacementmap_pars_vertex:Mf,displacementmap_vertex:Sf,emissivemap_fragment:Ef,emissivemap_pars_fragment:bf,colorspace_fragment:wf,colorspace_pars_fragment:Tf,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Hf,envmap_vertex:Df,fog_vertex:Lf,fog_pars_vertex:If,fog_fragment:zf,fog_pars_fragment:Uf,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:kf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:Yf,lights_physical_pars_fragment:qf,lights_fragment_begin:Zf,lights_fragment_maps:Kf,lights_fragment_end:$f,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:op,morphinstance_vertex:ap,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:Ep,premultiplied_alpha_fragment:bp,project_vertex:wp,dithering_fragment:Tp,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Dp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Ip,skinbase_vertex:zp,skinning_pars_vertex:Up,skinning_vertex:Np,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:Bp,tonemapping_fragment:kp,tonemapping_pars_fragment:Hp,transmission_fragment:Gp,transmission_pars_fragment:Vp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:Yp,worldpos_vertex:qp,background_vert:Zp,background_frag:Kp,backgroundCube_vert:$p,backgroundCube_frag:jp,cube_vert:Jp,cube_frag:Qp,depth_vert:e0,depth_frag:t0,distanceRGBA_vert:n0,distanceRGBA_frag:i0,equirect_vert:s0,equirect_frag:r0,linedashed_vert:o0,linedashed_frag:a0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:d0,meshmatcap_frag:f0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:_0,meshphysical_vert:v0,meshphysical_frag:x0,meshtoon_vert:y0,meshtoon_frag:M0,points_vert:S0,points_frag:E0,shadow_vert:b0,shadow_frag:w0,sprite_vert:T0,sprite_frag:A0},Be={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Pn={basic:{uniforms:tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ft(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:tn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:tn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new ft(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:tn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:tn([Be.points,Be.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:tn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:tn([Be.common,Be.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:tn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:tn([Be.sprite,Be.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:tn([Be.common,Be.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:tn([Be.lights,Be.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Pn.physical={uniforms:tn([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const xr={r:0,b:0,g:0},mi=new In,R0=new Ct;function C0(i,e,t,n,s,r,a){const o=new ft(0);let l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const L=g(y);L===null?f(o,l):L&&L.isColor&&(f(L,1),v=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){const L=g(v);L&&(L.isCubeTexture||L.mapping===Vr)?(u===void 0&&(u=new Ze(new it(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:gs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),mi.copy(v.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(R0.makeRotationFromEuler(mi)),u.material.toneMapped=yt.getTransfer(L.colorSpace)!==Tt,(h!==L||d!==L.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=L,d=L.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Ze(new Kr(2,2),new oi({name:"BackgroundMaterial",uniforms:gs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=yt.getTransfer(L.colorSpace)!==Tt,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||d!==L.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=L,d=L.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,v){y.getRGB(xr,qc(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,v,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:_,addToRenderList:m,dispose:b}}function P0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,R,k,B,Z){let j=!1;const V=h(B,k,R);r!==V&&(r=V,c(r.object)),j=p(M,B,k,Z),j&&g(M,B,k,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(M,R,k,B),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,R,k){const B=k.wireframe===!0;let Z=n[M.id];Z===void 0&&(Z={},n[M.id]=Z);let j=Z[R.id];j===void 0&&(j={},Z[R.id]=j);let V=j[B];return V===void 0&&(V=d(l()),j[B]=V),V}function d(M){const R=[],k=[],B=[];for(let Z=0;Z<t;Z++)R[Z]=0,k[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,R,k,B){const Z=r.attributes,j=R.attributes;let V=0;const ee=k.getAttributes();for(const Y in ee)if(ee[Y].location>=0){const te=Z[Y];let ge=j[Y];if(ge===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),te===void 0||te.attribute!==ge||ge&&te.data!==ge.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(M,R,k,B){const Z={},j=R.attributes;let V=0;const ee=k.getAttributes();for(const Y in ee)if(ee[Y].location>=0){let te=j[Y];te===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));const ge={};ge.attribute=te,te&&te.data&&(ge.data=te.data),Z[Y]=ge,V++}r.attributes=Z,r.attributesNum=V,r.index=B}function _(){const M=r.newAttributes;for(let R=0,k=M.length;R<k;R++)M[R]=0}function m(M){f(M,0)}function f(M,R){const k=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;k[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),Z[M]!==R&&(i.vertexAttribDivisor(M,R),Z[M]=R)}function b(){const M=r.newAttributes,R=r.enabledAttributes;for(let k=0,B=R.length;k<B;k++)R[k]!==M[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function y(M,R,k,B,Z,j,V){V===!0?i.vertexAttribIPointer(M,R,k,Z,j):i.vertexAttribPointer(M,R,k,B,Z,j)}function v(M,R,k,B){_();const Z=B.attributes,j=k.getAttributes(),V=R.defaultAttributeValues;for(const ee in j){const Y=j[ee];if(Y.location>=0){let me=Z[ee];if(me===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),me!==void 0){const te=me.normalized,ge=me.itemSize,Ge=e.get(me);if(Ge===void 0)continue;const se=Ge.buffer,z=Ge.type,$=Ge.bytesPerElement,oe=z===i.INT||z===i.UNSIGNED_INT||me.gpuType===La;if(me.isInterleavedBufferAttribute){const pe=me.data,O=pe.stride,ae=me.offset;if(pe.isInstancedInterleavedBuffer){for(let _e=0;_e<Y.locationSize;_e++)f(Y.location+_e,pe.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let _e=0;_e<Y.locationSize;_e++)m(Y.location+_e);i.bindBuffer(i.ARRAY_BUFFER,se);for(let _e=0;_e<Y.locationSize;_e++)y(Y.location+_e,ge/Y.locationSize,z,te,O*$,(ae+ge/Y.locationSize*_e)*$,oe)}else{if(me.isInstancedBufferAttribute){for(let pe=0;pe<Y.locationSize;pe++)f(Y.location+pe,me.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let pe=0;pe<Y.locationSize;pe++)m(Y.location+pe);i.bindBuffer(i.ARRAY_BUFFER,se);for(let pe=0;pe<Y.locationSize;pe++)y(Y.location+pe,ge/Y.locationSize,z,te,ge*$,ge/Y.locationSize*pe*$,oe)}}else if(V!==void 0){const te=V[ee];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(Y.location,te);break;case 3:i.vertexAttrib3fv(Y.location,te);break;case 4:i.vertexAttrib4fv(Y.location,te);break;default:i.vertexAttrib1fv(Y.location,te)}}}}b()}function L(){I();for(const M in n){const R=n[M];for(const k in R){const B=R[k];for(const Z in B)u(B[Z].object),delete B[Z];delete R[k]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const k in R){const B=R[k];for(const Z in B)u(B[Z].object),delete B[Z];delete R[k]}delete n[M.id]}function P(M){for(const R in n){const k=n[R];if(k[M.id]===void 0)continue;const B=k[M.id];for(const Z in B)u(B[Z].object),delete B[Z];delete k[M.id]}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function D0(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function L0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==wn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const I=P===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Zn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Xn&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:L,maxSamples:C}}function I0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ti,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const b=r?0:n,y=b*4;let v=f.clippingState||null;l.value=v,v=u(g,d,y,p);for(let L=0;L!==y;++L)v[L]=t[L];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,v=p;y!==_;++y,v+=4)a.copy(h[y]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function z0(i){let e=new WeakMap;function t(a,o){return o===Ko?a.mapping=hs:o===$o&&(a.mapping=us),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ko||o===$o)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ju(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ss=4,kl=[.125,.215,.35,.446,.526,.582],Mi=20,Co=new uh,Hl=new ft;let Po=null,Do=0,Lo=0,Io=!1;const xi=(1+Math.sqrt(5))/2,Zi=1/xi,Gl=[new A(-xi,Zi,0),new A(xi,Zi,0),new A(-Zi,0,xi),new A(Zi,0,xi),new A(0,xi,-Zi),new A(0,xi,Zi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Po=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Po,Do,Lo),this._renderer.xr.enabled=Io,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Po=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Vs,format:wn,colorSpace:ms,depthBuffer:!1},s=Wl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(r)),this._blurMaterial=N0(r,e,t)}return s}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Co)}_sceneToCubeUV(e,t,n,s){const o=new dn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Hl),u.toneMapping=si,u.autoClear=!1;const p=new Yr({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Ze(new it,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Hl),_=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const y=this._cubeSize;yr(s,b*y,f>2?y:0,y,y),u.setRenderTarget(s),_&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===hs||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;yr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Co)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gl[(s-r-1)%Gl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ze(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Mi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Mi;m>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const f=[];let b=0;for(let P=0;P<Mi;++P){const I=P/_,E=Math.exp(-I*I/2);f.push(E),P===0?b+=E:P<m&&(b+=2*E)}for(let P=0;P<f.length;P++)f[P]=f[P]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const v=this._sizeLods[s],L=3*v*(s>y-ss?s-y+ss:0),C=4*(this._cubeSize-v);yr(t,L,C,3*v,2*v),l.setRenderTarget(t),l.render(h,Co)}}function U0(i){const e=[],t=[],n=[];let s=i;const r=i-ss+1+kl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ss?l=kl[a-i+ss-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,b=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let C=0;C<p;C++){const P=C%3*2/3-1,I=C>2?0:-1,E=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];b.set(E,_*g*C),y.set(d,m*g*C);const M=[C,C,C,C,C,C];v.set(M,f*g*C)}const L=new rn;L.setAttribute("position",new An(b,_)),L.setAttribute("uv",new An(y,m)),L.setAttribute("faceIndex",new An(v,f)),e.push(L),s>ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wl(i,e,t){const n=new wi(i,e,t);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function N0(i,e,t){const n=new Float32Array(Mi),s=new A(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Xl(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Yl(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Za(){return`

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
	`}function F0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ko||l===$o,u=l===hs||l===us;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Vl(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Vl(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function O0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function B0(i,e,t,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const b=p.array;_=p.version;for(let y=0,v=b.length;y<v;y+=3){const L=b[y+0],C=b[y+1],P=b[y+2];d.push(L,C,C,P,P,L)}}else if(g!==void 0){const b=g.array;_=g.version;for(let y=0,v=b.length/3-1;y<v;y+=3){const L=y+0,C=y+1,P=y+2;d.push(L,C,C,P,P,L)}}else return;const m=new(Hc(d)?Yc:Xc)(d,1);m.version=_;const f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function k0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*_[b];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function H0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G0(i,e,t){const n=new WeakMap,s=new Rt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let L=o.attributes.position.count*v,C=1;L>e.maxTextureSize&&(C=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const P=new Float32Array(L*C*4*h),I=new Vc(P,L,C,h);I.type=Xn,I.needsUpdate=!0;const E=v*4;for(let R=0;R<h;R++){const k=f[R],B=b[R],Z=y[R],j=L*C*4*R;for(let V=0;V<k.count;V++){const ee=V*E;g===!0&&(s.fromBufferAttribute(k,V),P[j+ee+0]=s.x,P[j+ee+1]=s.y,P[j+ee+2]=s.z,P[j+ee+3]=0),_===!0&&(s.fromBufferAttribute(B,V),P[j+ee+4]=s.x,P[j+ee+5]=s.y,P[j+ee+6]=s.z,P[j+ee+7]=0),m===!0&&(s.fromBufferAttribute(Z,V),P[j+ee+8]=s.x,P[j+ee+9]=s.y,P[j+ee+10]=s.z,P[j+ee+11]=Z.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new fe(L,C)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function V0(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const fh=new sn,ql=new Qc(1,1),ph=new Vc,mh=new Nu,gh=new Kc,Zl=[],Kl=[],$l=new Float32Array(16),jl=new Float32Array(9),Jl=new Float32Array(4);function _s(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Zl[s];if(r===void 0&&(r=new Float32Array(s),Zl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jr(i,e){let t=Kl[e];t===void 0&&(t=new Int32Array(e),Kl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Z0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Jl.set(n),i.uniformMatrix2fv(this.addr,!1,Jl),Gt(t,n)}}function K0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;jl.set(n),i.uniformMatrix3fv(this.addr,!1,jl),Gt(t,n)}}function $0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;$l.set(n),i.uniformMatrix4fv(this.addr,!1,$l),Gt(t,n)}}function j0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function rm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=kc,r=ql):r=fh,t.setTexture2D(e||r,s)}function om(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mh,s)}function am(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gh,s)}function lm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ph,s)}function cm(i){switch(i){case 5126:return W0;case 35664:return X0;case 35665:return Y0;case 35666:return q0;case 35674:return Z0;case 35675:return K0;case 35676:return $0;case 5124:case 35670:return j0;case 35667:case 35671:return J0;case 35668:case 35672:return Q0;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return lm}}function hm(i,e){i.uniform1fv(this.addr,e)}function um(i,e){const t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function dm(i,e){const t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function fm(i,e){const t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function pm(i,e){const t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mm(i,e){const t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gm(i,e){const t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _m(i,e){i.uniform1iv(this.addr,e)}function vm(i,e){i.uniform2iv(this.addr,e)}function xm(i,e){i.uniform3iv(this.addr,e)}function ym(i,e){i.uniform4iv(this.addr,e)}function Mm(i,e){i.uniform1uiv(this.addr,e)}function Sm(i,e){i.uniform2uiv(this.addr,e)}function Em(i,e){i.uniform3uiv(this.addr,e)}function bm(i,e){i.uniform4uiv(this.addr,e)}function wm(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||fh,r[a])}function Tm(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mh,r[a])}function Am(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||gh,r[a])}function Rm(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ph,r[a])}function Cm(i){switch(i){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return vm;case 35668:case 35672:return xm;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return Sm;case 36295:return Em;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Rm}}class Pm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cm(t.type)}}class Dm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cm(t.type)}}class Lm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const zo=/(\w+)(\])?(\[|\.)?/g;function Ql(i,e){i.seq.push(e),i.map[e.id]=e}function Im(i,e,t){const n=i.name,s=n.length;for(zo.lastIndex=0;;){const r=zo.exec(n),a=zo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ql(t,c===void 0?new Pm(o,i,e):new Dm(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Lm(o),Ql(t,h)),t=h}}}class Ir{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Im(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function ec(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const zm=37297;let Um=0;function Nm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const tc=new ct;function Fm(i){yt._getMatrix(tc,yt.workingColorSpace,i);const e=`mat3( ${tc.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Nm(i.getShaderSource(e),a)}else return s}function Om(i,e){const t=Fm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bm(i,e){let t;switch(e){case Zh:t="Linear";break;case Kh:t="Reinhard";break;case $h:t="Cineon";break;case Ac:t="ACESFilmic";break;case Jh:t="AgX";break;case Qh:t="Neutral";break;case jh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Mr=new A;function km(){yt.getLuminanceCoefficients(Mr);const i=Mr.x.toFixed(4),e=Mr.y.toFixed(4),t=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function Gm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ds(i){return i!==""}function ic(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(i){return i.replace(Wm,Ym)}const Xm=new Map;function Ym(i,e){let t=dt[e];if(t===void 0){const n=Xm.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ra(t)}const qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(i){return i.replace(qm,Zm)}function Zm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Km(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function $m(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case us:e="ENVMAP_TYPE_CUBE";break;case Vr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function Jm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tc:e="ENVMAP_BLENDING_MULTIPLY";break;case Yh:e="ENVMAP_BLENDING_MIX";break;case qh:e="ENVMAP_BLENDING_ADD";break}return e}function Qm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function eg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Km(t),c=$m(t),u=jm(t),h=Jm(t),d=Qm(t),p=Hm(t),g=Gm(r),_=s.createProgram();let m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),f.length>0&&(f+=`
`)):(m=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),f=[oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?dt.tonemapping_pars_fragment:"",t.toneMapping!==si?Bm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Om("linearToOutputTexel",t.outputColorSpace),km(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),a=Ra(a),a=ic(a,t),a=sc(a,t),o=Ra(o),o=ic(o,t),o=sc(o,t),a=rc(a),o=rc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=b+m+a,v=b+f+o,L=ec(s,s.VERTEX_SHADER,y),C=ec(s,s.FRAGMENT_SHADER,v);s.attachShader(_,L),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(R){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(L).trim(),Z=s.getShaderInfoLog(C).trim();let j=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,C);else{const ee=nc(s,L,"vertex"),Y=nc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+ee+`
`+Y)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||Z==="")&&(V=!1);V&&(R.diagnostics={runnable:j,programLog:k,vertexShader:{log:B,prefix:m},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(L),s.deleteShader(C),I=new Ir(s,_),E=Vm(s,_)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,zm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Um++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=C,this}let tg=0;class ng{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ig(e),t.set(e,n)),n}}class ig{constructor(e){this.id=tg++,this.code=e,this.usedTimes=0}}function sg(i,e,t,n,s,r,a){const o=new Ba,l=new ng,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,R,k,B){const Z=k.fog,j=B.geometry,V=E.isMeshStandardMaterial?k.environment:null,ee=(E.isMeshStandardMaterial?t:e).get(E.envMap||V),Y=ee&&ee.mapping===Vr?ee.image.height:null,me=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const te=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ge=te!==void 0?te.length:0;let Ge=0;j.morphAttributes.position!==void 0&&(Ge=1),j.morphAttributes.normal!==void 0&&(Ge=2),j.morphAttributes.color!==void 0&&(Ge=3);let se,z,$,oe;if(me){const H=Pn[me];se=H.vertexShader,z=H.fragmentShader}else se=E.vertexShader,z=E.fragmentShader,l.update(E),$=l.getVertexShaderID(E),oe=l.getFragmentShaderID(E);const pe=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),ae=B.isInstancedMesh===!0,_e=B.isBatchedMesh===!0,Ue=!!E.map,K=!!E.matcap,le=!!ee,w=!!E.aoMap,Ce=!!E.lightMap,de=!!E.bumpMap,Se=!!E.normalMap,ve=!!E.displacementMap,qe=!!E.emissiveMap,we=!!E.metalnessMap,T=!!E.roughnessMap,x=E.anisotropy>0,X=E.clearcoat>0,ie=E.dispersion>0,ce=E.iridescence>0,re=E.sheen>0,ke=E.transmission>0,Te=x&&!!E.anisotropyMap,De=X&&!!E.clearcoatMap,ht=X&&!!E.clearcoatNormalMap,Me=X&&!!E.clearcoatRoughnessMap,Xe=ce&&!!E.iridescenceMap,Je=ce&&!!E.iridescenceThicknessMap,Qe=re&&!!E.sheenColorMap,Ne=re&&!!E.sheenRoughnessMap,ut=!!E.specularMap,Pe=!!E.specularColorMap,_t=!!E.specularIntensityMap,F=ke&&!!E.transmissionMap,Ae=ke&&!!E.thicknessMap,q=!!E.gradientMap,ue=!!E.alphaMap,He=E.alphaTest>0,Fe=!!E.alphaHash,U=!!E.extensions;let xe=si;E.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(xe=i.toneMapping);const he={shaderID:me,shaderType:E.type,shaderName:E.name,vertexShader:se,fragmentShader:z,defines:E.defines,customVertexShaderID:$,customFragmentShaderID:oe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:_e,batchingColor:_e&&B._colorsTexture!==null,instancing:ae,instancingColor:ae&&B.instanceColor!==null,instancingMorph:ae&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ms,alphaToCoverage:!!E.alphaToCoverage,map:Ue,matcap:K,envMap:le,envMapMode:le&&ee.mapping,envMapCubeUVHeight:Y,aoMap:w,lightMap:Ce,bumpMap:de,normalMap:Se,displacementMap:d&&ve,emissiveMap:qe,normalMapObjectSpace:Se&&E.normalMapType===iu,normalMapTangentSpace:Se&&E.normalMapType===Bc,metalnessMap:we,roughnessMap:T,anisotropy:x,anisotropyMap:Te,clearcoat:X,clearcoatMap:De,clearcoatNormalMap:ht,clearcoatRoughnessMap:Me,dispersion:ie,iridescence:ce,iridescenceMap:Xe,iridescenceThicknessMap:Je,sheen:re,sheenColorMap:Qe,sheenRoughnessMap:Ne,specularMap:ut,specularColorMap:Pe,specularIntensityMap:_t,transmission:ke,transmissionMap:F,thicknessMap:Ae,gradientMap:q,opaque:E.transparent===!1&&E.blending===os&&E.alphaToCoverage===!1,alphaMap:ue,alphaTest:He,alphaHash:Fe,combine:E.combine,mapUv:Ue&&_(E.map.channel),aoMapUv:w&&_(E.aoMap.channel),lightMapUv:Ce&&_(E.lightMap.channel),bumpMapUv:de&&_(E.bumpMap.channel),normalMapUv:Se&&_(E.normalMap.channel),displacementMapUv:ve&&_(E.displacementMap.channel),emissiveMapUv:qe&&_(E.emissiveMap.channel),metalnessMapUv:we&&_(E.metalnessMap.channel),roughnessMapUv:T&&_(E.roughnessMap.channel),anisotropyMapUv:Te&&_(E.anisotropyMap.channel),clearcoatMapUv:De&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&_(E.sheenRoughnessMap.channel),specularMapUv:ut&&_(E.specularMap.channel),specularColorMapUv:Pe&&_(E.specularColorMap.channel),specularIntensityMapUv:_t&&_(E.specularIntensityMap.channel),transmissionMapUv:F&&_(E.transmissionMap.channel),thicknessMapUv:Ae&&_(E.thicknessMap.channel),alphaMapUv:ue&&_(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Se||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(Ue||ue),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:O,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ue&&E.map.isVideoTexture===!0&&yt.getTransfer(E.map.colorSpace)===Tt,decodeVideoTextureEmissive:qe&&E.emissiveMap.isVideoTexture===!0&&yt.getTransfer(E.emissiveMap.colorSpace)===Tt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===vn,flipSided:E.side===ln,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:U&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(U&&E.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function f(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)M.push(R),M.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(b(M,E),y(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function b(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function y(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const M=g[E.type];let R;if(M){const k=Pn[M];R=Zu.clone(k.uniforms)}else R=E.uniforms;return R}function L(E,M){let R;for(let k=0,B=u.length;k<B;k++){const Z=u[k];if(Z.cacheKey===M){R=Z,++R.usedTimes;break}}return R===void 0&&(R=new eg(i,M,E,r),u.push(R)),R}function C(E){if(--E.usedTimes===0){const M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function P(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:L,releaseProgram:C,releaseShaderCache:P,programs:u,dispose:I}}function rg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function og(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ac(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,p,g,_,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function o(h,d,p,g,_,m){const f=a(h,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,g,_,m){const f=a(h,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||og),n.length>1&&n.sort(d||ac),s.length>1&&s.sort(d||ac)}function u(){for(let h=e,d=i.length;h<d;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ag(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new lc,i.set(n,[a])):s>=r.length?(a=new lc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new ft};break;case"SpotLight":t={position:new A,direction:new A,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function cg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let hg=0;function ug(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dg(i){const e=new lg,t=cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new Ct,a=new Ct;function o(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,b=0,y=0,v=0,L=0,C=0,P=0;c.sort(ug);for(let E=0,M=c.length;E<M;E++){const R=c[E],k=R.color,B=R.intensity,Z=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=k.r*B,h+=k.g*B,d+=k.b*B;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],B);P++}else if(R.isDirectionalLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const ee=R.shadow,Y=t.get(R);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=V,p++}else if(R.isSpotLight){const V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(k).multiplyScalar(B),V.distance=Z,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[_]=V;const ee=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,ee.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[_]=ee.matrix,R.castShadow){const Y=t.get(R);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=j,v++}_++}else if(R.isRectAreaLight){const V=e.get(R);V.color.copy(k).multiplyScalar(B),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const ee=R.shadow,Y=t.get(R);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,Y.shadowCameraNear=ee.camera.near,Y.shadowCameraFar=ee.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=V,g++}else if(R.isHemisphereLight){const V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(B),V.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[f]=V,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==b||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==L||I.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=b,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=L,I.numLightProbes=P,n.version=hg++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const y=c[f];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(y.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function cc(i){const e=new dg(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function fg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new cc(i),e.set(s,[o])):r>=a.length?(o=new cc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`;function gg(i,e,t){let n=new Ha;const s=new fe,r=new fe,a=new Rt,o=new Nd({depthPacking:nu}),l=new Fd,c={},u=t.maxTextureSize,h={[ri]:ln,[ln]:ri,[vn]:vn},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new rn;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let f=this.type;this.render=function(C,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ii),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=f!==Vn&&this.type===Vn,Z=f===Vn&&this.type!==Vn;for(let j=0,V=C.length;j<V;j++){const ee=C[j],Y=ee.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const me=Y.getFrameExtents();if(s.multiply(me),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,Y.mapSize.y=r.y)),Y.map===null||B===!0||Z===!0){const ge=this.type!==Vn?{minFilter:Tn,magFilter:Tn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new wi(s.x,s.y,ge),Y.map.texture.name=ee.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const te=Y.getViewportCount();for(let ge=0;ge<te;ge++){const Ge=Y.getViewport(ge);a.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),k.viewport(a),Y.updateMatrices(ee,ge),n=Y.getFrustum(),v(P,I,Y.camera,ee,this.type)}Y.isPointLightShadow!==!0&&this.type===Vn&&b(Y,I),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,R)};function b(C,P){const I=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new wi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,I,d,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,I,p,_,null)}function y(C,P,I,E){let M=null;const R=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const k=M.uuid,B=P.uuid;let Z=c[k];Z===void 0&&(Z={},c[k]=Z);let j=Z[B];j===void 0&&(j=M.clone(),Z[B]=j,P.addEventListener("dispose",L)),M=j}if(M.visible=P.visible,M.wireframe=P.wireframe,E===Vn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:h[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=I}return M}function v(C,P,I,E,M){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Vn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const B=e.update(C),Z=C.material;if(Array.isArray(Z)){const j=B.groups;for(let V=0,ee=j.length;V<ee;V++){const Y=j[V],me=Z[Y.materialIndex];if(me&&me.visible){const te=y(C,me,E,M);C.onBeforeShadow(i,C,P,I,B,te,Y),i.renderBufferDirect(I,null,B,te,C,Y),C.onAfterShadow(i,C,P,I,B,te,Y)}}}else if(Z.visible){const j=y(C,Z,E,M);C.onBeforeShadow(i,C,P,I,B,j,null),i.renderBufferDirect(I,null,B,j,C,null),C.onAfterShadow(i,C,P,I,B,j,null)}}const k=C.children;for(let B=0,Z=k.length;B<Z;B++)v(k[B],P,I,E,M)}function L(C){C.target.removeEventListener("dispose",L);for(const I in c){const E=c[I],M=C.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const _g={[Go]:Vo,[Wo]:qo,[Xo]:Zo,[cs]:Yo,[Vo]:Go,[qo]:Wo,[Zo]:Xo,[Yo]:cs};function vg(i,e){function t(){let F=!1;const Ae=new Rt;let q=null;const ue=new Rt(0,0,0,0);return{setMask:function(He){q!==He&&!F&&(i.colorMask(He,He,He,He),q=He)},setLocked:function(He){F=He},setClear:function(He,Fe,U,xe,he){he===!0&&(He*=xe,Fe*=xe,U*=xe),Ae.set(He,Fe,U,xe),ue.equals(Ae)===!1&&(i.clearColor(He,Fe,U,xe),ue.copy(Ae))},reset:function(){F=!1,q=null,ue.set(-1,0,0,0)}}}function n(){let F=!1,Ae=!1,q=null,ue=null,He=null;return{setReversed:function(Fe){if(Ae!==Fe){const U=e.get("EXT_clip_control");Ae?U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT):U.clipControlEXT(U.LOWER_LEFT_EXT,U.NEGATIVE_ONE_TO_ONE_EXT);const xe=He;He=null,this.setClear(xe)}Ae=Fe},getReversed:function(){return Ae},setTest:function(Fe){Fe?pe(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(Fe){q!==Fe&&!F&&(i.depthMask(Fe),q=Fe)},setFunc:function(Fe){if(Ae&&(Fe=_g[Fe]),ue!==Fe){switch(Fe){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Fe}},setLocked:function(Fe){F=Fe},setClear:function(Fe){He!==Fe&&(Ae&&(Fe=1-Fe),i.clearDepth(Fe),He=Fe)},reset:function(){F=!1,q=null,ue=null,He=null,Ae=!1}}}function s(){let F=!1,Ae=null,q=null,ue=null,He=null,Fe=null,U=null,xe=null,he=null;return{setTest:function(H){F||(H?pe(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(H){Ae!==H&&!F&&(i.stencilMask(H),Ae=H)},setFunc:function(H,Oe,D){(q!==H||ue!==Oe||He!==D)&&(i.stencilFunc(H,Oe,D),q=H,ue=Oe,He=D)},setOp:function(H,Oe,D){(Fe!==H||U!==Oe||xe!==D)&&(i.stencilOp(H,Oe,D),Fe=H,U=Oe,xe=D)},setLocked:function(H){F=H},setClear:function(H){he!==H&&(i.clearStencil(H),he=H)},reset:function(){F=!1,Ae=null,q=null,ue=null,He=null,Fe=null,U=null,xe=null,he=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,y=null,v=null,L=null,C=null,P=new ft(0,0,0),I=0,E=!1,M=null,R=null,k=null,B=null,Z=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ee=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=ee>=2);let me=null,te={};const ge=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),se=new Rt().fromArray(ge),z=new Rt().fromArray(Ge);function $(F,Ae,q,ue){const He=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(F,Fe),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let U=0;U<q;U++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(Ae+U,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Fe}const oe={};oe[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(cs),de(!1),Se(Qa),pe(i.CULL_FACE),w(ii);function pe(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function O(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function ae(F,Ae){return h[F]!==Ae?(i.bindFramebuffer(F,Ae),h[F]=Ae,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ae),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function _e(F,Ae){let q=p,ue=!1;if(F){q=d.get(Ae),q===void 0&&(q=[],d.set(Ae,q));const He=F.textures;if(q.length!==He.length||q[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,U=He.length;Fe<U;Fe++)q[Fe]=i.COLOR_ATTACHMENT0+Fe;q.length=He.length,ue=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ue=!0);ue&&i.drawBuffers(q)}function Ue(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const K={[yi]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};K[Dh]=i.MIN,K[Lh]=i.MAX;const le={[Ih]:i.ZERO,[zh]:i.ONE,[Uh]:i.SRC_COLOR,[ko]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function w(F,Ae,q,ue,He,Fe,U,xe,he,H){if(F===ii){_===!0&&(O(i.BLEND),_=!1);return}if(_===!1&&(pe(i.BLEND),_=!0),F!==Rh){if(F!==m||H!==E){if((f!==yi||v!==yi)&&(i.blendEquation(i.FUNC_ADD),f=yi,v=yi),H)switch(F){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,y=null,L=null,C=null,P.set(0,0,0),I=0,m=F,E=H}return}He=He||Ae,Fe=Fe||q,U=U||ue,(Ae!==f||He!==v)&&(i.blendEquationSeparate(K[Ae],K[He]),f=Ae,v=He),(q!==b||ue!==y||Fe!==L||U!==C)&&(i.blendFuncSeparate(le[q],le[ue],le[Fe],le[U]),b=q,y=ue,L=Fe,C=U),(xe.equals(P)===!1||he!==I)&&(i.blendColor(xe.r,xe.g,xe.b,he),P.copy(xe),I=he),m=F,E=!1}function Ce(F,Ae){F.side===vn?O(i.CULL_FACE):pe(i.CULL_FACE);let q=F.side===ln;Ae&&(q=!q),de(q),F.blending===os&&F.transparent===!1?w(ii):w(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const ue=F.stencilWrite;o.setTest(ue),ue&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Se(F){F!==Th?(pe(i.CULL_FACE),F!==R&&(F===Qa?i.cullFace(i.BACK):F===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),R=F}function ve(F){F!==k&&(V&&i.lineWidth(F),k=F)}function qe(F,Ae,q){F?(pe(i.POLYGON_OFFSET_FILL),(B!==Ae||Z!==q)&&(i.polygonOffset(Ae,q),B=Ae,Z=q)):O(i.POLYGON_OFFSET_FILL)}function we(F){F?pe(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+j-1),me!==F&&(i.activeTexture(F),me=F)}function x(F,Ae,q){q===void 0&&(me===null?q=i.TEXTURE0+j-1:q=me);let ue=te[q];ue===void 0&&(ue={type:void 0,texture:void 0},te[q]=ue),(ue.type!==F||ue.texture!==Ae)&&(me!==q&&(i.activeTexture(q),me=q),i.bindTexture(F,Ae||oe[F]),ue.type=F,ue.texture=Ae)}function X(){const F=te[me];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xe(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Je(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(F){se.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),se.copy(F))}function Ne(F){z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),z.copy(F))}function ut(F,Ae){let q=c.get(Ae);q===void 0&&(q=new WeakMap,c.set(Ae,q));let ue=q.get(F);ue===void 0&&(ue=i.getUniformBlockIndex(Ae,F.name),q.set(F,ue))}function Pe(F,Ae){const ue=c.get(Ae).get(F);l.get(Ae)!==ue&&(i.uniformBlockBinding(Ae,ue,F.__bindingPointIndex),l.set(Ae,ue))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},me=null,te={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,y=null,v=null,L=null,C=null,P=new ft(0,0,0),I=0,E=!1,M=null,R=null,k=null,B=null,Z=null,se.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:O,bindFramebuffer:ae,drawBuffers:_e,useProgram:Ue,setBlending:w,setMaterial:Ce,setFlipSided:de,setCullFace:Se,setLineWidth:ve,setPolygonOffset:qe,setScissorTest:we,activeTexture:T,bindTexture:x,unbindTexture:X,compressedTexImage2D:ie,compressedTexImage3D:ce,texImage2D:Xe,texImage3D:Je,updateUBOMapping:ut,uniformBlockBinding:Pe,texStorage2D:ht,texStorage3D:Me,texSubImage2D:re,texSubImage3D:ke,compressedTexSubImage2D:Te,compressedTexSubImage3D:De,scissor:Qe,viewport:Ne,reset:_t}}function xg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Or("canvas")}function _(T,x,X){let ie=1;const ce=we(T);if((ce.width>X||ce.height>X)&&(ie=X/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const re=Math.floor(ie*ce.width),ke=Math.floor(ie*ce.height);h===void 0&&(h=g(re,ke));const Te=x?g(re,ke):h;return Te.width=re,Te.height=ke,Te.getContext("2d").drawImage(T,0,0,re,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+re+"x"+ke+")."),Te}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,x,X,ie,ce=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let re=x;if(x===i.RED&&(X===i.FLOAT&&(re=i.R32F),X===i.HALF_FLOAT&&(re=i.R16F),X===i.UNSIGNED_BYTE&&(re=i.R8)),x===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.R8UI),X===i.UNSIGNED_SHORT&&(re=i.R16UI),X===i.UNSIGNED_INT&&(re=i.R32UI),X===i.BYTE&&(re=i.R8I),X===i.SHORT&&(re=i.R16I),X===i.INT&&(re=i.R32I)),x===i.RG&&(X===i.FLOAT&&(re=i.RG32F),X===i.HALF_FLOAT&&(re=i.RG16F),X===i.UNSIGNED_BYTE&&(re=i.RG8)),x===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RG8UI),X===i.UNSIGNED_SHORT&&(re=i.RG16UI),X===i.UNSIGNED_INT&&(re=i.RG32UI),X===i.BYTE&&(re=i.RG8I),X===i.SHORT&&(re=i.RG16I),X===i.INT&&(re=i.RG32I)),x===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RGB8UI),X===i.UNSIGNED_SHORT&&(re=i.RGB16UI),X===i.UNSIGNED_INT&&(re=i.RGB32UI),X===i.BYTE&&(re=i.RGB8I),X===i.SHORT&&(re=i.RGB16I),X===i.INT&&(re=i.RGB32I)),x===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),X===i.UNSIGNED_INT&&(re=i.RGBA32UI),X===i.BYTE&&(re=i.RGBA8I),X===i.SHORT&&(re=i.RGBA16I),X===i.INT&&(re=i.RGBA32I)),x===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),x===i.RGBA){const ke=ce?Nr:yt.getTransfer(ie);X===i.FLOAT&&(re=i.RGBA32F),X===i.HALF_FLOAT&&(re=i.RGBA16F),X===i.UNSIGNED_BYTE&&(re=ke===Tt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(T,x){let X;return T?x===null||x===bi||x===fs?X=i.DEPTH24_STENCIL8:x===Xn?X=i.DEPTH32F_STENCIL8:x===Os&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===bi||x===fs?X=i.DEPTH_COMPONENT24:x===Xn?X=i.DEPTH_COMPONENT32F:x===Os&&(X=i.DEPTH_COMPONENT16),X}function L(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Tn&&T.minFilter!==Dn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function C(T){const x=T.target;x.removeEventListener("dispose",C),I(x),x.isVideoTexture&&u.delete(x)}function P(T){const x=T.target;x.removeEventListener("dispose",P),M(x)}function I(T){const x=n.get(T);if(x.__webglInit===void 0)return;const X=T.source,ie=d.get(X);if(ie){const ce=ie[x.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&E(T),Object.keys(ie).length===0&&d.delete(X)}n.remove(T)}function E(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const X=T.source,ie=d.get(X);delete ie[x.__cacheKey],a.memory.textures--}function M(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(x.__webglFramebuffer[ie]))for(let ce=0;ce<x.__webglFramebuffer[ie].length;ce++)i.deleteFramebuffer(x.__webglFramebuffer[ie][ce]);else i.deleteFramebuffer(x.__webglFramebuffer[ie]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ie])}else{if(Array.isArray(x.__webglFramebuffer))for(let ie=0;ie<x.__webglFramebuffer.length;ie++)i.deleteFramebuffer(x.__webglFramebuffer[ie]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ie=0;ie<x.__webglColorRenderbuffer.length;ie++)x.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ie]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const X=T.textures;for(let ie=0,ce=X.length;ie<ce;ie++){const re=n.get(X[ie]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(X[ie])}n.remove(T)}let R=0;function k(){R=0}function B(){const T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function Z(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function j(T,x){const X=n.get(T);if(T.isVideoTexture&&ve(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){const ie=T.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(X,T,x);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+x)}function V(T,x){const X=n.get(T);if(T.version>0&&X.__version!==T.version){z(X,T,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+x)}function ee(T,x){const X=n.get(T);if(T.version>0&&X.__version!==T.version){z(X,T,x);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+x)}function Y(T,x){const X=n.get(T);if(T.version>0&&X.__version!==T.version){$(X,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+x)}const me={[ds]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},te={[Tn]:i.NEAREST,[eu]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},ge={[su]:i.NEVER,[hu]:i.ALWAYS,[ru]:i.LESS,[kc]:i.LEQUAL,[ou]:i.EQUAL,[cu]:i.GEQUAL,[au]:i.GREATER,[lu]:i.NOTEQUAL};function Ge(T,x){if(x.type===Xn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Dn||x.magFilter===eo||x.magFilter===qs||x.magFilter===Ei||x.minFilter===Dn||x.minFilter===eo||x.minFilter===qs||x.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,me[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,me[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,me[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,te[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,te[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ge[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tn||x.minFilter!==qs&&x.minFilter!==Ei||x.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function se(T,x){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",C));const ie=x.source;let ce=d.get(ie);ce===void 0&&(ce={},d.set(ie,ce));const re=Z(x);if(re!==T.__cacheKey){ce[re]===void 0&&(ce[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ce[re].usedTimes++;const ke=ce[T.__cacheKey];ke!==void 0&&(ce[T.__cacheKey].usedTimes--,ke.usedTimes===0&&E(x)),T.__cacheKey=re,T.__webglTexture=ce[re].texture}return X}function z(T,x,X){let ie=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ie=i.TEXTURE_3D);const ce=se(T,x),re=x.source;t.bindTexture(ie,T.__webglTexture,i.TEXTURE0+X);const ke=n.get(re);if(re.version!==ke.__version||ce===!0){t.activeTexture(i.TEXTURE0+X);const Te=yt.getPrimaries(yt.workingColorSpace),De=x.colorSpace===Wn?null:yt.getPrimaries(x.colorSpace),ht=x.colorSpace===Wn||Te===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Me=_(x.image,!1,s.maxTextureSize);Me=qe(x,Me);const Xe=r.convert(x.format,x.colorSpace),Je=r.convert(x.type);let Qe=y(x.internalFormat,Xe,Je,x.colorSpace,x.isVideoTexture);Ge(ie,x);let Ne;const ut=x.mipmaps,Pe=x.isVideoTexture!==!0,_t=ke.__version===void 0||ce===!0,F=re.dataReady,Ae=L(x,Me);if(x.isDepthTexture)Qe=v(x.format===ps,x.type),_t&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,Qe,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,Qe,Me.width,Me.height,0,Xe,Je,null));else if(x.isDataTexture)if(ut.length>0){Pe&&_t&&t.texStorage2D(i.TEXTURE_2D,Ae,Qe,ut[0].width,ut[0].height);for(let q=0,ue=ut.length;q<ue;q++)Ne=ut[q],Pe?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ne.width,Ne.height,Xe,Je,Ne.data):t.texImage2D(i.TEXTURE_2D,q,Qe,Ne.width,Ne.height,0,Xe,Je,Ne.data);x.generateMipmaps=!1}else Pe?(_t&&t.texStorage2D(i.TEXTURE_2D,Ae,Qe,Me.width,Me.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Xe,Je,Me.data)):t.texImage2D(i.TEXTURE_2D,0,Qe,Me.width,Me.height,0,Xe,Je,Me.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Pe&&_t&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Qe,ut[0].width,ut[0].height,Me.depth);for(let q=0,ue=ut.length;q<ue;q++)if(Ne=ut[q],x.format!==wn)if(Xe!==null)if(Pe){if(F)if(x.layerUpdates.size>0){const He=Bl(Ne.width,Ne.height,x.format,x.type);for(const Fe of x.layerUpdates){const U=Ne.data.subarray(Fe*He/Ne.data.BYTES_PER_ELEMENT,(Fe+1)*He/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Fe,Ne.width,Ne.height,1,Xe,U)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ne.width,Ne.height,Me.depth,Xe,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Qe,Ne.width,Ne.height,Me.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ne.width,Ne.height,Me.depth,Xe,Je,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Qe,Ne.width,Ne.height,Me.depth,0,Xe,Je,Ne.data)}else{Pe&&_t&&t.texStorage2D(i.TEXTURE_2D,Ae,Qe,ut[0].width,ut[0].height);for(let q=0,ue=ut.length;q<ue;q++)Ne=ut[q],x.format!==wn?Xe!==null?Pe?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ne.width,Ne.height,Xe,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Qe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ne.width,Ne.height,Xe,Je,Ne.data):t.texImage2D(i.TEXTURE_2D,q,Qe,Ne.width,Ne.height,0,Xe,Je,Ne.data)}else if(x.isDataArrayTexture)if(Pe){if(_t&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Qe,Me.width,Me.height,Me.depth),F)if(x.layerUpdates.size>0){const q=Bl(Me.width,Me.height,x.format,x.type);for(const ue of x.layerUpdates){const He=Me.data.subarray(ue*q/Me.data.BYTES_PER_ELEMENT,(ue+1)*q/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,Me.width,Me.height,1,Xe,Je,He)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Xe,Je,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Qe,Me.width,Me.height,Me.depth,0,Xe,Je,Me.data);else if(x.isData3DTexture)Pe?(_t&&t.texStorage3D(i.TEXTURE_3D,Ae,Qe,Me.width,Me.height,Me.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Xe,Je,Me.data)):t.texImage3D(i.TEXTURE_3D,0,Qe,Me.width,Me.height,Me.depth,0,Xe,Je,Me.data);else if(x.isFramebufferTexture){if(_t)if(Pe)t.texStorage2D(i.TEXTURE_2D,Ae,Qe,Me.width,Me.height);else{let q=Me.width,ue=Me.height;for(let He=0;He<Ae;He++)t.texImage2D(i.TEXTURE_2D,He,Qe,q,ue,0,Xe,Je,null),q>>=1,ue>>=1}}else if(ut.length>0){if(Pe&&_t){const q=we(ut[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Qe,q.width,q.height)}for(let q=0,ue=ut.length;q<ue;q++)Ne=ut[q],Pe?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Xe,Je,Ne):t.texImage2D(i.TEXTURE_2D,q,Qe,Xe,Je,Ne);x.generateMipmaps=!1}else if(Pe){if(_t){const q=we(Me);t.texStorage2D(i.TEXTURE_2D,Ae,Qe,q.width,q.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,Je,Me)}else t.texImage2D(i.TEXTURE_2D,0,Qe,Xe,Je,Me);m(x)&&f(ie),ke.__version=re.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function $(T,x,X){if(x.image.length!==6)return;const ie=se(T,x),ce=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);const re=n.get(ce);if(ce.version!==re.__version||ie===!0){t.activeTexture(i.TEXTURE0+X);const ke=yt.getPrimaries(yt.workingColorSpace),Te=x.colorSpace===Wn?null:yt.getPrimaries(x.colorSpace),De=x.colorSpace===Wn||ke===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const ht=x.isCompressedTexture||x.image[0].isCompressedTexture,Me=x.image[0]&&x.image[0].isDataTexture,Xe=[];for(let ue=0;ue<6;ue++)!ht&&!Me?Xe[ue]=_(x.image[ue],!0,s.maxCubemapSize):Xe[ue]=Me?x.image[ue].image:x.image[ue],Xe[ue]=qe(x,Xe[ue]);const Je=Xe[0],Qe=r.convert(x.format,x.colorSpace),Ne=r.convert(x.type),ut=y(x.internalFormat,Qe,Ne,x.colorSpace),Pe=x.isVideoTexture!==!0,_t=re.__version===void 0||ie===!0,F=ce.dataReady;let Ae=L(x,Je);Ge(i.TEXTURE_CUBE_MAP,x);let q;if(ht){Pe&&_t&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,ut,Je.width,Je.height);for(let ue=0;ue<6;ue++){q=Xe[ue].mipmaps;for(let He=0;He<q.length;He++){const Fe=q[He];x.format!==wn?Qe!==null?Pe?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,Fe.width,Fe.height,Qe,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,ut,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,Fe.width,Fe.height,Qe,Ne,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,ut,Fe.width,Fe.height,0,Qe,Ne,Fe.data)}}}else{if(q=x.mipmaps,Pe&&_t){q.length>0&&Ae++;const ue=we(Xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,ut,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Me){Pe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Xe[ue].width,Xe[ue].height,Qe,Ne,Xe[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ut,Xe[ue].width,Xe[ue].height,0,Qe,Ne,Xe[ue].data);for(let He=0;He<q.length;He++){const U=q[He].image[ue].image;Pe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,U.width,U.height,Qe,Ne,U.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,ut,U.width,U.height,0,Qe,Ne,U.data)}}else{Pe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Qe,Ne,Xe[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ut,Qe,Ne,Xe[ue]);for(let He=0;He<q.length;He++){const Fe=q[He];Pe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,Qe,Ne,Fe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,ut,Qe,Ne,Fe.image[ue])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),re.__version=ce.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function oe(T,x,X,ie,ce,re){const ke=r.convert(X.format,X.colorSpace),Te=r.convert(X.type),De=y(X.internalFormat,ke,Te,X.colorSpace),ht=n.get(x),Me=n.get(X);if(Me.__renderTarget=x,!ht.__hasExternalTextures){const Xe=Math.max(1,x.width>>re),Je=Math.max(1,x.height>>re);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,re,De,Xe,Je,x.depth,0,ke,Te,null):t.texImage2D(ce,re,De,Xe,Je,0,ke,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ce,Me.__webglTexture,0,de(x)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ce,Me.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(T,x,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const ie=x.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,re=v(x.stencilBuffer,ce),ke=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=de(x);Se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,re,x.width,x.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,re,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,T)}else{const ie=x.textures;for(let ce=0;ce<ie.length;ce++){const re=ie[ce],ke=r.convert(re.format,re.colorSpace),Te=r.convert(re.type),De=y(re.internalFormat,ke,Te,re.colorSpace),ht=de(x);X&&Se(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,De,x.width,x.height):Se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,De,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,De,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function O(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=n.get(x.depthTexture);ie.__renderTarget=x,(!ie.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);const ce=ie.__webglTexture,re=de(x);if(x.depthTexture.format===as)Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(x.depthTexture.format===ps)Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ae(T){const x=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const ie=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ie){const ce=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),x.__depthDisposeCallback=ce}x.__boundDepthTexture=ie}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");O(x.__webglFramebuffer,T)}else if(X){x.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ie]),x.__webglDepthbuffer[ie]===void 0)x.__webglDepthbuffer[ie]=i.createRenderbuffer(),pe(x.__webglDepthbuffer[ie],T,!1);else{const ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),pe(x.__webglDepthbuffer,T,!1);else{const ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(T,x,X){const ie=n.get(T);x!==void 0&&oe(ie.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ae(T)}function Ue(T){const x=T.texture,X=n.get(T),ie=n.get(x);T.addEventListener("dispose",P);const ce=T.textures,re=T.isWebGLCubeRenderTarget===!0,ke=ce.length>1;if(ke||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=x.version,a.memory.textures++),re){X.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer[Te]=[];for(let De=0;De<x.mipmaps.length;De++)X.__webglFramebuffer[Te][De]=i.createFramebuffer()}else X.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer=[];for(let Te=0;Te<x.mipmaps.length;Te++)X.__webglFramebuffer[Te]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ke)for(let Te=0,De=ce.length;Te<De;Te++){const ht=n.get(ce[Te]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Se(T)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Te=0;Te<ce.length;Te++){const De=ce[Te];X.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Te]);const ht=r.convert(De.format,De.colorSpace),Me=r.convert(De.type),Xe=y(De.internalFormat,ht,Me,De.colorSpace,T.isXRRenderTarget===!0),Je=de(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Xe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,X.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(X.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,x);for(let Te=0;Te<6;Te++)if(x.mipmaps&&x.mipmaps.length>0)for(let De=0;De<x.mipmaps.length;De++)oe(X.__webglFramebuffer[Te][De],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,De);else oe(X.__webglFramebuffer[Te],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Te=0,De=ce.length;Te<De;Te++){const ht=ce[Te],Me=n.get(ht);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),Ge(i.TEXTURE_2D,ht),oe(X.__webglFramebuffer,T,ht,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),m(ht)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Te=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ie.__webglTexture),Ge(Te,x),x.mipmaps&&x.mipmaps.length>0)for(let De=0;De<x.mipmaps.length;De++)oe(X.__webglFramebuffer[De],T,x,i.COLOR_ATTACHMENT0,Te,De);else oe(X.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Te,0);m(x)&&f(Te),t.unbindTexture()}T.depthBuffer&&ae(T)}function K(T){const x=T.textures;for(let X=0,ie=x.length;X<ie;X++){const ce=x[X];if(m(ce)){const re=b(T),ke=n.get(ce).__webglTexture;t.bindTexture(re,ke),f(re),t.unbindTexture()}}}const le=[],w=[];function Ce(T){if(T.samples>0){if(Se(T)===!1){const x=T.textures,X=T.width,ie=T.height;let ce=i.COLOR_BUFFER_BIT;const re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(T),Te=x.length>1;if(Te)for(let De=0;De<x.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let De=0;De<x.length;De++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[De]);const ht=n.get(x[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,X,ie,0,0,X,ie,ce,i.NEAREST),l===!0&&(le.length=0,w.length=0,le.push(i.COLOR_ATTACHMENT0+De),T.depthBuffer&&T.resolveDepthBuffer===!1&&(le.push(re),w.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let De=0;De<x.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ke.__webglColorRenderbuffer[De]);const ht=n.get(x[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,ht,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function de(T){return Math.min(s.maxSamples,T.samples)}function Se(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ve(T){const x=a.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function qe(T,x){const X=T.colorSpace,ie=T.format,ce=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==ms&&X!==Wn&&(yt.getTransfer(X)===Tt?(ie!==wn||ce!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),x}function we(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=Y,this.rebindTextures=_e,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Se}function yg(i,e){function t(n,s=Wn){let r;const a=yt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.BYTE;if(n===Pc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===wn)return i.RGBA;if(n===zc)return i.LUMINANCE;if(n===Uc)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===Fc)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Dr)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Qo||n===ea||n===ta)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===va)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lr||n===xa||n===ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lr)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Ma||n===Sa||n===Ea)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Mg={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`;class bg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new sn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:Sg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Kr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wg extends Ri{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=new bg,m=t.getContextAttributes();let f=null,b=null;const y=[],v=[],L=new fe;let C=null;const P=new dn;P.viewport=new Rt;const I=new dn;I.viewport=new Rt;const E=[P,I],M=new Gd;let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=y[z];return $===void 0&&($=new Uo,y[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=y[z];return $===void 0&&($=new Uo,y[z]=$),$.getGripSpace()},this.getHand=function(z){let $=y[z];return $===void 0&&($=new Uo,y[z]=$),$.getHandSpace()};function B(z){const $=v.indexOf(z.inputSource);if($===-1)return;const oe=y[$];oe!==void 0&&(oe.update(z.inputSource,z.frame,c||a),oe.dispatchEvent({type:z.type,data:z.inputSource}))}function Z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",j);for(let z=0;z<y.length;z++){const $=v[z];$!==null&&(v[z]=null,y[z].disconnect($))}R=null,k=null,_.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,b=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let oe=null,pe=null,O=null;m.depth&&(O=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?ps:as,pe=m.stencil?fs:bi);const ae={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new wi(d.textureWidth,d.textureHeight,{format:wn,type:Zn,depthTexture:new Qc(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new wi(p.framebufferWidth,p.framebufferHeight,{format:wn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(z){for(let $=0;$<z.removed.length;$++){const oe=z.removed[$],pe=v.indexOf(oe);pe>=0&&(v[pe]=null,y[pe].disconnect(oe))}for(let $=0;$<z.added.length;$++){const oe=z.added[$];let pe=v.indexOf(oe);if(pe===-1){for(let ae=0;ae<y.length;ae++)if(ae>=v.length){v.push(oe),pe=ae;break}else if(v[ae]===null){v[ae]=oe,pe=ae;break}if(pe===-1)break}const O=y[pe];O&&O.connect(oe)}}const V=new A,ee=new A;function Y(z,$,oe){V.setFromMatrixPosition($.matrixWorld),ee.setFromMatrixPosition(oe.matrixWorld);const pe=V.distanceTo(ee),O=$.projectionMatrix.elements,ae=oe.projectionMatrix.elements,_e=O[14]/(O[10]-1),Ue=O[14]/(O[10]+1),K=(O[9]+1)/O[5],le=(O[9]-1)/O[5],w=(O[8]-1)/O[0],Ce=(ae[8]+1)/ae[0],de=_e*w,Se=_e*Ce,ve=pe/(-w+Ce),qe=ve*-w;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(qe),z.translateZ(ve),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),O[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const we=_e+ve,T=Ue+ve,x=de-qe,X=Se+(pe-qe),ie=K*Ue/T*we,ce=le*Ue/T*we;z.projectionMatrix.makePerspective(x,X,ie,ce,we,T),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function me(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let $=z.near,oe=z.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(oe=_.depthFar)),M.near=I.near=P.near=$,M.far=I.far=P.far=oe,(R!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,k=M.far),P.layers.mask=z.layers.mask|2,I.layers.mask=z.layers.mask|4,M.layers.mask=P.layers.mask|I.layers.mask;const pe=z.parent,O=M.cameras;me(M,pe);for(let ae=0;ae<O.length;ae++)me(O[ae],pe);O.length===2?Y(M,P,I):M.projectionMatrix.copy(P.projectionMatrix),te(z,M,pe)};function te(z,$,oe){oe===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(oe.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Bs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ge=null;function Ge(z,$){if(u=$.getViewerPose(c||a),g=$,u!==null){const oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let pe=!1;oe.length!==M.cameras.length&&(M.cameras.length=0,pe=!0);for(let ae=0;ae<oe.length;ae++){const _e=oe[ae];let Ue=null;if(p!==null)Ue=p.getViewport(_e);else{const le=h.getViewSubImage(d,_e);Ue=le.viewport,ae===0&&(e.setRenderTargetTextures(b,le.colorTexture,d.ignoreDepthValues?void 0:le.depthStencilTexture),e.setRenderTarget(b))}let K=E[ae];K===void 0&&(K=new dn,K.layers.enable(ae),K.viewport=new Rt,E[ae]=K),K.matrix.fromArray(_e.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(_e.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ae===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pe===!0&&M.cameras.push(K)}const O=s.enabledFeatures;if(O&&O.includes("depth-sensing")){const ae=h.getDepthInformation(oe[0]);ae&&ae.isValid&&ae.texture&&_.init(e,ae,s.renderState)}}for(let oe=0;oe<y.length;oe++){const pe=v[oe],O=y[oe];pe!==null&&O!==void 0&&O.update(pe,$,c||a)}ge&&ge(z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const se=new dh;se.setAnimationLoop(Ge),this.setAnimationLoop=function(z){ge=z},this.dispose=function(){}}}const gi=new In,Tg=new Ct;function Ag(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,qc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=e.get(f),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(gi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const v=y.program;n.uniformBlockBinding(b,v)}function c(b,y){let v=s[b.id];v===void 0&&(g(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",m));const L=y.program;n.updateUBOMapping(b,L);const C=e.render.frame;r[b.id]!==C&&(d(b),r[b.id]=C)}function u(b){const y=h();b.__bindingPointIndex=y;const v=i.createBuffer(),L=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const y=s[b.id],v=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,P=v.length;C<P;C++){const I=Array.isArray(v[C])?v[C]:[v[C]];for(let E=0,M=I.length;E<M;E++){const R=I[E];if(p(R,C,E,L)===!0){const k=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let Z=0;for(let j=0;j<B.length;j++){const V=B[j],ee=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+Z,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,Z),Z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,v,L){const C=b.value,P=y+"_"+v;if(L[P]===void 0)return typeof C=="number"||typeof C=="boolean"?L[P]=C:L[P]=C.clone(),!0;{const I=L[P];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return L[P]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(b){const y=b.uniforms;let v=0;const L=16;for(let P=0,I=y.length;P<I;P++){const E=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,R=E.length;M<R;M++){const k=E[M],B=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,j=B.length;Z<j;Z++){const V=B[Z],ee=_(V),Y=v%L,me=Y%ee.boundary,te=Y+me;v+=me,te!==0&&L-te<ee.storage&&(v+=L-te),k.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=ee.storage}}}const C=v%L;return C>0&&(v+=L-C),b.__size=v,b.__cache={},this}function _(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){const y=b.target;y.removeEventListener("dispose",m);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Cg{constructor(e={}){const{canvas:t=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=si,this.toneMappingExposure=1;const v=this;let L=!1,C=0,P=0,I=null,E=-1,M=null;const R=new Rt,k=new Rt;let B=null;const Z=new ft(0);let j=0,V=t.width,ee=t.height,Y=1,me=null,te=null;const ge=new Rt(0,0,V,ee),Ge=new Rt(0,0,V,ee);let se=!1;const z=new Ha;let $=!1,oe=!1;this.transmissionResolutionScale=1;const pe=new Ct,O=new Ct,ae=new A,_e=new Rt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function le(){return I===null?Y:1}let w=n;function Ce(S,G){return t.getContext(S,G)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Da}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),w===null){const G="webgl2";if(w=Ce(G,S),w===null)throw Ce(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let de,Se,ve,qe,we,T,x,X,ie,ce,re,ke,Te,De,ht,Me,Xe,Je,Qe,Ne,ut,Pe,_t,F;function Ae(){de=new O0(w),de.init(),Pe=new yg(w,de),Se=new L0(w,de,e,Pe),ve=new vg(w,de),Se.reverseDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),qe=new H0(w),we=new rg,T=new xg(w,de,ve,we,Se,Pe,qe),x=new z0(v),X=new F0(v),ie=new qd(w),_t=new P0(w,ie),ce=new B0(w,ie,qe,_t),re=new V0(w,ce,ie,qe),Qe=new G0(w,Se,T),Me=new I0(we),ke=new sg(v,x,X,de,Se,_t,Me),Te=new Ag(v,we),De=new ag,ht=new fg(de),Je=new C0(v,x,X,ve,re,p,l),Xe=new gg(v,re,Se),F=new Rg(w,qe,Se,ve),Ne=new D0(w,de,qe),ut=new k0(w,de,qe),qe.programs=ke.programs,v.capabilities=Se,v.extensions=de,v.properties=we,v.renderLists=De,v.shadowMap=Xe,v.state=ve,v.info=qe}Ae();const q=new wg(v,w);this.xr=q,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const S=de.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=de.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(V,ee,!1))},this.getSize=function(S){return S.set(V,ee)},this.setSize=function(S,G,J=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,ee=G,t.width=Math.floor(S*Y),t.height=Math.floor(G*Y),J===!0&&(t.style.width=S+"px",t.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(V*Y,ee*Y).floor()},this.setDrawingBufferSize=function(S,G,J){V=S,ee=G,Y=J,t.width=Math.floor(S*J),t.height=Math.floor(G*J),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(ge)},this.setViewport=function(S,G,J,Q){S.isVector4?ge.set(S.x,S.y,S.z,S.w):ge.set(S,G,J,Q),ve.viewport(R.copy(ge).multiplyScalar(Y).round())},this.getScissor=function(S){return S.copy(Ge)},this.setScissor=function(S,G,J,Q){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,G,J,Q),ve.scissor(k.copy(Ge).multiplyScalar(Y).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(S){ve.setScissorTest(se=S)},this.setOpaqueSort=function(S){me=S},this.setTransparentSort=function(S){te=S},this.getClearColor=function(S){return S.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(S=!0,G=!0,J=!0){let Q=0;if(S){let W=!1;if(I!==null){const Ee=I.texture.format;W=Ee===Fa||Ee===Na||Ee===Ua}if(W){const Ee=I.texture.type,We=Ee===Zn||Ee===bi||Ee===Os||Ee===fs||Ee===Ia||Ee===za,Ke=Je.getClearColor(),$e=Je.getClearAlpha(),rt=Ke.r,ot=Ke.g,et=Ke.b;We?(g[0]=rt,g[1]=ot,g[2]=et,g[3]=$e,w.clearBufferuiv(w.COLOR,0,g)):(_[0]=rt,_[1]=ot,_[2]=et,_[3]=$e,w.clearBufferiv(w.COLOR,0,_))}else Q|=w.COLOR_BUFFER_BIT}G&&(Q|=w.DEPTH_BUFFER_BIT),J&&(Q|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Je.dispose(),De.dispose(),ht.dispose(),we.dispose(),x.dispose(),X.dispose(),re.dispose(),_t.dispose(),F.dispose(),ke.dispose(),q.dispose(),q.removeEventListener("sessionstart",ne),q.removeEventListener("sessionend",be),Le.stop()};function ue(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const S=qe.autoReset,G=Xe.enabled,J=Xe.autoUpdate,Q=Xe.needsUpdate,W=Xe.type;Ae(),qe.autoReset=S,Xe.enabled=G,Xe.autoUpdate=J,Xe.needsUpdate=Q,Xe.type=W}function Fe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function U(S){const G=S.target;G.removeEventListener("dispose",U),xe(G)}function xe(S){he(S),we.remove(S)}function he(S){const G=we.get(S).programs;G!==void 0&&(G.forEach(function(J){ke.releaseProgram(J)}),S.isShaderMaterial&&ke.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,J,Q,W,Ee){G===null&&(G=Ue);const We=W.isMesh&&W.matrixWorld.determinant()<0,Ke=Nt(S,G,J,Q,W);ve.setMaterial(Q,We);let $e=J.index,rt=1;if(Q.wireframe===!0){if($e=ce.getWireframeAttribute(J),$e===void 0)return;rt=2}const ot=J.drawRange,et=J.attributes.position;let vt=ot.start*rt,St=(ot.start+ot.count)*rt;Ee!==null&&(vt=Math.max(vt,Ee.start*rt),St=Math.min(St,(Ee.start+Ee.count)*rt)),$e!==null?(vt=Math.max(vt,0),St=Math.min(St,$e.count)):et!=null&&(vt=Math.max(vt,0),St=Math.min(St,et.count));const Ft=St-vt;if(Ft<0||Ft===1/0)return;_t.setup(W,Q,Ke,J,$e);let zt,xt=Ne;if($e!==null&&(zt=ie.get($e),xt=ut,xt.setIndex(zt)),W.isMesh)Q.wireframe===!0?(ve.setLineWidth(Q.wireframeLinewidth*le()),xt.setMode(w.LINES)):xt.setMode(w.TRIANGLES);else if(W.isLine){let tt=Q.linewidth;tt===void 0&&(tt=1),ve.setLineWidth(tt*le()),W.isLineSegments?xt.setMode(w.LINES):W.isLineLoop?xt.setMode(w.LINE_LOOP):xt.setMode(w.LINE_STRIP)}else W.isPoints?xt.setMode(w.POINTS):W.isSprite&&xt.setMode(w.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const tt=W._multiDrawStarts,Xt=W._multiDrawCounts,Et=W._multiDrawCount,yn=$e?ie.get($e).bytesPerElement:1,Pi=we.get(Q).currentProgram.getUniforms();for(let cn=0;cn<Et;cn++)Pi.setValue(w,"_gl_DrawID",cn),xt.render(tt[cn]/yn,Xt[cn])}else if(W.isInstancedMesh)xt.renderInstances(vt,Ft,W.count);else if(J.isInstancedBufferGeometry){const tt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Xt=Math.min(J.instanceCount,tt);xt.renderInstances(vt,Ft,Xt)}else xt.render(vt,Ft)};function H(S,G,J){S.transparent===!0&&S.side===vn&&S.forceSinglePass===!1?(S.side=ln,S.needsUpdate=!0,at(S,G,J),S.side=ri,S.needsUpdate=!0,at(S,G,J),S.side=vn):at(S,G,J)}this.compile=function(S,G,J=null){J===null&&(J=S),f=ht.get(J),f.init(G),y.push(f),J.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),S!==J&&S.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();const Q=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Ee=W.material;if(Ee)if(Array.isArray(Ee))for(let We=0;We<Ee.length;We++){const Ke=Ee[We];H(Ke,J,W),Q.add(Ke)}else H(Ee,J,W),Q.add(Ee)}),y.pop(),f=null,Q},this.compileAsync=function(S,G,J=null){const Q=this.compile(S,G,J);return new Promise(W=>{function Ee(){if(Q.forEach(function(We){we.get(We).currentProgram.isReady()&&Q.delete(We)}),Q.size===0){W(S);return}setTimeout(Ee,10)}de.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Oe=null;function D(S){Oe&&Oe(S)}function ne(){Le.stop()}function be(){Le.start()}const Le=new dh;Le.setAnimationLoop(D),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(S){Oe=S,q.setAnimationLoop(S),S===null?Le.stop():Le.start()},q.addEventListener("sessionstart",ne),q.addEventListener("sessionend",be),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(G),G=q.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,G,I),f=ht.get(S,y.length),f.init(G),y.push(f),O.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z.setFromProjectionMatrix(O),oe=this.localClippingEnabled,$=Me.init(this.clippingPlanes,oe),m=De.get(S,b.length),m.init(),b.push(m),q.enabled===!0&&q.isPresenting===!0){const Ee=v.xr.getDepthSensingMesh();Ee!==null&&ze(Ee,G,-1/0,v.sortObjects)}ze(S,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(me,te),K=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,K&&Je.addToRenderList(m,S),this.info.render.frame++,$===!0&&Me.beginShadows();const J=f.state.shadowsArray;Xe.render(J,S,G),$===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,W=m.transmissive;if(f.setupLights(),G.isArrayCamera){const Ee=G.cameras;if(W.length>0)for(let We=0,Ke=Ee.length;We<Ke;We++){const $e=Ee[We];Ye(Q,W,S,$e)}K&&Je.render(S);for(let We=0,Ke=Ee.length;We<Ke;We++){const $e=Ee[We];Re(m,S,$e,$e.viewport)}}else W.length>0&&Ye(Q,W,S,G),K&&Je.render(S),Re(m,S,G);I!==null&&P===0&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,G),_t.resetDefaultState(),E=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],$===!0&&Me.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ze(S,G,J,Q){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||z.intersectsSprite(S)){Q&&_e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(O);const We=re.update(S),Ke=S.material;Ke.visible&&m.push(S,We,Ke,J,_e.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||z.intersectsObject(S))){const We=re.update(S),Ke=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),_e.copy(S.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),_e.copy(We.boundingSphere.center)),_e.applyMatrix4(S.matrixWorld).applyMatrix4(O)),Array.isArray(Ke)){const $e=We.groups;for(let rt=0,ot=$e.length;rt<ot;rt++){const et=$e[rt],vt=Ke[et.materialIndex];vt&&vt.visible&&m.push(S,We,vt,J,_e.z,et)}}else Ke.visible&&m.push(S,We,Ke,J,_e.z,null)}}const Ee=S.children;for(let We=0,Ke=Ee.length;We<Ke;We++)ze(Ee[We],G,J,Q)}function Re(S,G,J,Q){const W=S.opaque,Ee=S.transmissive,We=S.transparent;f.setupLightsView(J),$===!0&&Me.setGlobalState(v.clippingPlanes,J),Q&&ve.viewport(R.copy(Q)),W.length>0&&Ve(W,G,J),Ee.length>0&&Ve(Ee,G,J),We.length>0&&Ve(We,G,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Ye(S,G,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new wi(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Vs:Zn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));const Ee=f.state.transmissionRenderTarget[Q.id],We=Q.viewport||R;Ee.setSize(We.z*v.transmissionResolutionScale,We.w*v.transmissionResolutionScale);const Ke=v.getRenderTarget();v.setRenderTarget(Ee),v.getClearColor(Z),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),K&&Je.render(J);const $e=v.toneMapping;v.toneMapping=si;const rt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),$===!0&&Me.setGlobalState(v.clippingPlanes,Q),Ve(S,J,Q),T.updateMultisampleRenderTarget(Ee),T.updateRenderTargetMipmap(Ee),de.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let et=0,vt=G.length;et<vt;et++){const St=G[et],Ft=St.object,zt=St.geometry,xt=St.material,tt=St.group;if(xt.side===vn&&Ft.layers.test(Q.layers)){const Xt=xt.side;xt.side=ln,xt.needsUpdate=!0,nt(Ft,J,Q,zt,xt,tt),xt.side=Xt,xt.needsUpdate=!0,ot=!0}}ot===!0&&(T.updateMultisampleRenderTarget(Ee),T.updateRenderTargetMipmap(Ee))}v.setRenderTarget(Ke),v.setClearColor(Z,j),rt!==void 0&&(Q.viewport=rt),v.toneMapping=$e}function Ve(S,G,J){const Q=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Ee=S.length;W<Ee;W++){const We=S[W],Ke=We.object,$e=We.geometry,rt=Q===null?We.material:Q,ot=We.group;Ke.layers.test(J.layers)&&nt(Ke,G,J,$e,rt,ot)}}function nt(S,G,J,Q,W,Ee){S.onBeforeRender(v,G,J,Q,W,Ee),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(v,G,J,Q,S,Ee),W.transparent===!0&&W.side===vn&&W.forceSinglePass===!1?(W.side=ln,W.needsUpdate=!0,v.renderBufferDirect(J,G,Q,W,S,Ee),W.side=ri,W.needsUpdate=!0,v.renderBufferDirect(J,G,Q,W,S,Ee),W.side=vn):v.renderBufferDirect(J,G,Q,W,S,Ee),S.onAfterRender(v,G,J,Q,W,Ee)}function at(S,G,J){G.isScene!==!0&&(G=Ue);const Q=we.get(S),W=f.state.lights,Ee=f.state.shadowsArray,We=W.state.version,Ke=ke.getParameters(S,W.state,Ee,G,J),$e=ke.getProgramCacheKey(Ke);let rt=Q.programs;Q.environment=S.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(S.isMeshStandardMaterial?X:x).get(S.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,rt===void 0&&(S.addEventListener("dispose",U),rt=new Map,Q.programs=rt);let ot=rt.get($e);if(ot!==void 0){if(Q.currentProgram===ot&&Q.lightsStateVersion===We)return Dt(S,Ke),ot}else Ke.uniforms=ke.getUniforms(S),S.onBeforeCompile(Ke,v),ot=ke.acquireProgram(Ke,$e),rt.set($e,ot),Q.uniforms=Ke.uniforms;const et=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(et.clippingPlanes=Me.uniform),Dt(S,Ke),Q.needsLights=Wt(S),Q.lightsStateVersion=We,Q.needsLights&&(et.ambientLightColor.value=W.state.ambient,et.lightProbe.value=W.state.probe,et.directionalLights.value=W.state.directional,et.directionalLightShadows.value=W.state.directionalShadow,et.spotLights.value=W.state.spot,et.spotLightShadows.value=W.state.spotShadow,et.rectAreaLights.value=W.state.rectArea,et.ltc_1.value=W.state.rectAreaLTC1,et.ltc_2.value=W.state.rectAreaLTC2,et.pointLights.value=W.state.point,et.pointLightShadows.value=W.state.pointShadow,et.hemisphereLights.value=W.state.hemi,et.directionalShadowMap.value=W.state.directionalShadowMap,et.directionalShadowMatrix.value=W.state.directionalShadowMatrix,et.spotShadowMap.value=W.state.spotShadowMap,et.spotLightMatrix.value=W.state.spotLightMatrix,et.spotLightMap.value=W.state.spotLightMap,et.pointShadowMap.value=W.state.pointShadowMap,et.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=ot,Q.uniformsList=null,ot}function Pt(S){if(S.uniformsList===null){const G=S.currentProgram.getUniforms();S.uniformsList=Ir.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function Dt(S,G){const J=we.get(S);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Nt(S,G,J,Q,W){G.isScene!==!0&&(G=Ue),T.resetTextureUnits();const Ee=G.fog,We=Q.isMeshStandardMaterial?G.environment:null,Ke=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ms,$e=(Q.isMeshStandardMaterial?X:x).get(Q.envMap||We),rt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ot=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),et=!!J.morphAttributes.position,vt=!!J.morphAttributes.normal,St=!!J.morphAttributes.color;let Ft=si;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ft=v.toneMapping);const zt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xt=zt!==void 0?zt.length:0,tt=we.get(Q),Xt=f.state.lights;if($===!0&&(oe===!0||S!==M)){const jt=S===M&&Q.id===E;Me.setState(Q,S,jt)}let Et=!1;Q.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Xt.state.version||tt.outputColorSpace!==Ke||W.isBatchedMesh&&tt.batching===!1||!W.isBatchedMesh&&tt.batching===!0||W.isBatchedMesh&&tt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&tt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&tt.instancing===!1||!W.isInstancedMesh&&tt.instancing===!0||W.isSkinnedMesh&&tt.skinning===!1||!W.isSkinnedMesh&&tt.skinning===!0||W.isInstancedMesh&&tt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&tt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&tt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&tt.instancingMorph===!1&&W.morphTexture!==null||tt.envMap!==$e||Q.fog===!0&&tt.fog!==Ee||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Me.numPlanes||tt.numIntersection!==Me.numIntersection)||tt.vertexAlphas!==rt||tt.vertexTangents!==ot||tt.morphTargets!==et||tt.morphNormals!==vt||tt.morphColors!==St||tt.toneMapping!==Ft||tt.morphTargetsCount!==xt)&&(Et=!0):(Et=!0,tt.__version=Q.version);let yn=tt.currentProgram;Et===!0&&(yn=at(Q,G,W));let Pi=!1,cn=!1,vs=!1;const Lt=yn.getUniforms(),pn=tt.uniforms;if(ve.useProgram(yn.program)&&(Pi=!0,cn=!0,vs=!0),Q.id!==E&&(E=Q.id,cn=!0),Pi||M!==S){ve.buffers.depth.getReversed()?(pe.copy(S.projectionMatrix),Cu(pe),Pu(pe),Lt.setValue(w,"projectionMatrix",pe)):Lt.setValue(w,"projectionMatrix",S.projectionMatrix),Lt.setValue(w,"viewMatrix",S.matrixWorldInverse);const on=Lt.map.cameraPosition;on!==void 0&&on.setValue(w,ae.setFromMatrixPosition(S.matrixWorld)),Se.logarithmicDepthBuffer&&Lt.setValue(w,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Lt.setValue(w,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,cn=!0,vs=!0)}if(W.isSkinnedMesh){Lt.setOptional(w,W,"bindMatrix"),Lt.setOptional(w,W,"bindMatrixInverse");const jt=W.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Lt.setValue(w,"boneTexture",jt.boneTexture,T))}W.isBatchedMesh&&(Lt.setOptional(w,W,"batchingTexture"),Lt.setValue(w,"batchingTexture",W._matricesTexture,T),Lt.setOptional(w,W,"batchingIdTexture"),Lt.setValue(w,"batchingIdTexture",W._indirectTexture,T),Lt.setOptional(w,W,"batchingColorTexture"),W._colorsTexture!==null&&Lt.setValue(w,"batchingColorTexture",W._colorsTexture,T));const mn=J.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&Qe.update(W,J,yn),(cn||tt.receiveShadow!==W.receiveShadow)&&(tt.receiveShadow=W.receiveShadow,Lt.setValue(w,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(pn.envMap.value=$e,pn.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(pn.envMapIntensity.value=G.environmentIntensity),cn&&(Lt.setValue(w,"toneMappingExposure",v.toneMappingExposure),tt.needsLights&&qt(pn,vs),Ee&&Q.fog===!0&&Te.refreshFogUniforms(pn,Ee),Te.refreshMaterialUniforms(pn,Q,Y,ee,f.state.transmissionRenderTarget[S.id]),Ir.upload(w,Pt(tt),pn,T)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ir.upload(w,Pt(tt),pn,T),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Lt.setValue(w,"center",W.center),Lt.setValue(w,"modelViewMatrix",W.modelViewMatrix),Lt.setValue(w,"normalMatrix",W.normalMatrix),Lt.setValue(w,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const jt=Q.uniformsGroups;for(let on=0,Qr=jt.length;on<Qr;on++){const hi=jt[on];F.update(hi,yn),F.bind(hi,yn)}}return yn}function qt(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Wt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,G,J){we.get(S.texture).__webglTexture=G,we.get(S.depthTexture).__webglTexture=J;const Q=we.get(S);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,G){const J=we.get(S);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};const fn=w.createFramebuffer();this.setRenderTarget=function(S,G=0,J=0){I=S,C=G,P=J;let Q=!0,W=null,Ee=!1,We=!1;if(S){const $e=we.get(S);if($e.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(w.FRAMEBUFFER,null),Q=!1;else if($e.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if($e.__hasExternalTextures)T.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const et=S.depthTexture;if($e.__boundDepthTexture!==et){if(et!==null&&we.has(et)&&(S.width!==et.image.width||S.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const rt=S.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(We=!0);const ot=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ot[G])?W=ot[G][J]:W=ot[G],Ee=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?W=we.get(S).__webglMultisampledFramebuffer:Array.isArray(ot)?W=ot[J]:W=ot,R.copy(S.viewport),k.copy(S.scissor),B=S.scissorTest}else R.copy(ge).multiplyScalar(Y).floor(),k.copy(Ge).multiplyScalar(Y).floor(),B=se;if(J!==0&&(W=fn),ve.bindFramebuffer(w.FRAMEBUFFER,W)&&Q&&ve.drawBuffers(S,W),ve.viewport(R),ve.scissor(k),ve.setScissorTest(B),Ee){const $e=we.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+G,$e.__webglTexture,J)}else if(We){const $e=we.get(S.texture),rt=G;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,$e.__webglTexture,J,rt)}else if(S!==null&&J!==0){const $e=we.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,$e.__webglTexture,J)}E=-1},this.readRenderTargetPixels=function(S,G,J,Q,W,Ee,We){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&We!==void 0&&(Ke=Ke[We]),Ke){ve.bindFramebuffer(w.FRAMEBUFFER,Ke);try{const $e=S.texture,rt=$e.format,ot=$e.type;if(!Se.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-Q&&J>=0&&J<=S.height-W&&w.readPixels(G,J,Q,W,Pe.convert(rt),Pe.convert(ot),Ee)}finally{const $e=I!==null?we.get(I).__webglFramebuffer:null;ve.bindFramebuffer(w.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(S,G,J,Q,W,Ee,We){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&We!==void 0&&(Ke=Ke[We]),Ke){const $e=S.texture,rt=$e.format,ot=$e.type;if(!Se.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=S.width-Q&&J>=0&&J<=S.height-W){ve.bindFramebuffer(w.FRAMEBUFFER,Ke);const et=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,et),w.bufferData(w.PIXEL_PACK_BUFFER,Ee.byteLength,w.STREAM_READ),w.readPixels(G,J,Q,W,Pe.convert(rt),Pe.convert(ot),0);const vt=I!==null?we.get(I).__webglFramebuffer:null;ve.bindFramebuffer(w.FRAMEBUFFER,vt);const St=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ru(w,St,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,et),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Ee),w.deleteBuffer(et),w.deleteSync(St),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,G=null,J=0){S.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1]);const Q=Math.pow(2,-J),W=Math.floor(S.image.width*Q),Ee=Math.floor(S.image.height*Q),We=G!==null?G.x:0,Ke=G!==null?G.y:0;T.setTexture2D(S,0),w.copyTexSubImage2D(w.TEXTURE_2D,J,0,0,We,Ke,W,Ee),ve.unbindTexture()};const ci=w.createFramebuffer(),Ys=w.createFramebuffer();this.copyTextureToTexture=function(S,G,J=null,Q=null,W=0,Ee=null){S.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,S=arguments[1],G=arguments[2],Ee=arguments[3]||0,J=null),Ee===null&&(W!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=W,W=0):Ee=0);let We,Ke,$e,rt,ot,et,vt,St,Ft;const zt=S.isCompressedTexture?S.mipmaps[Ee]:S.image;if(J!==null)We=J.max.x-J.min.x,Ke=J.max.y-J.min.y,$e=J.isBox3?J.max.z-J.min.z:1,rt=J.min.x,ot=J.min.y,et=J.isBox3?J.min.z:0;else{const mn=Math.pow(2,-W);We=Math.floor(zt.width*mn),Ke=Math.floor(zt.height*mn),S.isDataArrayTexture?$e=zt.depth:S.isData3DTexture?$e=Math.floor(zt.depth*mn):$e=1,rt=0,ot=0,et=0}Q!==null?(vt=Q.x,St=Q.y,Ft=Q.z):(vt=0,St=0,Ft=0);const xt=Pe.convert(G.format),tt=Pe.convert(G.type);let Xt;G.isData3DTexture?(T.setTexture3D(G,0),Xt=w.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(T.setTexture2DArray(G,0),Xt=w.TEXTURE_2D_ARRAY):(T.setTexture2D(G,0),Xt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,G.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,G.unpackAlignment);const Et=w.getParameter(w.UNPACK_ROW_LENGTH),yn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Pi=w.getParameter(w.UNPACK_SKIP_PIXELS),cn=w.getParameter(w.UNPACK_SKIP_ROWS),vs=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,zt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,zt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,rt),w.pixelStorei(w.UNPACK_SKIP_ROWS,ot),w.pixelStorei(w.UNPACK_SKIP_IMAGES,et);const Lt=S.isDataArrayTexture||S.isData3DTexture,pn=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){const mn=we.get(S),jt=we.get(G),on=we.get(mn.__renderTarget),Qr=we.get(jt.__renderTarget);ve.bindFramebuffer(w.READ_FRAMEBUFFER,on.__webglFramebuffer),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let hi=0;hi<$e;hi++)Lt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,we.get(S).__webglTexture,W,et+hi),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,we.get(G).__webglTexture,Ee,Ft+hi)),w.blitFramebuffer(rt,ot,We,Ke,vt,St,We,Ke,w.DEPTH_BUFFER_BIT,w.NEAREST);ve.bindFramebuffer(w.READ_FRAMEBUFFER,null),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||we.has(S)){const mn=we.get(S),jt=we.get(G);ve.bindFramebuffer(w.READ_FRAMEBUFFER,ci),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ys);for(let on=0;on<$e;on++)Lt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,mn.__webglTexture,W,et+on):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,mn.__webglTexture,W),pn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,jt.__webglTexture,Ee,Ft+on):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,jt.__webglTexture,Ee),W!==0?w.blitFramebuffer(rt,ot,We,Ke,vt,St,We,Ke,w.COLOR_BUFFER_BIT,w.NEAREST):pn?w.copyTexSubImage3D(Xt,Ee,vt,St,Ft+on,rt,ot,We,Ke):w.copyTexSubImage2D(Xt,Ee,vt,St,rt,ot,We,Ke);ve.bindFramebuffer(w.READ_FRAMEBUFFER,null),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else pn?S.isDataTexture||S.isData3DTexture?w.texSubImage3D(Xt,Ee,vt,St,Ft,We,Ke,$e,xt,tt,zt.data):G.isCompressedArrayTexture?w.compressedTexSubImage3D(Xt,Ee,vt,St,Ft,We,Ke,$e,xt,zt.data):w.texSubImage3D(Xt,Ee,vt,St,Ft,We,Ke,$e,xt,tt,zt):S.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Ee,vt,St,We,Ke,xt,tt,zt.data):S.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Ee,vt,St,zt.width,zt.height,xt,zt.data):w.texSubImage2D(w.TEXTURE_2D,Ee,vt,St,We,Ke,xt,tt,zt);w.pixelStorei(w.UNPACK_ROW_LENGTH,Et),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,yn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Pi),w.pixelStorei(w.UNPACK_SKIP_ROWS,cn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,vs),Ee===0&&G.generateMipmaps&&w.generateMipmap(Xt),ve.unbindTexture()},this.copyTextureToTexture3D=function(S,G,J=null,Q=null,W=0){return S.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,S=arguments[2],G=arguments[3],W=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,G,J,Q,W)},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),ve.unbindTexture()},this.resetState=function(){C=0,P=0,I=null,ve.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}const _h=191,vh=140,je=4.5,ni=4,en=.25,Yt=.15,Rs=1.5,Cs=1.2,Pg=1.1,Dg=1.2,Cn=2.15,kn=2.45,hc=3.2,Ie={x1:-26,z1:-6,x2:24,z2:40},ai=[{id:"paint",name:"Малярный участок",bounds:{x1:0,z1:0,x2:14.5,z2:7},areaM2:101.5,powerKw:73,spawnPoint:{x:7.25,z:5.2,yaw:0},orbitTarget:{x:7.25,y:1.5,z:3},floorType:"epoxy",ceilingHeight:je,description:"Участок порошковой окраски: две печи полимеризации по 24 кВт, камера напыления с монорельсом и приточно-вытяжная вентиляция 25 кВт.",color:"#ef4444"},{id:"office",name:"Кабинет",bounds:{x1:14.5,z1:0,x2:18,z2:7},areaM2:24.5,powerKw:0,spawnPoint:{x:16.25,z:4.5,yaw:0},orbitTarget:{x:16.25,y:1.2,z:3.5},floorType:"tile",ceilingHeight:je,description:"Административно-инженерный кабинет технолога и мастера участка.",color:"#3b82f6"},{id:"receiving",name:"Приемка деталей и коридор",bounds:{x1:0,z1:7,x2:18,z2:15},subRects:[{x1:0,z1:7,x2:8,z2:15},{x1:8,z1:12,x2:18,z2:15}],areaM2:94,powerKw:0,spawnPoint:{x:6.2,z:13.4,yaw:Math.PI/2},orbitTarget:{x:5.5,y:1.2,z:11},floorType:"concrete",ceilingHeight:je,description:"Зона приемки заготовок с погрузочными воротами 3600 мм, боковым входом 1400 мм и распределительным коридором.",color:"#64748b"},{id:"sandblast",name:"Пескоструйная камера",bounds:{x1:8,z1:7,x2:13,z2:12},areaM2:25,powerKw:2.2,spawnPoint:{x:10.5,z:10.9,yaw:0},orbitTarget:{x:10.5,y:1.4,z:9.2},floorType:"concrete",ceilingHeight:je,description:"Абразивоструйная очистка металлических деталей перед нанесением покрытий.",color:"#f59e0b"},{id:"phosphating",name:"Линия фосфатирования",bounds:{x1:13,z1:7,x2:18,z2:12},areaM2:25,powerKw:6,spawnPoint:{x:15.5,z:10.9,yaw:0},orbitTarget:{x:15.5,y:1.3,z:9.2},floorType:"epoxy",ceilingHeight:je,description:"Химическая подготовка поверхности и фосфатирование (6 кВт).",color:"#10b981"},{id:"toilet",name:"Туалет",bounds:{x1:0,z1:15,x2:2.6,z2:16.8},areaM2:4.7,powerKw:0,spawnPoint:{x:.65,z:15.75,yaw:Math.PI},orbitTarget:{x:1.3,y:1.1,z:15.9},floorType:"tile",ceilingHeight:je,description:"Две отдельные туалетные кабинки с умывальниками и отдельными входами 900 мм со стороны коридора.",color:"#0ea5e9"},{id:"locker",name:"Душ и раздевалка",bounds:{x1:0,z1:15,x2:4.3,z2:19.5},subRects:[{x1:2.6,z1:15,x2:4.3,z2:19.5},{x1:0,z1:16.8,x2:2.6,z2:19.5}],areaM2:14.7,powerKw:0,spawnPoint:{x:3.45,z:17.25,yaw:Math.PI},orbitTarget:{x:2.2,y:1.2,z:18},floorType:"tile",ceilingHeight:je,description:"Объединенная душевая и раздевалка со сквозным проходом 900 мм между коридором и цехом диссольверов.",color:"#6366f1"},{id:"warehouse",name:"Склад",bounds:{x1:4.3,z1:15,x2:13,z2:19.5},areaM2:39.2,powerKw:0,spawnPoint:{x:6,z:17.25,yaw:-Math.PI/2},orbitTarget:{x:8.65,y:1.4,z:17.25},floorType:"concrete",ceilingHeight:je,description:"Сквозной склад комплектующих и тары с двумя проемами 2100 мм (в коридор и в цех диссольверов).",color:"#8b5cf6"},{id:"video",name:"Съемка Видео",bounds:{x1:13,z1:15,x2:18,z2:19.5},areaM2:22.5,powerKw:0,spawnPoint:{x:14.5,z:17.25,yaw:-Math.PI/2},orbitTarget:{x:15.5,y:1.3,z:17.25},floorType:"epoxy",ceilingHeight:je,description:"Студия фото- и видеосъемки готовых изделий и образцов покрытий.",color:"#ec4899"},{id:"mixing",name:"Цех диссольверов и миксера",bounds:{x1:0,z1:19.5,x2:18,z2:30},subRects:[{x1:0,z1:19.5,x2:13,z2:30},{x1:13,z1:22,x2:18,z2:27}],areaM2:161.5,powerKw:70.5,spawnPoint:{x:6,z:24,yaw:Math.PI},orbitTarget:{x:6.5,y:1.5,z:25},floorType:"epoxy",ceilingHeight:je,description:"Основной производственный цех смешивания: планетарный миксер 20 кВт, три диссольвера (15 / 7,5 / 3 кВт), раковина и вентиляция 25 кВт.",color:"#f97316"},{id:"consumables",name:"Хранение расходных материалов",bounds:{x1:13,z1:19.5,x2:18,z2:22},areaM2:12.5,powerKw:0,spawnPoint:{x:14.3,z:20.8,yaw:-Math.PI/2},orbitTarget:{x:15.5,y:1.2,z:20.75},floorType:"concrete",ceilingHeight:je,description:"Кладовая расходных материалов и пигментов рядом с миксерной зоной.",color:"#eab308"},{id:"otk",name:"Оперативный ОТК",bounds:{x1:13,z1:27,x2:18,z2:30},areaM2:15,powerKw:0,spawnPoint:{x:15.5,z:28.5,yaw:0},orbitTarget:{x:15.5,y:1.2,z:28.5},floorType:"tile",ceilingHeight:je,description:"Лаборатория оперативного контроля качества со смотровым окном в цех диссольверов.",color:"#14b8a6"},{id:"compressor",name:"Компрессорная",bounds:{x1:12.5,z1:30,x2:18,z2:34},areaM2:22,powerKw:31,spawnPoint:{x:14.1,z:32,yaw:-Math.PI/2},orbitTarget:{x:16,y:1.3,z:32},floorType:"concrete",ceilingHeight:ni,description:"Отдельная пристройка пневмоснабжения: винтовой компрессор 30 кВт, осушитель 1 кВт и вертикальный ресивер.",color:"#84cc16"},{id:"packaging",name:"Фасовочный участок",bounds:{x1:-9,z1:19.5,x2:0,z2:27},areaM2:67.5,powerKw:0,spawnPoint:{x:-4.5,z:23.25,yaw:Math.PI/2},orbitTarget:{x:-4.5,y:1.3,z:23.25},floorType:"epoxy",ceilingHeight:je,description:"Участок розлива и фасовки продукции с проемами 2100 мм к цеху и складу.",color:"#a855f7"},{id:"racking",name:"Зона приемки и стеллажное хранение",bounds:{x1:-18,z1:19.5,x2:-9,z2:27},areaM2:67.5,powerKw:0,spawnPoint:{x:-13.5,z:23.25,yaw:Math.PI/2},orbitTarget:{x:-13.5,y:1.6,z:23.25},floorType:"concrete",ceilingHeight:je,description:"Западный складской терминал с двумя рядами паллетных стеллажей и отгрузочными воротами 3600 мм.",color:"#22c55e"},{id:"exterior",name:"Улица / Септик",bounds:Ie,areaM2:1450,powerKw:0,spawnPoint:{x:-5.5,z:11,yaw:-Math.PI/3},orbitTarget:{x:2,y:2,z:16},floorType:"asphalt",ceilingHeight:0,description:"Прилегающая территория, подъездные пути к воротам 3600 мм и наружный септик Ø2,6 м.",color:"#475569"}],xh=[{id:"wall-north-ext",x1:0,z1:0,x2:18,z2:0,height:je,thickness:en,isExterior:!0,materialType:"panel",openings:[{id:"paint-north-door",type:"door",offsetAlongWall:13,width:1.05,sillY:0,height:Cn,swingDir:"out",label:"Дверь 1050 (малярный участок)"},{id:"office-north-window",type:"window",offsetAlongWall:15.4,width:1.9,sillY:Rs,height:Cs,label:"Окно (кабинет)"}]},{id:"wall-z7-paint-south",x1:0,z1:7,x2:18,z2:7,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[{id:"paint-south-opening",type:"double_door",offsetAlongWall:4.65,width:2.1,sillY:0,height:kn,swingDir:"none",label:"Проем 2100"}]},{id:"wall-z12-chambers-south",x1:8,z1:12,x2:18,z2:12,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[{id:"sandblast-south-door",type:"double_door",offsetAlongWall:1.45,width:2.1,sillY:0,height:kn,swingDir:"out",label:"Ворота 2100 (пескоструйная)"},{id:"phosphating-south-door",type:"double_door",offsetAlongWall:6.45,width:2.1,sillY:0,height:kn,swingDir:"out",label:"Ворота 2100 (фосфатирование)"}]},{id:"wall-z15-corridor-south",x1:0,z1:15,x2:18,z2:15,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[{id:"toilet-stall1-door",type:"door",offsetAlongWall:.15,width:.9,sillY:0,height:Cn,swingDir:"in",label:"Дверь 900 (туалет 1)"},{id:"toilet-stall2-door",type:"door",offsetAlongWall:1.35,width:.9,sillY:0,height:Cn,swingDir:"in",label:"Дверь 900 (туалет 2)"},{id:"locker-north-door",type:"door",offsetAlongWall:3.05,width:.9,sillY:0,height:Cn,swingDir:"in",label:"Дверь 900 (душ и раздевалка)"},{id:"warehouse-north-door",type:"double_door",offsetAlongWall:4.95,width:2.1,sillY:0,height:kn,swingDir:"none",label:"Проем 2100 (склад север)"},{id:"video-north-door",type:"door",offsetAlongWall:13.5,width:1.05,sillY:0,height:Cn,swingDir:"in",label:"Дверь 1050 (съемка видео)"}]},{id:"wall-z168-toilet-south",x1:0,z1:16.8,x2:2.6,z2:16.8,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-z195-wing-north",x1:-18,z1:19.5,x2:0,z2:19.5,height:je,thickness:en,isExterior:!0,materialType:"panel",openings:[{id:"packaging-north-window",type:"window",offsetAlongWall:10.8,width:5.4,sillY:Rs,height:Cs,label:"Окно (фасовочный участок)"}]},{id:"wall-z195-main-mid",x1:0,z1:19.5,x2:18,z2:19.5,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[{id:"locker-south-door",type:"door",offsetAlongWall:3.05,width:.9,sillY:0,height:Cn,swingDir:"out",label:"Дверь 900 (выход в цех)"},{id:"warehouse-south-door",type:"double_door",offsetAlongWall:4.95,width:2.1,sillY:0,height:kn,swingDir:"none",label:"Проем 2100 (склад юг)"}]},{id:"wall-z22-consumables-south",x1:13,z1:22,x2:18,z2:22,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[{id:"consumables-south-door",type:"door",offsetAlongWall:.5,width:1.05,sillY:0,height:Cn,swingDir:"in",label:"Дверь 1050 (расходные материалы)"}]},{id:"wall-z27-wing-south-branding",x1:-18,z1:27,x2:-9,z2:27,height:je,thickness:en,isExterior:!0,materialType:"black_panel",openings:[]},{id:"wall-z27-wing-south-packaging",x1:-9,z1:27,x2:0,z2:27,height:je,thickness:en,isExterior:!0,materialType:"panel",openings:[{id:"packaging-south-window",type:"window",offsetAlongWall:1.8,width:5.4,sillY:Rs,height:Cs,label:"Окно (фасовочный участок)"}]},{id:"wall-z27-otk-north",x1:13,z1:27,x2:18,z2:27,height:je,thickness:Yt,isExterior:!1,materialType:"glass_partition",openings:[{id:"otk-north-door",type:"door",offsetAlongWall:.5,width:1.05,sillY:0,height:Cn,swingDir:"in",label:"Дверь 1050 (ОТК)"},{id:"otk-obs-window",type:"interior_window",offsetAlongWall:2,width:2.4,sillY:Pg,height:Dg,label:"Смотровое окно ОТК"}]},{id:"wall-z30-main-south-west",x1:0,z1:30,x2:12.5,z2:30,height:je,thickness:en,isExterior:!0,materialType:"panel",openings:[{id:"mixing-south-window",type:"window",offsetAlongWall:5.8,width:3.6,sillY:Rs,height:Cs,label:"Окно (цех диссольверов)"},{id:"mixing-south-door",type:"door",offsetAlongWall:10.8,width:1.05,sillY:0,height:Cn,swingDir:"out",label:"Дверь 1050 (южный выход)"}]},{id:"wall-z30-main-south-comp",x1:12.5,z1:30,x2:18,z2:30,height:je,thickness:en,isExterior:!0,materialType:"concrete",openings:[]},{id:"wall-z34-comp-south",x1:12.5,z1:34,x2:18,z2:34,height:ni,thickness:en,isExterior:!0,materialType:"concrete",openings:[]},{id:"wall-x-18-wing-west",x1:-18,z1:19.5,x2:-18,z2:27,height:je,thickness:en,isExterior:!0,materialType:"panel",openings:[{id:"racking-west-gate",type:"gate",offsetAlongWall:1.95,width:3.6,sillY:0,height:hc,swingDir:"none",label:"Ворота 3600 (зона приемки)"}]},{id:"wall-x-9-wing-mid",x1:-9,z1:19.5,x2:-9,z2:27,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[{id:"wing-mid-opening",type:"double_door",offsetAlongWall:2.75,width:2.1,sillY:0,height:kn,swingDir:"none",label:"Проем 2100"}]},{id:"wall-x0-west-north",x1:0,z1:0,x2:0,z2:19.5,height:je,thickness:en,isExterior:!0,materialType:"panel",openings:[{id:"paint-west-window",type:"window",offsetAlongWall:1,width:4.8,sillY:Rs,height:Cs,label:"Окно (малярный участок)"},{id:"receiving-west-gate",type:"gate",offsetAlongWall:8.2,width:3.6,sillY:0,height:hc,swingDir:"none",label:"Ворота 3600 (приемка деталей)"},{id:"receiving-west-door",type:"double_door",offsetAlongWall:12.8,width:1.4,sillY:0,height:kn,swingDir:"out",label:"Дверь 1400"}]},{id:"wall-x0-wing-join",x1:0,z1:19.5,x2:0,z2:27,height:je,thickness:en,isExterior:!1,materialType:"concrete",openings:[{id:"packaging-east-opening",type:"double_door",offsetAlongWall:2.75,width:2.1,sillY:0,height:kn,swingDir:"none",label:"Проем 2100 (фасовка - цех)"}]},{id:"wall-x0-west-south",x1:0,z1:27,x2:0,z2:30,height:je,thickness:en,isExterior:!0,materialType:"panel",openings:[]},{id:"wall-x13-toilet-divider",x1:1.3,z1:15,x2:1.3,z2:16.8,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x26-toilet-east",x1:2.6,z1:15,x2:2.6,z2:16.8,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x43-locker-east",x1:4.3,z1:15,x2:4.3,z2:19.5,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x8-sandblast-west",x1:8,z1:7,x2:8,z2:12,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x125-comp-west",x1:12.5,z1:30,x2:12.5,z2:34,height:ni,thickness:en,isExterior:!0,materialType:"concrete",openings:[{id:"compressor-west-door",type:"double_door",offsetAlongWall:1,width:2.1,sillY:0,height:kn,swingDir:"out",label:"Ворота 2100 (компрессорная)"}]},{id:"wall-x13-chambers-mid",x1:13,z1:7,x2:13,z2:12,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x13-warehouse-east",x1:13,z1:15,x2:13,z2:19.5,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x13-consumables-west",x1:13,z1:19.5,x2:13,z2:22,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x13-otk-west",x1:13,z1:27,x2:13,z2:30,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[]},{id:"wall-x145-office-west",x1:14.5,z1:0,x2:14.5,z2:7,height:je,thickness:Yt,isExterior:!1,materialType:"partition",openings:[{id:"paint-office-door",type:"door",offsetAlongWall:4.05,width:1.05,sillY:0,height:Cn,swingDir:"in",label:"Дверь 1050 (кабинет)"}]},{id:"wall-x18-main-east",x1:18,z1:0,x2:18,z2:30,height:je,thickness:en,isExterior:!0,materialType:"panel",openings:[]},{id:"wall-x18-comp-east",x1:18,z1:30,x2:18,z2:34,height:ni,thickness:en,isExterior:!0,materialType:"concrete",openings:[]}],Ka=[{id:"eq-paint-oven-left",name:"Печь 24 кВт (левая)",roomId:"paint",powerKw:24,position:{x:3.4,y:0,z:1.8},size:{w:3.2,h:2.4,d:1.6},description:"Термопечь полимеризации порошковой краски (левая камера), тепловая мощность 24 кВт.",category:"oven"},{id:"eq-paint-oven-right",name:"Печь 24 кВт (правая)",roomId:"paint",powerKw:24,position:{x:11.1,y:0,z:1.8},size:{w:3.2,h:2.4,d:1.6},description:"Термопечь полимеризации порошковой краски (правая камера), тепловая мощность 24 кВт.",category:"oven"},{id:"eq-paint-booth",name:"Камера порошковой покраски и монорельс",roomId:"paint",powerKw:0,position:{x:7.25,y:0,z:1.9},size:{w:3.7,h:2.8,d:2},description:"Окрасочная камера с системой рекуперации порошка и подвесным транспортным монорельсом.",category:"surface_prep"},{id:"eq-hvac-north",name:"Приточно-вытяжная вентиляция 25 кВт (север)",roomId:"paint",powerKw:25,position:{x:7.25,y:0,z:-.1},size:{w:2.5,h:2.2,d:1},description:"Северная приточно-вытяжная вентиляционная установка малярного участка, 25 кВт.",category:"hvac"},{id:"eq-receiving-bay",name:"Площадка приемки деталей",roomId:"receiving",powerKw:0,position:{x:3,y:0,z:9.8},size:{w:4.4,h:.16,d:3.6},description:"Разгрузочно-сортировочная зона у ворот 3600 мм для приемки поступающих деталей.",category:"utility"},{id:"eq-sandblast-booth",name:"Пескоструйная камера 2,2 кВт",roomId:"sandblast",powerKw:2.2,position:{x:10.5,y:0,z:8.9},size:{w:3.4,h:2.6,d:2.4},description:"Обитаемая / проходная пескоструйная камера с фильтровентиляционным агрегатом 2,2 кВт.",category:"surface_prep"},{id:"eq-phosphating-line",name:"Линия фосфатирования 6 кВт",roomId:"phosphating",powerKw:6,position:{x:15.5,y:0,z:8.6},size:{w:3.6,h:2,d:2.4},description:"Ванны обезжиривания, промывки и фосфатирования с подогревом раствора 6 кВт.",category:"surface_prep"},{id:"eq-phosphating-sink",name:"Раковина (фосфатирование)",roomId:"phosphating",powerKw:0,position:{x:13.55,y:0,z:10.65},size:{w:.78,h:.9,d:.78},description:"Технологическая раковина на участке линии фосфатирования.",category:"plumbing"},{id:"eq-electrical-panel",name:"ЭЩ — электрический щиток",roomId:"receiving",powerKw:0,position:{x:.34,y:.35,z:12.4},size:{w:.65,h:1.6,d:.4},rotationY:Math.PI/2,description:"Главный распределительный электрощит (ЭЩ) в зоне приемки деталей.",category:"electrical"},{id:"eq-sink",name:"Раковина",roomId:"mixing",powerKw:0,position:{x:.85,y:0,z:20.35},size:{w:1.1,h:.9,d:1.1},description:"Технологическая мойка / раковина Ø1,1 м для промывки тары и инструмента.",category:"plumbing"},{id:"eq-planetary-mixer",name:"Планетарный миксер 20 кВт",roomId:"mixing",powerKw:20,position:{x:10.3,y:0,z:21.5},size:{w:2.2,h:2.6,d:1.8},description:"Высоковязкий планетарный смеситель с дежой и гидроподъемником, привод 20 кВт.",category:"mixer"},{id:"eq-dissolver-jacketed",name:"Диссольвер с рубашкой 15 кВт",roomId:"mixing",powerKw:15,position:{x:1.6,y:0,z:27.8},size:{w:1.2,h:2.6,d:2},description:"Диссольвер с термостатируемой рубашкой охлаждения/нагрева, мощность 15 кВт.",category:"dissolver"},{id:"eq-dissolver-80l",name:"Диссольвер 80л 7,5 кВт",roomId:"mixing",powerKw:7.5,position:{x:4.7,y:0,z:28},size:{w:1.4,h:2.2,d:1.6},description:"Диссольвер лабораторно-промышленный объемом 80 л, привод фрезы 7,5 кВт.",category:"dissolver"},{id:"eq-dissolver-40l",name:"Диссольвер 40л 3 кВт",roomId:"mixing",powerKw:3,position:{x:8,y:0,z:28.1},size:{w:1.2,h:1.9,d:1.4},description:"Компактный диссольвер объемом 40 л для опытных партий, 3 кВт.",category:"dissolver"},{id:"eq-hvac-south",name:"Приточно-вытяжная вентиляция 25 кВт (юг)",roomId:"mixing",powerKw:25,position:{x:3.3,y:0,z:30.1},size:{w:2.2,h:2.2,d:1},description:"Южная приточно-вытяжная вентиляционная установка цеха диссольверов, 25 кВт.",category:"hvac"},{id:"eq-dryer",name:"Осушитель 1 кВт",roomId:"compressor",powerKw:1,position:{x:16.5,y:0,z:30.9},size:{w:1.4,h:1.4,d:.8},description:"Рефрижераторный осушитель сжатого воздуха с точкой росы +3 °C, 1 кВт.",category:"compressor"},{id:"eq-air-receiver",name:"Воздушный ресивер",roomId:"compressor",powerKw:0,position:{x:16.5,y:0,z:32.1},size:{w:.84,h:2.2,d:.84},description:"Вертикальный воздухосборник (ресивер) диаметром 0,84 м для стабилизации давления.",category:"compressor"},{id:"eq-compressor",name:"Компрессор 30 кВт",roomId:"compressor",powerKw:30,position:{x:16.5,y:0,z:33.15},size:{w:1.8,h:1.7,d:.9},description:"Винтовой воздушный компрессор промышленного класса, мощность привода 30 кВт.",category:"compressor"},{id:"eq-rack-north",name:"Стеллажное хранение (северный ряд)",roomId:"racking",powerKw:0,position:{x:-13.5,y:0,z:20.45},size:{w:7.8,h:3.2,d:1.3},description:"Многоярусные паллетные стеллажи для хранения готовой продукции и сырья.",category:"racking"},{id:"eq-rack-south",name:"Стеллажное хранение (южный ряд)",roomId:"racking",powerKw:0,position:{x:-13.5,y:0,z:26.05},size:{w:7.8,h:3.2,d:1.3},description:"Многоярусные паллетные стеллажи для хранения сырья и комплектующих.",category:"racking"},{id:"eq-septic",name:"Септик Ø2,6 м",roomId:"exterior",powerKw:0,position:{x:-3.6,y:0,z:16.5},size:{w:2.6,h:.55,d:2.6},description:"Наружный подземный септик с люком обслуживания диаметром 2,6 м.",category:"plumbing"},{id:"eq-branding-wall",name:"Стена из чёрных панелей (брендинг)",roomId:"exterior",powerKw:0,position:{x:-13.5,y:0,z:27.14},size:{w:9,h:4.5,d:.08},description:"Участок южного фасада длиной 9000 мм из чёрных сэндвич-панелей для нанесения брендинга без дополнительной покраски.",category:"utility"}],_i=1e-4;function Sr(i,e,t,n,s,r){return{wallId:i.id,x1:e?i.x1+t:i.x1,z1:e?i.z1:i.z1+t,x2:e?i.x1+n:i.x2,z2:e?i.z2:i.z1+n,yMin:s,yMax:r,thickness:i.thickness,isExterior:i.isExterior,materialType:i.materialType}}function No(i,e,t,n,s){const r=i.thickness*.5;return e?{minX:i.x1+t,maxX:i.x1+n,minZ:i.z1-r,maxZ:i.z1+r,label:`${i.id}:${s}`}:{minX:i.x1-r,maxX:i.x1+r,minZ:i.z1+t,maxZ:i.z1+n,label:`${i.id}:${s}`}}function yh(i=xh){const e=[],t=[];for(const n of i){const s=n.x2-n.x1,r=n.z2-n.z1,a=Math.abs(r)<_i,o=a?s:r;if(o<=_i)continue;const l=[...n.openings].sort((u,h)=>u.offsetAlongWall-h.offsetAlongWall);let c=0;for(const u of l){const h=Math.max(c,u.offsetAlongWall),d=Math.min(o,u.offsetAlongWall+u.width);if(h-c>_i&&(e.push(Sr(n,a,c,h,0,n.height)),t.push(No(n,a,c,h,`solid-${c.toFixed(2)}`))),d-h>_i){u.sillY>_i&&(e.push(Sr(n,a,h,d,0,u.sillY)),u.sillY>.3&&t.push(No(n,a,h,d,`sill-${u.id}`)));const p=u.sillY+u.height;n.height-p>_i&&e.push(Sr(n,a,h,d,p,n.height))}c=Math.max(c,d)}o-c>_i&&(e.push(Sr(n,a,c,o,0,n.height)),t.push(No(n,a,c,o,`tail-${c.toFixed(2)}`)))}return{segments:e,colliders:t}}function Fo(i,e,t){return i>=t.x1&&i<=t.x2&&e>=t.z1&&e<=t.z2}function Fs(i){return ai.find(e=>e.id===i)}function Ca(i,e){for(const n of ai)if(n.id!=="exterior"){if(n.subRects&&n.subRects.length>0){if(n.subRects.some(s=>Fo(i,e,s)))return n}else if(Fo(i,e,n.bounds))return n}const t=Fs("exterior");if(t&&Fo(i,e,t.bounds))return t}function mt(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Failed to create 2D canvas context for procedural texture");return[t,n]}function Rn(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function gt(i,e,t=1,n=1){const s=new Ga(i);return s.wrapS=ds,s.wrapT=ds,s.repeat.set(t,n),s.anisotropy=8,s.colorSpace=e?nn:Wn,s.needsUpdate=!0,s}function Lg(){const[e,t]=mt(512,512),[n,s]=mt(512,512),r=Rn(101);t.fillStyle="#c9d4e0",t.fillRect(0,0,512,512),s.fillStyle="#484848",s.fillRect(0,0,512,512);for(let a=0;a<65;a++){const o=r()*512,l=r()*512,c=30+r()*75,u=t.createRadialGradient(o,l,2,o,l,c),h=r()>.5?"rgba(220, 232, 245, 0.08)":"rgba(155, 172, 192, 0.08)";u.addColorStop(0,h),u.addColorStop(1,"rgba(200, 212, 224, 0)"),t.fillStyle=u,t.fillRect(o-c,l-c,c*2,c*2)}for(let a=0;a<1800;a++){const o=r()*512,l=r()*512,c=1+r()*1.6,u=r();t.fillStyle=u>.65?"rgba(244, 248, 252, 0.28)":u>.3?"rgba(130, 145, 165, 0.22)":"rgba(90, 105, 125, 0.16)",t.fillRect(o,l,c,c),s.fillStyle=u>.5?"rgba(95, 95, 95, 0.25)":"rgba(55, 55, 55, 0.25)",s.fillRect(o,l,c,c)}return t.strokeStyle="rgba(108, 122, 140, 0.52)",t.lineWidth=2,t.strokeRect(1,1,510,510),t.beginPath(),t.moveTo(512/2,0),t.lineTo(512/2,512),t.moveTo(0,512/2),t.lineTo(512,512/2),t.stroke(),s.strokeStyle="#a0a0a0",s.lineWidth=2,s.strokeRect(1,1,510,510),{map:gt(e,!0),roughnessMap:gt(n,!1)}}function Ig(){const[e,t]=mt(512,512),[n,s]=mt(512,512),[r,a]=mt(512,512),o=Rn(202);t.fillStyle="#8b9199",t.fillRect(0,0,512,512),s.fillStyle="#c8c8c8",s.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let l=0;l<120;l++){const c=o()*512,u=o()*512,h=20+o()*65,d=t.createRadialGradient(c,u,4,c,u,h),p=Math.floor(118+o()*38);d.addColorStop(0,`rgba(${p}, ${p+2}, ${p+5}, 0.14)`),d.addColorStop(1,"rgba(139, 145, 153, 0)"),t.fillStyle=d,t.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<4500;l++){const c=o()*512,u=o()*512,h=1+o()*2,d=o()>.5;t.fillStyle=d?"rgba(65, 70, 76, 0.16)":"rgba(195, 200, 206, 0.14)",t.fillRect(c,u,h,h),a.fillStyle=d?"rgba(95, 95, 95, 0.35)":"rgba(160, 160, 160, 0.35)",a.fillRect(c,u,h,h)}return t.strokeStyle="rgba(55, 60, 68, 0.65)",t.lineWidth=3,t.beginPath(),t.moveTo(0,1),t.lineTo(512,1),t.moveTo(1,0),t.lineTo(1,512),t.moveTo(0,512/2),t.lineTo(512,512/2),t.moveTo(512/2,0),t.lineTo(512/2,512),t.stroke(),a.strokeStyle="#383838",a.lineWidth=3,a.beginPath(),a.moveTo(0,512/2),a.lineTo(512,512/2),a.moveTo(512/2,0),a.lineTo(512/2,512),a.stroke(),{map:gt(e,!0),roughnessMap:gt(n,!1),bumpMap:gt(r,!1)}}function uc(i){const[t,n]=mt(512,512),[s,r]=mt(512,512),[a,o]=mt(512,512),l=Rn(i?303:304),c=4,u=i?8:4,h=512/c,d=512/u,p=3;n.fillStyle=i?"#cbd5e1":"#64748b",n.fillRect(0,0,512,512),r.fillStyle="#e0e0e0",r.fillRect(0,0,512,512),o.fillStyle="#404040",o.fillRect(0,0,512,512);for(let g=0;g<u;g++){const _=i&&g%2===1?h*.5:0;for(let m=-1;m<=c;m++){const f=m*h+_+p*.5,b=g*d+p*.5,y=h-p,v=d-p,L=Math.floor((l()-.5)*10);i?n.fillStyle=`rgb(${238+L}, ${243+L}, ${248+L})`:n.fillStyle=`rgb(${186+L}, ${196+L}, ${208+L})`,n.fillRect(f,b,y,v),n.strokeStyle="rgba(255,255,255,0.45)",n.lineWidth=1,n.strokeRect(f+.5,b+.5,y-1,v-1),r.fillStyle=i?"#323232":"#585858",r.fillRect(f,b,y,v),o.fillStyle="#c8c8c8",o.fillRect(f,b,y,v)}}return{map:gt(t,!0),roughnessMap:gt(s,!1),bumpMap:gt(a,!1)}}function zg(){const[e,t]=mt(512,512),[n,s]=mt(512,512),[r,a]=mt(512,512),o=Rn(404);t.fillStyle="#333942",t.fillRect(0,0,512,512),s.fillStyle="#dcdcdc",s.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let l=0;l<45;l++){const c=o()*512,u=o()*512,h=24+o()*64,d=t.createRadialGradient(c,u,4,c,u,h),p=Math.floor(42+o()*24);d.addColorStop(0,`rgba(${p}, ${p+4}, ${p+9}, 0.25)`),d.addColorStop(1,"rgba(51, 57, 66, 0)"),t.fillStyle=d,t.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<8e3;l++){const c=o()*512,u=o()*512,h=1+o()*1.8,d=o();t.fillStyle=d>.72?"rgba(130, 138, 148, 0.28)":d>.35?"rgba(72, 78, 88, 0.32)":"rgba(22, 26, 32, 0.38)",t.fillRect(c,u,h,h),a.fillStyle=d>.5?"rgba(180,180,180,0.4)":"rgba(75,75,75,0.4)",a.fillRect(c,u,h,h)}return{map:gt(e,!0),roughnessMap:gt(n,!1),bumpMap:gt(r,!1)}}function Ug(){const[e,t]=mt(256,256),[n,s]=mt(256,256),r=Rn(409);t.fillStyle="#9aa1aa",t.fillRect(0,0,256,256),s.fillStyle="#808080",s.fillRect(0,0,256,256);for(let a=0;a<256;a+=2){const o=Math.floor(142+r()*22);t.fillStyle=`rgba(${o}, ${o+3}, ${o+7}, 0.22)`,t.fillRect(0,a,256,1)}for(let a=0;a<1400;a++){const o=r()*256,l=r()*256;t.fillStyle=r()>.5?"rgba(220,224,230,0.16)":"rgba(85,90,98,0.18)",t.fillRect(o,l,2,1),s.fillStyle=r()>.5?"rgba(155,155,155,0.3)":"rgba(95,95,95,0.3)",s.fillRect(o,l,2,1)}return t.strokeStyle="rgba(70, 76, 84, 0.5)",t.lineWidth=2,t.strokeRect(1,1,254,254),{map:gt(e,!0),bumpMap:gt(n,!1)}}function Ng(){const[e,t]=mt(512,512),[n,s]=mt(512,512),[r,a]=mt(512,512);t.fillStyle="#dce2ea",t.fillRect(0,0,512,512),s.fillStyle="#7c7c7c",s.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let o=0;o<512;o+=32)t.fillStyle="rgba(165, 178, 194, 0.32)",t.fillRect(0,o,512,3),t.fillStyle="rgba(255, 255, 255, 0.35)",t.fillRect(0,o+3,512,2),a.fillStyle="#555555",a.fillRect(0,o,512,3),a.fillStyle="#b8b8b8",a.fillRect(0,o+3,512,3);for(let o=0;o<512;o+=256)t.fillStyle="rgba(98, 110, 126, 0.65)",t.fillRect(0,o,512,4),a.fillStyle="#303030",a.fillRect(0,o,512,4);return{map:gt(e,!0),roughnessMap:gt(n,!1),bumpMap:gt(r,!1)}}function Fg(){const[e,t]=mt(512,512),[n,s]=mt(512,512),[r,a]=mt(512,512),o=Rn(518);t.fillStyle="#181b20",t.fillRect(0,0,512,512),s.fillStyle="#b8b8b8",s.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let l=0;l<2400;l++){const c=o()*512,u=o()*512,h=o()>.5;t.fillStyle=h?"rgba(42, 47, 56, 0.22)":"rgba(14, 16, 20, 0.24)",t.fillRect(c,u,2,2),s.fillStyle=h?"rgba(170, 170, 170, 0.2)":"rgba(200, 200, 200, 0.2)",s.fillRect(c,u,2,2)}for(let l=0;l<512;l+=24)t.fillStyle="#101216",t.fillRect(0,l,512,2),t.fillStyle="#242932",t.fillRect(0,l+2,512,2),s.fillStyle="#9c9c9c",s.fillRect(0,l+2,512,2),a.fillStyle="#484848",a.fillRect(0,l,512,2),a.fillStyle="#bababa",a.fillRect(0,l+2,512,2);for(let l=0;l<512;l+=256)t.fillStyle="#0b0d10",t.fillRect(l,0,4,512),t.fillStyle="#262b34",t.fillRect((l+4)%512,0,2,512),s.fillStyle="#d8d8d8",s.fillRect(l,0,4,512),a.fillStyle="#222222",a.fillRect(l,0,4,512),a.fillStyle="#a4a4a4",a.fillRect((l+4)%512,0,2,512);return{map:gt(e,!0),roughnessMap:gt(n,!1),bumpMap:gt(r,!1)}}function Og(){const[e,t]=mt(256,256),[n,s]=mt(256,256),r=Rn(505);t.fillStyle="#eef2f6",t.fillRect(0,0,256,256),s.fillStyle="#d4d4d4",s.fillRect(0,0,256,256);for(let a=0;a<2e3;a++){const o=r()*256,l=r()*256;t.fillStyle=r()>.5?"rgba(255,255,255,0.22)":"rgba(180,192,206,0.14)",t.fillRect(o,l,2,2)}return{map:gt(e,!0),roughnessMap:gt(n,!1)}}function Bg(){const[e,t]=mt(512,512),[n,s]=mt(512,512),r=Rn(606);t.fillStyle="#a3aab3",t.fillRect(0,0,512,512),s.fillStyle="#808080",s.fillRect(0,0,512,512);const a=8,o=4,l=512/o,c=512/a;for(let u=0;u<a;u++){const h=u%2===1?l*.5:0;for(let d=-1;d<=o;d++){const p=d*l+h,g=u*c,_=Math.floor(156+r()*18);t.fillStyle=`rgb(${_}, ${_+4}, ${_+9})`,t.fillRect(p+2,g+2,l-4,c-4),s.fillStyle="#9c9c9c",s.fillRect(p+2,g+2,l-4,c-4)}}for(let u=0;u<2600;u++){const h=r()*512,d=r()*512;t.fillStyle=r()>.5?"rgba(70,76,84,0.15)":"rgba(220,224,228,0.12)",t.fillRect(h,d,2,2)}return{map:gt(e,!0),bumpMap:gt(n,!1)}}function kg(){const[e,t]=mt(256,256),[n,s]=mt(256,256),[r,a]=mt(256,256);t.fillStyle="#181c24",t.fillRect(0,0,256,256),a.fillStyle="#f0f0f0",a.fillRect(0,0,256,256),s.fillStyle="#202020",s.fillRect(0,0,256,256);const o=4,l=256/o;for(let c=0;c<o;c++)for(let u=0;u<o;u++){const h=u*l,d=c*l,p=(c+u)%2===0,g=6;for(let _=0;_<g;_++){const m=_%2===0?"#262d38":"#13171e",f=_%2===0?"#d8d8d8":"#323232";p?(t.fillStyle=m,t.fillRect(h+_*l/g,d+2,l/g,l-4),s.fillStyle=f,s.fillRect(h+_*l/g,d+2,l/g,l-4)):(t.fillStyle=m,t.fillRect(h+2,d+_*l/g,l-4,l/g),s.fillStyle=f,s.fillRect(h+2,d+_*l/g,l-4,l/g))}t.strokeStyle="#0d1016",t.lineWidth=2,t.strokeRect(h+1,d+1,l-2,l-2)}return{map:gt(e,!0),roughnessMap:gt(r,!1),bumpMap:gt(n,!1)}}function Hg(){const[e,t]=mt(256,256);t.fillStyle="#f5b700",t.fillRect(0,0,256,256),t.fillStyle="#18181b";const n=64;for(let s=-256;s<256*2;s+=n)t.beginPath(),t.moveTo(s,0),t.lineTo(s+n*.5,0),t.lineTo(s+n*.5-256,256),t.lineTo(s-256,256),t.closePath(),t.fill();return gt(e,!0)}function Gg(){const[e,t]=mt(256,256),[n,s]=mt(256,256),r=Rn(707);t.fillStyle="#9aa3ad",t.fillRect(0,0,256,256),s.fillStyle="#5a5a5a",s.fillRect(0,0,256,256);for(let a=0;a<256;a++){const o=Math.floor((r()-.5)*28);t.fillStyle=`rgb(${154+o}, ${163+o}, ${173+o})`,t.fillRect(0,a,256,1);const l=Math.floor(86+(r()-.5)*34);s.fillStyle=`rgb(${l}, ${l}, ${l})`,s.fillRect(0,a,256,1)}return{map:gt(e,!0),roughnessMap:gt(n,!1)}}function Vg(){const[e,t]=mt(256,256),[n,s]=mt(256,256),r=Rn(808);t.fillStyle="#b9895a",t.fillRect(0,0,256,256),s.fillStyle="#969696",s.fillRect(0,0,256,256);for(let a=0;a<256;a+=2){const o=Math.floor((r()-.5)*26);t.fillStyle=`rgb(${182+o}, ${135+Math.floor(o*.8)}, ${88+Math.floor(o*.6)})`,t.fillRect(a,0,2,256)}t.strokeStyle="rgba(115, 76, 40, 0.22)",t.lineWidth=1.2;for(let a=0;a<24;a++){const o=r()*256;t.beginPath(),t.moveTo(o,0),t.bezierCurveTo(o+6,256*.33,o-6,256*.66,o,256),t.stroke()}return{map:gt(e,!0),roughnessMap:gt(n,!1)}}function Wg(){const[e,t]=mt(256,256),[n,s]=mt(256,256),r=Rn(909);t.fillStyle="#b4bcc4",t.fillRect(0,0,256,256),s.fillStyle="#6e6e6e",s.fillRect(0,0,256,256);for(let a=0;a<240;a++){const o=r()*256,l=r()*256,c=6+r()*14,u=6+r()*14,h=Math.floor(165+r()*35);t.fillStyle=`rgba(${h}, ${h+4}, ${h+8}, 0.35)`,t.fillRect(o,l,c,u);const d=Math.floor(85+r()*55);s.fillStyle=`rgba(${d}, ${d}, ${d}, 0.4)`,s.fillRect(o,l,c,u)}return t.strokeStyle="rgba(80, 88, 96, 0.5)",t.lineWidth=2,t.beginPath(),t.moveTo(0,128),t.lineTo(256,128),t.stroke(),{map:gt(e,!0),roughnessMap:gt(n,!1)}}function Xg(){const[e,t]=mt(256,256);t.fillStyle="#dff2ff",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)t.fillStyle="rgba(255, 255, 255, 0.45)",t.fillRect(n,0,4,256),t.fillStyle="rgba(148, 197, 232, 0.32)",t.fillRect(n+4,0,4,256);return gt(e,!0)}function Yg(){const i=Lg(),e=Ig(),t=uc(!1),n=uc(!0),s=zg(),r=Ug(),a=Ng(),o=Fg(),l=Og(),c=Bg(),u=kg(),h=Hg(),d=Gg(),p=Vg(),g=Wg(),_=Xg(),m=[i,e,t,n,s,r,a,o,l,c,u,d,p,g];return{epoxyFloor:i,concreteFloor:e,ceramicTileFloor:t,ceramicTileWall:n,asphaltCourtyard:s,apronConcrete:r,sandwichPanel:a,blackSandwichPanel:o,interiorWall:l,concreteWall:c,acousticFoam:u,hazardStripe:h,brushedSteel:d,woodDoor:p,galvanizedMetal:g,skylightPanel:_,dispose:()=>{var f,b;for(const y of m)y.map.dispose(),(f=y.roughnessMap)==null||f.dispose(),(b=y.bumpMap)==null||b.dispose();h.dispose(),_.dispose()}}}const Qt=1e-4,Ki=$t.degToRad(102);function Hn(i,e,t,n,s,r,a=0,o=0,l=0){const c=i.attributes.position,u=i.attributes.normal,h=i.attributes.uv;for(let d=0;d<c.count;d++){const p=c.getX(d)+a,g=c.getY(d)+o,_=c.getZ(d)+l,m=Math.abs(u.getX(d)),f=Math.abs(u.getY(d));m>.5?h.setXY(d,(_+n*.5)/s,(g+t*.5)/r):f>.5?h.setXY(d,(p+e*.5)/s,(_+n*.5)/r):h.setXY(d,(p+e*.5)/s,(g+t*.5)/r)}return h.needsUpdate=!0,i}function qg(i,e){const t=document.createElement("canvas");t.width=e&&e.length>16?340:256,t.height=e?96:72;const n=t.getContext("2d");n.clearRect(0,0,t.width,t.height);const s=14;n.fillStyle="rgba(15, 23, 42, 0.88)",n.strokeStyle="rgba(56, 189, 248, 0.85)",n.lineWidth=3,n.beginPath(),n.roundRect(8,8,t.width-16,t.height-16,s),n.fill(),n.stroke(),n.fillStyle="#f8fafc",n.font="700 32px Inter, -apple-system, BlinkMacSystemFont, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,t.width/2,e?38:t.height/2+1),e&&(n.fillStyle="#94a3b8",n.font="600 18px Inter, -apple-system, BlinkMacSystemFont, sans-serif",n.fillText(e,t.width/2,68,t.width-28));const r=new Ga(t);r.colorSpace=nn,r.anisotropy=4;const a=new $c({map:r,transparent:!0,depthTest:!0,depthWrite:!1}),o=new td(a);return o.scale.set(1.65*(t.width/256),e?.62:.46,1),{sprite:o,texture:r,material:a}}function Zg(){const i=Yg(),e=[],t=[],n=[],s=U=>(e.push(U),U),r=U=>(t.push(U),U),a=new st;a.name="workshop-architecture";const o=new st;o.name="workshop-floors",a.add(o);const l=new st;l.name="workshop-floor-markings",a.add(l);const c=new st;c.name="workshop-walls",a.add(c);const u=new st;u.name="workshop-openings",a.add(u);const h=new st;h.name="workshop-exterior",a.add(h);const d=new st;d.name="workshop-roof",a.add(d);const p=new st;p.name="dimensionsGroup",a.add(p);const g=r(new bt({map:i.epoxyFloor.map,roughnessMap:i.epoxyFloor.roughnessMap,roughness:.42,metalness:.08})),_=r(new bt({map:i.concreteFloor.map,roughnessMap:i.concreteFloor.roughnessMap,bumpMap:i.concreteFloor.bumpMap,bumpScale:.015,roughness:.88,metalness:.04})),m=r(new bt({map:i.ceramicTileFloor.map,roughnessMap:i.ceramicTileFloor.roughnessMap,bumpMap:i.ceramicTileFloor.bumpMap,bumpScale:.01,roughness:.45,metalness:.05})),f=r(new bt({map:i.ceramicTileWall.map,roughnessMap:i.ceramicTileWall.roughnessMap,bumpMap:i.ceramicTileWall.bumpMap,bumpScale:.008,roughness:.3,metalness:.04})),b=r(new bt({map:i.asphaltCourtyard.map,roughnessMap:i.asphaltCourtyard.roughnessMap,bumpMap:i.asphaltCourtyard.bumpMap,bumpScale:.025,roughness:.94,metalness:.02})),y=r(new bt({map:i.apronConcrete.map,bumpMap:i.apronConcrete.bumpMap,bumpScale:.015,roughness:.85,metalness:.03})),v=r(new bt({map:i.sandwichPanel.map,roughnessMap:i.sandwichPanel.roughnessMap,bumpMap:i.sandwichPanel.bumpMap,bumpScale:.015,roughness:.55,metalness:.22})),L=r(new bt({map:i.blackSandwichPanel.map,roughnessMap:i.blackSandwichPanel.roughnessMap,bumpMap:i.blackSandwichPanel.bumpMap,bumpScale:.018,roughness:.72,metalness:.25})),C=r(new bt({map:i.interiorWall.map,roughnessMap:i.interiorWall.roughnessMap,roughness:.82,metalness:.02})),P=r(new bt({map:i.concreteWall.map,bumpMap:i.concreteWall.bumpMap,bumpScale:.02,roughness:.88,metalness:.04})),I=r(new bt({map:i.acousticFoam.map,roughnessMap:i.acousticFoam.roughnessMap,bumpMap:i.acousticFoam.bumpMap,bumpScale:.03,roughness:.96,metalness:.02})),E=r(new bt({map:i.hazardStripe,roughness:.55,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-1})),M=r(new bt({map:i.brushedSteel.map,roughnessMap:i.brushedSteel.roughnessMap,color:12108492,roughness:.38,metalness:.78})),R=r(new bt({map:i.brushedSteel.map,roughnessMap:i.brushedSteel.roughnessMap,color:3359061,roughness:.45,metalness:.72})),k=r(new bt({map:i.brushedSteel.map,color:6583435,roughness:.48,metalness:.45})),B=r(new bt({map:i.woodDoor.map,roughnessMap:i.woodDoor.roughnessMap,roughness:.65,metalness:.05})),Z=r(new bt({map:i.galvanizedMetal.map,roughnessMap:i.galvanizedMetal.roughnessMap,roughness:.42,metalness:.78})),j=r(new Ud({color:12314367,transparent:!0,opacity:.34,roughness:.08,metalness:.12,reflectivity:.85,depthWrite:!1,side:vn})),V=r(new bt({color:16103168,roughness:.52,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-1})),ee=r(new bt({color:15857145,roughness:.6,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1})),Y=r(new bt({color:1483594,roughness:.62,metalness:.05,transparent:!0,opacity:.35,polygonOffset:!0,polygonOffsetFactor:-1})),me=r(new bt({color:4674921,roughness:.45,metalness:.72})),te=r(new bt({map:i.sandwichPanel.map,color:13358561,roughness:.6,metalness:.3,transparent:!0,opacity:.82,side:vn})),ge=r(new bt({map:i.skylightPanel,color:14742270,roughness:.25,metalness:.05,transparent:!0,opacity:.38,depthWrite:!1,side:vn})),Ge=r(new bt({color:16777215,emissive:14412542,emissiveIntensity:1.5,roughness:.2})),se=Ie.x2-Ie.x1,z=Ie.z2-Ie.z1,$=(Ie.x1+Ie.x2)*.5,oe=(Ie.z1+Ie.z2)*.5,pe=Hn(s(new it(se,.06,z)),se,.06,z,4,4,$,0,oe),O=new Ze(pe,b);O.position.set($,-.05,oe),O.receiveShadow=!0,O.name="floor-exterior-asphalt",o.add(O);const ae={epoxy:g,concrete:_,tile:m,asphalt:b},_e={epoxy:2,concrete:2.5,tile:1.2,asphalt:4};for(const U of ai){if(U.id==="exterior")continue;const xe=U.subRects&&U.subRects.length>0?U.subRects:[U.bounds],he=ae[U.floorType],H=_e[U.floorType];xe.forEach((Oe,D)=>{const ne=Oe.x2-Oe.x1,be=Oe.z2-Oe.z1,Le=(Oe.x1+Oe.x2)*.5,ze=(Oe.z1+Oe.z2)*.5,Re=.025,Ye=Hn(s(new it(ne,Re,be)),ne,Re,be,H,H,Le,0,ze),Ve=new Ze(Ye,he);Ve.position.set(Le,-Re*.5,ze),Ve.receiveShadow=!0,Ve.name=`floor-${U.id}-${D}`,o.add(Ve)})}const Ue=(U,xe,he,H,Oe,D=.004,ne=1)=>{const be=Math.abs(he-U),Le=Math.abs(H-xe);if(be<Qt||Le<Qt)return;const ze=(U+he)*.5,Re=(xe+H)*.5,Ye=Hn(s(new it(be,.004,Le)),be,.004,Le,ne,ne,ze,0,Re),Ve=new Ze(Ye,Oe);Ve.position.set(ze,D,Re),Ve.receiveShadow=!0,l.add(Ve)},K=(U,xe,he,H,Oe,D,ne,be,Le=.005,ze=.8)=>{const Re=he-U,Ye=H-xe,Ve=Math.hypot(Re,Ye);if(Ve<Qt)return;const nt=Re/Ve,at=Ye/Ve,Pt=Math.abs(Ye)<Qt;let Dt=0;for(;Dt<Ve;){const Nt=Math.min(Ve,Dt+D),qt=U+nt*Dt,Wt=xe+at*Dt,fn=U+nt*Nt,ci=xe+at*Nt;Pt?Ue(qt,Wt-Oe*.5,fn,ci+Oe*.5,be,Le,ze):Ue(qt-Oe*.5,Wt,fn+Oe*.5,ci,be,Le,ze),Dt+=D+ne}},le=(U,xe,he,H,Oe,D,ne,be,Le=.005)=>{K(U,xe,he,xe,Oe,D,ne,be,Le),K(U,H,he,H,Oe,D,ne,be,Le),K(U,xe,U,H,Oe,D,ne,be,Le),K(he,xe,he,H,Oe,D,ne,be,Le)};le(.72,7.92,5.28,11.68,.16,.42,.2,E,.006),Ue(-.14,8.2,.2,11.8,E,.006,.7),Ue(.25,9.88,.68,10.12,V,.006),Ue(-18.14,21.45,-17.8,25.05,E,.006,.7),Ue(-17.8,21.8,-9.05,21.9,V,.005),Ue(-17.8,24.6,-9.05,24.7,V,.005),K(-17.4,23.25,-9.3,23.25,.08,.45,.45,ee,.005),le(-17.55,19.72,-9.45,21.2,.09,.4,.25,V,.005),le(-17.55,25.3,-9.45,26.78,.09,.4,.25,V,.005),le(1.5,.65,13,3.15,.1,.45,.25,V,.005),Ue(4.65,3.8,4.74,6.88,V,.005),Ue(6.66,3.8,6.75,6.88,V,.005),Ue(4.74,3.8,6.66,3.89,V,.005),Ue(4.74,3.89,6.66,6.88,Y,.004),Ue(-9.1,22.25,-8.9,24.35,E,.006,.65),Ue(-.15,22.25,.15,24.35,E,.006,.65),Ue(4.65,6.9,6.75,7.1,E,.006,.65),le(.65,26.5,9,29.1,.09,.45,.25,V,.005),le(8.9,20.3,11.7,22.7,.09,.35,.2,V,.005);const{segments:w,colliders:Ce}=yh(),de=U=>{switch(U.materialType){case"panel":return v;case"black_panel":return L;case"concrete":return P;case"glass_partition":case"partition":default:return C}};for(const U of w){const xe=U.x2-U.x1,he=U.z2-U.z1,H=Math.abs(he)<Qt,Oe=H?xe:he,D=U.yMax-U.yMin;if(Oe<Qt||D<Qt)continue;const ne=H?Oe:U.thickness,be=H?U.thickness:Oe,Le=(U.x1+U.x2)*.5,ze=(U.yMin+U.yMax)*.5,Re=(U.z1+U.z2)*.5,Ye=U.materialType==="panel"||U.materialType==="black_panel"?2.4:2,Ve=U.materialType==="panel"||U.materialType==="black_panel"?2.4:2,nt=Hn(s(new it(ne,D,be)),ne,D,be,Ye,Ve,Le,ze,Re),at=new Ze(nt,de(U));if(at.position.set(Le,ze,Re),at.castShadow=!0,at.receiveShadow=!0,at.name=`wall-${U.wallId}`,c.add(at),U.isExterior&&U.yMin<Qt){const Dt=s(new it(ne+.02,.14,be+.02)),Nt=new Ze(Dt,R);Nt.position.set(Le,.14*.5,Re),Nt.receiveShadow=!0,c.add(Nt)}}const Se=(U,xe,he,H,Oe,D,ne,be,Le)=>{const ze=Math.abs(he-U),Re=Math.abs(H-xe),Ye=Re<Qt,Ve=Ye?ze:ne,nt=Ye?ne:Re,at=D-Oe,Pt=(U+he)*.5,Dt=(Oe+D)*.5,Nt=(xe+H)*.5,qt=Hn(s(new it(Ve,at,nt)),Ve,at,nt,Le,Le,Pt,Dt,Nt),Wt=new Ze(qt,be);Wt.position.set(Pt,Dt,Nt),Wt.receiveShadow=!0,c.add(Wt)};Se(17.86,15.12,17.86,19.38,.15,3.6,.02,I,1),Se(13.12,19.41,17.85,19.41,.15,3.6,.02,I,1),Se(13.09,15.12,13.09,19.38,.15,3.6,.02,I,1),Se(14.7,15.09,17.85,15.09,.15,3.6,.02,I,1),Se(.14,15.1,.14,16.72,0,2.5,.015,f,1),Se(1.21,15.1,1.21,16.72,0,2.5,.015,f,1),Se(1.39,15.1,1.39,16.72,0,2.5,.015,f,1),Se(2.51,15.1,2.51,16.72,0,2.5,.015,f,1),Se(.15,16.71,1.21,16.71,0,2.5,.015,f,1),Se(1.39,16.71,2.51,16.71,0,2.5,.015,f,1),Se(1.06,15.09,1.21,15.09,0,2.5,.015,f,1),Se(2.26,15.09,2.51,15.09,0,2.5,.015,f,1),Se(.14,16.89,.14,19.41,0,2.5,.015,f,1),Se(.15,16.89,1.45,16.89,0,2.5,.015,f,1),Se(.15,19.41,1.45,19.41,0,2.5,.015,f,1);const ve=[],qe=(U,xe,he)=>{const H=xe.swingDir??"in";return he?U.id==="wall-north-ext"?H==="out"?1:-1:U.id==="wall-z30-main-south-west"?H==="out"?-1:1:U.id==="wall-z195-main-mid"||U.id==="wall-z22-consumables-south"?1:-1:U.id==="wall-x0-west-north"||U.id==="wall-x125-comp-west"?H==="out"?-1:1:U.id==="wall-x145-office-west"||H==="in"?1:-1},we=(U,xe,he,H,Oe)=>{const D=new st,ne=.045,be=U-.03,Le=xe-.03,ze=he?B:k,Re=H==="x"?be:ne,Ye=H==="x"?ne:be,Ve=Hn(s(new it(Re,Le,Ye)),Re,Le,Ye,1,2.1),nt=new Ze(Ve,ze);nt.position.set(H==="x"?Oe*(be*.5):0,Le*.5+.015,H==="z"?Oe*(be*.5):0),nt.castShadow=!0,nt.receiveShadow=!0,D.add(nt);const at=Oe*(be-.12),Pt=s(new it(H==="x"?.13:.1,.03,H==="z"?.13:.1)),Dt=new Ze(Pt,M);Dt.position.set(H==="x"?at:0,1.02,H==="z"?at:0),D.add(Dt);const Nt=s(new it(H==="x"?be-.04:ne+.008,.18,H==="z"?be-.04:ne+.008)),qt=new Ze(Nt,M);return qt.position.set(H==="x"?Oe*(be*.5):0,.11,H==="z"?Oe*(be*.5):0),D.add(qt),D},T=(U,xe,he,H,Oe,D,ne)=>{const Le=Oe+.04,ze=he*.5;if(D){const Re=new Ze(s(new it(.045,H,Le)),ne);Re.position.set(U-ze+.045*.5,H*.5,xe),Re.castShadow=!0,u.add(Re);const Ye=new Ze(s(new it(.045,H,Le)),ne);Ye.position.set(U+ze-.045*.5,H*.5,xe),Ye.castShadow=!0,u.add(Ye);const Ve=new Ze(s(new it(he,.045,Le)),ne);Ve.position.set(U,H-.045*.5,xe),u.add(Ve);const nt=new Ze(s(new it(he,.008,Le)),M);nt.position.set(U,.004,xe),u.add(nt)}else{const Re=new Ze(s(new it(Le,H,.045)),ne);Re.position.set(U,H*.5,xe-ze+.045*.5),Re.castShadow=!0,u.add(Re);const Ye=new Ze(s(new it(Le,H,.045)),ne);Ye.position.set(U,H*.5,xe+ze-.045*.5),Ye.castShadow=!0,u.add(Ye);const Ve=new Ze(s(new it(Le,.045,he)),ne);Ve.position.set(U,H-.045*.5,xe),u.add(Ve);const nt=new Ze(s(new it(Le,.008,he)),M);nt.position.set(U,.004,xe),u.add(nt)}};for(const U of xh){const xe=U.z2-U.z1,he=Math.abs(xe)<Qt;for(const H of U.openings){const Oe=H.offsetAlongWall+H.width*.5,D=he?U.x1+Oe:U.x1,ne=he?U.z1:U.z1+Oe,be=H.sillY+H.height*.5;if(ve.push({wallId:U.id,opening:H,worldCenter:new A(D,be,ne),isHorizontal:he}),H.type==="door"){const Le=U.id==="wall-x145-office-west"||U.id==="wall-z15-corridor-south"||U.id==="wall-z195-main-mid"||U.id==="wall-z27-otk-north"||H.id==="toilet-stall1-door"||H.id==="toilet-stall2-door"||H.id==="locker-north-door"||H.id==="locker-south-door";T(D,ne,H.width,H.height,U.thickness,he,R);const ze=qe(U,H,he),Re=H.id==="paint-office-door",Ye=we(H.width,H.height,Le,he?"x":"z",Re?-1:1);if(he){const Ve=Re?D+H.width*.5-.03:D-H.width*.5+.03;Ye.position.set(Ve,0,ne),Ye.rotation.y=(Re?-1:1)*ze*Ki}else{const Ve=Re?ne+H.width*.5-.03:ne-H.width*.5+.03;Ye.position.set(D,0,Ve),Ye.rotation.y=(Re?-1:1)*ze*Ki}u.add(Ye)}else if(H.type==="double_door"){const Le=H.swingDir==="none";if(T(D,ne,H.width,H.height,U.thickness,he,Le?E:R),!Le){const ze=qe(U,H,he),Re=H.width*.5-.02,Ye=we(Re,H.height,!1,he?"x":"z",1),Ve=we(Re,H.height,!1,he?"x":"z",-1);he?(Ye.position.set(D-H.width*.5+.03,0,ne),Ye.rotation.y=ze*Ki,Ve.position.set(D+H.width*.5-.03,0,ne),Ve.rotation.y=-ze*Ki):(Ye.position.set(D,0,ne-H.width*.5+.03),Ye.rotation.y=ze*Ki,Ve.position.set(D,0,ne+H.width*.5-.03),Ve.rotation.y=-ze*Ki),u.add(Ye,Ve)}}else if(H.type==="gate"){const ze=U.thickness+.08,Re=H.width*.5,Ye=he?[[D-Re+.1*.5,ne],[D+Re-.1*.5,ne]]:[[D,ne-Re+.1*.5],[D,ne+Re-.1*.5]];for(const[Wt,fn]of Ye){const ci=he?.1:ze,Ys=he?ze:.1,S=Hn(s(new it(ci,H.height,Ys)),ci,H.height,Ys,.7,.7),G=new Ze(S,E);G.position.set(Wt,H.height*.5,fn),G.castShadow=!0,u.add(G)}const Ve=Hn(s(new it(he?H.width:ze,.14,he?ze:H.width)),he?H.width:ze,.14,he?ze:H.width,.7,.7),nt=new Ze(Ve,E);nt.position.set(D,H.height-.07,ne),u.add(nt);const at=2.95,Pt=H.height-at,Dt=new Ze(s(new it(he?H.width-.16:.07,Pt,he?.07:H.width-.16)),Z);Dt.position.set(D,at+Pt*.5,ne),Dt.castShadow=!0,u.add(Dt);const Nt=1,qt=new Ze(s(new it(2.4,.06,H.width-.2)),Z);qt.position.set(D+Nt*1.25,3.28,ne),u.add(qt);for(const Wt of[-Re+.08,Re-.08]){const fn=new Ze(s(new it(2.5,.06,.05)),R);fn.position.set(D+Nt*1.25,3.26,ne+Wt),u.add(fn)}}else if(H.type==="window"||H.type==="interior_window"){const ze=U.thickness+.03,Re=U.thickness+.09,Ye=H.type==="interior_window"?R:M,Ve=new Ze(s(new it(he?H.width:Re,.04,he?Re:H.width)),Ye);Ve.position.set(D,H.sillY+.02,ne),u.add(Ve);const nt=new Ze(s(new it(he?H.width:ze,.05,he?ze:H.width)),Ye);nt.position.set(D,H.sillY+H.height-.05*.5,ne),u.add(nt);const at=Math.max(1,Math.round(H.width/1.2));for(let Dt=0;Dt<=at;Dt++){const Nt=-.5+Dt/at,qt=he?D+Nt*(H.width-.05):D,Wt=he?ne:ne+Nt*(H.width-.05),fn=new Ze(s(new it(he?.05:ze,H.height,he?ze:.05)),Ye);fn.position.set(qt,be,Wt),u.add(fn)}const Pt=new Ze(s(new it(he?H.width-.05:.02,H.height-.05*1.5,he?.02:H.width-.05)),j);Pt.position.set(D,be,ne),u.add(Pt)}}}const x=(U,xe,he,H)=>{const Oe=he-U,D=H-xe,ne=(U+he)*.5,be=(xe+H)*.5,Le=Hn(s(new it(Oe,.022,D)),Oe,.022,D,2.5,2.5,ne,0,be),ze=new Ze(Le,y);ze.position.set(ne,-.011,be),ze.receiveShadow=!0,h.add(ze)};x(-5.8,7.6,0,12.4),x(-2.4,12.4,0,14.6),x(-23.8,20.8,-18,25.8),x(10,30,12.5,33.6),x(12.4,-2,14.6,0);const X=new Ze(s(new Xs(1.45,1.55,.05,32)),y);X.position.set(-3.6,.005,16.5),X.receiveShadow=!0,X.name="exterior-septic-pad",h.add(X),K(-5.8,8.2,-.2,8.2,.1,.5,.35,V,-.014),K(-5.8,11.8,-.2,11.8,.1,.5,.35,V,-.014),K(-23.8,21.45,-18.2,21.45,.1,.5,.35,V,-.014),K(-23.8,25.05,-18.2,25.05,.1,.5,.35,V,-.014);const ie=(U,xe,he,H)=>{const Oe=he-U,D=H-xe,ne=Math.hypot(Oe,D);if(ne<Qt)return;const be=Math.abs(D)<Qt,Le=(U+he)*.5,ze=(xe+H)*.5,Re=new Ze(s(new it(be?ne:.22,.18,be?.22:ne)),P);Re.position.set(Le,.07,ze),Re.receiveShadow=!0,h.add(Re);for(const nt of[.55,1.05]){const at=new Ze(s(new it(be?ne:.04,.04,be?.04:ne)),R);at.position.set(Le,nt,ze),h.add(at)}const Ye=Math.max(2,Math.ceil(ne/3.5)+1),Ve=s(new it(.07,1.12,.07));for(let nt=0;nt<Ye;nt++){const at=nt/(Ye-1),Pt=new Ze(Ve,R);Pt.position.set(U+Oe*at,.56,xe+D*at),h.add(Pt)}};ie(Ie.x1,Ie.z1,Ie.x2,Ie.z1),ie(Ie.x2,Ie.z1,Ie.x2,Ie.z2),ie(Ie.x1,Ie.z2,Ie.x2,Ie.z2),ie(Ie.x1,Ie.z1,Ie.x1,7),ie(Ie.x1,13,Ie.x1,20),ie(Ie.x1,26,Ie.x1,Ie.z2);const ce=(U,xe,he,H,Oe)=>{const ne=new A().subVectors(xe,U).length();if(ne<Qt)return;const be=new Ze(s(new it(he,he,ne)),H);be.position.copy(U).add(xe).multiplyScalar(.5),be.lookAt(xe),Oe.add(be)},re=[.4,4.5,9,13.5,18,22.5,27,29.6],ke=je+.85;for(const U of re){const xe=new A(.2,je-.06,U),he=new A(17.8,je-.06,U),H=new A(9,ke,U);ce(xe,he,.09,me,d),ce(xe,H,.09,me,d),ce(H,he,.09,me,d);const Oe=6;for(let D=1;D<Oe;D++){const ne=D/Oe,be=$t.lerp(.2,17.8,ne),Le=ne<=.5?$t.lerp(je-.06,ke,ne*2):$t.lerp(ke,je-.06,(ne-.5)*2),ze=new A(be,je-.06,U),Re=new A(be,Le,U);if(ce(ze,Re,.055,me,d),D<Oe-1){const Ye=(D+1)/Oe,Ve=$t.lerp(.2,17.8,Ye),nt=Ye<=.5?$t.lerp(je-.06,ke,Ye*2):$t.lerp(ke,je-.06,(Ye-.5)*2),at=D%2===0?new A(Ve,nt,U):new A(Ve,je-.06,U),Pt=D%2===0?ze:Re;ce(Pt,at,.045,me,d)}}}const Te=[1.5,4.5,7.5,9,10.5,13.5,16.5];for(const U of Te){const xe=Math.abs(U-9)/8.8,he=$t.lerp(ke,je-.02,xe)+.06,H=new Ze(s(new it(.07,.07,30)),Z);H.position.set(U,he,15),d.add(H)}const De=Math.atan2(ke-je,9),ht=Math.hypot(9.1,ke-je),Me=U=>{const xe=new Ze(s(new it(3.4,.03,29.8)),ge),he=9+U*4.5,H=(ke+je)*.5+.09;xe.position.set(he,H,15),xe.rotation.z=-U*De,d.add(xe);for(const Oe of[-2.8,2.8]){const D=he+Oe,ne=Math.abs(D-9)/9,be=$t.lerp(ke,je,ne)+.09,Le=(ht-3.4)*.5,ze=new Ze(s(new it(Le,.035,30)),te);ze.position.set(D,be,15),ze.rotation.z=-U*De,d.add(ze)}};Me(-1),Me(1);const Xe=[-17.6,-13.5,-9,-4.5,-.4],Je=je+.55;for(const U of Xe){const xe=new A(U,je-.06,19.65),he=new A(U,je-.06,26.85),H=new A(U,Je,23.25);ce(xe,he,.08,me,d),ce(xe,H,.08,me,d),ce(H,he,.08,me,d),ce(new A(U,je-.06,23.25),H,.05,me,d)}for(const U of[20.5,23.25,26]){const xe=Math.abs(U-23.25)/3.6,he=$t.lerp(Je,je,xe)+.06,H=new Ze(s(new it(18,.07,.07)),Z);H.position.set(-9,he,U),d.add(H)}const Qe=new Ze(s(new it(17.8,.03,3.2)),ge);Qe.position.set(-9,Je+.02,23.25),d.add(Qe);const Ne=Math.atan2(Je-je,3.75);for(const U of[-1,1]){const xe=new Ze(s(new it(18,.035,2.35)),te);xe.position.set(-9,je+.28,23.25+U*2.65),xe.rotation.x=U*Ne,d.add(xe)}for(const U of[12.75,15.25,17.75])ce(new A(U,ni+.16,30.1),new A(U,ni-.04,33.9),.08,me,d);const ut=new Ze(s(new it(5.6,.04,4.1)),te);ut.position.set(15.25,ni+.12,32),ut.rotation.x=Math.atan2(.2,4),d.add(ut);const Pe=(U,xe,he,H,Oe=!0)=>{const D=Oe?H:.22,ne=Oe?.22:H,be=new Ze(s(new it(D,.07,ne)),R);be.position.set(U,xe,he),d.add(be);const Le=new Ze(s(new it(D*.94,.025,ne*.85)),Ge);Le.position.set(U,xe-.04,he),d.add(Le)};Pe(3.6,4.28,4.6,2.4),Pe(7.25,4.28,4.6,2.4),Pe(11,4.28,4.6,2.4),Pe(16.25,4.28,3.5,1.8,!1),Pe(4,4.28,10.2,2.4),Pe(4,4.28,13.5,2.4),Pe(11.5,4.28,13.5,2.4),Pe(10.5,4.28,9.5,1.8),Pe(15.5,4.28,9.5,1.8),Pe(3.5,4.28,17.25,1.8,!1),Pe(9,4.28,17.25,2.4),Pe(15.5,4.28,17.25,2),Pe(4,4.28,22.8,2.6),Pe(9.5,4.28,24.5,2.6),Pe(4.5,4.28,26.5,2.6),Pe(15.5,4.28,24.5,2),Pe(15.5,4.28,28.5,1.8),Pe(-4.5,4.28,23.25,2.8),Pe(-13.5,4.28,23.25,2.8),Pe(15.25,ni-.16,32,2);const _t=[[7.25,4,3.8],[4.5,4,12],[6.5,4,24],[-9,4,23.25],[15.25,3.6,32]];for(const[U,xe,he]of _t){const H=new hh(16317180,10,18,1.4);H.position.set(U,xe,he),d.add(H)}const F=(U,xe,he,H,Oe,D,ne,be)=>{const Le=Math.abs(H-U),ze=Math.abs(D-he),Re=Le>=ze,Ye=Math.max(Le,ze,.2),Ve=new Ze(s(new it(Re?Ye:ne,be,Re?ne:Ye)),Z);Ve.position.set((U+H)*.5,(xe+Oe)*.5,(he+D)*.5),d.add(Ve)};F(7.25,3.85,-.1,7.25,3.85,4.8,.55,.42),F(2.6,3.85,4.8,12.2,3.85,4.8,.45,.36),F(3.4,3.65,2.8,3.4,3.65,4.8,.32,.28),F(11.1,3.65,2.8,11.1,3.65,4.8,.32,.28),F(3.3,3.85,30.1,3.3,3.85,22.8,.55,.42),F(1.6,3.85,26,11,3.85,26,.45,.36),F(10.3,3.7,22.5,10.3,3.7,26,.34,.3);const Ae=r(new Yr({color:3718648,transparent:!0,opacity:.9})),q=(U,xe,he,H,Oe,D,ne=.08)=>{const be=he-U,Le=H-xe,ze=Math.hypot(be,Le);if(ze<Qt)return;const Re=Math.abs(Le)<Qt,Ye=(U+he)*.5,Ve=(xe+H)*.5,nt=new Ze(s(new it(Re?ze:.045,.015,Re?.045:ze)),Ae);nt.position.set(Ye,ne,Ve),p.add(nt);for(const[Nt,qt]of[[U,xe],[he,H]]){const Wt=new Ze(s(new it(Re?.045:.32,.015,Re?.32:.045)),Ae);Wt.position.set(Nt,ne,qt),p.add(Wt)}const{sprite:at,texture:Pt,material:Dt}=qg(Oe,D);n.push(Pt),t.push(Dt),at.position.set(Ye,ne+.35,Ve),p.add(at)};q(0,-1.6,18,-1.6,"18000","Главный корпус"),q(19.8,0,19.8,30,"30000","Длина блока"),q(18.7,0,18.7,7,"7000"),q(18.7,7,18.7,12,"5000"),q(18.7,12,18.7,15,"3000"),q(18.7,15,18.7,19.5,"4500"),q(18.7,30,18.7,34,"4000"),q(12.5,35.1,18,35.1,"5500","Компрессорная"),q(-18,28.4,0,28.4,"18000","Западное крыло"),q(-18,27.6,-9,27.6,"9000","Чёрные панели (брендинг)"),q(-9,27.6,0,27.6,"9000","Фасовка"),q(-19.5,19.5,-19.5,27,"7500"),q(-18.6,21.45,-18.6,25.05,"3600","Ворота"),q(-1.2,0,-1.2,7,"7000"),q(-1.2,8.2,-1.2,11.8,"3600","Ворота"),q(-1.2,15,-1.2,19.5,"4500"),q(14.5,6.4,18,6.4,"3500"),q(8,11.4,13,11.4,"5000"),q(13,11.4,18,11.4,"5000"),q(0,14.3,4.3,14.3,"4300"),q(4.3,14.3,13,14.3,"8700"),q(13,26.4,18,26.4,"5000"),q(17.4,27,17.4,30,"3000");const ue=en,He=[{minX:Ie.x1-ue,maxX:Ie.x1,minZ:Ie.z1,maxZ:Ie.z2,label:"world-west"},{minX:Ie.x2,maxX:Ie.x2+ue,minZ:Ie.z1,maxZ:Ie.z2,label:"world-east"},{minX:Ie.x1,maxX:Ie.x2,minZ:Ie.z1-ue,maxZ:Ie.z1,label:"world-north"},{minX:Ie.x1,maxX:Ie.x2,minZ:Ie.z2,maxZ:Ie.z2+ue,label:"world-south"}],Fe=[...Ce,...He];return{group:a,colliders:Fe,roofGroup:d,openings:ve,dimensionsGroup:p,setRoofVisible:U=>{d.visible=U},setDimensionsVisible:U=>{p.visible=U},dispose:()=>{for(const U of e)U.dispose();for(const U of t)U.dispose();for(const U of n)U.dispose();i.dispose()}}}function Kg(){const i=[],e=[],t=[],n=[],s=[],r=c=>(i.push(c),c),a=c=>(e.push(c),c);return{geometries:i,materials:e,textures:t,rotors:n,colliders:s,trackGeo:r,trackMat:a,trackTex:c=>(t.push(c),c),makeMat:c=>a(new bt(c))}}function li(i,e,t,n){const s=document.createElement("canvas");s.width=e,s.height=t;const r=s.getContext("2d");r&&n(r,e,t);const a=new Ga(s);return a.colorSpace=nn,a.needsUpdate=!0,i.trackTex(a)}function $a(i,e,t,n,s="#22c55e"){return li(i,256,128,(r,a,o)=>{r.fillStyle="#0f172a",r.fillRect(0,0,a,o),r.strokeStyle="#334155",r.lineWidth=6,r.strokeRect(4,4,a-8,o-8),r.fillStyle="#94a3b8",r.font="bold 18px sans-serif",r.fillText(e,18,30),r.fillStyle=s,r.font="bold 46px monospace",r.fillText(t,18,82),r.fillStyle="#f59e0b",r.font="bold 18px monospace",r.fillText(n,18,110),r.fillStyle="#22c55e",r.beginPath(),r.arc(a-28,32,7,0,Math.PI*2),r.fill(),r.fillStyle="#ef4444",r.beginPath(),r.arc(a-28,56,7,0,Math.PI*2),r.fill()})}function Mh(i,e,t,n){return li(i,192,192,(s,r,a)=>{const o=r/2,l=a/2,c=r*.44;s.fillStyle="#1e293b",s.fillRect(0,0,r,a),s.fillStyle="#f8fafc",s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.fill(),s.strokeStyle="#334155",s.lineWidth=6,s.stroke(),s.lineWidth=8,s.strokeStyle="#22c55e",s.beginPath(),s.arc(o,l,c-14,Math.PI*.75,Math.PI*1.85),s.stroke(),s.strokeStyle="#ef4444",s.beginPath(),s.arc(o,l,c-14,Math.PI*1.85,Math.PI*2.25),s.stroke(),s.strokeStyle="#0f172a",s.lineWidth=2;for(let h=0;h<=10;h++){const d=Math.PI*.75+h/10*Math.PI*1.5;s.beginPath(),s.moveTo(o+Math.cos(d)*(c-22),l+Math.sin(d)*(c-22)),s.lineTo(o+Math.cos(d)*(c-8),l+Math.sin(d)*(c-8)),s.stroke()}s.fillStyle="#0f172a",s.font="bold 20px sans-serif",s.textAlign="center",s.fillText(e,o,l+36),s.font="14px monospace",s.fillText(n,o,l-24);const u=Math.PI*.75+t*Math.PI*1.5;s.strokeStyle="#dc2626",s.lineWidth=4,s.beginPath(),s.moveTo(o,l),s.lineTo(o+Math.cos(u)*(c-16),l+Math.sin(u)*(c-16)),s.stroke(),s.fillStyle="#0f172a",s.beginPath(),s.arc(o,l,7,0,Math.PI*2),s.fill()})}function $g(i,e,t){return li(i,256,256,(n,s,r)=>{n.fillStyle="#eab308",n.fillRect(0,0,s,r),n.strokeStyle="#0f172a",n.lineWidth=10,n.strokeRect(8,8,s-16,r-16),n.beginPath(),n.moveTo(s/2,28),n.lineTo(s-36,174),n.lineTo(36,174),n.closePath(),n.lineWidth=12,n.stroke(),n.fillStyle="#0f172a",n.beginPath(),n.moveTo(s/2+6,62),n.lineTo(s/2-20,114),n.lineTo(s/2+2,114),n.lineTo(s/2-12,158),n.lineTo(s/2+22,102),n.lineTo(s/2,102),n.closePath(),n.fill(),n.font="bold 24px sans-serif",n.textAlign="center",n.fillText(e,s/2,206),n.font="bold 20px sans-serif",n.fillText(t,s/2,234)})}function ja(i,e,t){return li(i,256,192,(n,s,r)=>{n.fillStyle="#0b192c",n.fillRect(0,0,s,r),n.fillStyle="#0284c7",n.fillRect(0,0,s,34),n.fillStyle="#ffffff",n.font="bold 17px sans-serif",n.fillText(e,12,23),n.font="15px monospace",t.forEach((a,o)=>{n.fillStyle=o===0?"#38bdf8":"#e2e8f0",n.fillText(a,12,62+o*26)}),n.fillStyle="#16a34a",n.fillRect(14,r-38,96,26),n.fillStyle="#dc2626",n.fillRect(126,r-38,96,26),n.fillStyle="#ffffff",n.font="bold 14px sans-serif",n.fillText("ПУСК",42,r-20),n.fillText("СТОП",154,r-20)})}function Sh(i,e){return li(i,256,160,(t,n,s)=>{t.fillStyle="#0f172a",t.fillRect(0,0,n,s),t.fillStyle="#1e293b",t.fillRect(0,0,n,24),t.fillStyle="#38bdf8",t.font="bold 13px sans-serif",t.fillText(e==="cad"?"CAD ПЛАН ЦЕХА · 191 кВт":"ОТК · ВЯЗКОСТЬ И ЦВЕТ",10,16),e==="cad"?(t.strokeStyle="#38bdf8",t.lineWidth=2,t.strokeRect(24,38,120,96),t.strokeRect(144,58,70,56),t.strokeStyle="#f59e0b",t.strokeRect(40,48,34,18),t.strokeRect(94,48,34,18),t.fillStyle="#22c55e",t.fillRect(160,124,72,18)):(["#ef4444","#f59e0b","#10b981","#3b82f6","#8b5cf6"].forEach((a,o)=>{t.fillStyle=a;const l=40+o*23%55;t.fillRect(24+o*42,130-l,26,l)}),t.fillStyle="#e2e8f0",t.font="12px monospace",t.fillText("dE: 0.24   PASS",24,46))})}function jg(i){return li(i,512,256,(e,t,n)=>{e.fillStyle="#f8fafc",e.fillRect(0,0,t,n),e.strokeStyle="#cbd5e1",e.lineWidth=8,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#1e293b",e.font="bold 20px sans-serif",e.fillText("ПЛАН СМЕНЫ · ТЕХПРОЦЕСС",24,38),e.strokeStyle="#2563eb",e.lineWidth=3,e.strokeRect(26,62,110,56),e.strokeRect(178,62,120,56),e.strokeRect(342,62,130,56),e.beginPath(),e.moveTo(136,90),e.lineTo(178,90),e.moveTo(298,90),e.lineTo(342,90),e.stroke(),e.fillStyle="#0f172a",e.font="15px sans-serif",e.fillText("Пескоструй",38,95),e.fillText("Фосфат 60°C",192,95),e.fillText("Печь 195°C",362,95),e.fillStyle="#dc2626",e.font="bold 16px sans-serif",e.fillText("ОТК: Партия #48 -> OK",26,165),e.fillStyle="#0f766e",e.fillText("Расход порошка: норма",26,198),e.fillText("Давление: 8.0 bar",26,228)})}function Jg(i){return li(i,256,64,(e,t,n)=>{e.fillStyle="#eab308",e.fillRect(0,0,t,n),e.fillStyle="#111827";for(let s=-n;s<t+n;s+=32)e.beginPath(),e.moveTo(s,0),e.lineTo(s+16,0),e.lineTo(s+16-n,n),e.lineTo(s-n,n),e.closePath(),e.fill()})}function N(i,e,t,n,s,r,a,o,l,c=0){const u=i.trackGeo(new it(t,n,s)),h=new Ze(u,l);return h.position.set(r,a,o),c!==0&&(h.rotation.y=c),h.castShadow=!0,h.receiveShadow=!0,e.add(h),h}function ye(i,e,t,n,s,r,a,o,l,c=20,u=0,h=0){const d=i.trackGeo(new Xs(t,n,s,c)),p=new Ze(d,l);return p.position.set(r,a,o),u!==0&&(p.rotation.x=u),h!==0&&(p.rotation.z=h),p.castShadow=!0,p.receiveShadow=!0,e.add(p),p}function _n(i,e,t,n,s,r){const a=new A().subVectors(n,t),o=a.length(),l=i.trackGeo(new Xs(s,s,o,12)),c=new Ze(l,r);return c.position.copy(t).add(n).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new A(0,1,0),a.normalize()),c.castShadow=!0,c.receiveShadow=!0,e.add(c),c}function pt(i,e,t,n,s,r){i.colliders.push({minX:e-n*.5,maxX:e+n*.5,minZ:t-s*.5,maxZ:t+s*.5,label:r})}function Qg(i){return{steelLight:i.makeMat({color:13358561,roughness:.45,metalness:.45}),steelDark:i.makeMat({color:3359061,roughness:.55,metalness:.6}),stainless:i.makeMat({color:14410474,roughness:.25,metalness:.88}),chrome:i.makeMat({color:15857145,roughness:.14,metalness:.95}),galvanized:i.makeMat({color:9741240,roughness:.38,metalness:.72}),blueIndustrial:i.makeMat({color:1920728,roughness:.42,metalness:.35}),tealIndustrial:i.makeMat({color:1013358,roughness:.42,metalness:.35}),orangeSafety:i.makeMat({color:15357964,roughness:.45,metalness:.25}),yellowSafety:i.makeMat({color:15381256,roughness:.45,metalness:.25}),redSafety:i.makeMat({color:14427686,roughness:.4,metalness:.25}),rubberBlack:i.makeMat({color:1120295,roughness:.85,metalness:.1}),wood:i.makeMat({color:11830352,roughness:.8,metalness:.05}),cardboard:i.makeMat({color:12753761,roughness:.88,metalness:.02}),concrete:i.makeMat({color:10265519,roughness:.92,metalness:.05}),ceramic:i.makeMat({color:16317180,roughness:.18,metalness:.05}),glass:i.makeMat({color:9684477,roughness:.1,metalness:.1,transparent:!0,opacity:.36}),brass:i.makeMat({color:14251782,roughness:.3,metalness:.85}),whiteGloss:i.makeMat({color:15857145,roughness:.3,metalness:.1}),copper:i.makeMat({color:11817737,roughness:.32,metalness:.85})}}function e_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size;N(i,n,s,.12,a,0,.06,0,e.steelDark),N(i,n,s-.04,r-.22,a-.06,0,.12+(r-.22)/2,0,e.steelLight),N(i,n,s+.06,.1,a+.06,0,r-.05,0,e.steelDark);const o=(s-.55)/2,l=r-.36,c=a*.5-.01;[-o*.5-.12,o*.5-.1].forEach((p,g)=>{N(i,n,o-.04,l,.05,p,.16+l/2,c,e.galvanized);const _=g===0?p+o*.38:p-o*.38;ye(i,n,.018,.018,.85,_,1.2,c+.055,e.chrome,12),N(i,n,.04,.05,.06,_,1.56,c+.03,e.steelDark),N(i,n,.04,.05,.06,_,.84,c+.03,e.steelDark)});const u=s*.5-.22;N(i,n,.38,1.35,.16,u,1.35,c+.05,e.steelDark);const h=$a(i,"ПЕЧЬ 24 кВт","195 °C","SET 200 °C","#22c55e"),d=i.makeMat({map:h,emissive:988970,emissiveMap:h,emissiveIntensity:.7});return N(i,n,.3,.16,.02,u,1.78,c+.135,d),ye(i,n,.028,.028,.04,u-.08,1.48,c+.14,e.redSafety,12,Math.PI/2),ye(i,n,.025,.025,.04,u+.08,1.48,c+.14,e.yellowSafety,12,Math.PI/2),ye(i,n,.14,.16,1.15,-.8,r+.55,-.35,e.galvanized,18),ye(i,n,.22,.22,.06,-.8,r+1.15,-.35,e.steelDark,18),N(i,n,.85,.34,.7,.45,r+.17,-.2,e.steelDark),pt(i,t.position.x,t.position.z,s,a,t.id),n}function t_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size;N(i,n,s,r-.3,.16,0,(r-.3)/2,-a/2+.08,e.steelLight),N(i,n,.14,r-.3,a-.1,-s/2+.07,(r-.3)/2,0,e.blueIndustrial),N(i,n,.14,r-.3,a-.1,s/2-.07,(r-.3)/2,0,e.blueIndustrial),N(i,n,s,.18,a,0,r-.39,0,e.steelDark);const o=i.makeMat({color:16317180,emissive:14742270,emissiveIntensity:.9});N(i,n,s*.65,.04,.22,0,r-.5,.15,o),[-.95,0,.95].forEach(u=>{ye(i,n,.22,.22,1.4,u,1.15,-a/2+.35,e.whiteGloss,16),N(i,n,.52,.08,.5,u,1.88,-a/2+.35,e.steelDark)});const l=s/2+.35;ye(i,n,.28,.28,.75,l,1.85,-.3,e.blueIndustrial,20),ye(i,n,.28,.08,.75,l,1.1,-.3,e.blueIndustrial,20),ye(i,n,.22,.2,.55,l,.28,-.3,e.stainless,18),_n(i,n,new A(s/2-.1,2,-.3),new A(l,2.05,-.3),.11,e.galvanized);const c=r-.12;return N(i,n,9.6,.12,.1,0,c,.15,e.yellowSafety),N(i,n,.1,.25,.1,-3.5,c+.16,.15,e.steelDark),N(i,n,.1,.25,.1,0,c+.16,.15,e.steelDark),N(i,n,.1,.25,.1,3.5,c+.16,.15,e.steelDark),[-.8,.35].forEach((u,h)=>{N(i,n,.14,.1,.14,u,c-.08,.15,e.steelDark),ye(i,n,.012,.012,.65,u,c-.42,.15,e.chrome,8);const d=h===0?e.orangeSafety:e.tealIndustrial;N(i,n,.46,.65,.05,u,c-1.02,.15,d),N(i,n,.32,.05,.26,u,c-.72,.15,d)}),N(i,n,.42,.7,.42,-s/2-.32,.38,.55,e.redSafety),ye(i,n,.16,.16,.5,-s/2-.32,.9,.55,e.stainless,16),pt(i,t.position.x,t.position.z-.1,s,a-.25,t.id),n}function dc(i,e,t,n){const s=new st,{w:r,h:a,d:o}=t.size,l=n?-1:1,c=l*.55;N(i,s,r+.2,.12,o+.25,0,.06,c,e.concrete),N(i,s,r,a-.25,o,0,.12+(a-.25)/2,c,e.galvanized),N(i,s,r+.08,.08,o+.08,0,a-.09,c,e.steelDark);const u=c+l*(o*.5+.02);N(i,s,r*.42,a*.55,.05,-r*.22,1.1,u,e.steelDark);for(let p=0;p<6;p++)N(i,s,r*.38,.025,.07,-r*.22,.65+p*.17,u+l*.015,e.steelLight);const h=r*.24;ye(i,s,.4,.4,.2,h,1.2,u+l*.06,e.steelDark,24,Math.PI/2);const d=new st;d.position.set(h,1.2,u+l*.08),ye(i,d,.09,.09,.08,0,0,0,e.orangeSafety,12,Math.PI/2);for(let p=0;p<5;p++){const g=N(i,d,.09,.32,.02,0,0,0,e.chrome);g.rotation.z=p/5*Math.PI*2,g.position.set(Math.cos(g.rotation.z)*.18,Math.sin(g.rotation.z)*.18,0)}return s.add(d),i.rotors.push({object:d,axis:"z",speed:4.5}),ye(i,s,.28,.28,.65,-r*.2,1.5,c-l*.48,e.galvanized,20,Math.PI/2),ye(i,s,.28,.28,.65,r*.2,1.5,c-l*.48,e.galvanized,20,Math.PI/2),N(i,s,.36,.48,.18,r*.5+.16,1.1,c,e.steelDark),pt(i,t.position.x,t.position.z+c,r,o,t.id),s}function n_(i,e,t){const n=new st,{w:s,d:r}=t.size,a=Jg(i);a.wrapS=ds,a.repeat.set(8,1);const o=i.makeMat({map:a,roughness:.7});N(i,n,s,.014,r,0,.007,0,e.concrete),N(i,n,s,.018,.12,0,.009,-r/2+.06,o),N(i,n,s,.018,.12,0,.009,r/2-.06,o),N(i,n,.12,.018,r,-s/2+.06,.009,0,o),N(i,n,.12,.018,r,s/2-.06,.009,0,o),[-1.05,.95].forEach((d,p)=>{N(i,n,1.2,.04,.9,d,.12,-.85,e.wood),[-.48,0,.48].forEach(_=>{N(i,n,.12,.1,.9,d+_,.05,-.85,e.wood)}),N(i,n,1.05,.42,.78,d,.35,-.85,p===0?e.steelDark:e.blueIndustrial),N(i,n,.95,.36,.7,d,.74,-.85,p===0?e.cardboard:e.steelLight)});const l=-.7,c=.85;N(i,n,.16,.06,1.1,l-.18,.06,c,e.orangeSafety),N(i,n,.16,.06,1.1,l+.18,.06,c,e.orangeSafety),N(i,n,.54,.25,.25,l,.18,c+.58,e.orangeSafety),ye(i,n,.025,.025,.95,l,.7,c+.65,e.steelDark,10,-.2),N(i,n,.28,.06,.06,l,1.12,c+.74,e.rubberBlack);const u=4.25,h=-.7;return N(i,n,.85,.05,1.6,u,.86,h,e.wood),[[-.36,-.7],[.36,-.7],[-.36,.7],[.36,.7]].forEach(([d,p])=>{N(i,n,.05,.84,.05,u+d,.42,h+p,e.steelDark)}),N(i,n,.4,.18,.45,u,.98,h-.25,e.steelLight),pt(i,t.position.x-1.05,t.position.z-.85,1.25,.95,`${t.id}:pallet1`),pt(i,t.position.x+.95,t.position.z-.85,1.25,.95,`${t.id}:pallet2`),pt(i,t.position.x+u,t.position.z+h,.9,1.65,`${t.id}:bench`),n}function i_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size,o=2.3,l=-.45;N(i,n,o,.1,a,l,.05,0,e.steelDark),N(i,n,o,r-.1,.14,l,r/2,-a/2+.07,e.steelDark),N(i,n,.14,r-.1,a,l-o/2+.07,r/2,0,e.steelDark),N(i,n,.14,r-.1,a,l+o/2-.07,r/2,0,e.steelDark),N(i,n,o,.14,a,l,r-.07,0,e.steelDark);const c=a/2-.06;N(i,n,o-.16,r-.24,.08,l,r/2,c,e.steelLight),N(i,n,o-.22,.1,.1,l,r-.24,c,e.orangeSafety),N(i,n,.84,.54,.11,l,1.55,c,e.rubberBlack),N(i,n,.74,.44,.13,l,1.55,c,e.glass),ye(i,n,.1,.1,.08,l-.42,1.1,c+.04,e.rubberBlack,16,Math.PI/2),ye(i,n,.1,.1,.08,l+.42,1.1,c+.04,e.rubberBlack,16,Math.PI/2);const u=1.18,h=-.35;ye(i,n,.42,.42,.95,u,1.9,h,e.orangeSafety,20),ye(i,n,.42,.1,.85,u,1,h,e.orangeSafety,20),N(i,n,.72,.55,.72,u,.28,h,e.steelDark),ye(i,n,.22,.22,.36,u,r-.02,h,e.blueIndustrial,16),_n(i,n,new A(l+o/2,2,h),new A(u,2.05,h),.13,e.galvanized);const d=1.15,p=.65;ye(i,n,.28,.28,.85,d,.55,p,e.yellowSafety,18);const g=i.trackGeo(new $r(.28,16,10,0,Math.PI*2,0,Math.PI/2)),_=new Ze(g,e.yellowSafety);_.position.set(d,.97,p),_.castShadow=!0,n.add(_);const m=Mh(i,"bar",.62,"10 bar"),f=i.makeMat({map:m});ye(i,n,.08,.08,.04,d,1.25,p+.14,f,16,Math.PI/2);const b=new Xa([new A(d,.25,p+.1),new A(d-.35,.14,p+.45),new A(l+o/2-.05,.65,p+.2)]),y=i.trackGeo(new jr(b,16,.032,8,!1)),v=new Ze(y,e.rubberBlack);return v.castShadow=!0,n.add(v),pt(i,t.position.x,t.position.z,s,a,t.id),n}function s_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size,o=[959977,3718648,1096065,16096779],l=.72,c=1.35,u=1.02,h=.1;N(i,n,s-.2,.12,c+.2,0,.06,h,e.steelDark),o.forEach((g,_)=>{const m=-1.24+_*.82;N(i,n,l,u,c,m,.12+u/2,h,e.stainless),N(i,n,l+.06,.06,c+.06,m,.12+u,h,e.steelDark);const f=i.makeMat({color:g,roughness:.15,metalness:.1,transparent:!0,opacity:.85});N(i,n,l-.08,.04,c-.08,m,.12+u+.02,h,f)}),_n(i,n,new A(-1.6,.85,-.72),new A(1.6,.85,-.72),.045,e.stainless),N(i,n,s-.15,.28,c+.15,0,1.82,h,e.galvanized),[-.9,.9].forEach(g=>{ye(i,n,.15,.15,.9,g,2.35,h-.2,e.galvanized,16)}),N(i,n,s+.2,.12,.1,0,r+.25,h,e.yellowSafety),N(i,n,.1,2.25,.1,-s/2+.06,1.12,h,e.steelDark),N(i,n,.1,2.25,.1,s/2-.06,1.12,h,e.steelDark),N(i,n,.34,.2,.28,-.4,r+.15,h,e.orangeSafety),ye(i,n,.014,.014,.65,-.4,r-.22,h,e.chrome,8),N(i,n,.5,.28,.5,-.4,1.38,h,e.steelLight),N(i,n,.42,1.45,.5,s/2-.22,.72,.85,e.steelLight);const d=ja(i,"ФОСФАТ 6 кВт",["T1: 55°C  T3: 62°C","ТАЙМЕР: 04:20","НАГРЕВ: ВКЛ"]),p=i.makeMat({map:d,emissive:727340,emissiveMap:d,emissiveIntensity:.65});return N(i,n,.28,.2,.02,s/2-.22,1.2,1.11,p),pt(i,t.position.x,t.position.z,s,a,t.id),n}function r_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size;N(i,n,s,r,a,0,r/2,0,e.steelLight),N(i,n,s-.06,r-.1,.04,0,r/2,a/2+.01,e.galvanized);const o=$g(i,"ЭЩ · 380В","ОПАСНО"),l=i.makeMat({map:o});N(i,n,.26,.26,.015,0,r*.78,a/2+.03,l),N(i,n,.45,.36,.02,0,r*.46,a/2+.025,e.steelDark);for(let d=0;d<6;d++)N(i,n,.045,.08,.03,-.15+d*.06,r*.46,a/2+.04,e.rubberBlack);N(i,n,.1,.1,.03,-.22,r*.24,a/2+.03,e.redSafety);const c=i.makeMat({color:2278750,emissive:2278750,emissiveIntensity:1.2}),u=i.makeMat({color:15680580,emissive:15680580,emissiveIntensity:1.1});ye(i,n,.018,.018,.03,.14,r*.25,a/2+.03,c,10,Math.PI/2),ye(i,n,.018,.018,.03,.21,r*.25,a/2+.03,u,10,Math.PI/2),[-.2,0,.2].forEach(d=>{ye(i,n,.024,.024,.85,d,r+.42,-.06,e.galvanized,10)});const h=Math.abs(Math.sin(t.rotationY??0))>.7;return pt(i,t.position.x,t.position.z,(h?a:s)+.04,(h?s:a)+.04,t.id),n}function fc(i,e,t){const n=new st,s=t.size.w*.5;ye(i,n,s*.58,s*.65,.62,0,.31,0,e.steelDark,24);const r=[new fe(0,.62),new fe(s*.86,.62),new fe(s,.72),new fe(s,.9),new fe(s-.05,.9),new fe(s-.06,.68),new fe(0,.66)],a=i.trackGeo(new qr(r,28)),o=new Ze(a,e.stainless);o.castShadow=!0,o.receiveShadow=!0,n.add(o),ye(i,n,.07,.07,.015,0,.668,0,e.steelDark,14);const l=new Xa([new A(0,.9,-s+.08),new A(0,1.24,-s+.08),new A(0,1.32,-s+.22),new A(0,1.18,-s+.32)]),c=i.trackGeo(new jr(l,16,.018,10,!1)),u=new Ze(c,e.chrome);return u.castShadow=!0,n.add(u),N(i,n,.16,.03,.04,0,.96,-s+.08,e.chrome),pt(i,t.position.x,t.position.z,t.size.w,t.size.d,t.id),n}function o_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size;N(i,n,1.5,.12,1.55,-.15,.06,0,e.steelDark),N(i,n,.52,r-.45,.55,-.15,(r-.45)/2+.1,-.45,e.tealIndustrial),ye(i,n,.11,.11,1.1,-.15,1.75,-.45,e.chrome,16),N(i,n,.95,.38,1.25,-.15,r-.45,-.05,e.tealIndustrial),ye(i,n,.24,.24,.58,-.15,r-.05,-.35,e.blueIndustrial,20),N(i,n,.44,.14,.44,-.15,r+.25,-.35,e.steelDark);const o=.25;ye(i,n,.58,.55,.88,-.15,.56,o,e.stainless,28),ye(i,n,.62,.62,.06,-.15,1,o,e.steelDark,28);const l=i.makeMat({color:4674921,roughness:.35,metalness:.15});ye(i,n,.53,.53,.04,-.15,.92,o,l,24);const c=new st;c.position.set(-.15,r-.65,o),ye(i,c,.36,.36,.12,0,0,0,e.steelDark,20),[-.2,.2].forEach((p,g)=>{const _=new st;_.position.set(p,-.5,0),ye(i,_,.028,.028,.9,0,0,0,e.chrome,12),N(i,_,.22,.05,.04,0,-.32,0,e.stainless),N(i,_,.18,.05,.04,0,-.12,0,e.stainless,Math.PI/3),c.add(_),i.rotors.push({object:_,axis:"y",speed:g===0?-4.2:4.2})}),n.add(c),i.rotors.push({object:c,axis:"y",speed:1.4});const u=s*.5-.25;N(i,n,.42,1.38,.42,u,.69,.25,e.steelLight);const h=ja(i,"МИКСЕР 20 кВт",["ОБОРОТЫ: 42 RPM","ТОК: 28.4 A","ДАВЛЕНИЕ: OK"]),d=i.makeMat({map:h,emissive:727340,emissiveMap:h,emissiveIntensity:.65});return N(i,n,.3,.22,.02,u,1.18,.47,d),N(i,n,.16,.16,.08,u,.9,.49,e.yellowSafety),ye(i,n,.036,.036,.05,u,.9,.54,e.redSafety,14,Math.PI/2),pt(i,t.position.x,t.position.z,s,a,t.id),n}function a_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size;N(i,n,s-.1,.12,a-.1,0,.06,0,e.steelDark),ye(i,n,.16,.18,1.85,0,1,-.62,e.steelDark,18),N(i,n,.56,.32,1.1,0,r-.42,-.15,e.blueIndustrial),ye(i,n,.2,.2,.52,0,r-.05,-.45,e.blueIndustrial,18);const o=.25;ye(i,n,.48,.48,1.35,0,.85,o,e.stainless,28),[.45,.85,1.25].forEach(c=>{ye(i,n,.505,.505,.05,0,c,o,e.steelDark,28)}),ye(i,n,.11,.11,.08,0,1.32,o+.47,e.brass,16,Math.PI/2),ye(i,n,.08,.08,.09,0,1.32,o+.47,e.glass,16,Math.PI/2),_n(i,n,new A(-.46,.45,o),new A(-.56,.45,-.55),.032,e.copper),_n(i,n,new A(.46,1.22,o),new A(.56,1.22,-.55),.032,e.blueIndustrial),ye(i,n,.05,.05,.04,-.52,.45,.05,e.redSafety,12,0,Math.PI/2);const l=new st;l.position.set(0,1.55,o),ye(i,l,.03,.03,1.2,0,.1,0,e.chrome,12),ye(i,l,.18,.18,.025,0,-.42,0,e.orangeSafety,16);for(let c=0;c<8;c++){const u=c/8*Math.PI*2;N(i,l,.04,.04,.02,Math.cos(u)*.18,-.42,Math.sin(u)*.18,e.chrome,u)}return n.add(l),i.rotors.push({object:l,axis:"y",speed:10}),pt(i,t.position.x,t.position.z,s,a,t.id),n}function pc(i,e,t,n,s,r,a){const o=new st,{w:l,h:c,d:u}=t.size;N(i,o,l-.15,.1,u-.15,0,.05,0,e.steelDark),ye(i,o,.13,.15,c*.72,0,c*.38,-u*.28,e.steelLight,16),N(i,o,.46,.24,u*.62,0,c-.34,-.05,e.blueIndustrial),ye(i,o,.16,.16,.42,0,c-.04,-u*.26,e.steelDark,16);const h=.22;ye(i,o,n,n*.96,s,0,.12+s/2,h,e.stainless,24);const d=i.makeMat({color:a,roughness:.3,metalness:.1});ye(i,o,n-.04,n-.04,.04,0,.12+s-.06,h,d,20),N(i,o,.06,.06,.35,-n-.04,.45,.05,e.orangeSafety),N(i,o,.06,.06,.35,n+.04,.45,.05,e.orangeSafety);const p=new st;p.position.set(0,c-.45,h),ye(i,p,.025,.025,c-.65,0,-(c-.65)/2,0,e.chrome,12);const g=-(c-.45)+.12+s-.03;ye(i,p,n*.42,n*.42,.02,0,g,0,e.chrome,14);for(let _=0;_<6;_++){const m=_/6*Math.PI*2;N(i,p,.035,.03,.015,Math.cos(m)*n*.42,g,Math.sin(m)*n*.42,e.orangeSafety,m)}return o.add(p),i.rotors.push({object:p,axis:"y",speed:r}),N(i,o,.26,.45,.22,l*.36,1.15,-u*.18,e.steelDark),pt(i,t.position.x,t.position.z,l,u,t.id),o}function l_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size;N(i,n,s,.08,a,0,.04,0,e.steelDark),N(i,n,s-.04,r-.08,a-.04,0,.08+(r-.08)/2,0,e.steelLight),N(i,n,s*.45,r-.1,a-.02,-s*.26,r/2,0,e.blueIndustrial);for(let c=0;c<6;c++)N(i,n,.04,.03,a*.65,-s/2-.01,.35+c*.14,0,e.steelDark);const o=$a(i,"ОСУШИТЕЛЬ","+3.0 °C","1 кВт  OK","#38bdf8"),l=i.makeMat({map:o,emissive:988970,emissiveMap:o,emissiveIntensity:.7});return N(i,n,.02,.14,.26,-s/2-.01,1.15,0,l),ye(i,n,.05,.05,.18,.25,r+.08,-.15,e.blueIndustrial,12),ye(i,n,.05,.05,.18,.25,r+.08,.15,e.blueIndustrial,12),pt(i,t.position.x,t.position.z,s,a,t.id),n}function c_(i,e,t){const n=new st,s=t.size.w*.5,r=t.size.h;for(let h=0;h<3;h++){const d=h/3*Math.PI*2;N(i,n,.07,.34,.07,Math.cos(d)*(s-.08),.17,Math.sin(d)*(s-.08),e.steelDark)}const a=[new fe(0,.26),new fe(s*.75,.3),new fe(s,.42),new fe(s,r-.32),new fe(s*.75,r-.12),new fe(0,r-.04)],o=i.trackGeo(new qr(a,28)),l=new Ze(o,e.blueIndustrial);l.castShadow=!0,l.receiveShadow=!0,n.add(l),ye(i,n,.035,.04,.18,0,r+.04,0,e.brass,12);const c=Mh(i,"bar",.72,"12 bar"),u=i.makeMat({map:c});return ye(i,n,.09,.09,.04,-s-.04,1.45,0,u,16,0,Math.PI/2),pt(i,t.position.x,t.position.z,t.size.w,t.size.d,t.id),n}function h_(i,e,t){const n=new st,{w:s,h:r,d:a}=t.size;N(i,n,s,.1,a,0,.05,0,e.steelDark),N(i,n,s,r-.1,a,0,.1+(r-.1)/2,0,e.blueIndustrial),N(i,n,s*.38,r-.12,a+.02,-s*.3,r/2+.04,0,e.steelDark);for(let g=0;g<5;g++)N(i,n,.03,.04,a*.65,-s/2-.01,.45+g*.16,0,e.steelLight);const o=new st;o.position.set(.25,r+.02,0),ye(i,o,.24,.24,.04,0,0,0,e.steelDark,20);for(let g=0;g<4;g++){const _=N(i,o,.36,.02,.06,0,.02,0,e.chrome,g/4*Math.PI);_.castShadow=!1}n.add(o),i.rotors.push({object:o,axis:"y",speed:6});const l=ja(i,"КОМПРЕССОР 30кВт",["ДАВЛЕНИЕ: 8.1 bar","МАСЛО: 82 °C","НАГРУЗКА: 86%"]),c=i.makeMat({map:l,emissive:727340,emissiveMap:l,emissiveIntensity:.65});N(i,n,.02,.2,.3,-s/2-.015,1.25,-.15,c),ye(i,n,.035,.035,.04,-s/2-.02,1,.12,e.redSafety,12,0,Math.PI/2);const u=new A(.15,1.85,0),h=new A(.15,1.85,-1.05),d=new A(.15,1.85,-2.25),p=new A(.15,2.35,-3);return _n(i,n,new A(.15,r,0),u,.04,e.blueIndustrial),_n(i,n,u,h,.04,e.blueIndustrial),_n(i,n,h,new A(0,2,-1.05),.04,e.blueIndustrial),_n(i,n,h,d,.04,e.blueIndustrial),_n(i,n,d,new A(.25,1.48,-2.1),.04,e.blueIndustrial),_n(i,n,d,p,.04,e.blueIndustrial),pt(i,t.position.x,t.position.z,s,a,t.id),n}function mc(i,e,t,n){const s=new st,{w:r,h:a,d:o}=t.size,l=3,c=r/l;for(let h=0;h<=l;h++){const d=-r/2+h*c;N(i,s,.08,a,.08,d,a/2,-o/2+.05,e.blueIndustrial),N(i,s,.08,a,.08,d,a/2,o/2-.05,e.blueIndustrial),[.4,1.4,2.4].forEach(p=>{N(i,s,.05,.05,o-.1,d,p,0,e.blueIndustrial)})}return[.22,1.25,2.25].forEach((h,d)=>{N(i,s,r,.1,.07,0,h,-o/2+.05,e.orangeSafety),N(i,s,r,.1,.07,0,h,o/2-.05,e.orangeSafety);for(let p=0;p<l;p++){const g=-r/2+(p+.5)*c;N(i,s,c-.12,.03,o-.12,g,h+.04,0,e.galvanized),[-.65,.65].forEach((_,m)=>{const f=g+_;N(i,s,1.05,.09,1,f,h+.1,0,e.wood),n==="finished"?(d+p+m)%2===0?[-.25,.25].forEach(b=>{[-.22,.22].forEach(y=>{ye(i,s,.16,.14,.36,f+b,h+.33,y,e.whiteGloss,14),ye(i,s,.165,.165,.04,f+b,h+.52,y,e.blueIndustrial,14)})}):N(i,s,.92,.62,.88,f,h+.45,0,e.cardboard):(d+p+m)%2===0?(ye(i,s,.26,.26,.78,f-.27,h+.53,0,e.blueIndustrial,16),ye(i,s,.26,.26,.78,f+.27,h+.53,0,e.tealIndustrial,16)):(N(i,s,.9,.68,.85,f,h+.48,0,e.whiteGloss),N(i,s,.94,.05,.89,f,h+.48,0,e.steelDark))})}}),pt(i,t.position.x,t.position.z,r,o,t.id),s}function u_(i,e,t){const n=new st,s=t.size.w*.5;return ye(i,n,s,s+.06,.26,0,.13,0,e.concrete,32),ye(i,n,.52,.68,.22,0,.37,0,e.concrete,28),ye(i,n,.45,.46,.07,0,.5,0,e.steelDark,24),N(i,n,.72,.025,.04,0,.54,0,e.rubberBlack),N(i,n,.04,.025,.72,0,.54,0,e.rubberBlack),ye(i,n,.055,.055,.88,.85,.55,-.35,e.galvanized,14),ye(i,n,.13,.15,.08,.85,1,-.35,e.galvanized,16),pt(i,t.position.x,t.position.z,t.size.w,t.size.d,t.id),n}function d_(i,e,t){const n=new st,{w:s,h:r}=t.size,a=i.makeMat({color:6583435,roughness:.28,metalness:.82}),o=.035,l=.065;N(i,n,s,l,o,0,r-l/2,.005,a),N(i,n,s,l,o,0,l/2,.005,a),N(i,n,l,r-l*2,o,-s/2+l/2,r/2,.005,a),N(i,n,l,r-l*2,o,s/2-l/2,r/2,.005,a);const c=li(i,512,128,(_,m,f)=>{_.fillStyle="#0f172a",_.fillRect(0,0,m,f),_.strokeStyle="#64748b",_.lineWidth=4,_.strokeRect(4,4,m-8,f-8),_.fillStyle="#e2e8f0",_.font="bold 26px sans-serif",_.textAlign="center",_.fillText("ЧЁРНЫЕ ПАНЕЛИ · 9000 мм",m/2,54),_.fillStyle="#94a3b8",_.font="bold 22px sans-serif",_.fillText("ДЛЯ БРЕНДИРОВАНИЯ",m/2,92)}),u=i.makeMat({map:c,roughness:.4,metalness:.2,emissive:988970,emissiveMap:c,emissiveIntensity:.35}),h=s/2-.84,d=.42;N(i,n,1.32,.34,.018,h,d,.01,e.steelDark),N(i,n,1.26,.28,.012,h,d,.02,u);const p=i.makeMat({color:988970,roughness:.9,metalness:.1,transparent:!0,opacity:.02,depthWrite:!1}),g=N(i,n,s-l*2,r-l*2,.012,0,r/2,0,p);return g.castShadow=!1,g.receiveShadow=!1,n}function f_(i,e,t){const n=new st;N(i,n,1.8,.05,.75,16.7,.74,1,e.wood),N(i,n,.65,.05,1.35,17.35,.74,1.65,e.wood),[[15.85,.7],[17.55,.7],[17.55,2.25],[17.1,2.25]].forEach(([l,c])=>{N(i,n,.05,.72,.05,l,.36,c,e.steelDark)}),N(i,n,.58,.36,.03,16.65,1.04,.82,e.rubberBlack);const s=Sh(i,"cad"),r=i.makeMat({map:s,emissive:988970,emissiveMap:s,emissiveIntensity:.75});N(i,n,.54,.32,.015,16.65,1.04,.838,r),N(i,n,.06,.14,.06,16.65,.82,.82,e.steelDark),N(i,n,.42,.02,.14,16.65,.77,1.05,e.rubberBlack),ye(i,n,.28,.28,.04,16.55,.06,1.68,e.steelDark,5),ye(i,n,.03,.03,.38,16.55,.26,1.68,e.chrome,10),N(i,n,.46,.07,.46,16.55,.46,1.68,e.rubberBlack),N(i,n,.42,.54,.07,16.55,.76,1.9,e.rubberBlack),N(i,n,.52,1.45,.62,17.52,.725,5.8,e.steelLight);for(let l=0;l<4;l++)N(i,n,.03,.28,.54,17.25,.24+l*.34,5.8,e.galvanized);const a=jg(i),o=i.makeMat({map:a});N(i,n,.04,.95,1.7,17.84,1.62,4.3,e.steelDark),N(i,n,.02,.87,1.62,17.82,1.62,4.3,o),t.add(n),pt(i,16.75,1.35,1.9,1.5,"prop:office-desk"),pt(i,17.52,5.8,.55,.65,"prop:office-cabinet")}function p_(i,e,t){const n=new st,s=(a,o)=>{N(i,n,.34,.42,.44,a,.21,o+.04,e.ceramic),ye(i,n,.18,.14,.12,a,.4,o-.14,e.ceramic,16),N(i,n,.38,.44,.18,a,.64,o+.24,e.ceramic),ye(i,n,.022,.022,.02,a,.87,o+.24,e.chrome,12)},r=(a,o,l)=>{N(i,n,.21,.14,.36,a,.82,o,e.ceramic),ye(i,n,.015,.015,.12,l-.05,.94,o,e.chrome,10),N(i,n,.02,.52,.34,l-.012,1.35,o,e.chrome)};s(.65,16.38),r(1.12,15.65,1.225),s(1.95,16.38),r(2.42,15.65,2.525),N(i,n,.84,.08,.84,.58,.04,17.42,e.ceramic),N(i,n,.84,1.95,.03,.58,1,17.85,e.glass),ye(i,n,.016,.016,1.2,.19,1.5,17.42,e.chrome,10),ye(i,n,.09,.04,.05,.3,2.08,17.42,e.chrome,14);for(let a=0;a<4;a++){const o=.35+(a+.5)*.575;N(i,n,.54,1.82,.44,o,.91,19.12,e.steelLight),N(i,n,.48,1.72,.02,o,.91,18.89,e.blueIndustrial),N(i,n,.03,.14,.03,o+.17,.95,18.875,e.chrome)}N(i,n,.9,.05,.34,1.9,.45,17.45,e.wood),[1.55,2.25].forEach(a=>{N(i,n,.06,.42,.28,a,.21,17.45,e.steelDark)}),t.add(n),pt(i,1.5,19.12,2.32,.48,"prop:lockers"),pt(i,1.9,17.45,.92,.36,"prop:locker-bench")}function m_(i,e,t){const n=new st,s=(r,a,o,l,c)=>{const u=[.22,1.15,2.05];[-o/2+.05,0,o/2-.05].forEach(d=>{[-l/2+.05,l/2-.05].forEach(p=>{N(i,n,.06,2.6,.06,r+d,1.3,a+p,e.blueIndustrial)})}),u.forEach((d,p)=>{N(i,n,o,.07,l,r,d,a,e.orangeSafety);const g=r-o*.26;(p+c)%2===0?(N(i,n,.72,.48,.65,g,d+.28,a,e.cardboard),ye(i,n,.2,.2,.62,r+o*.24,d+.35,a,e.blueIndustrial,14)):(N(i,n,.36,.44,.36,g,d+.26,a,e.whiteGloss),N(i,n,.68,.45,.62,r+o*.22,d+.26,a,e.cardboard))})};s(10.1,18.8,4.4,.95,0),s(10.1,15.65,4.4,.95,1),N(i,n,1,.1,1,12.25,.05,17.25,e.wood),ye(i,n,.24,.24,.8,12.05,.5,17.05,e.redSafety,14),ye(i,n,.24,.24,.8,12.45,.5,17.45,e.tealIndustrial,14),t.add(n),pt(i,10.1,18.8,4.5,1,"prop:warehouse-south-rack"),pt(i,10.1,15.65,4.5,1,"prop:warehouse-ne-rack"),pt(i,12.25,17.25,1.05,1.05,"prop:warehouse-pallet")}function g_(i,e,t){const n=new st,s=new rh;s.moveTo(0,0),s.lineTo(1.3,0),s.lineTo(1.3,2.8),s.lineTo(1.22,2.8),s.lineTo(1.22,.75),s.quadraticCurveTo(1.22,.08,.55,.08),s.lineTo(0,.08),s.closePath();const r=i.trackGeo(new Ya(s,{depth:3.1,bevelEnabled:!1,curveSegments:16})),a=new Ze(r,e.whiteGloss);a.position.set(16.45,0,15.7),a.receiveShadow=!0,a.castShadow=!0,n.add(a),N(i,n,.9,.04,1.1,16.2,.78,17.25,e.whiteGloss),[[-.38,-.48],[.38,-.48],[-.38,.48],[.38,.48]].forEach(([u,h])=>{ye(i,n,.025,.025,.76,16.2+u,.38,17.25+h,e.chrome,10)}),ye(i,n,.14,.13,.28,16.2,.94,17.15,e.orangeSafety,16),N(i,n,.24,.2,.08,16.2,.9,17.45,e.blueIndustrial);const o=15.05,l=17.25;for(let u=0;u<3;u++){const h=u/3*Math.PI*2;_n(i,n,new A(o,1.25,l),new A(o+Math.cos(h)*.35,0,l+Math.sin(h)*.35),.018,e.rubberBlack)}N(i,n,.24,.18,.18,o,1.35,l,e.rubberBlack),ye(i,n,.06,.05,.18,o+.18,1.35,l,e.steelDark,14,0,Math.PI/2);const c=i.makeMat({color:16777215,emissive:16710083,emissiveIntensity:1.4});[16,18.5].forEach(u=>{ye(i,n,.02,.025,1.75,15.35,.88,u,e.steelDark,10),ye(i,n,.32,.06,.04,15.35,.02,u,e.rubberBlack,6);const d=u<17.25?-.45:.45;N(i,n,.14,.56,.68,15.35+.06,1.82,u,e.rubberBlack,d),N(i,n,.02,.5,.62,15.35+.13,1.82,u,c,d)}),t.add(n),pt(i,16.2,17.25,.95,1.15,"prop:video-table")}function __(i,e,t){const n=new st;N(i,n,2.4,.05,.9,-6.2,.86,20.3,e.stainless),[[-7.3,19.9],[-5.1,19.9],[-7.3,20.7],[-5.1,20.7]].forEach(([a,o])=>{N(i,n,.05,.84,.05,a,.42,o,e.steelDark)}),[-6.8,-6.3,-5.8].forEach((a,o)=>{ye(i,n,.15,.13,.34,a,1.05,20.3,e.whiteGloss,14),ye(i,n,.155,.155,.04,a,1.23,20.3,o===1?e.orangeSafety:e.blueIndustrial,14)}),N(i,n,1.4,.08,.65,-4.3,.74,20.3,e.steelDark);for(let a=0;a<8;a++)ye(i,n,.03,.03,.58,-4.92+a*.175,.79,20.3,e.chrome,10,Math.PI/2);N(i,n,.05,.72,.55,-4.9,.36,20.3,e.steelDark),N(i,n,.05,.72,.55,-3.7,.36,20.3,e.steelDark),N(i,n,1,.82,.85,-3,.41,20.35,e.stainless),N(i,n,.35,1.15,.42,-3,1.38,20.1,e.steelLight),ye(i,n,.32,.1,.52,-3,1.85,20.35,e.stainless,18),ye(i,n,.025,.02,.25,-3,1.18,20.42,e.chrome,10),ye(i,n,.15,.13,.34,-3,.99,20.42,e.whiteGloss,14),N(i,n,2.6,.05,.9,-5.8,.86,26.1,e.stainless),[[-7,25.7],[-4.6,25.7],[-7,26.5],[-4.6,26.5]].forEach(([a,o])=>{N(i,n,.05,.84,.05,a,.42,o,e.steelDark)}),N(i,n,.65,.42,.55,-6.4,1.09,26.1,e.cardboard),N(i,n,.85,.07,.85,-2.8,.035,25.9,e.steelDark),ye(i,n,.025,.025,1.05,-2.8,.56,26.32,e.chrome,10);const s=$a(i,"ВЕСЫ","25.0 кг","ТАРА: 1.2 кг","#38bdf8"),r=i.makeMat({map:s,emissive:988970,emissiveMap:s,emissiveIntensity:.7});N(i,n,.28,.16,.06,-2.8,1.12,26.32,r),N(i,n,1.1,.1,1,-1.4,.05,25.8,e.wood),[-1.65,-1.15].forEach(a=>{[-.22,.22].forEach(o=>{ye(i,n,.15,.13,.34,a,.27,25.8+o,e.whiteGloss,12),ye(i,n,.15,.13,.34,a,.62,25.8+o,e.blueIndustrial,12)})}),t.add(n),pt(i,-5,20.32,4.9,.95,"prop:packaging-north-line"),pt(i,-5.8,26.1,2.65,.95,"prop:packaging-south-table"),pt(i,-1.4,25.8,1.15,1.05,"prop:packaging-pallet")}function v_(i,e,t){const n=new st;N(i,n,3.4,.04,.55,16,.35,19.85,e.steelLight),N(i,n,3.4,.04,.55,16,1.05,19.85,e.steelLight),N(i,n,3.4,.04,.55,16,1.75,19.85,e.steelLight),[14.35,16,17.65].forEach(o=>{N(i,n,.05,2.1,.55,o,1.05,19.85,e.steelDark)}),[e.redSafety,e.yellowSafety,e.blueIndustrial,e.tealIndustrial,e.orangeSafety].forEach((o,l)=>{ye(i,n,.14,.12,.32,14.7+l*.62,.53,19.85,o,12),N(i,n,.42,.34,.4,14.7+l*.62,1.24,19.85,l%2===0?e.cardboard:e.whiteGloss)}),N(i,n,2.5,.05,.72,16.35,.86,27.45,e.whiteGloss),[15.15,17.55].forEach(o=>{N(i,n,.05,.84,.68,o,.42,27.45,e.steelDark)}),N(i,n,.24,.04,.24,15.65,.9,27.45,e.steelDark),ye(i,n,.015,.015,.45,15.65,1.12,27.45,e.chrome,10),N(i,n,.16,.14,.16,15.65,1.28,27.4,e.blueIndustrial),N(i,n,.28,.06,.26,16.25,.91,27.45,e.stainless),[0,1,2].forEach(o=>{ye(i,n,.05,.05,.14,16.72+o*.15,.95,27.45,e.glass,12)}),N(i,n,.5,.42,.42,17.28,1.09,27.45,e.steelLight),N(i,n,1.4,.05,.65,16.8,.74,29.45,e.wood),N(i,n,.05,.72,.6,16.15,.36,29.45,e.steelDark),N(i,n,.05,.72,.6,17.45,.36,29.45,e.steelDark);const r=Sh(i,"otk"),a=i.makeMat({map:r,emissive:988970,emissiveMap:r,emissiveIntensity:.75});N(i,n,.54,.34,.03,16.8,1.04,29.58,e.rubberBlack),N(i,n,.5,.3,.015,16.8,1.04,29.56,a),ye(i,n,.18,.18,.05,16.8,.48,28.88,e.rubberBlack,14),ye(i,n,.025,.025,.46,16.8,.23,28.88,e.chrome,10),N(i,n,1,.1,1.6,17.25,.05,24.5,e.wood),ye(i,n,.26,.26,.82,17.25,.51,24.1,e.blueIndustrial,16),ye(i,n,.26,.26,.82,17.25,.51,24.9,e.stainless,16),t.add(n),pt(i,16,19.85,3.45,.6,"prop:consumables-rack"),pt(i,16.35,27.45,2.55,.75,"prop:otk-bench"),pt(i,16.8,29.45,1.45,.7,"prop:otk-desk"),pt(i,17.25,24.5,1.05,1.65,"prop:mixing-drums")}function x_(i,e,t){const n=new st;n.position.set(-10.6,0,21.78),N(i,n,1.1,.85,.78,.25,.52,0,e.yellowSafety),N(i,n,.45,.35,.76,.55,1.05,0,e.steelDark),N(i,n,.9,.05,.72,.2,1.95,0,e.steelDark),[[-.2,-.32],[.6,-.32],[-.2,.32],[.6,.32]].forEach(([s,r])=>{N(i,n,.04,1.05,.04,s,1.44,r,e.steelDark)}),N(i,n,.1,2.35,.08,-.35,1.2,-.26,e.steelDark),N(i,n,.1,2.35,.08,-.35,1.2,.26,e.steelDark),N(i,n,.95,.04,.1,-.82,.12,-.22,e.steelLight),N(i,n,.95,.04,.1,-.82,.12,.22,e.steelLight),[[-.22,-.36],[.62,-.36],[-.22,.36],[.62,.36]].forEach(([s,r])=>{ye(i,n,.18,.18,.12,s,.18,r,e.rubberBlack,14,Math.PI/2)}),t.add(n),pt(i,-10.75,21.78,1.9,.85,"prop:electric-stacker")}function y_(){const i=Kg(),e=Qg(i),t=new st;t.name="workshop-equipment";const n=[],s=new Map,r=new Map,a=m=>{switch(m.id){case"eq-paint-oven-left":case"eq-paint-oven-right":return e_(i,e,m);case"eq-paint-booth":return t_(i,e,m);case"eq-hvac-north":return dc(i,e,m,!0);case"eq-hvac-south":return dc(i,e,m,!1);case"eq-receiving-bay":return n_(i,e,m);case"eq-sandblast-booth":return i_(i,e,m);case"eq-phosphating-line":return s_(i,e,m);case"eq-phosphating-sink":return fc(i,e,m);case"eq-electrical-panel":return r_(i,e,m);case"eq-sink":return fc(i,e,m);case"eq-planetary-mixer":return o_(i,e,m);case"eq-dissolver-jacketed":return a_(i,e,m);case"eq-dissolver-80l":return pc(i,e,m,.42,.72,12,3718648);case"eq-dissolver-40l":return pc(i,e,m,.34,.58,14,16096779);case"eq-dryer":return l_(i,e,m);case"eq-air-receiver":return c_(i,e,m);case"eq-compressor":return h_(i,e,m);case"eq-rack-north":return mc(i,e,m,"finished");case"eq-rack-south":return mc(i,e,m,"raw");case"eq-septic":return u_(i,e,m);case"eq-branding-wall":return d_(i,e,m);default:{const f=new st;return N(i,f,m.size.w,m.size.h,m.size.d,0,m.size.h/2,0,e.steelLight),pt(i,m.position.x,m.position.z,m.size.w,m.size.d,m.id),f}}};for(const m of Ka){const f=a(m);f.name=m.id,f.position.set(m.position.x,m.position.y,m.position.z),m.rotationY&&(f.rotation.y=m.rotationY);const b=[],y=new Map;f.traverse(v=>{v instanceof Ze&&(v.userData.equipmentId=m.id,n.push(v),s.set(v,m),b.push(v),v.material instanceof bt&&y.set(v,{color:v.material.emissive.getHex(),intensity:v.material.emissiveIntensity}))}),r.set(m.id,{meshes:b,originalEmissives:y}),t.add(f)}const o=new st;o.name="workshop-room-props",f_(i,e,o),p_(i,e,o),m_(i,e,o),g_(i,e,o),__(i,e,o),v_(i,e,o),x_(i,e,o),t.add(o);let l=null;const c=new Set,u=m=>{if(c.has(m))return;const f=r.get(m);if(f){for(const b of f.meshes)if(b.material instanceof bt){const y=i.trackMat(b.material.clone());b.material=y}c.add(m)}},h=m=>{if(!m)return;const f=r.get(m);if(f)for(const b of f.meshes){const y=f.originalEmissives.get(b);y&&b.material instanceof bt&&(b.material.emissive.setHex(y.color),b.material.emissiveIntensity=y.intensity)}},d=(m,f)=>{if(!m)return;const b=r.get(m);if(b){u(m);for(const y of b.meshes)if(y.material instanceof bt){const v=b.originalEmissives.get(y);v&&v.intensity>.5?(y.material.emissive.setHex(v.color),y.material.emissiveIntensity=v.intensity):(y.material.emissive.setHex(3718648),y.material.emissiveIntensity=f)}}},p=m=>{l!==m&&(h(l),l=m,d(l,.35))},g=(m,f)=>{for(const b of i.rotors)b.object.rotation[b.axis]+=m*b.speed;if(l){const b=.25+.16*Math.sin(f*4.5);d(l,b)}},_=()=>{for(const m of i.geometries)m.dispose();for(const m of i.materials)m.dispose();for(const m of i.textures)m.dispose()};return{group:t,colliders:i.colliders,interactiveMeshes:n,equipmentByMesh:s,setHighlighted:p,update:g,dispose:_}}const gc={type:"change"},Ja={type:"start"},Eh={type:"end"},Er=new Xr,_c=new ti,M_=Math.cos(70*$t.DEG2RAD),Bt=new A,an=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oo=1e-6;class S_ extends Xd{constructor(e,t=null){super(e,t),this.state=At.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Ti,this._lastTargetPosition=new A,this._quat=new Ti().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ol,this._sphericalDelta=new Ol,this._scale=1,this._panOffset=new A,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new A,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b_.bind(this),this._onPointerDown=E_.bind(this),this._onPointerUp=w_.bind(this),this._onContextMenu=L_.bind(this),this._onMouseWheel=R_.bind(this),this._onKeyDown=C_.bind(this),this._onTouchStart=P_.bind(this),this._onTouchMove=D_.bind(this),this._onMouseDown=T_.bind(this),this._onMouseMove=A_.bind(this),this._interceptControlDown=I_.bind(this),this._interceptControlUp=z_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gc),this.update(),this.state=At.NONE}update(e=null){const t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Bt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Er.origin.copy(this.object.position),Er.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Er.direction))<M_?this.object.lookAt(this.target):(_c.setFromNormalAndCoplanarPoint(this.object.up,this.target),Er.intersectPlane(_c,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Oo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oo||this._lastTargetPosition.distanceToSquared(this.target)>Oo?(this.dispatchEvent(gc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?an/60*this.autoRotateSpeed*e:an/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Bt.copy(s).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function E_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function b_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function w_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Eh),this.state=At.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function T_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=At.DOLLY;break;case rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}break;case rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(Ja)}function A_(i){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function R_(i){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(i.preventDefault(),this.dispatchEvent(Ja),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Eh))}function C_(i){this.enabled!==!1&&this._handleKeyDown(i)}function P_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=At.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=At.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(Ja)}function D_(i){switch(this._trackPointer(i),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=At.NONE}}function L_(i){this.enabled!==!1&&i.preventDefault()}function I_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const vi=.28,Gn=1.68,U_=3.6,N_=1.75,F_=.08,br=.0032,vc=.0022,$i=-Math.PI*.44,ji=Math.PI*.44,Ps=65,Pa=36,wr=new A(-14,24,42),Tr=new A(2,.5,16),Ji=new A(0,0,16.5);function Mt(i,e,t){return i<e?e:i>t?t:i}function O_(i,e){let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function xc(i){const e=1-Mt(i,0,1);return 1-e*e*e}function Bo(i){const e=Math.tan($t.degToRad(Pa*.5)),t=19.5/e,n=20.5/(Math.max(i,.35)*e);return Mt(Math.max(t,n),42,145)}function Qi(i,e,t){const n=e*e;for(let s=0;s<2;s++)for(let r=0;r<t.length;r++){const a=t[r];if(i.x+e<=a.minX||i.x-e>=a.maxX||i.z+e<=a.minZ||i.z-e>=a.maxZ)continue;const o=Mt(i.x,a.minX,a.maxX),l=Mt(i.z,a.minZ,a.maxZ),c=i.x-o,u=i.z-l,h=c*c+u*u;if(!(h>=n))if(h>1e-8){const d=Math.sqrt(h),p=e-d;i.x+=c/d*p,i.z+=u/d*p}else{const d=Math.abs(i.x-a.minX),p=Math.abs(a.maxX-i.x),g=Math.abs(i.z-a.minZ),_=Math.abs(a.maxZ-i.z),m=Math.min(d,p,g,_);m===d?i.x=a.minX-e:m===p?i.x=a.maxX+e:m===g?i.z=a.minZ-e:i.z=a.maxZ+e}}}function B_(i,e,t,n){if(i<Ie.x1+.5||i>Ie.x2-.5||e<Ie.z1+.5||e>Ie.z2-.5)return!1;const s=t*t;for(let r=0;r<n.length;r++){const a=n[r],o=Mt(i,a.minX,a.maxX),l=Mt(e,a.minZ,a.maxZ),c=i-o,u=e-l;if(c*c+u*u<s)return!1}return!0}function k_(i,e,t){let n="orbit",s=t,r=1;const a=Fs("paint"),o={x:(a==null?void 0:a.spawnPoint.x)??7.25,y:Gn,z:(a==null?void 0:a.spawnPoint.z)??5.2,yaw:(a==null?void 0:a.spawnPoint.yaw)??0,pitch:0};i.rotation.order="YXZ",i.up.set(0,1,0);const l=new S_(i,e);l.enableDamping=!0,l.dampingFactor=.08,l.rotateSpeed=.75,l.panSpeed=.85,l.zoomSpeed=1.05;const c={active:!1,elapsed:0,duration:.45,kind:"orbit",fromPos:new A,toPos:new A,fromYaw:0,toYaw:0,fromPitch:0,toPitch:0,fromTarget:new A,toTarget:new A},u=new Set;let h=0,d=0,p=!1,g=null,_=0,m=0;function f(){i.position.set(o.x,o.y,o.z),i.rotation.order="YXZ",i.rotation.set(o.pitch,o.yaw,0,"YXZ")}function b(){if(c.active&&(c.active=!1,c.kind==="walk")){const se={x:i.position.x,z:i.position.z};Qi(se,vi,s),o.x=Mt(se.x,Ie.x1+.5,Ie.x2-.5),o.z=Mt(se.z,Ie.z1+.5,Ie.z2-.5),o.y=Gn,o.yaw=i.rotation.y,o.pitch=Mt(i.rotation.x,$i,ji)}}function y(se){se==="orbit"?(l.enabled=!0,l.enableRotate=!0,l.enablePan=!0,l.enableZoom=!0,l.screenSpacePanning=!1,l.minPolarAngle=.08,l.maxPolarAngle=Math.PI*.47,l.minAzimuthAngle=-1/0,l.maxAzimuthAngle=1/0,l.minDistance=3,l.maxDistance=95):se==="plan"?(l.enabled=!0,l.enableRotate=!1,l.enablePan=!0,l.enableZoom=!0,l.screenSpacePanning=!0,l.minPolarAngle=.001,l.maxPolarAngle=.001,l.minAzimuthAngle=0,l.maxAzimuthAngle=0,l.minDistance=8,l.maxDistance=160):l.enabled=!1}function v(se,z){const $=l.enableDamping;l.enableDamping=!1,i.position.copy(se),l.target.copy(z),l.update(),l.enableDamping=$}function L(se,z,$,oe=0,pe=.42){const O={x:se,z};Qi(O,vi,s),O.x=Mt(O.x,Ie.x1+.5,Ie.x2-.5),O.z=Mt(O.z,Ie.z1+.5,Ie.z2-.5),c.active=!0,c.elapsed=0,c.duration=pe,c.kind="walk",c.fromPos.copy(i.position),c.toPos.set(O.x,Gn,O.z),c.fromYaw=o.yaw,c.toYaw=$,c.fromPitch=o.pitch,c.toPitch=Mt(oe,$i,ji),o.x=O.x,o.y=Gn,o.z=O.z,o.yaw=$,o.pitch=c.toPitch}function C(se,z,$=.52){c.active=!0,c.elapsed=0,c.duration=$,c.kind="orbit",c.fromPos.copy(i.position),c.toPos.copy(se),c.fromTarget.copy(l.target),c.toTarget.copy(z)}y("orbit"),i.fov=Ps,i.updateProjectionMatrix(),v(wr,Tr);function P(se){var z;if(se===n){if(se==="orbit")C(wr,Tr,.5);else if(se==="plan"){const $=Bo(i.aspect);C(new A(Ji.x,$,Ji.z+$*.001),Ji,.5)}return}if(c.active=!1,p=!1,g=null,n==="walk"&&document.pointerLockElement===e&&((z=document.exitPointerLock)==null||z.call(document)),n=se,se==="walk"){y("walk"),i.fov!==Ps&&(i.fov=Ps,i.updateProjectionMatrix());const $={x:o.x,z:o.z};Qi($,vi,s),o.x=$.x,o.y=Gn,o.z=$.z,f()}else if(se==="orbit")i.fov!==Ps&&(i.fov=Ps,i.updateProjectionMatrix()),y("orbit"),v(wr,Tr);else{i.fov!==Pa&&(i.fov=Pa,i.updateProjectionMatrix()),y("plan");const $=Bo(i.aspect);v(new A(Ji.x,$,Ji.z+$*.001),Ji)}}function I(se){const z=Fs(se);if(z)if(o.x=z.spawnPoint.x,o.y=Gn,o.z=z.spawnPoint.z,o.yaw=z.spawnPoint.yaw,o.pitch=0,n==="walk")L(z.spawnPoint.x,z.spawnPoint.z,z.spawnPoint.yaw,0);else if(n==="orbit")if(z.id==="exterior")C(wr,Tr);else{const $=new A(z.orbitTarget.x,z.orbitTarget.y,z.orbitTarget.z),oe=Math.max(z.bounds.x2-z.bounds.x1,z.bounds.z2-z.bounds.z1),pe=Mt(oe*.75,5.5,13),O=new A($.x-pe*.55,$.y+pe*.85,$.z+pe*.85);C(O,$)}else{const $=new A(z.orbitTarget.x,0,z.orbitTarget.z),oe=z.id==="exterior"?Bo(i.aspect):Mt(Math.max(z.bounds.x2-z.bounds.x1,z.bounds.z2-z.bounds.z1)*2.2,16,46);C(new A($.x,oe,$.z+oe*.001),$)}}function E(se,z,$){const oe={x:Mt(se,Ie.x1+.5,Ie.x2-.5),z:Mt(z,Ie.z1+.5,Ie.z2-.5)};Qi(oe,vi,s);const pe=$!==void 0?$:o.yaw;if(o.x=oe.x,o.y=Gn,o.z=oe.z,o.yaw=pe,o.pitch=0,n==="walk")L(oe.x,oe.z,pe,0,.35);else if(n==="orbit"){const O=i.position.clone().sub(l.target),ae=new A(oe.x,1,oe.z);O.length()<4&&O.set(-6,8,9),C(ae.clone().add(O),ae,.45)}else{const O=Math.max(i.position.y,14),ae=new A(oe.x,0,oe.z);C(new A(oe.x,O,oe.z+O*.001),ae,.4)}}function M(se){const z=se.position.x,$=se.position.y+se.size.h*.5,oe=se.position.z,pe=Math.max(se.size.w,se.size.d,se.size.h);if(n==="walk"){const O=Math.max(se.size.w,se.size.d)*.5+1.85,ae=Fs(se.roomId),_e=[],Ue=ae?ae.spawnPoint.x:o.x,K=ae?ae.spawnPoint.z:o.z,le=Ue-z,w=K-oe,Ce=Math.hypot(le,w);Ce>.1&&_e.push({x:z+le/Ce*O,z:oe+w/Ce*O}),_e.push({x:z,z:oe+O},{x:z,z:oe-O},{x:z-O,z:oe},{x:z+O,z:oe});let de=ae?{x:ae.spawnPoint.x,z:ae.spawnPoint.z}:{x:o.x,z:o.z};for(const x of _e)if(B_(x.x,x.z,vi+.06,s)){de=x;break}const Se=z-de.x,ve=oe-de.z,qe=Math.max(Math.hypot(Se,ve),.1),we=Math.atan2(-Se,-ve),T=Mt(Math.atan2($-Gn,qe),$i,ji);L(de.x,de.z,we,T,.5)}else if(n==="orbit"){const O=new A(z,$,oe),ae=Mt(pe*1.9+2.5,4.5,16),_e=new A(z-ae*.55,$+ae*.65,oe+ae*.78);C(_e,O,.55)}else{const O=new A(z,0,oe),ae=Mt(pe*4+8,14,48);C(new A(z,ae,oe+ae*.001),O,.45)}}const R=()=>{n!=="walk"&&(c.active=!1)};l.addEventListener("start",R);const k=se=>{const z=document.activeElement;z&&(z.tagName==="INPUT"||z.tagName==="TEXTAREA"||z.tagName==="SELECT")||u.add(se.code)},B=se=>{u.delete(se.code)},Z=()=>{u.clear(),h=0,d=0,p=!1,g=null},j=se=>{n==="walk"&&document.pointerLockElement!==e&&(se.button!==0&&se.pointerType==="mouse"||(b(),p=!0,g=se.pointerId,_=se.clientX,m=se.clientY))},V=se=>{if(n!=="walk"||document.pointerLockElement===e||!p||se.pointerId!==g)return;const z=se.clientX-_,$=se.clientY-m;_=se.clientX,m=se.clientY,o.yaw-=z*br,o.pitch=Mt(o.pitch-$*br,$i,ji),f()},ee=se=>{se.pointerId===g&&(p=!1,g=null)},Y=se=>{n==="walk"&&document.pointerLockElement===e&&(b(),o.yaw-=se.movementX*vc,o.pitch=Mt(o.pitch-se.movementY*vc,$i,ji),f())},me=()=>{var se,z;n==="walk"&&(document.pointerLockElement===e?(se=document.exitPointerLock)==null||se.call(document):(z=e.requestPointerLock)==null||z.call(e))};window.addEventListener("keydown",k),window.addEventListener("keyup",B),window.addEventListener("blur",Z),e.addEventListener("pointerdown",j),window.addEventListener("pointermove",V),window.addEventListener("pointerup",ee),window.addEventListener("pointercancel",ee),document.addEventListener("mousemove",Y),e.addEventListener("dblclick",me);function te(se){if(c.active&&c.kind==="walk")if(u.has("KeyW")||u.has("ArrowUp")||u.has("KeyS")||u.has("ArrowDown")||u.has("KeyA")||u.has("ArrowLeft")||u.has("KeyD")||u.has("ArrowRight")||Math.abs(h)>.05||Math.abs(d)>.05)b();else{c.elapsed+=se;const O=xc(c.elapsed/c.duration),ae=$t.lerp(c.fromPos.x,c.toPos.x,O),_e=$t.lerp(c.fromPos.y,c.toPos.y,O),Ue=$t.lerp(c.fromPos.z,c.toPos.z,O),K=c.fromYaw+O_(c.fromYaw,c.toYaw)*O,le=$t.lerp(c.fromPitch,c.toPitch,O);i.position.set(ae,_e,Ue),i.rotation.set(le,K,0,"YXZ"),c.elapsed>=c.duration&&(c.active=!1,f());return}let z=0,$=0;(u.has("KeyW")||u.has("ArrowUp"))&&(z+=1),(u.has("KeyS")||u.has("ArrowDown"))&&(z-=1),(u.has("KeyD")||u.has("ArrowRight"))&&($+=1),(u.has("KeyA")||u.has("ArrowLeft"))&&($-=1),z+=d,$+=h;const oe=Math.hypot(z,$);if(oe>1e-4){oe>1&&(z/=oe,$/=oe);const pe=u.has("ShiftLeft")||u.has("ShiftRight"),O=U_*r*(pe?N_:1),ae=Math.sin(o.yaw),_e=Math.cos(o.yaw),Ue=(-ae*z+_e*$)*O,K=(-_e*z-ae*$)*O,le=Ue*se,w=K*se,Ce=Math.hypot(le,w),de=Math.max(1,Math.ceil(Ce/F_)),Se=le/de,ve=w/de,qe={x:o.x,z:o.z};for(let we=0;we<de;we++)qe.x+=Se,Qi(qe,vi,s),qe.z+=ve,Qi(qe,vi,s),qe.x=Mt(qe.x,Ie.x1+.5,Ie.x2-.5),qe.z=Mt(qe.z,Ie.z1+.5,Ie.z2-.5);o.x=qe.x,o.y=Gn,o.z=qe.z}f()}function ge(se){if(c.active&&c.kind==="orbit"){c.elapsed+=se;const z=xc(c.elapsed/c.duration),$=new A().lerpVectors(c.fromPos,c.toPos,z),oe=new A().lerpVectors(c.fromTarget,c.toTarget,z);v($,oe),c.elapsed>=c.duration&&(c.active=!1);return}l.update(),l.target.x=Mt(l.target.x,Ie.x1,Ie.x2),l.target.z=Mt(l.target.z,Ie.z1,Ie.z2),l.target.y=Mt(l.target.y,0,8)}return{get mode(){return n},setMode:P,teleportToRoom:I,teleportToPoint:E,focusEquipment:M,getPlayerPosition(){return{x:o.x,y:o.y,z:o.z,yaw:o.yaw,pitch:o.pitch}},setSpeedMultiplier(se){r=Mt(se,.25,4)},setColliderList(se){s=se},isPointerLocked(){return document.pointerLockElement===e},requestWalkLock(){var se;n!=="walk"&&P("walk"),(se=e.requestPointerLock)==null||se.call(e)},applyMobileInput(se,z,$,oe){h=Mt(se,-1,1),d=Mt(z,-1,1),n==="walk"&&($!==0||oe!==0)&&(b(),o.yaw-=$*br,o.pitch=Mt(o.pitch-oe*br,$i,ji),f())},update(se){const z=Mt(se,0,.1);n==="walk"?te(z):ge(z)},dispose(){window.removeEventListener("keydown",k),window.removeEventListener("keyup",B),window.removeEventListener("blur",Z),e.removeEventListener("pointerdown",j),window.removeEventListener("pointermove",V),window.removeEventListener("pointerup",ee),window.removeEventListener("pointercancel",ee),document.removeEventListener("mousemove",Y),e.removeEventListener("dblclick",me),l.removeEventListener("start",R),l.dispose()}}}const H_={oven:"Термооборудование",hvac:"Вентиляция",mixer:"Смешивание",dissolver:"Диссольвер",compressor:"Пневмосистема",surface_prep:"Подготовка поверхности",racking:"Складская система",plumbing:"Водоснабжение",electrical:"Электроснабжение",utility:"Технологическая зона"},yc=[.6,1,1.6,2.2];function es(i){return Number.isInteger(i)?String(i):i.toFixed(2).replace(/0$/,"")}function Ar(i){return Number.isInteger(i)?String(i):i.toFixed(1).replace(".",",")}function G_(i){var e;return(e=navigator.clipboard)!=null&&e.writeText?navigator.clipboard.writeText(i).then(()=>!0).catch(()=>Mc(i)):Promise.resolve(Mc(i))}function Mc(i){try{const e=document.createElement("textarea");e.value=i,e.setAttribute("readonly",""),e.style.position="fixed",e.style.left="-9999px",document.body.appendChild(e),e.select();const t=document.execCommand("copy");return e.remove(),t}catch{return!1}}function V_(i,e={}){var Oe;const t=document.createElement("div");t.className="hud-root";let n={mode:"orbit",playerPos:{x:7.25,z:5.2,yaw:0}},s=!0,r=!0,a=!1,o=!1,l=1,c=window.innerWidth<=768,u=null,h=null,d=null,p,g=null,_=null,m=null,f="",b=null;const y=document.createElement("header");y.className="hud-topbar";const v=document.createElement("div");v.className="hud-brand-group";const L=document.createElement("button");L.type="button",L.className="hud-icon-btn hud-sidebar-mobile-btn",L.title="Список помещений",L.innerHTML="☰";const C=document.createElement("div");C.className="hud-title-badge",C.innerHTML='<span class="hud-title-dot"></span><span>3D-модель цеха</span>';const P=document.createElement("div");P.className="hud-power-badge",P.textContent=`${_h} кВт макс. · ${vh} кВт с коэфф.`,v.append(L,C,P);const I=document.createElement("div");I.className="hud-mode-group",I.setAttribute("role","tablist"),I.setAttribute("aria-label","Режим камеры");const E=[{mode:"walk",label:"Прогулка"},{mode:"orbit",label:"Обзор 3D"},{mode:"plan",label:"План 2D"}],M=new Map;for(const D of E){const ne=document.createElement("button");ne.type="button",ne.className="hud-seg-btn",ne.textContent=D.label,ne.dataset.mode=D.mode,ne.addEventListener("click",()=>{var be;(be=e.onModeChange)==null||be.call(e,D.mode)}),M.set(D.mode,ne),I.appendChild(ne)}const R=document.createElement("div");R.className="hud-actions-group";const k=(D,ne)=>{const be=document.createElement("button");return be.type="button",be.className="hud-chip-btn",be.textContent=D,be.classList.toggle("is-active",ne),be.setAttribute("aria-pressed",String(ne)),be},B=k("Крыша",s);B.addEventListener("click",()=>{var D;s=!s,B.classList.toggle("is-active",s),B.setAttribute("aria-pressed",String(s)),(D=e.onRoofToggle)==null||D.call(e,s)});const Z=k("Подписи",r);Z.addEventListener("click",()=>{var D;r=!r,Z.classList.toggle("is-active",r),Z.setAttribute("aria-pressed",String(r)),(D=e.onLabelsToggle)==null||D.call(e,r)});const j=k("Размеры",a);j.addEventListener("click",()=>{var D;a=!a,j.classList.toggle("is-active",a),j.setAttribute("aria-pressed",String(a)),(D=e.onDimensionsToggle)==null||D.call(e,a)});const V=k("Линейка",o);V.addEventListener("click",()=>{var D;o=!o,V.classList.toggle("is-active",o),V.setAttribute("aria-pressed",String(o)),(D=e.onMeasureToggle)==null||D.call(e,o)});const ee=document.createElement("button");ee.type="button",ee.className="hud-chip-btn hud-speed-btn",ee.title="Скорость ходьбы",ee.textContent="1×",ee.addEventListener("click",()=>{var ne;l=(l+1)%yc.length;const D=yc[l];ee.textContent=`${D}×`,(ne=e.onSpeedChange)==null||ne.call(e,D)});const Y=document.createElement("button");Y.type="button",Y.className="hud-chip-btn",Y.textContent="Сброс",Y.title="Сбросить вид",Y.addEventListener("click",()=>{var D;e.onResetView?e.onResetView():(D=e.onModeChange)==null||D.call(e,"orbit")});const me=document.createElement("button");me.type="button",me.className="hud-chip-btn hud-share-btn",me.textContent="Поделиться",me.addEventListener("click",()=>{var Re;const D=(Re=e.onShareLink)==null?void 0:Re.call(e),ne=n.playerPos,be=`#mode=${n.mode}&x=${ne.x.toFixed(2)}&z=${ne.z.toFixed(2)}&yaw=${ne.yaw.toFixed(3)}`,Le=window.location.href.split("#")[0],ze=typeof D=="string"&&D.length>0?D:`${Le}${be}`;try{window.history.replaceState(null,"",be)}catch{}G_(ze).then(()=>{ht("Ссылка скопирована — можно отправить коллеге!")})}),R.append(B,Z,j,V,ee,Y,me),y.append(v,I,R);const te=document.createElement("div");te.className="hud-room-banner";const ge=document.createElement("span");ge.className="hud-room-banner-name";const Ge=document.createElement("span");Ge.className="hud-room-banner-meta";const se=document.createElement("button");se.type="button",se.className="hud-walklock-btn",se.textContent="Захват мыши",se.title="Двойной клик по сцене или нажмите для захвата курсора",se.hidden=!0,se.addEventListener("click",()=>{var D;(D=e.onWalkLockRequest)==null||D.call(e)}),te.append(ge,Ge,se);const z=ai.filter(D=>D.id!=="exterior"),$=ai.find(D=>D.id==="exterior"),oe=document.createElement("aside");oe.className="hud-sidebar",c&&oe.classList.add("is-collapsed");const pe=document.createElement("div");pe.className="hud-sidebar-header";const O=document.createElement("span");O.className="hud-sidebar-title",O.textContent=`Помещения (${z.length})`;const ae=document.createElement("button");ae.type="button",ae.className="hud-icon-btn",ae.title="Свернуть панель",ae.textContent=c?"▶":"◀",pe.append(O,ae);const _e=document.createElement("div");_e.className="hud-room-list";const Ue=new Map,K=D=>{const ne=document.createElement("button");ne.type="button",ne.className="hud-room-item",ne.dataset.roomId=D.id;const be=document.createElement("span");be.className="hud-room-dot",be.style.backgroundColor=D.color??"#64748b";const Le=document.createElement("span");Le.className="hud-room-text";const ze=document.createElement("span");ze.className="hud-room-name",ze.textContent=D.name;const Re=document.createElement("span");Re.className="hud-room-meta";const Ye=D.id==="exterior"?"Территория":`${es(D.areaM2)} м²`;if(Re.textContent=Ye,Le.append(ze,Re),ne.append(be,Le),D.powerKw>0){const Ve=document.createElement("span");Ve.className="hud-room-kw",Ve.textContent=`${Ar(D.powerKw)} кВт`,ne.appendChild(Ve)}return ne.addEventListener("click",()=>{var Ve;(Ve=e.onRoomSelect)==null||Ve.call(e,D.id),window.innerWidth<=768&&!c&&w(!0)}),Ue.set(D.id,ne),ne};for(const D of z)_e.appendChild(K(D));if($){const D=document.createElement("div");D.className="hud-sidebar-divider",_e.appendChild(D),_e.appendChild(K($))}oe.append(pe,_e);const le=document.createElement("button");le.type="button",le.className="hud-sidebar-expand-tab",le.textContent="Помещения ▶",le.hidden=!c;function w(D){c=D,oe.classList.toggle("is-collapsed",D),ae.textContent=D?"▶":"◀",le.hidden=!D}ae.addEventListener("click",()=>{w(!c)}),L.addEventListener("click",()=>{w(!c)}),le.addEventListener("click",()=>{w(!1)});const Ce=document.createElement("section");Ce.className="hud-inspector",Ce.hidden=!0,Ce.setAttribute("aria-label","Характеристики оборудования");const de=document.createElement("div");de.className="hud-inspector-head";const Se=document.createElement("span");Se.className="hud-inspector-category";const ve=document.createElement("button");ve.type="button",ve.className="hud-icon-btn hud-inspector-close",ve.textContent="×",ve.title="Закрыть карточку",de.append(Se,ve);const qe=document.createElement("h3");qe.className="hud-inspector-title";const we=document.createElement("div");we.className="hud-inspector-badges";const T=document.createElement("span");T.className="hud-inspector-badge is-power";const x=document.createElement("span");x.className="hud-inspector-badge",we.append(T,x);const X=document.createElement("div");X.className="hud-inspector-size";const ie=document.createElement("p");ie.className="hud-inspector-desc";const ce=document.createElement("div");ce.className="hud-inspector-footer";const re=document.createElement("button");re.type="button",re.className="hud-primary-btn",re.textContent="Подлететь",ce.appendChild(re),Ce.append(de,qe,we,X,ie,ce);function ke(D){if(u=D,!D){Ce.hidden=!0;return}Se.textContent=H_[D.category]??"Оборудование",qe.textContent=D.name,D.powerKw>0?(T.textContent=`⚡ ${Ar(D.powerKw)} кВт`,T.classList.add("is-power")):(T.textContent="Без силовой нагрузки",T.classList.remove("is-power"));const ne=Fs(D.roomId);x.textContent=ne?ne.name:D.roomId,X.textContent=`Габариты: ${es(D.size.w)} × ${es(D.size.d)} × ${es(D.size.h)} м`,ie.textContent=D.description,Ce.hidden=!1}ve.addEventListener("click",()=>{var D;ke(null),(D=e.onCloseEquipment)==null||D.call(e)}),re.addEventListener("click",()=>{var D;u&&((D=e.onEquipmentFocus)==null||D.call(e,u))});const Te=document.createElement("div");Te.className="hud-hover-tooltip",Te.hidden=!0;const De=document.createElement("div");De.className="hud-toast",De.hidden=!0;function ht(D){De.textContent=D,De.hidden=!1,De.classList.add("is-visible"),b!==null&&window.clearTimeout(b),b=window.setTimeout(()=>{De.classList.remove("is-visible"),b=window.setTimeout(()=>{De.hidden=!0},220)},2800)}const Me=document.createElement("div");Me.className="hud-hint-wrap";const Xe=document.createElement("div");Xe.className="hud-hint";const Je=document.createElement("span");Je.className="hud-hint-text",Je.textContent="WASD / Стрелки — ходьба · Зажмите мышь — осмотр · Клик по станку — характеристики · Колесо — зум";const Qe=document.createElement("button");Qe.type="button",Qe.className="hud-icon-btn hud-hint-close",Qe.textContent="×",Qe.title="Скрыть подсказку",Xe.append(Je,Qe);const Ne=document.createElement("button");Ne.type="button",Ne.className="hud-hint-restore",Ne.textContent="?",Ne.title="Показать подсказку управления",Ne.hidden=!0,Qe.addEventListener("click",()=>{Xe.hidden=!0,Ne.hidden=!1}),Ne.addEventListener("click",()=>{Xe.hidden=!1,Ne.hidden=!0}),Me.append(Xe,Ne);const ut=((Oe=window.matchMedia)==null?void 0:Oe.call(window,"(pointer: coarse)").matches)||"ontouchstart"in window,Pe=document.createElement("div");Pe.className="hud-joystick",Pe.hidden=!0;const _t=document.createElement("div");_t.className="hud-joystick-knob",Pe.appendChild(_t);let F=null;const Ae=38,q=(D,ne)=>{var Pt;const be=Pe.getBoundingClientRect(),Le=be.left+be.width*.5,ze=be.top+be.height*.5;let Re=D-Le,Ye=ne-ze;const Ve=Math.hypot(Re,Ye);Ve>Ae&&(Re=Re/Ve*Ae,Ye=Ye/Ve*Ae),_t.style.transform=`translate(${Re}px, ${Ye}px)`;const nt=Re/Ae,at=-Ye/Ae;(Pt=e.onMobileInput)==null||Pt.call(e,nt,at,0,0)},ue=()=>{var D;F=null,_t.style.transform="translate(0px, 0px)",(D=e.onMobileInput)==null||D.call(e,0,0,0,0)},He=D=>{var ne;D.stopPropagation(),F=D.pointerId,(ne=Pe.setPointerCapture)==null||ne.call(Pe,D.pointerId),q(D.clientX,D.clientY)},Fe=D=>{D.pointerId===F&&(D.stopPropagation(),q(D.clientX,D.clientY))},U=D=>{D.pointerId===F&&(D.stopPropagation(),ue())};Pe.addEventListener("pointerdown",He),Pe.addEventListener("pointermove",Fe),Pe.addEventListener("pointerup",U),Pe.addEventListener("pointercancel",U);const xe=document.createElement("div");xe.className="hud-top-stack",xe.append(y,te);let he=null;const H=()=>{const D=y.getBoundingClientRect(),ne=Math.max(66,Math.round(D.bottom+8));t.style.setProperty("--hud-top-offset",`${ne}px`)};return typeof ResizeObserver<"u"&&(he=new ResizeObserver(H),he.observe(y)),t.append(xe,oe,le,Ce,Te,De,Me,Pe),i.appendChild(t),H(),{update(D){var Re,Ye,Ve;if(n=D,D.mode!==d){d=D.mode;for(const[nt,at]of M)at.classList.toggle("is-active",nt===D.mode);se.hidden=D.mode!=="walk",Pe.hidden=!(ut&&D.mode==="walk"),D.mode!=="walk"&&F!==null&&ue()}D.roofVisible!==g&&(g=D.roofVisible,s=D.roofVisible,B.classList.toggle("is-active",s),B.setAttribute("aria-pressed",String(s)));const ne=`${D.totalMaxPowerKw}/${D.simultaneousPowerKw}`;ne!==f&&(f=ne,P.textContent=`${D.totalMaxPowerKw} кВт макс. · ${D.simultaneousPowerKw} кВт с коэфф.`),D.speedMultiplier!==m&&(m=D.speedMultiplier,ee.textContent=`${es(D.speedMultiplier)}×`);const be=((Re=D.currentRoom)==null?void 0:Re.id)??null;if(be!==p){p=be;for(const[nt,at]of Ue)at.classList.toggle("is-active",nt===be);if(D.currentRoom){te.hidden=!1,ge.textContent=D.currentRoom.name;const nt=[];D.currentRoom.id!=="exterior"&&nt.push(`${es(D.currentRoom.areaM2)} м²`),D.currentRoom.powerKw>0&&nt.push(`${Ar(D.currentRoom.powerKw)} кВт`),Ge.textContent=nt.join(" · ")}else te.hidden=!0}const Le=((Ye=D.selectedEquipment)==null?void 0:Ye.id)??null;Le!==h&&(h=Le,ke(D.selectedEquipment));const ze=((Ve=D.hoveredEquipment)==null?void 0:Ve.id)??null;if(ze!==_)if(_=ze,D.hoveredEquipment&&D.hoveredEquipment.id!==(u==null?void 0:u.id)){const nt=D.hoveredEquipment.powerKw>0?` · ${Ar(D.hoveredEquipment.powerKw)} кВт`:"";Te.textContent=`${D.hoveredEquipment.name}${nt}`,Te.hidden=!1}else Te.hidden=!0},showEquipmentInfo(D){ke(D)},setRoofToggleState(D){s=D,g=D,B.classList.toggle("is-active",D),B.setAttribute("aria-pressed",String(D))},dispose(){he==null||he.disconnect(),b!==null&&window.clearTimeout(b),Pe.removeEventListener("pointerdown",He),Pe.removeEventListener("pointermove",Fe),Pe.removeEventListener("pointerup",U),Pe.removeEventListener("pointercancel",U),t.remove()}}}const zr=-19.8,bh=19.8,Ur=-2.2,wh=35.8,Sc=bh-zr,Ec=wh-Ur,W_={paint:{text:"Малярный",x:7.25,z:4.5},office:{text:"Каб.",x:16.25,z:3.5},receiving:{text:"Приемка",x:4.2,z:11.4},sandblast:{text:"Пескостр.",x:10.5,z:9.5},phosphating:{text:"Фосфат.",x:15.5,z:9.5},toilet:{text:"Туалет",x:1.3,z:15.9},locker:{text:"Душ/Разд.",x:2.3,z:18.1},warehouse:{text:"Склад",x:9,z:17.25},video:{text:"Видео",x:15.5,z:17.25},mixing:{text:"Цех диссольв.",x:6.8,z:24.6},consumables:{text:"Расх.",x:15.5,z:20.75},otk:{text:"ОТК",x:15.5,z:28.5},compressor:{text:"Компресс.",x:15.25,z:32},packaging:{text:"Фасовка",x:-4.5,z:23.25},racking:{text:"Стеллажи",x:-13.5,z:23.25},exterior:{text:"",x:0,z:0}};function X_(i,e){if(!i||!i.startsWith("#")||i.length!==7&&i.length!==4)return`rgba(100, 116, 139, ${e})`;let t=100,n=116,s=139;return i.length===7?(t=parseInt(i.slice(1,3),16),n=parseInt(i.slice(3,5),16),s=parseInt(i.slice(5,7),16)):(t=parseInt(i[1]+i[1],16),n=parseInt(i[2]+i[2],16),s=parseInt(i[3]+i[3],16)),`rgba(${t}, ${n}, ${s}, ${e})`}function Y_(i,e,t){const n=yh().segments.filter(R=>R.yMin<1),s=document.createElement("section");s.className="minimap-panel",s.setAttribute("aria-label","Миникарта цеха");const r=document.createElement("div");r.className="minimap-header";const a=document.createElement("span");a.className="minimap-title",a.textContent="План цеха · клик для перехода";const o=document.createElement("button");o.type="button",o.className="minimap-toggle-btn",o.title="Свернуть / развернуть миникарту",o.textContent="−",r.append(a,o);const l=document.createElement("div");l.className="minimap-body";const c=document.createElement("canvas");c.className="minimap-canvas",c.width=248,c.height=236;const u=document.createElement("div");u.className="minimap-hover-label",u.hidden=!0,l.append(c,u),s.append(r,l),i.appendChild(s);const h=c.getContext("2d");let d=window.innerWidth<=640;d&&(s.classList.add("is-collapsed"),o.textContent="+");let p=7.25,g=5.2,_=0,m=null,f=null,b=!0;const y=()=>{const R=c.clientWidth||248,k=c.clientHeight||236,B=10,Z=Math.max(10,R-B*2),j=Math.max(10,k-B*2),V=Math.min(Z/Sc,j/Ec),ee=(R-Sc*V)*.5,Y=(k-Ec*V)*.5;return{cssW:R,cssH:k,scale:V,offsetX:ee,offsetY:Y}},v=(R,k,B)=>({x:B.offsetX+(R-zr)*B.scale,y:B.offsetY+(k-Ur)*B.scale}),L=(R,k,B)=>({x:zr+(R-B.offsetX)/B.scale,z:Ur+(k-B.offsetY)/B.scale}),C=()=>{if(!h||d)return;const R=Math.min(window.devicePixelRatio||1,2),k=y(),B=Math.round(k.cssW*R),Z=Math.round(k.cssH*R);(c.width!==B||c.height!==Z)&&(c.width=B,c.height=Z),h.save(),h.scale(R,R),h.clearRect(0,0,k.cssW,k.cssH),h.strokeStyle="rgba(148, 163, 184, 0.08)",h.lineWidth=1;for(let te=-20;te<=20;te+=5){const ge=v(te,Ur,k),Ge=v(te,wh,k);h.beginPath(),h.moveTo(ge.x,ge.y),h.lineTo(Ge.x,Ge.y),h.stroke()}for(let te=0;te<=35;te+=5){const ge=v(zr,te,k),Ge=v(bh,te,k);h.beginPath(),h.moveTo(ge.x,ge.y),h.lineTo(Ge.x,Ge.y),h.stroke()}for(const te of ai){if(te.id==="exterior")continue;const ge=te.id===m,Ge=te.id===f,se=te.subRects&&te.subRects.length>0?te.subRects:[te.bounds];h.fillStyle=X_(te.color,ge?.34:Ge?.24:.13);for(const z of se){const $=v(z.x1,z.z1,k),oe=(z.x2-z.x1)*k.scale,pe=(z.z2-z.z1)*k.scale;h.fillRect($.x,$.y,oe,pe),ge&&(h.strokeStyle="rgba(56, 189, 248, 0.75)",h.lineWidth=1.2,h.strokeRect($.x+.5,$.y+.5,oe-1,pe-1))}}for(const te of Ka){if(te.id==="eq-septic"){const z=v(te.position.x,te.position.z,k),$=Math.max(3,te.size.w*.5*k.scale);h.save(),h.fillStyle="rgba(14, 165, 233, 0.22)",h.strokeStyle="rgba(56, 189, 248, 0.85)",h.lineWidth=1.2,h.setLineDash([2.5,2]),h.beginPath(),h.arc(z.x,z.y,$,0,Math.PI*2),h.fill(),h.stroke(),h.restore(),h.fillStyle="rgba(125, 211, 252, 0.9)",h.font="600 8px system-ui, -apple-system, sans-serif",h.textAlign="center",h.textBaseline="top",h.fillText("Септик",z.x,z.y+$+2);continue}const ge=v(te.position.x-te.size.w*.5,te.position.z-te.size.d*.5,k),Ge=Math.max(2,te.size.w*k.scale),se=Math.max(2,te.size.d*k.scale);te.powerKw>0?(h.fillStyle="rgba(245, 158, 11, 0.38)",h.strokeStyle="rgba(251, 191, 36, 0.75)"):te.category==="racking"?(h.fillStyle="rgba(34, 197, 94, 0.28)",h.strokeStyle="rgba(74, 222, 128, 0.65)"):(h.fillStyle="rgba(148, 163, 184, 0.25)",h.strokeStyle="rgba(148, 163, 184, 0.55)"),h.lineWidth=.8,h.fillRect(ge.x,ge.y,Ge,se),h.strokeRect(ge.x,ge.y,Ge,se)}h.lineCap="square";for(const te of n){const ge=v(te.x1,te.z1,k),Ge=v(te.x2,te.z2,k);te.materialType==="black_panel"?(h.strokeStyle="rgba(245, 158, 11, 0.95)",h.lineWidth=Math.max(3.2,te.thickness*k.scale+1.4),h.beginPath(),h.moveTo(ge.x,ge.y),h.lineTo(Ge.x,Ge.y),h.stroke(),h.strokeStyle="#0f172a",h.lineWidth=Math.max(1.8,te.thickness*k.scale),h.beginPath(),h.moveTo(ge.x,ge.y),h.lineTo(Ge.x,Ge.y),h.stroke()):(h.strokeStyle=te.isExterior?"rgba(226, 232, 240, 0.92)":"rgba(148, 163, 184, 0.78)",h.lineWidth=Math.max(te.isExterior?1.8:1.1,te.thickness*k.scale),h.beginPath(),h.moveTo(ge.x,ge.y),h.lineTo(Ge.x,Ge.y),h.stroke())}h.font="600 8.5px system-ui, -apple-system, sans-serif",h.textAlign="center",h.textBaseline="middle";for(const te of ai){if(te.id==="exterior")continue;const ge=W_[te.id];if(!(ge!=null&&ge.text))continue;const Ge=v(ge.x,ge.z,k);h.fillStyle=te.id===m?"rgba(248, 250, 252, 0.98)":"rgba(203, 213, 225, 0.78)",h.fillText(ge.text,Ge.x,Ge.y)}const j=v(p,g,k),V=Math.atan2(-Math.cos(_),-Math.sin(_)),ee=26,Y=34*Math.PI/180,me=h.createRadialGradient(j.x,j.y,2,j.x,j.y,ee);me.addColorStop(0,"rgba(56, 189, 248, 0.45)"),me.addColorStop(1,"rgba(56, 189, 248, 0)"),h.fillStyle=me,h.beginPath(),h.moveTo(j.x,j.y),h.arc(j.x,j.y,ee,V-Y,V+Y),h.closePath(),h.fill(),h.save(),h.translate(j.x,j.y),h.rotate(V),h.fillStyle="#38bdf8",h.strokeStyle="#0f172a",h.lineWidth=1.5,h.beginPath(),h.moveTo(6.5,0),h.lineTo(-4.5,-4.2),h.lineTo(-2.4,0),h.lineTo(-4.5,4.2),h.closePath(),h.fill(),h.stroke(),h.restore(),h.restore(),b=!1},P=()=>{d=!d,s.classList.toggle("is-collapsed",d),o.textContent=d?"+":"−",d||(b=!0,C())},I=R=>{const k=c.getBoundingClientRect(),B=R.clientX-k.left,Z=R.clientY-k.top,j=y(),V=L(B,Z,j),ee=Math.max(Ie.x1+1,Math.min(Ie.x2-1,V.x)),Y=Math.max(Ie.z1+1,Math.min(Ie.z2-1,V.z));if(t){t(ee,Y);return}const me=Ca(ee,Y);me&&e&&e(me.id)},E=R=>{const k=c.getBoundingClientRect(),B=R.clientX-k.left,Z=R.clientY-k.top,j=y(),V=L(B,Z,j),ee=Ca(V.x,V.z),Y=ee?ee.id:null;Y!==f&&(f=Y,b=!0),ee?(u.hidden=!1,u.textContent=ee.name):u.hidden=!0},M=()=>{f!==null&&(f=null,b=!0),u.hidden=!0};return o.addEventListener("click",P),c.addEventListener("click",I),c.addEventListener("mousemove",E),c.addEventListener("mouseleave",M),C(),{update(R,k,B,Z){(b||Math.abs(R-p)>.02||Math.abs(k-g)>.02||Math.abs(B-_)>.01||Z!==m)&&(p=R,g=k,_=B,m=Z,C())},setVisible(R){s.hidden=!R,R&&!d&&(b=!0,C())},dispose(){o.removeEventListener("click",P),c.removeEventListener("click",I),c.removeEventListener("mousemove",E),c.removeEventListener("mouseleave",M),s.remove()}}}function q_(i){return i.id==="receiving"?new A(3.8,2.7,10.6):i.id==="mixing"?new A(6.4,2.7,24.4):i.id==="locker"?new A(2.3,2.7,18.1):new A((i.bounds.x1+i.bounds.x2)*.5,i.ceilingHeight>0?Math.min(2.7,i.ceilingHeight-.8):2,(i.bounds.z1+i.bounds.z2)*.5)}function Z_(){const i=window.location.hash.replace(/^#/,"");if(!i)return{};const e=new URLSearchParams(i),t=e.get("mode"),n=t==="walk"||t==="orbit"||t==="plan"?t:void 0,s=r=>{const a=e.get(r);if(a===null)return;const o=Number(a);return Number.isFinite(o)?o:void 0};return{mode:n,x:s("x"),z:s("z"),yaw:s("yaw")}}function K_(i){const e=new Od(14412542,3359061,.9);i.add(e);const t=new Hd(16775149,1.35);t.position.set(24,34,18),t.target.position.set(0,0,17),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=2,t.shadow.camera.far=95,t.shadow.camera.left=-24,t.shadow.camera.right=24,t.shadow.camera.top=24,t.shadow.camera.bottom=-24,t.shadow.bias=-5e-4,t.shadow.normalBias=.02,i.add(t),i.add(t.target);const n=[[7.25,3.8,3.5,.55,16],[16.25,3.8,3.5,.35,10],[4.5,3.8,11,.45,14],[10.5,3.8,9.5,.4,10],[15.5,3.8,9.5,.4,10],[2.5,3.8,17.25,.45,10],[9,3.8,17.25,.45,12],[15.5,3.8,17.25,.45,10],[6.5,3.8,24.5,.6,18],[15.5,3.8,28.5,.35,9],[15.25,3.4,32,.4,10],[-4.5,3.8,23.25,.5,14],[-13.5,3.8,23.25,.5,14]];for(const[s,r,a,o,l]of n){const c=new hh(16317180,o,l,1.5);c.position.set(s,r,a),i.add(c)}}function $_(){const i=document.getElementById("app");if(!i)throw new Error("Mount element #app not found");const e=new Qu;e.background=new ft(988970),e.fog=new ka(988970,65,165);const t=new dn(65,window.innerWidth/window.innerHeight,.1,250),n=new Cg({antialias:!0,powerPreference:"high-performance"});n.setSize(window.innerWidth,window.innerHeight),n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.toneMapping=Ac,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=wc,i.appendChild(n.domElement),K_(e);const s=Zg();e.add(s.group);const r=y_();e.add(r.group),s.setDimensionsVisible(!1);const a=[...s.colliders,...r.colliders],o=k_(t,n.domElement,a);let l=!0,c=!1,u=!1;const h={mode:o.mode,currentRoom:null,roofVisible:!1,selectedEquipment:null,hoveredEquipment:null,totalMaxPowerKw:_h,simultaneousPowerKw:vh,playerPos:{x:7.25,y:1.68,z:5.2,yaw:0},speedMultiplier:1,showHelp:!1},d=document.createElement("div");d.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:10;overflow:hidden;",i.appendChild(d);const p=[];for(const O of ai){if(O.id==="exterior")continue;const ae=document.createElement("div");ae.style.cssText=["position:absolute","left:0","top:0","padding:3px 8px","border-radius:999px","background:rgba(15,23,42,0.78)","border:1px solid rgba(148,163,184,0.32)","color:#f1f5f9","font-size:11px","font-weight:600","white-space:nowrap","box-shadow:0 4px 12px rgba(2,6,23,0.45)","backdrop-filter:blur(6px)","will-change:transform,opacity"].join(";");const _e=O.color??"#38bdf8",Ue=O.powerKw>0?` · ${O.powerKw} кВт`:"";ae.innerHTML=`<span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${_e};margin-right:5px;vertical-align:middle;"></span><span>${O.name}${Ue}</span>`,d.appendChild(ae),p.push({el:ae,worldPos:q_(O),kind:"room",roomId:O.id})}for(const O of Ka){if(O.powerKw<=0&&O.id!=="eq-septic"&&O.id!=="eq-paint-booth")continue;const ae=document.createElement("div");ae.style.cssText=["position:absolute","left:0","top:0","padding:2px 6px","border-radius:6px","background:rgba(15,23,42,0.72)","border:1px solid rgba(56,189,248,0.35)","color:#bae6fd","font-size:10px","font-weight:600","white-space:nowrap","will-change:transform,opacity"].join(";"),ae.textContent=O.name,d.appendChild(ae),p.push({el:ae,worldPos:new A(O.position.x,O.position.y+O.size.h+.45,O.position.z),kind:"equipment",roomId:O.roomId})}const g=new st;g.name="distance-ruler",e.add(g);const _=new $r(.09,16,16),m=new Yr({color:2282478}),f=new Ze(_,m),b=new Ze(_,m);f.visible=!1,b.visible=!1,g.add(f,b);const y=new rn().setFromPoints([new A,new A]),v=new Jc({color:3718648}),L=new sd(y,v);L.visible=!1,g.add(L);const C=document.createElement("div");C.style.cssText=["position:absolute","left:0","top:0","display:none","padding:4px 9px","border-radius:8px","background:rgba(8,47,73,0.92)","border:1px solid rgba(34,211,238,0.75)","color:#ecfeff","font-size:12px","font-weight:700","pointer-events:none","z-index:15","white-space:nowrap","box-shadow:0 4px 14px rgba(2,6,23,0.5)"].join(";"),i.appendChild(C);let P=null,I=null;const E=new A,M=()=>{P=null,I=null,f.visible=!1,b.visible=!1,L.visible=!1,C.style.display="none"},R=O=>{var _e;if(c)return;const ae=O==="walk";h.roofVisible=ae,s.setRoofVisible(ae),(_e=j.setRoofToggleState)==null||_e.call(j,ae)},k=O=>{o.setMode(O),h.mode=O,R(O)},B=O=>{h.selectedEquipment=O,r.setHighlighted((O==null?void 0:O.id)??null),j.showEquipmentInfo(O)},Z=Y_(i,O=>{o.teleportToRoom(O)},(O,ae)=>{o.teleportToPoint(O,ae)}),j=V_(i,{onModeChange:O=>{k(O)},onRoomSelect:O=>{o.teleportToRoom(O)},onRoofToggle:O=>{c=!0,h.roofVisible=O,s.setRoofVisible(O)},onLabelsToggle:O=>{l=O,d.style.display=O?"block":"none"},onDimensionsToggle:O=>{s.setDimensionsVisible(O)},onMeasureToggle:O=>{u=O,O||M()},onSpeedChange:O=>{h.speedMultiplier=O,o.setSpeedMultiplier(O)},onEquipmentFocus:O=>{B(O),o.focusEquipment(O)},onCloseEquipment:()=>{B(null)},onResetView:()=>{c=!1,B(null),M(),o.teleportToPoint(7.25,5.2,0),k("orbit")},onShareLink:()=>{const O=o.getPlayerPosition();return`${window.location.href.split("#")[0]}#mode=${h.mode}&x=${O.x.toFixed(2)}&z=${O.z.toFixed(2)}&yaw=${O.yaw.toFixed(3)}`},onMobileInput:(O,ae,_e,Ue)=>{var K;(K=o.applyMobileInput)==null||K.call(o,O,ae,_e,Ue)},onWalkLockRequest:()=>{o.requestWalkLock()}}),V=Z_();V.x!==void 0&&V.z!==void 0&&V.x>=Ie.x1&&V.x<=Ie.x2&&V.z>=Ie.z1&&V.z<=Ie.z2&&o.teleportToPoint(V.x,V.z,V.yaw),k(V.mode??"orbit");const ee=new Wd,Y=new fe;let me=0,te=0,ge=!1;const Ge=(O,ae)=>{const _e=n.domElement.getBoundingClientRect();Y.x=(O-_e.left)/_e.width*2-1,Y.y=-((ae-_e.top)/_e.height)*2+1};n.domElement.addEventListener("pointerdown",O=>{O.button===0&&(me=O.clientX,te=O.clientY,ge=!0)}),n.domElement.addEventListener("pointermove",O=>{if(o.isPointerLocked()){h.hoveredEquipment&&(h.hoveredEquipment=null),n.domElement.style.cursor="none";return}if(u){n.domElement.style.cursor="crosshair",h.hoveredEquipment=null;return}Ge(O.clientX,O.clientY),ee.setFromCamera(Y,t);const ae=ee.intersectObjects(r.interactiveMeshes,!1),_e=ae.length>0?r.equipmentByMesh.get(ae[0].object)??null:null;h.hoveredEquipment=_e,n.domElement.style.cursor=_e?"pointer":""}),n.domElement.addEventListener("pointerup",O=>{if(!ge||O.button!==0||o.isPointerLocked()){ge=!1;return}ge=!1;const ae=O.clientX-me,_e=O.clientY-te;if(ae*ae+_e*_e>36)return;if(Ge(O.clientX,O.clientY),ee.setFromCamera(Y,t),u){const le=ee.intersectObjects([s.group,r.group],!0).find(w=>w.object instanceof Ze&&w.object.visible);if(le){const w=le.point.clone();if(!P||P&&I)P=w,I=null,f.position.copy(w),f.visible=!0,b.visible=!1,L.visible=!1,C.style.display="none";else{I=w,b.position.copy(w),b.visible=!0,y.setFromPoints([P,I]),L.visible=!0,E.addVectors(P,I).multiplyScalar(.5);const Ce=P.distanceTo(I);C.textContent=`${Ce.toFixed(2)} м`,C.style.display="block"}}return}const Ue=ee.intersectObjects(r.interactiveMeshes,!1);if(Ue.length>0){const K=r.equipmentByMesh.get(Ue[0].object)??null;B(K)}else B(null)}),window.addEventListener("keydown",O=>{var ae,_e;if(O.code==="KeyM"&&!O.ctrlKey&&!O.metaKey&&!O.altKey){const Ue=i.querySelectorAll(".hud-chip-btn");for(const K of Ue)if(((ae=K.textContent)==null?void 0:ae.trim())==="Линейка"){K.click();break}}else if(O.code==="Escape"&&u){const Ue=i.querySelectorAll(".hud-chip-btn");for(const K of Ue)if(((_e=K.textContent)==null?void 0:_e.trim())==="Линейка"){K.click();break}}});const se=()=>{t.aspect=window.innerWidth/window.innerHeight,t.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",se);const z=new A,$=new Vd,oe=()=>{const O=window.innerWidth,ae=window.innerHeight;if(l){const _e=h.mode==="walk"?22:95,Ue=h.mode==="walk"?10:0;for(const K of p){const le=t.position.distanceTo(K.worldPos),w=K.kind==="room"?_e:Ue;if(le>w){K.el.style.display="none";continue}if(z.copy(K.worldPos).project(t),z.z<-1||z.z>1){K.el.style.display="none";continue}const Ce=(z.x*.5+.5)*O,de=(-z.y*.5+.5)*ae;if(Ce<-40||Ce>O+40||de<50||de>ae-20){K.el.style.display="none";continue}const Se=w*.72,ve=le>Se?Math.max(0,1-(le-Se)/(w-Se)):1;K.el.style.display="block",K.el.style.opacity=ve.toFixed(2),K.el.style.transform=`translate3d(${Ce.toFixed(1)}px, ${de.toFixed(1)}px, 0) translate(-50%, -50%)`}}if(P&&I&&L.visible)if(z.copy(E).project(t),z.z>=-1&&z.z<=1){const _e=(z.x*.5+.5)*O,Ue=(-z.y*.5+.5)*ae;C.style.display="block",C.style.transform=`translate3d(${_e.toFixed(1)}px, ${Ue.toFixed(1)}px, 0) translate(-50%, -120%)`}else C.style.display="none"},pe=()=>{var Ue,K;requestAnimationFrame(pe);const O=Math.min($.getDelta(),.1),ae=$.elapsedTime;o.update(O),(Ue=r.update)==null||Ue.call(r,O,ae);const _e=o.getPlayerPosition();h.mode=o.mode,h.playerPos={x:_e.x,y:_e.y,z:_e.z,yaw:_e.yaw},h.currentRoom=Ca(_e.x,_e.z)??null,Z.update(_e.x,_e.z,_e.yaw,((K=h.currentRoom)==null?void 0:K.id)??null),j.update(h),oe(),n.render(e,t)};pe()}$_();
