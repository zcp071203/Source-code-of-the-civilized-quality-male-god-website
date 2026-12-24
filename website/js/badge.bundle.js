(()=>{var $l=0,Ka=1,Jl=2;var rl=1,Kl=2,gn=3,Vn=0,De=1,Xe=2,On=0,Ei=1,Qa=2,ja=3,tc=4,Ql=5,Jn=100,jl=101,th=102,eh=103,nh=104,ih=200,sh=201,rh=202,oh=203,co=204,lo=205,ah=206,ch=207,lh=208,hh=209,uh=210,dh=211,fh=212,ph=213,mh=214,ho=0,uo=1,fo=2,Ri=3,po=4,mo=5,go=6,_o=7,ol=0,gh=1,_h=2,Bn=0,xh=1,vh=2,yh=3,Mh=4,Sh=5,bh=6,Da=7;var al=300,Ci=301,Ii=302,xo=303,vo=304,vr=306,En=1e3,xn=1001,yo=1002,Ve=1003,Eh=1004;var Ss=1005;var qe=1006,Rr=1007;var vn=1008;var wn=1009,cl=1010,ll=1011,es=1012,Ua=1013,jn=1014,yn=1015,gs=1016,Na=1017,Fa=1018,Pi=1020,hl=35902,ul=1021,dl=1022,en=1023,fl=1024,pl=1025,wi=1026,Li=1027,ml=1028,Oa=1029,gl=1030,Ba=1031;var za=1033,Ys=33776,Zs=33777,$s=33778,Js=33779,Mo=35840,So=35841,bo=35842,Eo=35843,wo=36196,To=37492,Ao=37496,Ro=37808,Co=37809,Io=37810,Po=37811,Lo=37812,Do=37813,Uo=37814,No=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,Vo=37820,ko=37821,Ks=36492,Ho=36494,Go=36495,_l=36283,Wo=36284,Xo=36285,qo=36286;var Qs=2300,Yo=2301,Cr=2302,ec=2400,nc=2401,ic=2402;var wh=3200,Th=3201;var xl=0,Ah=1,Fn="",we="srgb",Vi="srgb-linear",yr="linear",ie="srgb";var ci=7680;var sc=519,Rh=512,Ch=513,Ih=514,vl=515,Ph=516,Lh=517,Dh=518,Uh=519,rc=35044;var oc="300 es",Mn=2e3,js=2001,kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ir=Math.PI/180,Zo=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function Nh(i,t){return(i%t+t)%t}function Pr(i,t,e){return(1-e)*i+e*t}function Xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],y=s[0],m=s[3],f=s[6],w=s[1],S=s[4],v=s[7],N=s[2],R=s[5],C=s[8];return r[0]=o*y+a*w+l*N,r[3]=o*m+a*S+l*R,r[6]=o*f+a*v+l*C,r[1]=c*y+h*w+d*N,r[4]=c*m+h*S+d*R,r[7]=c*f+h*v+d*C,r[2]=u*y+p*w+g*N,r[5]=u*m+p*S+g*R,r[8]=u*f+p*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lr.makeScale(t,e)),this}rotate(t){return this.premultiply(Lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lr=new kt;function yl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){let i=tr("canvas");return i.style.display="block",i}var ac={};function Ji(i){i in ac||(ac[i]=!0,console.warn(i))}function Oh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Bh(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var $t={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?yr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cc=[.64,.33,.3,.6,.15,.06],lc=[.2126,.7152,.0722],hc=[.3127,.329],uc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[Vi]:{primaries:cc,whitePoint:hc,transfer:yr,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:lc,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:cc,whitePoint:hc,transfer:ie,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:lc,outputColorSpaceConfig:{drawingBufferColorSpace:we}}});var li,$o=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{li===void 0&&(li=tr("canvas")),li.width=t.width,li.height=t.height;let n=li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vh=0,er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dr(s[o].image)):r.push(Dr(s[o]))}else r=Dr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kh=0,Ue=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xn,s=xn,r=qe,o=vn,a=en,l=wn,c=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=ki(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=al;Ue.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(p+1)/2,N=(f+1)/2,R=(h+u)/4,C=(d+y)/4,U=(g+m)/4;return S>v&&S>N?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=C/n):v>N?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=U/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=C/r,s=U/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-y)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ue(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new er(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nr=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(d!==y||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*y,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let N=Math.sqrt(S),R=Math.atan2(N,f*w);m=Math.sin(m*R)/N,a=Math.sin(a*R)/N}let v=a*w;if(l=l*m+u*v,c=c*m+p*v,h=h*m+g*v,d=d*m+y*v,m===1-a){let N=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=N,c*=N,h*=N,d*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-a*p,t[e+2]=c*g+h*p+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ur.copy(this).projectOnVector(t),this.sub(Ur)}reflect(t){return this.sub(Ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ur=new I,fc=new ke,ti=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qe):Qe.fromBufferAttribute(r,o),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bs.copy(n.boundingBox)),bs.applyMatrix4(t.matrixWorld),this.union(bs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),Es.subVectors(this.max,qi),hi.subVectors(t.a,qi),ui.subVectors(t.b,qi),di.subVectors(t.c,qi),In.subVectors(ui,hi),Pn.subVectors(di,ui),Gn.subVectors(hi,di);let e=[0,-In.z,In.y,0,-Pn.z,Pn.y,0,-Gn.z,Gn.y,In.z,0,-In.x,Pn.z,0,-Pn.x,Gn.z,0,-Gn.x,-In.y,In.x,0,-Pn.y,Pn.x,0,-Gn.y,Gn.x,0];return!Nr(e,hi,ui,di,Es)||(e=[1,0,0,0,1,0,0,0,1],!Nr(e,hi,ui,di,Es))?!1:(ws.crossVectors(In,Pn),e=[ws.x,ws.y,ws.z],Nr(e,hi,ui,di,Es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},un=[new I,new I,new I,new I,new I,new I,new I,new I],Qe=new I,bs=new ti,hi=new I,ui=new I,di=new I,In=new I,Pn=new I,Gn=new I,qi=new I,Es=new I,ws=new I,Wn=new I;function Nr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wn.fromArray(i,r);let a=s.x*Math.abs(Wn.x)+s.y*Math.abs(Wn.y)+s.z*Math.abs(Wn.z),l=t.dot(Wn),c=e.dot(Wn),h=n.dot(Wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Hh=new ti,Yi=new I,Fr=new I,ns=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);let e=Yi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(Fr)),this.expandByPoint(Yi.copy(t.center).sub(Fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},dn=new I,Or=new I,Ts=new I,Ln=new I,Br=new I,As=new I,zr=new I,ir=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Or.copy(t).add(e).multiplyScalar(.5),Ts.copy(e).sub(t).normalize(),Ln.copy(this.origin).sub(Or);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ts),a=Ln.dot(this.direction),l=-Ln.dot(Ts),c=Ln.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Or).addScaledVector(Ts,u),p}intersectSphere(t,e){dn.subVectors(t.center,this.origin);let n=dn.dot(this.direction),s=dn.dot(dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,n,s,r){Br.subVectors(e,t),As.subVectors(n,t),zr.crossVectors(Br,As);let o=this.direction.dot(zr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ln.subVectors(this.origin,t);let l=a*this.direction.dot(As.crossVectors(Ln,As));if(l<0)return null;let c=a*this.direction.dot(Br.cross(Ln));if(c<0||l+c>o)return null;let h=-a*Ln.dot(zr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,y,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),o=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,g=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,y=c*d;e[0]=u+y*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,y=c*d;e[0]=u-y*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,g=a*h,y=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gh,t,Wh)}lookAt(t,e,n){let s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Dn.crossVectors(n,Be),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Dn.crossVectors(n,Be)),Dn.normalize(),Rs.crossVectors(Be,Dn),s[0]=Dn.x,s[4]=Rs.x,s[8]=Be.x,s[1]=Dn.y,s[5]=Rs.y,s[9]=Be.y,s[2]=Dn.z,s[6]=Rs.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],w=n[3],S=n[7],v=n[11],N=n[15],R=s[0],C=s[4],U=s[8],E=s[12],_=s[1],A=s[5],W=s[9],z=s[13],H=s[2],J=s[6],G=s[10],j=s[14],V=s[3],ct=s[7],ft=s[11],bt=s[15];return r[0]=o*R+a*_+l*H+c*V,r[4]=o*C+a*A+l*J+c*ct,r[8]=o*U+a*W+l*G+c*ft,r[12]=o*E+a*z+l*j+c*bt,r[1]=h*R+d*_+u*H+p*V,r[5]=h*C+d*A+u*J+p*ct,r[9]=h*U+d*W+u*G+p*ft,r[13]=h*E+d*z+u*j+p*bt,r[2]=g*R+y*_+m*H+f*V,r[6]=g*C+y*A+m*J+f*ct,r[10]=g*U+y*W+m*G+f*ft,r[14]=g*E+y*z+m*j+f*bt,r[3]=w*R+S*_+v*H+N*V,r[7]=w*C+S*A+v*J+N*ct,r[11]=w*U+S*W+v*G+N*ft,r[15]=w*E+S*z+v*j+N*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*p-n*l*p)+y*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+m*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],w=d*m*c-y*u*c+y*l*p-a*m*p-d*l*f+a*u*f,S=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,v=h*y*c-g*d*c+g*a*p-o*y*p-h*a*f+o*d*f,N=g*d*l-h*y*l-g*a*u+o*y*u+h*a*m-o*d*m,R=e*w+n*S+s*v+r*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=w*C,t[1]=(y*u*r-d*m*r-y*s*p+n*m*p+d*s*f-n*u*f)*C,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*f+n*l*f)*C,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*p-n*l*p)*C,t[4]=S*C,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*C,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*C,t[8]=v*C,t[9]=(g*d*r-h*y*r-g*n*p+e*y*p+h*n*f-e*d*f)*C,t[10]=(o*y*r-g*a*r+g*n*c-e*y*c-o*n*f+e*a*f)*C,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*p-e*a*p)*C,t[12]=N*C,t[13]=(h*y*s-g*d*s+g*n*u-e*y*u-h*n*m+e*d*m)*C,t[14]=(g*a*s-o*y*s-g*n*l+e*y*l+o*n*m-e*a*m)*C,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,g=r*d,y=o*h,m=o*d,f=a*d,w=l*c,S=l*h,v=l*d,N=n.x,R=n.y,C=n.z;return s[0]=(1-(y+f))*N,s[1]=(p+v)*N,s[2]=(g-S)*N,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(u+f))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+S)*C,s[9]=(m-w)*C,s[10]=(1-(u+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=fi.set(s[0],s[1],s[2]).length(),o=fi.set(s[4],s[5],s[6]).length(),a=fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],je.copy(this);let c=1/r,h=1/o,d=1/a;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=d,je.elements[9]*=d,je.elements[10]*=d,e.setFromRotationMatrix(je),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(a===Mn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===js)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,p=(n+s)*h,g,y;if(a===Mn)g=(o+r)*d,y=-2*d;else if(a===js)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fi=new I,je=new ce,Gh=new I(0,0,0),Wh=new I(1,1,1),Dn=new I,Rs=new I,Be=new I,pc=new ce,mc=new ke,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xh=0,gc=new I,pi=new ke,fn=new ce,Cs=new I,Zi=new I,qh=new I,Yh=new ke,_c=new I(1,0,0),xc=new I(0,1,0),vc=new I(0,0,1),yc={type:"added"},Zh={type:"removed"},mi={type:"childadded",child:null},Vr={type:"childremoved",child:null},Ne=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new on,n=new ke,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new kt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cs.copy(t):Cs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Zi,Cs,this.up):fn.lookAt(Cs,Zi,this.up),this.quaternion.setFromRotationMatrix(fn),s&&(fn.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(fn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),mi.child=t,this.dispatchEvent(mi),mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zh),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,t,qh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,Yh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new I(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new I,pn=new I,kr=new I,mn=new I,gi=new I,_i=new I,Mc=new I,Hr=new I,Gr=new I,Wr=new I,Xr=new de,qr=new de,Yr=new de,Kn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){tn.subVectors(s,e),pn.subVectors(n,e),kr.subVectors(t,e);let o=tn.dot(tn),a=tn.dot(pn),l=tn.dot(kr),c=pn.dot(pn),h=pn.dot(kr),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mn.x),l.addScaledVector(o,mn.y),l.addScaledVector(a,mn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xr.setScalar(0),qr.setScalar(0),Yr.setScalar(0),Xr.fromBufferAttribute(t,e),qr.fromBufferAttribute(t,n),Yr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xr,r.x),o.addScaledVector(qr,r.y),o.addScaledVector(Yr,r.z),o}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),pn.subVectors(t,e),tn.cross(pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),tn.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gi.subVectors(s,n),_i.subVectors(r,n),Hr.subVectors(t,n);let l=gi.dot(Hr),c=_i.dot(Hr);if(l<=0&&c<=0)return e.copy(n);Gr.subVectors(t,s);let h=gi.dot(Gr),d=_i.dot(Gr);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(gi,o);Wr.subVectors(t,r);let p=gi.dot(Wr),g=_i.dot(Wr);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(_i,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Mc.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Mc,a);let f=1/(m+y+u);return o=y*f,a=u*f,e.copy(n).addScaledVector(gi,o).addScaledVector(_i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Zr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=Nh(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zr(o,r,t+1/3),this.g=Zr(o,r,t),this.b=Zr(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=Ml[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return $t.fromWorkingColorSpace(Ee.copy(this),t),Math.round(Me(Ee.r*255,0,255))*65536+Math.round(Me(Ee.g*255,0,255))*256+Math.round(Me(Ee.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ee.copy(this),e);let n=Ee.r,s=Ee.g,r=Ee.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=we){$t.fromWorkingColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,s=Ee.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Is);let n=Pr(Un.h,Is.h,e),s=Pr(Un.s,Is.s,e),r=Pr(Un.l,Is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new Gt;Gt.NAMES=Ml;var $h=0,ei=class extends kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=ki(),this.name="",this.blending=Ei,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=lo,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Di=class extends ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new I,Ps=new lt,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ps.fromBufferAttribute(this,e),Ps.applyMatrix3(t),this.setXY(e,Ps.x,Ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}};var sr=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jh=0,We=new ce,$r=new Ne,xi=new I,ze=new ti,$i=new ti,ye=new I,Ye=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yl(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return $r.lookAt(t),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$i.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(ze.min,$i.min),ze.expandByPoint(ye),ye.addVectors(ze.max,$i.max),ze.expandByPoint(ye)):(ze.expandByPoint($i.min),ze.expandByPoint($i.max))}ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ye.fromBufferAttribute(a,c),l&&(xi.fromBufferAttribute(t,c),ye.add(xi)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new I,l[U]=new I;let c=new I,h=new I,d=new I,u=new lt,p=new lt,g=new lt,y=new I,m=new I;function f(U,E,_){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,U),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,_),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[U].add(y),a[E].add(y),a[_].add(y),l[U].add(m),l[E].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,E=w.length;U<E;++U){let _=w[U],A=_.start,W=_.count;for(let z=A,H=A+W;z<H;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new I,v=new I,N=new I,R=new I;function C(U){N.fromBufferAttribute(s,U),R.copy(N);let E=a[U];S.copy(E),S.sub(N.multiplyScalar(N.dot(E))).normalize(),v.crossVectors(R,E);let A=v.dot(l[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,A)}for(let U=0,E=w.length;U<E;++U){let _=w[U],A=_.start,W=_.count;for(let z=A,H=A+W;z<H;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Te(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=new ce,Xn=new ir,Ls=new ns,bc=new I,Ds=new I,Us=new I,Ns=new I,Jr=new I,Fs=new I,Ec=new I,Os=new I,ge=class extends Ne{constructor(t=new Ye,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Jr.fromBufferAttribute(d,t),o?Fs.addScaledVector(Jr,h):Fs.addScaledVector(Jr.sub(e),h))}e.add(Fs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(r),Xn.copy(t.ray).recast(t.near),!(Ls.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Ls,bc)===null||Xn.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),Xn.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,N=S;v<N;v+=3){let R=a.getX(v),C=a.getX(v+1),U=a.getX(v+2);s=Bs(this,f,t,n,c,h,d,R,C,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let w=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=Bs(this,o,t,n,c,h,d,w,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,N=S;v<N;v+=3){let R=v,C=v+1,U=v+2;s=Bs(this,f,t,n,c,h,d,R,C,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let w=m,S=m+1,v=m+2;s=Bs(this,o,t,n,c,h,d,w,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Kh(i,t,e,n,s,r,o,a){let l;if(t.side===De?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vn,a),l===null)return null;Os.copy(a),Os.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Os);return c<e.near||c>e.far?null:{distance:c,point:Os.clone(),object:i}}function Bs(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ds),i.getVertexPosition(l,Us),i.getVertexPosition(c,Ns);let h=Kh(i,t,e,n,Ds,Us,Ns,Ec);if(h){let d=new I;Kn.getBarycoord(Ec,Ds,Us,Ns,d),s&&(h.uv=Kn.getInterpolatedAttribute(s,a,l,c,d,new lt)),r&&(h.uv1=Kn.getInterpolatedAttribute(r,a,l,c,d,new lt)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Kn.getNormal(Ds,Us,Ns,u.normal),h.face=u,h.barycoord=d}return h}var ss=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(d,2));function g(y,m,f,w,S,v,N,R,C,U,E){let _=v/C,A=N/U,W=v/2,z=N/2,H=R/2,J=C+1,G=U+1,j=0,V=0,ct=new I;for(let ft=0;ft<G;ft++){let bt=ft*A-z;for(let ot=0;ot<J;ot++){let Yt=ot*_-W;ct[y]=Yt*w,ct[m]=bt*S,ct[f]=H,c.push(ct.x,ct.y,ct.z),ct[y]=0,ct[m]=0,ct[f]=R>0?1:-1,h.push(ct.x,ct.y,ct.z),d.push(ot/C),d.push(1-ft/U),j+=1}}for(let ft=0;ft<U;ft++)for(let bt=0;bt<C;bt++){let ot=u+bt+J*ft,Yt=u+bt+J*(ft+1),Y=u+(bt+1)+J*(ft+1),st=u+(bt+1)+J*ft;l.push(ot,Yt,st),l.push(Yt,Y,st),V+=6}a.addGroup(p,V,E),p+=V,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=Ui(i[e]);for(let s in n)t[s]=n[s]}return t}function Qh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var jh={clone:Ui,merge:Ae},tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=Qh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},or=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new I,wc=new lt,Tc=new lt,Re=class extends or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Tc),e.subVectors(Tc,wc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vi=-90,yi=1,Qo=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(vi,yi,t,e);s.layers=this.layers,this.add(s);let r=new Re(vi,yi,t,e);r.layers=this.layers,this.add(r);let o=new Re(vi,yi,t,e);o.layers=this.layers,this.add(o);let a=new Re(vi,yi,t,e);a.layers=this.layers,this.add(a);let l=new Re(vi,yi,t,e);l.layers=this.layers,this.add(l);let c=new Re(vi,yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ar=class extends Ue{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ci,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jo=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:On});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===vn&&(e.minFilter=qe),new Qo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Kr=new I,nu=new I,iu=new kt,_n=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kr.subVectors(n,e).cross(nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||iu.getNormalMatrix(t),s=this.coplanarPoint(Kr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qn=new ns,zs=new I,rs=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],y=s[10],m=s[11],f=s[12],w=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,m-p,v-f).normalize(),n[1].setComponents(l+r,u+c,m+p,v+f).normalize(),n[2].setComponents(l+o,u+h,m+g,v+w).normalize(),n[3].setComponents(l-o,u-h,m-g,v-w).normalize(),n[4].setComponents(l-a,u-d,m-y,v-S).normalize(),e===Mn)n[5].setComponents(l+a,u+d,m+y,v+S).normalize();else if(e===js)n[5].setComponents(a,d,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zs.x=s.normal.x>0?t.max.x:t.min.x,zs.y=s.normal.y>0?t.max.y:t.min.y,zs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function su(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ni=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){let w=f*u-o;for(let S=0;S<c;S++){let v=S*d-r;g.push(v,-w,0),y.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<a;w++){let S=w+c*f,v=w+c*(f+1),N=w+1+c*(f+1),R=w+1+c*f;p.push(S,v,R),p.push(v,N,R)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ou=`#ifdef USE_ALPHAHASH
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
#endif`,au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uu=`#ifdef USE_AOMAP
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
#endif`,du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fu=`#ifdef USE_BATCHING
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
#endif`,pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xu=`#ifdef USE_IRIDESCENCE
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
#endif`,vu=`#ifdef USE_BUMPMAP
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ru=`#define PI 3.141592653589793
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
} // validated`,Cu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iu=`vec3 transformedNormal = objectNormal;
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
#endif`,Pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,Vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qu=`#ifdef USE_GRADIENTMAP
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
}`,Yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ju=`uniform bool receiveShadow;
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
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nd=`PhysicalMaterial material;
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
#endif`,id=`struct PhysicalMaterial {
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
}`,sd=`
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
#endif`,rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ad=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pd=`#if defined( USE_POINTS_UV )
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
#endif`,md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,Rd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ld=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$d=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,of=`uniform sampler2D t2D;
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`#include <common>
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
}`,df=`#if DEPTH_PACKING == 3200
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
}`,ff=`#define DISTANCE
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
}`,pf=`#define DISTANCE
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`uniform float scale;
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
}`,xf=`uniform vec3 diffuse;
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
}`,vf=`#include <common>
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
}`,yf=`uniform vec3 diffuse;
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
}`,Mf=`#define LAMBERT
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
}`,Sf=`#define LAMBERT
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
}`,bf=`#define MATCAP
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
}`,Ef=`#define MATCAP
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
}`,wf=`#define NORMAL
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
}`,Tf=`#define NORMAL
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
}`,Af=`#define PHONG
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
}`,Rf=`#define PHONG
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
}`,Cf=`#define STANDARD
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
}`,If=`#define STANDARD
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
}`,Pf=`#define TOON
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
}`,Lf=`#define TOON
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
}`,Df=`uniform float size;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Ff=`uniform vec3 color;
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
}`,Of=`uniform float rotation;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:ru,alphahash_pars_fragment:ou,alphamap_fragment:au,alphamap_pars_fragment:cu,alphatest_fragment:lu,alphatest_pars_fragment:hu,aomap_fragment:uu,aomap_pars_fragment:du,batching_pars_vertex:fu,batching_vertex:pu,begin_vertex:mu,beginnormal_vertex:gu,bsdfs:_u,iridescence_fragment:xu,bumpmap_pars_fragment:vu,clipping_planes_fragment:yu,clipping_planes_pars_fragment:Mu,clipping_planes_pars_vertex:Su,clipping_planes_vertex:bu,color_fragment:Eu,color_pars_fragment:wu,color_pars_vertex:Tu,color_vertex:Au,common:Ru,cube_uv_reflection_fragment:Cu,defaultnormal_vertex:Iu,displacementmap_pars_vertex:Pu,displacementmap_vertex:Lu,emissivemap_fragment:Du,emissivemap_pars_fragment:Uu,colorspace_fragment:Nu,colorspace_pars_fragment:Fu,envmap_fragment:Ou,envmap_common_pars_fragment:Bu,envmap_pars_fragment:zu,envmap_pars_vertex:Vu,envmap_physical_pars_fragment:Ku,envmap_vertex:ku,fog_vertex:Hu,fog_pars_vertex:Gu,fog_fragment:Wu,fog_pars_fragment:Xu,gradientmap_pars_fragment:qu,lightmap_pars_fragment:Yu,lights_lambert_fragment:Zu,lights_lambert_pars_fragment:$u,lights_pars_begin:Ju,lights_toon_fragment:Qu,lights_toon_pars_fragment:ju,lights_phong_fragment:td,lights_phong_pars_fragment:ed,lights_physical_fragment:nd,lights_physical_pars_fragment:id,lights_fragment_begin:sd,lights_fragment_maps:rd,lights_fragment_end:od,logdepthbuf_fragment:ad,logdepthbuf_pars_fragment:cd,logdepthbuf_pars_vertex:ld,logdepthbuf_vertex:hd,map_fragment:ud,map_pars_fragment:dd,map_particle_fragment:fd,map_particle_pars_fragment:pd,metalnessmap_fragment:md,metalnessmap_pars_fragment:gd,morphinstance_vertex:_d,morphcolor_vertex:xd,morphnormal_vertex:vd,morphtarget_pars_vertex:yd,morphtarget_vertex:Md,normal_fragment_begin:Sd,normal_fragment_maps:bd,normal_pars_fragment:Ed,normal_pars_vertex:wd,normal_vertex:Td,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:Rd,clearcoat_normal_fragment_maps:Cd,clearcoat_pars_fragment:Id,iridescence_pars_fragment:Pd,opaque_fragment:Ld,packing:Dd,premultiplied_alpha_fragment:Ud,project_vertex:Nd,dithering_fragment:Fd,dithering_pars_fragment:Od,roughnessmap_fragment:Bd,roughnessmap_pars_fragment:zd,shadowmap_pars_fragment:Vd,shadowmap_pars_vertex:kd,shadowmap_vertex:Hd,shadowmask_pars_fragment:Gd,skinbase_vertex:Wd,skinning_pars_vertex:Xd,skinning_vertex:qd,skinnormal_vertex:Yd,specularmap_fragment:Zd,specularmap_pars_fragment:$d,tonemapping_fragment:Jd,tonemapping_pars_fragment:Kd,transmission_fragment:Qd,transmission_pars_fragment:jd,uv_pars_fragment:tf,uv_pars_vertex:ef,uv_vertex:nf,worldpos_vertex:sf,background_vert:rf,background_frag:of,backgroundCube_vert:af,backgroundCube_frag:cf,cube_vert:lf,cube_frag:hf,depth_vert:uf,depth_frag:df,distanceRGBA_vert:ff,distanceRGBA_frag:pf,equirect_vert:mf,equirect_frag:gf,linedashed_vert:_f,linedashed_frag:xf,meshbasic_vert:vf,meshbasic_frag:yf,meshlambert_vert:Mf,meshlambert_frag:Sf,meshmatcap_vert:bf,meshmatcap_frag:Ef,meshnormal_vert:wf,meshnormal_frag:Tf,meshphong_vert:Af,meshphong_frag:Rf,meshphysical_vert:Cf,meshphysical_frag:If,meshtoon_vert:Pf,meshtoon_frag:Lf,points_vert:Df,points_frag:Uf,shadow_vert:Nf,shadow_frag:Ff,sprite_vert:Of,sprite_frag:Bf},dt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},rn={basic:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ae([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ae([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ae([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ae([dt.points,dt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ae([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ae([dt.common,dt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ae([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ae([dt.sprite,dt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ae([dt.common,dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ae([dt.lights,dt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};rn.physical={uniforms:Ae([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Vs={r:0,b:0,g:0},Yn=new on,zf=new ce;function Vf(i,t,e,n,s,r,o){let a=new Gt(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function y(w){let S=!1,v=g(w);v===null?f(a,l):v&&v.isColor&&(f(v,1),S=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){let v=g(S);v&&(v.isCubeTexture||v.mapping===vr)?(h===void 0&&(h=new ge(new ss(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ui(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yn.copy(S.backgroundRotation),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zf.makeRotationFromEuler(Yn)),h.material.toneMapped=$t.getTransfer(v.colorSpace)!==ie,(d!==v||u!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ge(new Ni(2,2),new an({name:"BackgroundMaterial",uniforms:Ui(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=$t.getTransfer(v.colorSpace)!==ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,S){w.getRGB(Vs,Sl(i)),n.buffers.color.setClear(Vs.r,Vs.g,Vs.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),l=S,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(a,l)},render:y,addToRenderList:m}}function kf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,A,W,z,H){let J=!1,G=d(z,W,A);r!==G&&(r=G,c(r.object)),J=p(_,z,W,H),J&&g(_,z,W,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(_,A,W,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,A,W){let z=W.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let J=H[A.id];J===void 0&&(J={},H[A.id]=J);let G=J[z];return G===void 0&&(G=u(l()),J[z]=G),G}function u(_){let A=[],W=[],z=[];for(let H=0;H<e;H++)A[H]=0,W[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:W,attributeDivisors:z,object:_,attributes:{},index:null}}function p(_,A,W,z){let H=r.attributes,J=A.attributes,G=0,j=W.getAttributes();for(let V in j)if(j[V].location>=0){let ft=H[V],bt=J[V];if(bt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(bt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(bt=_.instanceColor)),ft===void 0||ft.attribute!==bt||bt&&ft.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(_,A,W,z){let H={},J=A.attributes,G=0,j=W.getAttributes();for(let V in j)if(j[V].location>=0){let ft=J[V];ft===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor));let bt={};bt.attribute=ft,ft&&ft.data&&(bt.data=ft.data),H[V]=bt,G++}r.attributes=H,r.attributesNum=G,r.index=z}function y(){let _=r.newAttributes;for(let A=0,W=_.length;A<W;A++)_[A]=0}function m(_){f(_,0)}function f(_,A){let W=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;W[_]=1,z[_]===0&&(i.enableVertexAttribArray(_),z[_]=1),H[_]!==A&&(i.vertexAttribDivisor(_,A),H[_]=A)}function w(){let _=r.newAttributes,A=r.enabledAttributes;for(let W=0,z=A.length;W<z;W++)A[W]!==_[W]&&(i.disableVertexAttribArray(W),A[W]=0)}function S(_,A,W,z,H,J,G){G===!0?i.vertexAttribIPointer(_,A,W,H,J):i.vertexAttribPointer(_,A,W,z,H,J)}function v(_,A,W,z){y();let H=z.attributes,J=W.getAttributes(),G=A.defaultAttributeValues;for(let j in J){let V=J[j];if(V.location>=0){let ct=H[j];if(ct===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),ct!==void 0){let ft=ct.normalized,bt=ct.itemSize,ot=t.get(ct);if(ot===void 0)continue;let Yt=ot.buffer,Y=ot.type,st=ot.bytesPerElement,wt=Y===i.INT||Y===i.UNSIGNED_INT||ct.gpuType===Ua;if(ct.isInterleavedBufferAttribute){let nt=ct.data,yt=nt.stride,Ut=ct.offset;if(nt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<V.locationSize;Nt++)f(V.location+Nt,nt.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Nt=0;Nt<V.locationSize;Nt++)m(V.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Nt=0;Nt<V.locationSize;Nt++)S(V.location+Nt,bt/V.locationSize,Y,ft,yt*st,(Ut+bt/V.locationSize*Nt)*st,wt)}else{if(ct.isInstancedBufferAttribute){for(let nt=0;nt<V.locationSize;nt++)f(V.location+nt,ct.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let nt=0;nt<V.locationSize;nt++)m(V.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let nt=0;nt<V.locationSize;nt++)S(V.location+nt,bt/V.locationSize,Y,ft,bt*st,bt/V.locationSize*nt*st,wt)}}else if(G!==void 0){let ft=G[j];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(V.location,ft);break;case 3:i.vertexAttrib3fv(V.location,ft);break;case 4:i.vertexAttrib4fv(V.location,ft);break;default:i.vertexAttrib1fv(V.location,ft)}}}}w()}function N(){U();for(let _ in n){let A=n[_];for(let W in A){let z=A[W];for(let H in z)h(z[H].object),delete z[H];delete A[W]}delete n[_]}}function R(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let W in A){let z=A[W];for(let H in z)h(z[H].object),delete z[H];delete A[W]}delete n[_.id]}function C(_){for(let A in n){let W=n[A];if(W[_.id]===void 0)continue;let z=W[_.id];for(let H in z)h(z[H].object),delete z[H];delete W[_.id]}}function U(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function Hf(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Gf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==en&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yn&&!U)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:N,maxSamples:R}}function Wf(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _n,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,S=w*4,v=f.clippingState||null;l.value=v,v=h(g,u,S,p);for(let N=0;N!==S;++N)v[N]=e[N];f.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let f=p+y*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==y;++S,v+=4)o.copy(d[S]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Xf(i){let t=new WeakMap;function e(o,a){return a===xo?o.mapping=Ci:a===vo&&(o.mapping=Ii),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xo||a===vo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new jo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cr=class extends or{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Si=4,Ac=[.125,.215,.35,.446,.526,.582],Qn=20,Qr=new cr,Rc=new Gt,jr=null,to=0,eo=0,no=!1,$n=(1+Math.sqrt(5))/2,Mi=1/$n,Cc=[new I(-$n,Mi,0),new I($n,Mi,0),new I(-Mi,0,$n),new I(Mi,0,$n),new I(0,$n,-Mi),new I(0,$n,Mi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Fi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jr=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jr,to,eo),this._renderer.xr.enabled=no,t.scissorTest=!1,ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ii?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jr=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:gs,format:en,colorSpace:Vi,depthBuffer:!1},s=Ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qf(r)),this._blurMaterial=Yf(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Qr)}_sceneToCubeUV(t,e,n,s){let a=new Re(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Rc),h.toneMapping=Bn,h.autoClear=!1;let p=new Di({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new ge(new ss,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(Rc),y=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):w===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let S=this._cubeSize;ks(s,w*S,f>2?S:0,S,S),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ci||t.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ks(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Qr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cc[(s-r-1)%Cc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ge(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qn-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Qn;m>Qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qn}`);let f=[],w=0;for(let C=0;C<Qn;++C){let U=C/y,E=Math.exp(-U*U/2);f.push(E),C===0?w+=E:C<m&&(w+=2*E)}for(let C=0;C<f.length;C++)f[C]=f[C]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;let v=this._sizeLods[s],N=3*v*(s>S-Si?s-S+Si:0),R=4*(this._cubeSize-v);ks(e,N,R,3*v,2*v),l.setRenderTarget(e),l.render(d,Qr)}};function qf(i){let t=[],e=[],n=[],s=i,r=i-Si+1+Ac.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Si?l=Ac[o-i+Si-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,y=3,m=2,f=1,w=new Float32Array(y*g*p),S=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let R=0;R<p;R++){let C=R%3*2/3-1,U=R>2?0:-1,E=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];w.set(E,y*g*R),S.set(u,m*g*R);let _=[R,R,R,R,R,R];v.set(_,f*g*R)}let N=new Ye;N.setAttribute("position",new Te(w,y)),N.setAttribute("uv",new Te(S,m)),N.setAttribute("faceIndex",new Te(v,f)),t.push(N),s>Si&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ic(i,t,e){let n=new Tn(i,t,e);return n.texture.mapping=vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ks(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Yf(i,t,e){let n=new Float32Array(Qn),s=new I(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Va(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Pc(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Va(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Lc(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Va(){return`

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
	`}function Zf(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===xo||l===vo,h=l===Ci||l===Ii;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Fi(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Fi(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $f(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jf(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let m=0,f=y.length;m<f;m++)t.remove(y[m])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let y=p[g];for(let m=0,f=y.length;m<f;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let w=p.array;y=p.version;for(let S=0,v=w.length;S<v;S+=3){let N=w[S+0],R=w[S+1],C=w[S+2];u.push(N,R,R,C,C,N)}}else if(g!==void 0){let w=g.array;y=g.version;for(let S=0,v=w.length/3-1;S<v;S+=3){let N=S+0,R=S+1,C=S+2;u.push(N,R,R,C,C,N)}}else return;let m=new(yl(u)?rr:sr)(u,1);m.version=y;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Kf(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,y,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*y[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Qf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jf(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,N=1;v>t.maxTextureSize&&(N=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*N*4*d),C=new nr(R,v,N,d);C.type=yn,C.needsUpdate=!0;let U=S*4;for(let _=0;_<d;_++){let A=m[_],W=f[_],z=w[_],H=v*N*4*_;for(let J=0;J<A.count;J++){let G=J*U;p===!0&&(s.fromBufferAttribute(A,J),R[H+G+0]=s.x,R[H+G+1]=s.y,R[H+G+2]=s.z,R[H+G+3]=0),g===!0&&(s.fromBufferAttribute(W,J),R[H+G+4]=s.x,R[H+G+5]=s.y,R[H+G+6]=s.z,R[H+G+7]=0),y===!0&&(s.fromBufferAttribute(z,J),R[H+G+8]=s.x,R[H+G+9]=s.y,R[H+G+10]=s.z,R[H+G+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new lt(v,N)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function tp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var lr=class extends Ue{constructor(t,e,n,s,r,o,a,l,c,h=wi){if(h!==wi&&h!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=jn),n===void 0&&h===Li&&(n=Pi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},El=new Ue,Dc=new lr(1,1),wl=new nr,Tl=new Ko,Al=new ar,Uc=[],Nc=[],Fc=new Float32Array(16),Oc=new Float32Array(9),Bc=new Float32Array(4);function Hi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uc[s];if(r===void 0&&(r=new Float32Array(s),Uc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mr(i,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ep(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),ve(e,n)}}function op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Oc.set(n),i.uniformMatrix3fv(this.addr,!1,Oc),ve(e,n)}}function ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Fc.set(n),i.uniformMatrix4fv(this.addr,!1,Fc),ve(e,n)}}function cp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function dp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function gp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dc.compareFunction=vl,r=Dc):r=El,e.setTexture2D(t||r,s)}function _p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tl,s)}function xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Al,s)}function vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wl,s)}function yp(i){switch(i){case 5126:return ep;case 35664:return np;case 35665:return ip;case 35666:return sp;case 35674:return rp;case 35675:return op;case 35676:return ap;case 5124:case 35670:return cp;case 35667:case 35671:return lp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return dp;case 36294:return fp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return _p;case 35680:case 36300:case 36308:case 36293:return xp;case 36289:case 36303:case 36311:case 36292:return vp}}function Mp(i,t){i.uniform1fv(this.addr,t)}function Sp(i,t){let e=Hi(t,this.size,2);i.uniform2fv(this.addr,e)}function bp(i,t){let e=Hi(t,this.size,3);i.uniform3fv(this.addr,e)}function Ep(i,t){let e=Hi(t,this.size,4);i.uniform4fv(this.addr,e)}function wp(i,t){let e=Hi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tp(i,t){let e=Hi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ap(i,t){let e=Hi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rp(i,t){i.uniform1iv(this.addr,t)}function Cp(i,t){i.uniform2iv(this.addr,t)}function Ip(i,t){i.uniform3iv(this.addr,t)}function Pp(i,t){i.uniform4iv(this.addr,t)}function Lp(i,t){i.uniform1uiv(this.addr,t)}function Dp(i,t){i.uniform2uiv(this.addr,t)}function Up(i,t){i.uniform3uiv(this.addr,t)}function Np(i,t){i.uniform4uiv(this.addr,t)}function Fp(i,t,e){let n=this.cache,s=t.length,r=Mr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||El,r[o])}function Op(i,t,e){let n=this.cache,s=t.length,r=Mr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tl,r[o])}function Bp(i,t,e){let n=this.cache,s=t.length,r=Mr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Al,r[o])}function zp(i,t,e){let n=this.cache,s=t.length,r=Mr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wl,r[o])}function Vp(i){switch(i){case 5126:return Mp;case 35664:return Sp;case 35665:return bp;case 35666:return Ep;case 35674:return wp;case 35675:return Tp;case 35676:return Ap;case 5124:case 35670:return Rp;case 35667:case 35671:return Cp;case 35668:case 35672:return Ip;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Dp;case 36295:return Up;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return zp}}var ta=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yp(e.type)}},ea=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vp(e.type)}},na=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},io=/(\w+)(\])?(\[|\.)?/g;function zc(i,t){i.seq.push(t),i.map[t.id]=t}function kp(i,t,e){let n=i.name,s=n.length;for(io.lastIndex=0;;){let r=io.exec(n),o=io.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zc(e,c===void 0?new ta(a,i,t):new ea(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new na(a),zc(e,d)),e=d}}}var Ai=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kp(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hp=37297,Gp=0;function Wp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kc=new kt;function Xp(i){$t._getMatrix(kc,$t.workingColorSpace,i);let t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wp(i.getShaderSource(t),o)}else return s}function qp(i,t){let e=Xp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yp(i,t){let e;switch(t){case xh:e="Linear";break;case vh:e="Reinhard";break;case yh:e="Cineon";break;case Mh:e="ACESFilmic";break;case bh:e="AgX";break;case Da:e="Neutral";break;case Sh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hs=new I;function Zp(){$t.getLuminanceCoefficients(Hs);let i=Hs.x.toFixed(4),t=Hs.y.toFixed(4),e=Hs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $p(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ki).join(`
`)}function Jp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ki(i){return i!==""}function Gc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(i){return i.replace(Qp,tm)}var jp=new Map;function tm(i,t){let e=Ht[t];if(e===void 0){let n=jp.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ia(e)}var em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xc(i){return i.replace(em,nm)}function nm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function im(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function sm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Ii:t="ENVMAP_TYPE_CUBE";break;case vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ii&&(t="ENVMAP_MODE_REFRACTION"),t}function om(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case gh:t="ENVMAP_BLENDING_MIX";break;case _h:t="ENVMAP_BLENDING_ADD";break}return t}function am(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=im(e),c=sm(e),h=rm(e),d=om(e),u=am(e),p=$p(e),g=Jp(r),y=s.createProgram(),m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ki).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ki).join(`
`),f.length>0&&(f+=`
`)):(m=[qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),f=[qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Bn?Yp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,qp("linearToOutputTexel",e.outputColorSpace),Zp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ki).join(`
`)),o=ia(o),o=Gc(o,e),o=Wc(o,e),a=ia(a),a=Gc(a,e),a=Wc(a,e),o=Xc(o),a=Xc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+m+o,v=w+f+a,N=Vc(s,s.VERTEX_SHADER,S),R=Vc(s,s.FRAGMENT_SHADER,v);s.attachShader(y,N),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(A){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(y).trim(),z=s.getShaderInfoLog(N).trim(),H=s.getShaderInfoLog(R).trim(),J=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,N,R);else{let j=Hc(s,N,"vertex"),V=Hc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+j+`
`+V)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||H==="")&&(G=!1);G&&(A.diagnostics={runnable:J,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:H,prefix:f}})}s.deleteShader(N),s.deleteShader(R),U=new Ai(s,y),E=Kp(s,y)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,Hp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gp++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=R,this}var lm=0,sa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ra(t),e.set(t,n)),n}},ra=class{constructor(t){this.id=lm++,this.code=t,this.usedTimes=0}};function hm(i,t,e,n,s,r,o){let a=new is,l=new sa,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,_,A,W,z){let H=W.fog,J=z.geometry,G=E.isMeshStandardMaterial?W.environment:null,j=(E.isMeshStandardMaterial?e:t).get(E.envMap||G),V=j&&j.mapping===vr?j.image.height:null,ct=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let ft=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,bt=ft!==void 0?ft.length:0,ot=0;J.morphAttributes.position!==void 0&&(ot=1),J.morphAttributes.normal!==void 0&&(ot=2),J.morphAttributes.color!==void 0&&(ot=3);let Yt,Y,st,wt;if(ct){let Jt=rn[ct];Yt=Jt.vertexShader,Y=Jt.fragmentShader}else Yt=E.vertexShader,Y=E.fragmentShader,l.update(E),st=l.getVertexShaderID(E),wt=l.getFragmentShaderID(E);let nt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ut=z.isInstancedMesh===!0,Nt=z.isBatchedMesh===!0,Xt=!!E.map,Z=!!E.matcap,it=!!j,T=!!E.aoMap,At=!!E.lightMap,Q=!!E.bumpMap,xt=!!E.normalMap,at=!!E.displacementMap,It=!!E.emissiveMap,vt=!!E.metalnessMap,b=!!E.roughnessMap,x=E.anisotropy>0,O=E.clearcoat>0,q=E.dispersion>0,K=E.iridescence>0,X=E.sheen>0,Tt=E.transmission>0,ht=x&&!!E.anisotropyMap,pt=O&&!!E.clearcoatMap,Wt=O&&!!E.clearcoatNormalMap,tt=O&&!!E.clearcoatRoughnessMap,Et=K&&!!E.iridescenceMap,Ft=K&&!!E.iridescenceThicknessMap,Dt=X&&!!E.sheenColorMap,Mt=X&&!!E.sheenRoughnessMap,qt=!!E.specularMap,Bt=!!E.specularColorMap,Qt=!!E.specularIntensityMap,P=Tt&&!!E.transmissionMap,mt=Tt&&!!E.thicknessMap,k=!!E.gradientMap,$=!!E.alphaMap,gt=E.alphaTest>0,ut=!!E.alphaHash,Vt=!!E.extensions,re=Bn;E.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(re=i.toneMapping);let _e={shaderID:ct,shaderType:E.type,shaderName:E.name,vertexShader:Yt,fragmentShader:Y,defines:E.defines,customVertexShaderID:st,customFragmentShaderID:wt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&z._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&z.instanceColor!==null,instancingMorph:Ut&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Vi,alphaToCoverage:!!E.alphaToCoverage,map:Xt,matcap:Z,envMap:it,envMapMode:it&&j.mapping,envMapCubeUVHeight:V,aoMap:T,lightMap:At,bumpMap:Q,normalMap:xt,displacementMap:u&&at,emissiveMap:It,normalMapObjectSpace:xt&&E.normalMapType===Ah,normalMapTangentSpace:xt&&E.normalMapType===xl,metalnessMap:vt,roughnessMap:b,anisotropy:x,anisotropyMap:ht,clearcoat:O,clearcoatMap:pt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:tt,dispersion:q,iridescence:K,iridescenceMap:Et,iridescenceThicknessMap:Ft,sheen:X,sheenColorMap:Dt,sheenRoughnessMap:Mt,specularMap:qt,specularColorMap:Bt,specularIntensityMap:Qt,transmission:Tt,transmissionMap:P,thicknessMap:mt,gradientMap:k,opaque:E.transparent===!1&&E.blending===Ei&&E.alphaToCoverage===!1,alphaMap:$,alphaTest:gt,alphaHash:ut,combine:E.combine,mapUv:Xt&&y(E.map.channel),aoMapUv:T&&y(E.aoMap.channel),lightMapUv:At&&y(E.lightMap.channel),bumpMapUv:Q&&y(E.bumpMap.channel),normalMapUv:xt&&y(E.normalMap.channel),displacementMapUv:at&&y(E.displacementMap.channel),emissiveMapUv:It&&y(E.emissiveMap.channel),metalnessMapUv:vt&&y(E.metalnessMap.channel),roughnessMapUv:b&&y(E.roughnessMap.channel),anisotropyMapUv:ht&&y(E.anisotropyMap.channel),clearcoatMapUv:pt&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&y(E.sheenRoughnessMap.channel),specularMapUv:qt&&y(E.specularMap.channel),specularColorMapUv:Bt&&y(E.specularColorMap.channel),specularIntensityMapUv:Qt&&y(E.specularIntensityMap.channel),transmissionMapUv:P&&y(E.transmissionMap.channel),thicknessMapUv:mt&&y(E.thicknessMap.channel),alphaMapUv:$&&y(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(xt||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!J.attributes.uv&&(Xt||$),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:yt,skinning:z.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:ot,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Xt&&E.map.isVideoTexture===!0&&$t.getTransfer(E.map.colorSpace)===ie,decodeVideoTextureEmissive:It&&E.emissiveMap.isVideoTexture===!0&&$t.getTransfer(E.emissiveMap.colorSpace)===ie,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Xe,flipSided:E.side===De,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Vt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&E.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function f(E){let _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(let A in E.defines)_.push(A),_.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(w(_,E),S(_,E),_.push(i.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function w(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function S(E,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let _=g[E.type],A;if(_){let W=rn[_];A=jh.clone(W.uniforms)}else A=E.uniforms;return A}function N(E,_){let A;for(let W=0,z=h.length;W<z;W++){let H=h[W];if(H.cacheKey===_){A=H,++A.usedTimes;break}}return A===void 0&&(A=new cm(i,_,E,r),h.push(A)),A}function R(E){if(--E.usedTimes===0){let _=h.indexOf(E);h[_]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:N,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:U}}function um(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,p,g,y,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=y,f.group=m),t++,f}function a(d,u,p,g,y,m){let f=o(d,u,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(d,u,p,g,y,m){let f=o(d,u,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||dm),n.length>1&&n.sort(u||Yc),s.length>1&&s.sort(u||Yc)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function fm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zc,i.set(n,[o])):s>=r.length?(o=new Zc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function pm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function mm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gm=0;function _m(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xm(i){let t=new pm,e=mm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new ce,o=new ce;function a(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,w=0,S=0,v=0,N=0,R=0,C=0;c.sort(_m);for(let E=0,_=c.length;E<_;E++){let A=c[E],W=A.color,z=A.intensity,H=A.distance,J=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=W.r*z,d+=W.g*z,u+=W.b*z;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],z);C++}else if(A.isDirectionalLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let j=A.shadow,V=e.get(A);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=G,p++}else if(A.isSpotLight){let G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(W).multiplyScalar(z),G.distance=H,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[y]=G;let j=A.shadow;if(A.map&&(n.spotLightMap[N]=A.map,N++,j.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[y]=j.matrix,A.castShadow){let V=e.get(A);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=J,v++}y++}else if(A.isRectAreaLight){let G=t.get(A);G.color.copy(W).multiplyScalar(z),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=G,m++}else if(A.isPointLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let j=A.shadow,V=e.get(A);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=G,g++}else if(A.isHemisphereLight){let G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(z),G.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==w||U.numPointShadows!==S||U.numSpotShadows!==v||U.numSpotMaps!==N||U.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+N-R,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,U.directionalLength=p,U.pointLength=g,U.spotLength=y,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=w,U.numPointShadows=S,U.numSpotShadows=v,U.numSpotMaps=N,U.numLightProbes=C,n.version=gm++)}function l(c,h){let d=0,u=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let S=c[f];if(S.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(S.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function $c(i){let t=new xm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function vm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $c(i),t.set(s,[a])):r>=o.length?(a=new $c(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var oa=class extends ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},aa=class extends ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mm=`uniform sampler2D shadow_pass;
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
}`;function Sm(i,t,e){let n=new rs,s=new lt,r=new lt,o=new de,a=new oa({depthPacking:Th}),l=new aa,c={},h=e.maxTextureSize,d={[Vn]:De,[De]:Vn,[Xe]:Xe},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:ym,fragmentShader:Mm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let f=this.type;this.render=function(R,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),W=i.state;W.setBlending(On),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=f!==gn&&this.type===gn,H=f===gn&&this.type!==gn;for(let J=0,G=R.length;J<G;J++){let j=R[J],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ct=V.getFrameExtents();if(s.multiply(ct),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,V.mapSize.y=r.y)),V.map===null||z===!0||H===!0){let bt=this.type!==gn?{minFilter:Ve,magFilter:Ve}:{};V.map!==null&&V.map.dispose(),V.map=new Tn(s.x,s.y,bt),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ft=V.getViewportCount();for(let bt=0;bt<ft;bt++){let ot=V.getViewport(bt);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),W.viewport(o),V.updateMatrices(j,bt),n=V.getFrustum(),v(C,U,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===gn&&w(V,U),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,_,A)};function w(R,C){let U=t.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Tn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,U,u,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,U,p,y,null)}function S(R,C,U,E){let _=null,A=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)_=A;else if(_=U.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=_.uuid,z=C.uuid,H=c[W];H===void 0&&(H={},c[W]=H);let J=H[z];J===void 0&&(J=_.clone(),H[z]=J,C.addEventListener("dispose",N)),_=J}if(_.visible=C.visible,_.wireframe=C.wireframe,E===gn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:d[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=i.properties.get(_);W.light=U}return _}function v(R,C,U,E,_){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===gn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let z=t.update(R),H=R.material;if(Array.isArray(H)){let J=z.groups;for(let G=0,j=J.length;G<j;G++){let V=J[G],ct=H[V.materialIndex];if(ct&&ct.visible){let ft=S(R,ct,E,_);R.onBeforeShadow(i,R,C,U,z,ft,V),i.renderBufferDirect(U,null,z,ft,R,V),R.onAfterShadow(i,R,C,U,z,ft,V)}}}else if(H.visible){let J=S(R,H,E,_);R.onBeforeShadow(i,R,C,U,z,J,null),i.renderBufferDirect(U,null,z,J,R,null),R.onAfterShadow(i,R,C,U,z,J,null)}}let W=R.children;for(let z=0,H=W.length;z<H;z++)v(W[z],C,U,E,_)}function N(R){R.target.removeEventListener("dispose",N);for(let U in c){let E=c[U],_=R.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}var bm={[ho]:uo,[fo]:go,[po]:_o,[Ri]:mo,[uo]:ho,[go]:fo,[_o]:po,[mo]:Ri};function Em(i,t){function e(){let P=!1,mt=new de,k=null,$=new de(0,0,0,0);return{setMask:function(gt){k!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),k=gt)},setLocked:function(gt){P=gt},setClear:function(gt,ut,Vt,re,_e){_e===!0&&(gt*=re,ut*=re,Vt*=re),mt.set(gt,ut,Vt,re),$.equals(mt)===!1&&(i.clearColor(gt,ut,Vt,re),$.copy(mt))},reset:function(){P=!1,k=null,$.set(-1,0,0,0)}}}function n(){let P=!1,mt=!1,k=null,$=null,gt=null;return{setReversed:function(ut){if(mt!==ut){let Vt=t.get("EXT_clip_control");mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let re=gt;gt=null,this.setClear(re)}mt=ut},getReversed:function(){return mt},setTest:function(ut){ut?nt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(ut){k!==ut&&!P&&(i.depthMask(ut),k=ut)},setFunc:function(ut){if(mt&&(ut=bm[ut]),$!==ut){switch(ut){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ut}},setLocked:function(ut){P=ut},setClear:function(ut){gt!==ut&&(mt&&(ut=1-ut),i.clearDepth(ut),gt=ut)},reset:function(){P=!1,k=null,$=null,gt=null,mt=!1}}}function s(){let P=!1,mt=null,k=null,$=null,gt=null,ut=null,Vt=null,re=null,_e=null;return{setTest:function(Jt){P||(Jt?nt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Jt){mt!==Jt&&!P&&(i.stencilMask(Jt),mt=Jt)},setFunc:function(Jt,Ie,et){(k!==Jt||$!==Ie||gt!==et)&&(i.stencilFunc(Jt,Ie,et),k=Jt,$=Ie,gt=et)},setOp:function(Jt,Ie,et){(ut!==Jt||Vt!==Ie||re!==et)&&(i.stencilOp(Jt,Ie,et),ut=Jt,Vt=Ie,re=et)},setLocked:function(Jt){P=Jt},setClear:function(Jt){_e!==Jt&&(i.clearStencil(Jt),_e=Jt)},reset:function(){P=!1,mt=null,k=null,$=null,gt=null,ut=null,Vt=null,re=null,_e=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,f=null,w=null,S=null,v=null,N=null,R=null,C=new Gt(0,0,0),U=0,E=!1,_=null,A=null,W=null,z=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=j>=2);let ct=null,ft={},bt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),Yt=new de().fromArray(bt),Y=new de().fromArray(ot);function st(P,mt,k,$){let gt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(P,ut),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<k;Vt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(mt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return ut}let wt={};wt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Ri),Q(!1),xt(Ka),nt(i.CULL_FACE),T(On);function nt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function yt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ut(P,mt){return d[P]!==mt?(i.bindFramebuffer(P,mt),d[P]=mt,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Nt(P,mt){let k=p,$=!1;if(P){k=u.get(mt),k===void 0&&(k=[],u.set(mt,k));let gt=P.textures;if(k.length!==gt.length||k[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Vt=gt.length;ut<Vt;ut++)k[ut]=i.COLOR_ATTACHMENT0+ut;k.length=gt.length,$=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,$=!0);$&&i.drawBuffers(k)}function Xt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Z={[Jn]:i.FUNC_ADD,[jl]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};Z[eh]=i.MIN,Z[nh]=i.MAX;let it={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[lh]:i.DST_COLOR,[ah]:i.DST_ALPHA,[oh]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[ch]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function T(P,mt,k,$,gt,ut,Vt,re,_e,Jt){if(P===On){y===!0&&(yt(i.BLEND),y=!1);return}if(y===!1&&(nt(i.BLEND),y=!0),P!==Ql){if(P!==m||Jt!==E){if((f!==Jn||v!==Jn)&&(i.blendEquation(i.FUNC_ADD),f=Jn,v=Jn),Jt)switch(P){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qa:i.blendFunc(i.ONE,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,S=null,N=null,R=null,C.set(0,0,0),U=0,m=P,E=Jt}return}gt=gt||mt,ut=ut||k,Vt=Vt||$,(mt!==f||gt!==v)&&(i.blendEquationSeparate(Z[mt],Z[gt]),f=mt,v=gt),(k!==w||$!==S||ut!==N||Vt!==R)&&(i.blendFuncSeparate(it[k],it[$],it[ut],it[Vt]),w=k,S=$,N=ut,R=Vt),(re.equals(C)===!1||_e!==U)&&(i.blendColor(re.r,re.g,re.b,_e),C.copy(re),U=_e),m=P,E=!1}function At(P,mt){P.side===Xe?yt(i.CULL_FACE):nt(i.CULL_FACE);let k=P.side===De;mt&&(k=!k),Q(k),P.blending===Ei&&P.transparent===!1?T(On):T(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let $=P.stencilWrite;a.setTest($),$&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),It(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(P){_!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),_=P)}function xt(P){P!==$l?(nt(i.CULL_FACE),P!==A&&(P===Ka?i.cullFace(i.BACK):P===Jl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),A=P}function at(P){P!==W&&(G&&i.lineWidth(P),W=P)}function It(P,mt,k){P?(nt(i.POLYGON_OFFSET_FILL),(z!==mt||H!==k)&&(i.polygonOffset(mt,k),z=mt,H=k)):yt(i.POLYGON_OFFSET_FILL)}function vt(P){P?nt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function b(P){P===void 0&&(P=i.TEXTURE0+J-1),ct!==P&&(i.activeTexture(P),ct=P)}function x(P,mt,k){k===void 0&&(ct===null?k=i.TEXTURE0+J-1:k=ct);let $=ft[k];$===void 0&&($={type:void 0,texture:void 0},ft[k]=$),($.type!==P||$.texture!==mt)&&(ct!==k&&(i.activeTexture(k),ct=k),i.bindTexture(P,mt||wt[P]),$.type=P,$.texture=mt)}function O(){let P=ft[ct];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Dt(P){Yt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Yt.copy(P))}function Mt(P){Y.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function qt(P,mt){let k=c.get(mt);k===void 0&&(k=new WeakMap,c.set(mt,k));let $=k.get(P);$===void 0&&($=i.getUniformBlockIndex(mt,P.name),k.set(P,$))}function Bt(P,mt){let $=c.get(mt).get(P);l.get(mt)!==$&&(i.uniformBlockBinding(mt,$,P.__bindingPointIndex),l.set(mt,$))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,ft={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,f=null,w=null,S=null,v=null,N=null,R=null,C=new Gt(0,0,0),U=0,E=!1,_=null,A=null,W=null,z=null,H=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:yt,bindFramebuffer:Ut,drawBuffers:Nt,useProgram:Xt,setBlending:T,setMaterial:At,setFlipSided:Q,setCullFace:xt,setLineWidth:at,setPolygonOffset:It,setScissorTest:vt,activeTexture:b,bindTexture:x,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:K,texImage2D:Et,texImage3D:Ft,updateUBOMapping:qt,uniformBlockBinding:Bt,texStorage2D:Wt,texStorage3D:tt,texSubImage2D:X,texSubImage3D:Tt,compressedTexSubImage2D:ht,compressedTexSubImage3D:pt,scissor:Dt,viewport:Mt,reset:Qt}}function Jc(i,t,e,n){let s=wm(n);switch(e){case ul:return i*t;case fl:return i*t;case pl:return i*t*2;case ml:return i*t/s.components*s.byteLength;case Oa:return i*t/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case Ba:return i*t*2/s.components*s.byteLength;case dl:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case za:return i*t*4/s.components*s.byteLength;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $s:case Js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:case Eo:return Math.max(i,16)*Math.max(t,8)/4;case Mo:case bo:return Math.max(i,8)*Math.max(t,8)/2;case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ks:case Ho:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wm(i){switch(i){case wn:case cl:return{byteLength:1,components:1};case es:case ll:case gs:return{byteLength:2,components:1};case Na:case Fa:return{byteLength:2,components:4};case jn:case Ua:case yn:return{byteLength:4,components:1};case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Tm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return p?new OffscreenCanvas(b,x):tr("canvas")}function y(b,x,O){let q=1,K=vt(b);if((K.width>O||K.height>O)&&(q=O/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let X=Math.floor(q*K.width),Tt=Math.floor(q*K.height);d===void 0&&(d=g(X,Tt));let ht=x?g(X,Tt):d;return ht.width=X,ht.height=Tt,ht.getContext("2d").drawImage(b,0,0,X,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+Tt+")."),ht}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,x,O,q,K=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=x;if(x===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),x===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),x===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),x===i.RGBA){let Tt=K?yr:$t.getTransfer(q);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=Tt===ie?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(b,x){let O;return b?x===null||x===jn||x===Pi?O=i.DEPTH24_STENCIL8:x===yn?O=i.DEPTH32F_STENCIL8:x===es&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===jn||x===Pi?O=i.DEPTH_COMPONENT24:x===yn?O=i.DEPTH_COMPONENT32F:x===es&&(O=i.DEPTH_COMPONENT16),O}function N(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ve&&b.minFilter!==qe?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function R(b){let x=b.target;x.removeEventListener("dispose",R),U(x),x.isVideoTexture&&h.delete(x)}function C(b){let x=b.target;x.removeEventListener("dispose",C),_(x)}function U(b){let x=n.get(b);if(x.__webglInit===void 0)return;let O=b.source,q=u.get(O);if(q){let K=q[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(b),Object.keys(q).length===0&&u.delete(O)}n.remove(b)}function E(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let O=b.source,q=u.get(O);delete q[x.__cacheKey],o.memory.textures--}function _(b){let x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let K=0;K<x.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[q][K]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=b.textures;for(let q=0,K=O.length;q<K;q++){let X=n.get(O[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(O[q])}n.remove(b)}let A=0;function W(){A=0}function z(){let b=A;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),A+=1,b}function H(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function J(b,x){let O=n.get(b);if(b.isVideoTexture&&at(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){let q=b.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,b,x);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function G(b,x){let O=n.get(b);if(b.version>0&&O.__version!==b.version){Y(O,b,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function j(b,x){let O=n.get(b);if(b.version>0&&O.__version!==b.version){Y(O,b,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function V(b,x){let O=n.get(b);if(b.version>0&&O.__version!==b.version){st(O,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let ct={[En]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},ft={[Ve]:i.NEAREST,[Eh]:i.NEAREST_MIPMAP_NEAREST,[Ss]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Rr]:i.LINEAR_MIPMAP_NEAREST,[vn]:i.LINEAR_MIPMAP_LINEAR},bt={[Rh]:i.NEVER,[Uh]:i.ALWAYS,[Ch]:i.LESS,[vl]:i.LEQUAL,[Ih]:i.EQUAL,[Dh]:i.GEQUAL,[Ph]:i.GREATER,[Lh]:i.NOTEQUAL};function ot(b,x){if(x.type===yn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===qe||x.magFilter===Rr||x.magFilter===Ss||x.magFilter===vn||x.minFilter===qe||x.minFilter===Rr||x.minFilter===Ss||x.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ct[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ct[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ct[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ft[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ft[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ve||x.minFilter!==Ss&&x.minFilter!==vn||x.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Yt(b,x){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",R));let q=x.source,K=u.get(q);K===void 0&&(K={},u.set(q,K));let X=H(x);if(X!==b.__cacheKey){K[X]===void 0&&(K[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[X].usedTimes++;let Tt=K[b.__cacheKey];Tt!==void 0&&(K[b.__cacheKey].usedTimes--,Tt.usedTimes===0&&E(x)),b.__cacheKey=X,b.__webglTexture=K[X].texture}return O}function Y(b,x,O){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);let K=Yt(b,x),X=x.source;e.bindTexture(q,b.__webglTexture,i.TEXTURE0+O);let Tt=n.get(X);if(X.version!==Tt.__version||K===!0){e.activeTexture(i.TEXTURE0+O);let ht=$t.getPrimaries($t.workingColorSpace),pt=x.colorSpace===Fn?null:$t.getPrimaries(x.colorSpace),Wt=x.colorSpace===Fn||ht===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let tt=y(x.image,!1,s.maxTextureSize);tt=It(x,tt);let Et=r.convert(x.format,x.colorSpace),Ft=r.convert(x.type),Dt=S(x.internalFormat,Et,Ft,x.colorSpace,x.isVideoTexture);ot(q,x);let Mt,qt=x.mipmaps,Bt=x.isVideoTexture!==!0,Qt=Tt.__version===void 0||K===!0,P=X.dataReady,mt=N(x,tt);if(x.isDepthTexture)Dt=v(x.format===Li,x.type),Qt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Dt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,tt.width,tt.height,0,Et,Ft,null));else if(x.isDataTexture)if(qt.length>0){Bt&&Qt&&e.texStorage2D(i.TEXTURE_2D,mt,Dt,qt[0].width,qt[0].height);for(let k=0,$=qt.length;k<$;k++)Mt=qt[k],Bt?P&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Mt.width,Mt.height,Et,Ft,Mt.data):e.texImage2D(i.TEXTURE_2D,k,Dt,Mt.width,Mt.height,0,Et,Ft,Mt.data);x.generateMipmaps=!1}else Bt?(Qt&&e.texStorage2D(i.TEXTURE_2D,mt,Dt,tt.width,tt.height),P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,Et,Ft,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,tt.width,tt.height,0,Et,Ft,tt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Bt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Dt,qt[0].width,qt[0].height,tt.depth);for(let k=0,$=qt.length;k<$;k++)if(Mt=qt[k],x.format!==en)if(Et!==null)if(Bt){if(P)if(x.layerUpdates.size>0){let gt=Jc(Mt.width,Mt.height,x.format,x.type);for(let ut of x.layerUpdates){let Vt=Mt.data.subarray(ut*gt/Mt.data.BYTES_PER_ELEMENT,(ut+1)*gt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,ut,Mt.width,Mt.height,1,Et,Vt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,Mt.width,Mt.height,tt.depth,Et,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,Dt,Mt.width,Mt.height,tt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,Mt.width,Mt.height,tt.depth,Et,Ft,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,Dt,Mt.width,Mt.height,tt.depth,0,Et,Ft,Mt.data)}else{Bt&&Qt&&e.texStorage2D(i.TEXTURE_2D,mt,Dt,qt[0].width,qt[0].height);for(let k=0,$=qt.length;k<$;k++)Mt=qt[k],x.format!==en?Et!==null?Bt?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,Mt.width,Mt.height,Et,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,k,Dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?P&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Mt.width,Mt.height,Et,Ft,Mt.data):e.texImage2D(i.TEXTURE_2D,k,Dt,Mt.width,Mt.height,0,Et,Ft,Mt.data)}else if(x.isDataArrayTexture)if(Bt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Dt,tt.width,tt.height,tt.depth),P)if(x.layerUpdates.size>0){let k=Jc(tt.width,tt.height,x.format,x.type);for(let $ of x.layerUpdates){let gt=tt.data.subarray($*k/tt.data.BYTES_PER_ELEMENT,($+1)*k/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,Et,Ft,gt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Et,Ft,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,tt.width,tt.height,tt.depth,0,Et,Ft,tt.data);else if(x.isData3DTexture)Bt?(Qt&&e.texStorage3D(i.TEXTURE_3D,mt,Dt,tt.width,tt.height,tt.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Et,Ft,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,tt.width,tt.height,tt.depth,0,Et,Ft,tt.data);else if(x.isFramebufferTexture){if(Qt)if(Bt)e.texStorage2D(i.TEXTURE_2D,mt,Dt,tt.width,tt.height);else{let k=tt.width,$=tt.height;for(let gt=0;gt<mt;gt++)e.texImage2D(i.TEXTURE_2D,gt,Dt,k,$,0,Et,Ft,null),k>>=1,$>>=1}}else if(qt.length>0){if(Bt&&Qt){let k=vt(qt[0]);e.texStorage2D(i.TEXTURE_2D,mt,Dt,k.width,k.height)}for(let k=0,$=qt.length;k<$;k++)Mt=qt[k],Bt?P&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,Et,Ft,Mt):e.texImage2D(i.TEXTURE_2D,k,Dt,Et,Ft,Mt);x.generateMipmaps=!1}else if(Bt){if(Qt){let k=vt(tt);e.texStorage2D(i.TEXTURE_2D,mt,Dt,k.width,k.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ft,tt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Et,Ft,tt);m(x)&&f(q),Tt.__version=X.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function st(b,x,O){if(x.image.length!==6)return;let q=Yt(b,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);let X=n.get(K);if(K.version!==X.__version||q===!0){e.activeTexture(i.TEXTURE0+O);let Tt=$t.getPrimaries($t.workingColorSpace),ht=x.colorSpace===Fn?null:$t.getPrimaries(x.colorSpace),pt=x.colorSpace===Fn||Tt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Wt=x.isCompressedTexture||x.image[0].isCompressedTexture,tt=x.image[0]&&x.image[0].isDataTexture,Et=[];for(let $=0;$<6;$++)!Wt&&!tt?Et[$]=y(x.image[$],!0,s.maxCubemapSize):Et[$]=tt?x.image[$].image:x.image[$],Et[$]=It(x,Et[$]);let Ft=Et[0],Dt=r.convert(x.format,x.colorSpace),Mt=r.convert(x.type),qt=S(x.internalFormat,Dt,Mt,x.colorSpace),Bt=x.isVideoTexture!==!0,Qt=X.__version===void 0||q===!0,P=K.dataReady,mt=N(x,Ft);ot(i.TEXTURE_CUBE_MAP,x);let k;if(Wt){Bt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,qt,Ft.width,Ft.height);for(let $=0;$<6;$++){k=Et[$].mipmaps;for(let gt=0;gt<k.length;gt++){let ut=k[gt];x.format!==en?Dt!==null?Bt?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,gt,0,0,ut.width,ut.height,Dt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,gt,qt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,gt,0,0,ut.width,ut.height,Dt,Mt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,gt,qt,ut.width,ut.height,0,Dt,Mt,ut.data)}}}else{if(k=x.mipmaps,Bt&&Qt){k.length>0&&mt++;let $=vt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,qt,$.width,$.height)}for(let $=0;$<6;$++)if(tt){Bt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Et[$].width,Et[$].height,Dt,Mt,Et[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qt,Et[$].width,Et[$].height,0,Dt,Mt,Et[$].data);for(let gt=0;gt<k.length;gt++){let Vt=k[gt].image[$].image;Bt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,gt+1,0,0,Vt.width,Vt.height,Dt,Mt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,gt+1,qt,Vt.width,Vt.height,0,Dt,Mt,Vt.data)}}else{Bt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Dt,Mt,Et[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qt,Dt,Mt,Et[$]);for(let gt=0;gt<k.length;gt++){let ut=k[gt];Bt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,gt+1,0,0,Dt,Mt,ut.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,gt+1,qt,Dt,Mt,ut.image[$])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),X.__version=K.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function wt(b,x,O,q,K,X){let Tt=r.convert(O.format,O.colorSpace),ht=r.convert(O.type),pt=S(O.internalFormat,Tt,ht,O.colorSpace),Wt=n.get(x),tt=n.get(O);if(tt.__renderTarget=x,!Wt.__hasExternalTextures){let Et=Math.max(1,x.width>>X),Ft=Math.max(1,x.height>>X);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,X,pt,Et,Ft,x.depth,0,Tt,ht,null):e.texImage2D(K,X,pt,Et,Ft,0,Tt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,tt.__webglTexture,0,Q(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,tt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(b,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let q=x.depthTexture,K=q&&q.isDepthTexture?q.type:null,X=v(x.stencilBuffer,K),Tt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Q(x);xt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,X,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,b)}else{let q=x.textures;for(let K=0;K<q.length;K++){let X=q[K],Tt=r.convert(X.format,X.colorSpace),ht=r.convert(X.type),pt=S(X.internalFormat,Tt,ht,X.colorSpace),Wt=Q(x);O&&xt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,pt,x.width,x.height):xt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let K=q.__webglTexture,X=Q(x);if(x.depthTexture.format===wi)xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===Li)xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ut(b){let x=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let q=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=q}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");yt(x.__webglFramebuffer,b)}else if(O){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),nt(x.__webglDepthbuffer[q],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),nt(x.__webglDepthbuffer,b,!1);else{let q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(b,x,O){let q=n.get(b);x!==void 0&&wt(q.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ut(b)}function Xt(b){let x=b.texture,O=n.get(b),q=n.get(x);b.addEventListener("dispose",C);let K=b.textures,X=b.isWebGLCubeRenderTarget===!0,Tt=K.length>1;if(Tt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,o.memory.textures++),X){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let pt=0;pt<x.mipmaps.length;pt++)O.__webglFramebuffer[ht][pt]=i.createFramebuffer()}else O.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<x.mipmaps.length;ht++)O.__webglFramebuffer[ht]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ht=0,pt=K.length;ht<pt;ht++){let Wt=n.get(K[ht]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&xt(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<K.length;ht++){let pt=K[ht];O.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);let Wt=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),Et=S(pt.internalFormat,Wt,tt,pt.colorSpace,b.isXRRenderTarget===!0),Ft=Q(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Et,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ot(i.TEXTURE_CUBE_MAP,x);for(let ht=0;ht<6;ht++)if(x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)wt(O.__webglFramebuffer[ht][pt],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,pt);else wt(O.__webglFramebuffer[ht],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ht=0,pt=K.length;ht<pt;ht++){let Wt=K[ht],tt=n.get(Wt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),ot(i.TEXTURE_2D,Wt),wt(O.__webglFramebuffer,b,Wt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(Wt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ht=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,q.__webglTexture),ot(ht,x),x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)wt(O.__webglFramebuffer[pt],b,x,i.COLOR_ATTACHMENT0,ht,pt);else wt(O.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,ht,0);m(x)&&f(ht),e.unbindTexture()}b.depthBuffer&&Ut(b)}function Z(b){let x=b.textures;for(let O=0,q=x.length;O<q;O++){let K=x[O];if(m(K)){let X=w(b),Tt=n.get(K).__webglTexture;e.bindTexture(X,Tt),f(X),e.unbindTexture()}}}let it=[],T=[];function At(b){if(b.samples>0){if(xt(b)===!1){let x=b.textures,O=b.width,q=b.height,K=i.COLOR_BUFFER_BIT,X=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(b),ht=x.length>1;if(ht)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[pt]);let Wt=n.get(x[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,K,i.NEAREST),l===!0&&(it.length=0,T.length=0,it.push(i.COLOR_ATTACHMENT0+pt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(it.push(X),T.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[pt]);let Wt=n.get(x[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Q(b){return Math.min(s.maxSamples,b.samples)}function xt(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function at(b){let x=o.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function It(b,x){let O=b.colorSpace,q=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Vi&&O!==Fn&&($t.getTransfer(O)===ie?(q!==en||K!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function vt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Nt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=xt}function Am(i,t){function e(n,s=Fn){let r,o=$t.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.BYTE;if(n===ll)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===gs)return i.HALF_FLOAT;if(n===ul)return i.ALPHA;if(n===dl)return i.RGB;if(n===en)return i.RGBA;if(n===fl)return i.LUMINANCE;if(n===pl)return i.LUMINANCE_ALPHA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===Oa)return i.RED_INTEGER;if(n===gl)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===za)return i.RGBA_INTEGER;if(n===Ys||n===Zs||n===$s||n===Js)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===So||n===bo||n===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===To)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===Vo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ks||n===Ho||n===Go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ks)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ks)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ca=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Sn=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Im=`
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

}`,la=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ue,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:Cm,fragmentShader:Im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ha=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,y=new la,m=e.getContextAttributes(),f=null,w=null,S=[],v=[],N=new lt,R=null,C=new Re;C.viewport=new de;let U=new Re;U.viewport=new de;let E=[C,U],_=new ca,A=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=S[Y];return st===void 0&&(st=new Qi,S[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=S[Y];return st===void 0&&(st=new Qi,S[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=S[Y];return st===void 0&&(st=new Qi,S[Y]=st),st.getHandSpace()};function z(Y){let st=v.indexOf(Y.inputSource);if(st===-1)return;let wt=S[st];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,c||o),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<S.length;Y++){let st=v[Y];st!==null&&(v[Y]=null,S[Y].disconnect(st))}A=null,W=null,y.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,w=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Tn(p.framebufferWidth,p.framebufferHeight,{format:en,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,wt=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Li:wi,wt=m.stencil?Pi:jn);let yt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Tn(u.textureWidth,u.textureHeight,{format:en,type:wn,depthTexture:new lr(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(Y){for(let st=0;st<Y.removed.length;st++){let wt=Y.removed[st],nt=v.indexOf(wt);nt>=0&&(v[nt]=null,S[nt].disconnect(wt))}for(let st=0;st<Y.added.length;st++){let wt=Y.added[st],nt=v.indexOf(wt);if(nt===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=v.length){v.push(wt),nt=Ut;break}else if(v[Ut]===null){v[Ut]=wt,nt=Ut;break}if(nt===-1)break}let yt=S[nt];yt&&yt.connect(wt)}}let G=new I,j=new I;function V(Y,st,wt){G.setFromMatrixPosition(st.matrixWorld),j.setFromMatrixPosition(wt.matrixWorld);let nt=G.distanceTo(j),yt=st.projectionMatrix.elements,Ut=wt.projectionMatrix.elements,Nt=yt[14]/(yt[10]-1),Xt=yt[14]/(yt[10]+1),Z=(yt[9]+1)/yt[5],it=(yt[9]-1)/yt[5],T=(yt[8]-1)/yt[0],At=(Ut[8]+1)/Ut[0],Q=Nt*T,xt=Nt*At,at=nt/(-T+At),It=at*-T;if(st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(It),Y.translateZ(at),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),yt[10]===-1)Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let vt=Nt+at,b=Xt+at,x=Q-It,O=xt+(nt-It),q=Z*Xt/b*vt,K=it*Xt/b*vt;Y.projectionMatrix.makePerspective(x,O,q,K,vt,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ct(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let st=Y.near,wt=Y.far;y.texture!==null&&(y.depthNear>0&&(st=y.depthNear),y.depthFar>0&&(wt=y.depthFar)),_.near=U.near=C.near=st,_.far=U.far=C.far=wt,(A!==_.near||W!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,W=_.far),C.layers.mask=Y.layers.mask|2,U.layers.mask=Y.layers.mask|4,_.layers.mask=C.layers.mask|U.layers.mask;let nt=Y.parent,yt=_.cameras;ct(_,nt);for(let Ut=0;Ut<yt.length;Ut++)ct(yt[Ut],nt);yt.length===2?V(_,C,U):_.projectionMatrix.copy(C.projectionMatrix),ft(Y,_,nt)};function ft(Y,st,wt){wt===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let bt=null;function ot(Y,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let nt=!1;wt.length!==_.cameras.length&&(_.cameras.length=0,nt=!0);for(let Ut=0;Ut<wt.length;Ut++){let Nt=wt[Ut],Xt=null;if(p!==null)Xt=p.getViewport(Nt);else{let it=d.getViewSubImage(u,Nt);Xt=it.viewport,Ut===0&&(t.setRenderTargetTextures(w,it.colorTexture,u.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(w))}let Z=E[Ut];Z===void 0&&(Z=new Re,Z.layers.enable(Ut),Z.viewport=new de,E[Ut]=Z),Z.matrix.fromArray(Nt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Nt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Ut===0&&(_.matrix.copy(Z.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),nt===!0&&_.cameras.push(Z)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let Ut=d.getDepthInformation(wt[0]);Ut&&Ut.isValid&&Ut.texture&&y.init(t,Ut,s.renderState)}}for(let wt=0;wt<S.length;wt++){let nt=v[wt],yt=S[wt];nt!==null&&yt!==void 0&&yt.update(nt,st,c||o)}bt&&bt(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Yt=new bl;Yt.setAnimationLoop(ot),this.setAnimationLoop=function(Y){bt=Y},this.dispose=function(){}}},Zn=new on,Pm=new ce;function Lm(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Sl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,w,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===De&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===De&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),S=w.envMap,v=w.envMapRotation;S&&(m.envMap.value=S,Zn.copy(v),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(Zn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dm(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let v=S.program;n.uniformBlockBinding(w,v)}function c(w,S){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let N=S.program;n.updateUBOMapping(w,N);let R=t.render.frame;r[w.id]!==R&&(u(w),r[w.id]=R)}function h(w){let S=d();w.__bindingPointIndex=S;let v=i.createBuffer(),N=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,N,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let S=s[w.id],v=w.uniforms,N=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,C=v.length;R<C;R++){let U=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,_=U.length;E<_;E++){let A=U[E];if(p(A,R,E,N)===!0){let W=A.__offset,z=Array.isArray(A.value)?A.value:[A.value],H=0;for(let J=0;J<z.length;J++){let G=z[J],j=y(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,W+H,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,S,v,N){let R=w.value,C=S+"_"+v;if(N[C]===void 0)return typeof R=="number"||typeof R=="boolean"?N[C]=R:N[C]=R.clone(),!0;{let U=N[C];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return N[C]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function g(w){let S=w.uniforms,v=0,N=16;for(let C=0,U=S.length;C<U;C++){let E=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,A=E.length;_<A;_++){let W=E[_],z=Array.isArray(W.value)?W.value:[W.value];for(let H=0,J=z.length;H<J;H++){let G=z[H],j=y(G),V=v%N,ct=V%j.boundary,ft=V+ct;v+=ct,ft!==0&&N-ft<j.storage&&(v+=N-ft),W.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=j.storage}}}let R=v%N;return R>0&&(v+=N-R),w.__size=v,w.__cache={},this}function y(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var hr=class{constructor(t={}){let{canvas:e=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=Bn,this.toneMappingExposure=1;let v=this,N=!1,R=0,C=0,U=null,E=-1,_=null,A=new de,W=new de,z=null,H=new Gt(0),J=0,G=e.width,j=e.height,V=1,ct=null,ft=null,bt=new de(0,0,G,j),ot=new de(0,0,G,j),Yt=!1,Y=new rs,st=!1,wt=!1,nt=new ce,yt=new ce,Ut=new I,Nt=new de,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function it(){return U===null?V:1}let T=n;function At(M,L){return e.getContext(M,L)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),T===null){let L="webgl2";if(T=At(L,M),T===null)throw At(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Q,xt,at,It,vt,b,x,O,q,K,X,Tt,ht,pt,Wt,tt,Et,Ft,Dt,Mt,qt,Bt,Qt,P;function mt(){Q=new $f(T),Q.init(),Bt=new Am(T,Q),xt=new Gf(T,Q,t,Bt),at=new Em(T,Q),xt.reverseDepthBuffer&&u&&at.buffers.depth.setReversed(!0),It=new Qf(T),vt=new um,b=new Tm(T,Q,at,vt,xt,Bt,It),x=new Xf(v),O=new Zf(v),q=new su(T),Qt=new kf(T,q),K=new Jf(T,q,It,Qt),X=new tp(T,K,q,It),Dt=new jf(T,xt,b),tt=new Wf(vt),Tt=new hm(v,x,O,Q,xt,Qt,tt),ht=new Lm(v,vt),pt=new fm,Wt=new vm(Q),Ft=new Vf(v,x,O,at,X,p,l),Et=new Sm(v,X,xt),P=new Dm(T,It,xt,at),Mt=new Hf(T,Q,It),qt=new Kf(T,Q,It),It.programs=Tt.programs,v.capabilities=xt,v.extensions=Q,v.properties=vt,v.renderLists=pt,v.shadowMap=Et,v.state=at,v.info=It}mt();let k=new ha(v,T);this.xr=k,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let M=Q.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Q.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(M){M!==void 0&&(V=M,this.setSize(G,j,!1))},this.getSize=function(M){return M.set(G,j)},this.setSize=function(M,L,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=M,j=L,e.width=Math.floor(M*V),e.height=Math.floor(L*V),F===!0&&(e.style.width=M+"px",e.style.height=L+"px"),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(G*V,j*V).floor()},this.setDrawingBufferSize=function(M,L,F){G=M,j=L,V=F,e.width=Math.floor(M*F),e.height=Math.floor(L*F),this.setViewport(0,0,M,L)},this.getCurrentViewport=function(M){return M.copy(A)},this.getViewport=function(M){return M.copy(bt)},this.setViewport=function(M,L,F,B){M.isVector4?bt.set(M.x,M.y,M.z,M.w):bt.set(M,L,F,B),at.viewport(A.copy(bt).multiplyScalar(V).round())},this.getScissor=function(M){return M.copy(ot)},this.setScissor=function(M,L,F,B){M.isVector4?ot.set(M.x,M.y,M.z,M.w):ot.set(M,L,F,B),at.scissor(W.copy(ot).multiplyScalar(V).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(M){at.setScissorTest(Yt=M)},this.setOpaqueSort=function(M){ct=M},this.setTransparentSort=function(M){ft=M},this.getClearColor=function(M){return M.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(M=!0,L=!0,F=!0){let B=0;if(M){let D=!1;if(U!==null){let rt=U.texture.format;D=rt===za||rt===Ba||rt===Oa}if(D){let rt=U.texture.type,_t=rt===wn||rt===jn||rt===es||rt===Pi||rt===Na||rt===Fa,St=Ft.getClearColor(),Rt=Ft.getClearAlpha(),Ot=St.r,zt=St.g,Ct=St.b;_t?(g[0]=Ot,g[1]=zt,g[2]=Ct,g[3]=Rt,T.clearBufferuiv(T.COLOR,0,g)):(y[0]=Ot,y[1]=zt,y[2]=Ct,y[3]=Rt,T.clearBufferiv(T.COLOR,0,y))}else B|=T.COLOR_BUFFER_BIT}L&&(B|=T.DEPTH_BUFFER_BIT),F&&(B|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),pt.dispose(),Wt.dispose(),vt.dispose(),x.dispose(),O.dispose(),X.dispose(),Qt.dispose(),P.dispose(),Tt.dispose(),k.dispose(),k.removeEventListener("sessionstart",Pt),k.removeEventListener("sessionend",ne),Zt.stop()};function $(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let M=It.autoReset,L=Et.enabled,F=Et.autoUpdate,B=Et.needsUpdate,D=Et.type;mt(),It.autoReset=M,Et.enabled=L,Et.autoUpdate=F,Et.needsUpdate=B,Et.type=D}function ut(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Vt(M){let L=M.target;L.removeEventListener("dispose",Vt),re(L)}function re(M){_e(M),vt.remove(M)}function _e(M){let L=vt.get(M).programs;L!==void 0&&(L.forEach(function(F){Tt.releaseProgram(F)}),M.isShaderMaterial&&Tt.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,F,B,D,rt){L===null&&(L=Xt);let _t=D.isMesh&&D.matrixWorld.determinant()<0,St=Ar(M,L,F,B,D);at.setMaterial(B,_t);let Rt=F.index,Ot=1;if(B.wireframe===!0){if(Rt=K.getWireframeAttribute(F),Rt===void 0)return;Ot=2}let zt=F.drawRange,Ct=F.attributes.position,Kt=zt.start*Ot,se=(zt.start+zt.count)*Ot;rt!==null&&(Kt=Math.max(Kt,rt.start*Ot),se=Math.min(se,(rt.start+rt.count)*Ot)),Rt!==null?(Kt=Math.max(Kt,0),se=Math.min(se,Rt.count)):Ct!=null&&(Kt=Math.max(Kt,0),se=Math.min(se,Ct.count));let oe=se-Kt;if(oe<0||oe===1/0)return;Qt.setup(D,B,St,F,Rt);let Pe,jt=Mt;if(Rt!==null&&(Pe=q.get(Rt),jt=qt,jt.setIndex(Pe)),D.isMesh)B.wireframe===!0?(at.setLineWidth(B.wireframeLinewidth*it()),jt.setMode(T.LINES)):jt.setMode(T.TRIANGLES);else if(D.isLine){let Lt=B.linewidth;Lt===void 0&&(Lt=1),at.setLineWidth(Lt*it()),D.isLineSegments?jt.setMode(T.LINES):D.isLineLoop?jt.setMode(T.LINE_LOOP):jt.setMode(T.LINE_STRIP)}else D.isPoints?jt.setMode(T.POINTS):D.isSprite&&jt.setMode(T.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)jt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))jt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Lt=D._multiDrawStarts,hn=D._multiDrawCounts,te=D._multiDrawCount,Ke=Rt?q.get(Rt).bytesPerElement:1,ai=vt.get(B).currentProgram.getUniforms();for(let Oe=0;Oe<te;Oe++)ai.setValue(T,"_gl_DrawID",Oe),jt.render(Lt[Oe]/Ke,hn[Oe])}else if(D.isInstancedMesh)jt.renderInstances(Kt,oe,D.count);else if(F.isInstancedBufferGeometry){let Lt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,hn=Math.min(F.instanceCount,Lt);jt.renderInstances(Kt,oe,hn)}else jt.render(Kt,oe)};function Jt(M,L,F){M.transparent===!0&&M.side===Xe&&M.forceSinglePass===!1?(M.side=De,M.needsUpdate=!0,Fe(M,L,F),M.side=Vn,M.needsUpdate=!0,Fe(M,L,F),M.side=Xe):Fe(M,L,F)}this.compile=function(M,L,F=null){F===null&&(F=M),f=Wt.get(F),f.init(L),S.push(f),F.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),M!==F&&M.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let B=new Set;return M.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let rt=D.material;if(rt)if(Array.isArray(rt))for(let _t=0;_t<rt.length;_t++){let St=rt[_t];Jt(St,F,D),B.add(St)}else Jt(rt,F,D),B.add(rt)}),S.pop(),f=null,B},this.compileAsync=function(M,L,F=null){let B=this.compile(M,L,F);return new Promise(D=>{function rt(){if(B.forEach(function(_t){vt.get(_t).currentProgram.isReady()&&B.delete(_t)}),B.size===0){D(M);return}setTimeout(rt,10)}Q.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ie=null;function et(M){Ie&&Ie(M)}function Pt(){Zt.stop()}function ne(){Zt.start()}let Zt=new bl;Zt.setAnimationLoop(et),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(M){Ie=M,k.setAnimationLoop(M),M===null?Zt.stop():Zt.start()},k.addEventListener("sessionstart",Pt),k.addEventListener("sessionend",ne),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(L),L=k.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,L,U),f=Wt.get(M,S.length),f.init(L),S.push(f),yt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Y.setFromProjectionMatrix(yt),wt=this.localClippingEnabled,st=tt.init(this.clippingPlanes,wt),m=pt.get(M,w.length),m.init(),w.push(m),k.enabled===!0&&k.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&pe(rt,L,-1/0,v.sortObjects)}pe(M,L,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,ft),Z=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Z&&Ft.addToRenderList(m,M),this.info.render.frame++,st===!0&&tt.beginShadows();let F=f.state.shadowsArray;Et.render(F,M,L),st===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,D=m.transmissive;if(f.setupLights(),L.isArrayCamera){let rt=L.cameras;if(D.length>0)for(let _t=0,St=rt.length;_t<St;_t++){let Rt=rt[_t];Je(B,D,M,Rt)}Z&&Ft.render(M);for(let _t=0,St=rt.length;_t<St;_t++){let Rt=rt[_t];$e(m,M,Rt,Rt.viewport)}}else D.length>0&&Je(B,D,M,L),Z&&Ft.render(M),$e(m,M,L);U!==null&&(b.updateMultisampleRenderTarget(U),b.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(v,M,L),Qt.resetDefaultState(),E=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],st===!0&&tt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function pe(M,L,F,B){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Y.intersectsSprite(M)){B&&Nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(yt);let _t=X.update(M),St=M.material;St.visible&&m.push(M,_t,St,F,Nt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Y.intersectsObject(M))){let _t=X.update(M),St=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Nt.copy(M.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Nt.copy(_t.boundingSphere.center)),Nt.applyMatrix4(M.matrixWorld).applyMatrix4(yt)),Array.isArray(St)){let Rt=_t.groups;for(let Ot=0,zt=Rt.length;Ot<zt;Ot++){let Ct=Rt[Ot],Kt=St[Ct.materialIndex];Kt&&Kt.visible&&m.push(M,_t,Kt,F,Nt.z,Ct)}}else St.visible&&m.push(M,_t,St,F,Nt.z,null)}}let rt=M.children;for(let _t=0,St=rt.length;_t<St;_t++)pe(rt[_t],L,F,B)}function $e(M,L,F,B){let D=M.opaque,rt=M.transmissive,_t=M.transparent;f.setupLightsView(F),st===!0&&tt.setGlobalState(v.clippingPlanes,F),B&&at.viewport(A.copy(B)),D.length>0&&ue(D,L,F),rt.length>0&&ue(rt,L,F),_t.length>0&&ue(_t,L,F),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Je(M,L,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new Tn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?gs:wn,minFilter:vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let rt=f.state.transmissionRenderTarget[B.id],_t=B.viewport||A;rt.setSize(_t.z,_t.w);let St=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(H),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),Z&&Ft.render(F);let Rt=v.toneMapping;v.toneMapping=Bn;let Ot=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),st===!0&&tt.setGlobalState(v.clippingPlanes,B),ue(M,F,B),b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ct=0,Kt=L.length;Ct<Kt;Ct++){let se=L[Ct],oe=se.object,Pe=se.geometry,jt=se.material,Lt=se.group;if(jt.side===Xe&&oe.layers.test(B.layers)){let hn=jt.side;jt.side=De,jt.needsUpdate=!0,cn(oe,F,B,Pe,jt,Lt),jt.side=hn,jt.needsUpdate=!0,zt=!0}}zt===!0&&(b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt))}v.setRenderTarget(St),v.setClearColor(H,J),Ot!==void 0&&(B.viewport=Ot),v.toneMapping=Rt}function ue(M,L,F){let B=L.isScene===!0?L.overrideMaterial:null;for(let D=0,rt=M.length;D<rt;D++){let _t=M[D],St=_t.object,Rt=_t.geometry,Ot=B===null?_t.material:B,zt=_t.group;St.layers.test(F.layers)&&cn(St,L,F,Rt,Ot,zt)}}function cn(M,L,F,B,D,rt){M.onBeforeRender(v,L,F,B,D,rt),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),D.onBeforeRender(v,L,F,B,M,rt),D.transparent===!0&&D.side===Xe&&D.forceSinglePass===!1?(D.side=De,D.needsUpdate=!0,v.renderBufferDirect(F,L,B,D,M,rt),D.side=Vn,D.needsUpdate=!0,v.renderBufferDirect(F,L,B,D,M,rt),D.side=Xe):v.renderBufferDirect(F,L,B,D,M,rt),M.onAfterRender(v,L,F,B,D,rt)}function Fe(M,L,F){L.isScene!==!0&&(L=Xt);let B=vt.get(M),D=f.state.lights,rt=f.state.shadowsArray,_t=D.state.version,St=Tt.getParameters(M,D.state,rt,L,F),Rt=Tt.getProgramCacheKey(St),Ot=B.programs;B.environment=M.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(M.isMeshStandardMaterial?O:x).get(M.envMap||B.environment),B.envMapRotation=B.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ot===void 0&&(M.addEventListener("dispose",Vt),Ot=new Map,B.programs=Ot);let zt=Ot.get(Rt);if(zt!==void 0){if(B.currentProgram===zt&&B.lightsStateVersion===_t)return ys(M,St),zt}else St.uniforms=Tt.getUniforms(M),M.onBeforeCompile(St,v),zt=Tt.acquireProgram(St,Rt),Ot.set(Rt,zt),B.uniforms=St.uniforms;let Ct=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=tt.uniform),ys(M,St),B.needsLights=Ms(M),B.lightsStateVersion=_t,B.needsLights&&(Ct.ambientLightColor.value=D.state.ambient,Ct.lightProbe.value=D.state.probe,Ct.directionalLights.value=D.state.directional,Ct.directionalLightShadows.value=D.state.directionalShadow,Ct.spotLights.value=D.state.spot,Ct.spotLightShadows.value=D.state.spotShadow,Ct.rectAreaLights.value=D.state.rectArea,Ct.ltc_1.value=D.state.rectAreaLTC1,Ct.ltc_2.value=D.state.rectAreaLTC2,Ct.pointLights.value=D.state.point,Ct.pointLightShadows.value=D.state.pointShadow,Ct.hemisphereLights.value=D.state.hemi,Ct.directionalShadowMap.value=D.state.directionalShadowMap,Ct.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ct.spotShadowMap.value=D.state.spotShadowMap,Ct.spotLightMatrix.value=D.state.spotLightMatrix,Ct.spotLightMap.value=D.state.spotLightMap,Ct.pointShadowMap.value=D.state.pointShadowMap,Ct.pointShadowMatrix.value=D.state.pointShadowMatrix),B.currentProgram=zt,B.uniformsList=null,zt}function He(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=Ai.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function ys(M,L){let F=vt.get(M);F.outputColorSpace=L.outputColorSpace,F.batching=L.batching,F.batchingColor=L.batchingColor,F.instancing=L.instancing,F.instancingColor=L.instancingColor,F.instancingMorph=L.instancingMorph,F.skinning=L.skinning,F.morphTargets=L.morphTargets,F.morphNormals=L.morphNormals,F.morphColors=L.morphColors,F.morphTargetsCount=L.morphTargetsCount,F.numClippingPlanes=L.numClippingPlanes,F.numIntersection=L.numClipIntersection,F.vertexAlphas=L.vertexAlphas,F.vertexTangents=L.vertexTangents,F.toneMapping=L.toneMapping}function Ar(M,L,F,B,D){L.isScene!==!0&&(L=Xt),b.resetTextureUnits();let rt=L.fog,_t=B.isMeshStandardMaterial?L.environment:null,St=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Vi,Rt=(B.isMeshStandardMaterial?O:x).get(B.envMap||_t),Ot=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,zt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ct=!!F.morphAttributes.position,Kt=!!F.morphAttributes.normal,se=!!F.morphAttributes.color,oe=Bn;B.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(oe=v.toneMapping);let Pe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,jt=Pe!==void 0?Pe.length:0,Lt=vt.get(B),hn=f.state.lights;if(st===!0&&(wt===!0||M!==_)){let Ge=M===_&&B.id===E;tt.setState(B,M,Ge)}let te=!1;B.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==hn.state.version||Lt.outputColorSpace!==St||D.isBatchedMesh&&Lt.batching===!1||!D.isBatchedMesh&&Lt.batching===!0||D.isBatchedMesh&&Lt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Lt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Lt.instancing===!1||!D.isInstancedMesh&&Lt.instancing===!0||D.isSkinnedMesh&&Lt.skinning===!1||!D.isSkinnedMesh&&Lt.skinning===!0||D.isInstancedMesh&&Lt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Lt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Lt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Lt.instancingMorph===!1&&D.morphTexture!==null||Lt.envMap!==Rt||B.fog===!0&&Lt.fog!==rt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==tt.numPlanes||Lt.numIntersection!==tt.numIntersection)||Lt.vertexAlphas!==Ot||Lt.vertexTangents!==zt||Lt.morphTargets!==Ct||Lt.morphNormals!==Kt||Lt.morphColors!==se||Lt.toneMapping!==oe||Lt.morphTargetsCount!==jt)&&(te=!0):(te=!0,Lt.__version=B.version);let Ke=Lt.currentProgram;te===!0&&(Ke=Fe(B,L,D));let ai=!1,Oe=!1,Gi=!1,ae=Ke.getUniforms(),sn=Lt.uniforms;if(at.useProgram(Ke.program)&&(ai=!0,Oe=!0,Gi=!0),B.id!==E&&(E=B.id,Oe=!0),ai||_!==M){at.buffers.depth.getReversed()?(nt.copy(M.projectionMatrix),Bh(nt),zh(nt),ae.setValue(T,"projectionMatrix",nt)):ae.setValue(T,"projectionMatrix",M.projectionMatrix),ae.setValue(T,"viewMatrix",M.matrixWorldInverse);let Rn=ae.map.cameraPosition;Rn!==void 0&&Rn.setValue(T,Ut.setFromMatrixPosition(M.matrixWorld)),xt.logarithmicDepthBuffer&&ae.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ae.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,Oe=!0,Gi=!0)}if(D.isSkinnedMesh){ae.setOptional(T,D,"bindMatrix"),ae.setOptional(T,D,"bindMatrixInverse");let Ge=D.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ae.setValue(T,"boneTexture",Ge.boneTexture,b))}D.isBatchedMesh&&(ae.setOptional(T,D,"batchingTexture"),ae.setValue(T,"batchingTexture",D._matricesTexture,b),ae.setOptional(T,D,"batchingIdTexture"),ae.setValue(T,"batchingIdTexture",D._indirectTexture,b),ae.setOptional(T,D,"batchingColorTexture"),D._colorsTexture!==null&&ae.setValue(T,"batchingColorTexture",D._colorsTexture,b));let Wi=F.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&Dt.update(D,F,Ke),(Oe||Lt.receiveShadow!==D.receiveShadow)&&(Lt.receiveShadow=D.receiveShadow,ae.setValue(T,"receiveShadow",D.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(sn.envMap.value=Rt,sn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(sn.envMapIntensity.value=L.environmentIntensity),Oe&&(ae.setValue(T,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&ln(sn,Gi),rt&&B.fog===!0&&ht.refreshFogUniforms(sn,rt),ht.refreshMaterialUniforms(sn,B,V,j,f.state.transmissionRenderTarget[M.id]),Ai.upload(T,He(Lt),sn,b)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ai.upload(T,He(Lt),sn,b),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ae.setValue(T,"center",D.center),ae.setValue(T,"modelViewMatrix",D.modelViewMatrix),ae.setValue(T,"normalMatrix",D.normalMatrix),ae.setValue(T,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Ge=B.uniformsGroups;for(let Rn=0,Cn=Ge.length;Rn<Cn;Rn++){let Ja=Ge[Rn];P.update(Ja,Ke),P.bind(Ja,Ke)}}return Ke}function ln(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Ms(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,L,F){vt.get(M.texture).__webglTexture=L,vt.get(M.depthTexture).__webglTexture=F;let B=vt.get(M);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,L){let F=vt.get(M);F.__webglFramebuffer=L,F.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,F=0){U=M,R=L,C=F;let B=!0,D=null,rt=!1,_t=!1;if(M){let Rt=vt.get(M);if(Rt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(T.FRAMEBUFFER,null),B=!1;else if(Rt.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(Rt.__hasExternalTextures)b.rebindTextures(M,vt.get(M.texture).__webglTexture,vt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ct=M.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&vt.has(Ct)&&(M.width!==Ct.image.width||M.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}let Ot=M.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(_t=!0);let zt=vt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(zt[L])?D=zt[L][F]:D=zt[L],rt=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?D=vt.get(M).__webglMultisampledFramebuffer:Array.isArray(zt)?D=zt[F]:D=zt,A.copy(M.viewport),W.copy(M.scissor),z=M.scissorTest}else A.copy(bt).multiplyScalar(V).floor(),W.copy(ot).multiplyScalar(V).floor(),z=Yt;if(at.bindFramebuffer(T.FRAMEBUFFER,D)&&B&&at.drawBuffers(M,D),at.viewport(A),at.scissor(W),at.setScissorTest(z),rt){let Rt=vt.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+L,Rt.__webglTexture,F)}else if(_t){let Rt=vt.get(M.texture),Ot=L||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.__webglTexture,F||0,Ot)}E=-1},this.readRenderTargetPixels=function(M,L,F,B,D,rt,_t){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=vt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){at.bindFramebuffer(T.FRAMEBUFFER,St);try{let Rt=M.texture,Ot=Rt.format,zt=Rt.type;if(!xt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-B&&F>=0&&F<=M.height-D&&T.readPixels(L,F,B,D,Bt.convert(Ot),Bt.convert(zt),rt)}finally{let Rt=U!==null?vt.get(U).__webglFramebuffer:null;at.bindFramebuffer(T.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,L,F,B,D,rt,_t){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=vt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){let Rt=M.texture,Ot=Rt.format,zt=Rt.type;if(!xt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=M.width-B&&F>=0&&F<=M.height-D){at.bindFramebuffer(T.FRAMEBUFFER,St);let Ct=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ct),T.bufferData(T.PIXEL_PACK_BUFFER,rt.byteLength,T.STREAM_READ),T.readPixels(L,F,B,D,Bt.convert(Ot),Bt.convert(zt),0);let Kt=U!==null?vt.get(U).__webglFramebuffer:null;at.bindFramebuffer(T.FRAMEBUFFER,Kt);let se=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Oh(T,se,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ct),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,rt),T.deleteBuffer(Ct),T.deleteSync(se),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,L=null,F=0){M.isTexture!==!0&&(Ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,M=arguments[1]);let B=Math.pow(2,-F),D=Math.floor(M.image.width*B),rt=Math.floor(M.image.height*B),_t=L!==null?L.x:0,St=L!==null?L.y:0;b.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,F,0,0,_t,St,D,rt),at.unbindTexture()},this.copyTextureToTexture=function(M,L,F=null,B=null,D=0){M.isTexture!==!0&&(Ji("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,M=arguments[1],L=arguments[2],D=arguments[3]||0,F=null);let rt,_t,St,Rt,Ot,zt,Ct,Kt,se,oe=M.isCompressedTexture?M.mipmaps[D]:M.image;F!==null?(rt=F.max.x-F.min.x,_t=F.max.y-F.min.y,St=F.isBox3?F.max.z-F.min.z:1,Rt=F.min.x,Ot=F.min.y,zt=F.isBox3?F.min.z:0):(rt=oe.width,_t=oe.height,St=oe.depth||1,Rt=0,Ot=0,zt=0),B!==null?(Ct=B.x,Kt=B.y,se=B.z):(Ct=0,Kt=0,se=0);let Pe=Bt.convert(L.format),jt=Bt.convert(L.type),Lt;L.isData3DTexture?(b.setTexture3D(L,0),Lt=T.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(b.setTexture2DArray(L,0),Lt=T.TEXTURE_2D_ARRAY):(b.setTexture2D(L,0),Lt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,L.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,L.unpackAlignment);let hn=T.getParameter(T.UNPACK_ROW_LENGTH),te=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ke=T.getParameter(T.UNPACK_SKIP_PIXELS),ai=T.getParameter(T.UNPACK_SKIP_ROWS),Oe=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,oe.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,oe.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Rt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ot),T.pixelStorei(T.UNPACK_SKIP_IMAGES,zt);let Gi=M.isDataArrayTexture||M.isData3DTexture,ae=L.isDataArrayTexture||L.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let sn=vt.get(M),Wi=vt.get(L),Ge=vt.get(sn.__renderTarget),Rn=vt.get(Wi.__renderTarget);at.bindFramebuffer(T.READ_FRAMEBUFFER,Ge.__webglFramebuffer),at.bindFramebuffer(T.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Cn=0;Cn<St;Cn++)Gi&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,vt.get(M).__webglTexture,D,zt+Cn),M.isDepthTexture?(ae&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,vt.get(L).__webglTexture,D,se+Cn),T.blitFramebuffer(Rt,Ot,rt,_t,Ct,Kt,rt,_t,T.DEPTH_BUFFER_BIT,T.NEAREST)):ae?T.copyTexSubImage3D(Lt,D,Ct,Kt,se+Cn,Rt,Ot,rt,_t):T.copyTexSubImage2D(Lt,D,Ct,Kt,se+Cn,Rt,Ot,rt,_t);at.bindFramebuffer(T.READ_FRAMEBUFFER,null),at.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else ae?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(Lt,D,Ct,Kt,se,rt,_t,St,Pe,jt,oe.data):L.isCompressedArrayTexture?T.compressedTexSubImage3D(Lt,D,Ct,Kt,se,rt,_t,St,Pe,oe.data):T.texSubImage3D(Lt,D,Ct,Kt,se,rt,_t,St,Pe,jt,oe):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,D,Ct,Kt,rt,_t,Pe,jt,oe.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,D,Ct,Kt,oe.width,oe.height,Pe,oe.data):T.texSubImage2D(T.TEXTURE_2D,D,Ct,Kt,rt,_t,Pe,jt,oe);T.pixelStorei(T.UNPACK_ROW_LENGTH,hn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,te),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ke),T.pixelStorei(T.UNPACK_SKIP_ROWS,ai),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Oe),D===0&&L.generateMipmaps&&T.generateMipmap(Lt),at.unbindTexture()},this.copyTextureToTexture3D=function(M,L,F=null,B=null,D=0){return M.isTexture!==!0&&(Ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,M=arguments[2],L=arguments[3],D=arguments[4]||0),Ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,L,F,B,D)},this.initRenderTarget=function(M){vt.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),at.unbindTexture()},this.resetState=function(){R=0,C=0,U=null,at.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var os=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ur=class extends Ue{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ve,h=Ve,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class extends Ue{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ze=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,l=new ce;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Me(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Me(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},as=class extends Ze{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ua=class extends as{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ka(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Gs=new I,so=new ka,ro=new ka,oo=new ka,cs=class extends Ze{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gs.subVectors(s[0],s[1]).add(s[0]),c=Gs);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Gs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),so.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),ro.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),oo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(so.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ro.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),oo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(so.calc(l),ro.calc(l),oo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Um(i,t){let e=1-i;return e*e*t}function Nm(i,t){return 2*(1-i)*i*t}function Fm(i,t){return i*i*t}function ji(i,t,e,n){return Um(i,t)+Nm(i,e)+Fm(i,n)}function Om(i,t){let e=1-i;return e*e*e*t}function Bm(i,t){let e=1-i;return 3*e*e*i*t}function zm(i,t){return 3*(1-i)*i*i*t}function Vm(i,t){return i*i*i*t}function ts(i,t,e,n,s){return Om(i,t)+Bm(i,e)+zm(i,n)+Vm(i,s)}var dr=class extends Ze{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ts(t,s.x,r.x,o.x,a.x),ts(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends Ze{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ts(t,s.x,r.x,o.x,a.x),ts(t,s.y,r.y,o.y,a.y),ts(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fr=class extends Ze{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Ze{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pr=class extends Ze{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ji(t,s.x,r.x,o.x),ji(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Ze{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ji(t,s.x,r.x,o.x),ji(t,s.y,r.y,o.y),ji(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mr=class extends Ze{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Kc(a,l.x,c.x,h.x,d.x),Kc(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:cs,CubicBezierCurve:dr,CubicBezierCurve3:da,EllipseCurve:as,LineCurve:fr,LineCurve3:fa,QuadraticBezierCurve:pr,QuadraticBezierCurve3:pa,SplineCurve:mr}),ga=class extends Ze{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ma[s.type]().fromJSON(s))}return this}},Bi=class extends ga{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fr(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pr(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new dr(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new as(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ni=class extends Bi{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Bi().fromJSON(s))}return this}},km={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rl(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,p;if(n&&(r=qm(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return ls(r,o,e,a,l,p,0),o}};function Rl(i,t,e,n,s){let r,o;if(s===ig(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Qc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Qc(r,i[r],i[r+1],o);return o&&Sr(o,o.next)&&(us(o),o=o.next),o}function ii(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||he(e.prev,e,e.next)===0)){if(us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ls(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Km(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Gm(i,n,s,r):Hm(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),us(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wm(ii(i),t,e),ls(i,t,e,n,s,r,2)):o===2&&Xm(i,t,e,n,s,r):ls(ii(i),t,e,n,s,r,1);break}}}function Hm(i){let t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&bi(s,a,r,l,o,c,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(he(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,y=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,f=_a(p,g,t,e,n),w=_a(y,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=f&&v&&v.z<=w;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&bi(a,h,l,d,c,u,S.x,S.y)&&he(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&bi(a,h,l,d,c,u,v.x,v.y)&&he(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&bi(a,h,l,d,c,u,S.x,S.y)&&he(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&bi(a,h,l,d,c,u,v.x,v.y)&&he(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Wm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Sr(s,r)&&Cl(s,n,n.next,r)&&hs(s,r)&&hs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),us(n),us(n.next),n=i=r),n=n.next}while(n!==i);return ii(n)}function Xm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tg(o,a)){let l=Il(o,a);o=ii(o,o.next),l=ii(l,l.next),ls(o,t,e,n,s,r,0),ls(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qm(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Rl(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(jm(c));for(s.sort(Ym),r=0;r<s.length;r++)e=Zm(s[r],e);return e}function Ym(i,t){return i.x-t.x}function Zm(i,t){let e=$m(i,t);if(!e)return t;let n=Il(e,i);return ii(n,n.next),ii(e,e.next)}function $m(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&bi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),hs(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Jm(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Jm(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function Km(i,t,e,n){let s=i;do s.z===0&&(s.z=_a(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qm(s)}function Qm(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function _a(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function tg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!eg(i,t)&&(hs(i,t)&&hs(t,i)&&ng(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||Sr(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sr(i,t){return i.x===t.x&&i.y===t.y}function Cl(i,t,e,n){let s=Xs(he(i,t,e)),r=Xs(he(i,t,n)),o=Xs(he(e,n,i)),a=Xs(he(e,n,t));return!!(s!==r&&o!==a||s===0&&Ws(i,e,t)||r===0&&Ws(i,n,t)||o===0&&Ws(e,i,n)||a===0&&Ws(e,t,n))}function Ws(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xs(i){return i>0?1:i<0?-1:0}function eg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hs(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function ng(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Il(i,t){let e=new xa(i.i,i.x,i.y),n=new xa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qc(i,t,e,n){let s=new xa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ig(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jc(t),tl(n,t);let o=t.length;e.forEach(jc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,tl(n,e[l]);let a=km.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ds=class i extends Ye{constructor(t=new ni([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:sg,S,v=!1,N,R,C,U;f&&(S=f.getSpacedPoints(h),v=!0,u=!1,N=f.computeFrenetFrames(h,!1),R=new I,C=new I,U=new I),u||(m=0,p=0,g=0,y=0);let E=a.extractPoints(c),_=E.shape,A=E.holes;if(!zn.isClockWise(_)){_=_.reverse();for(let Z=0,it=A.length;Z<it;Z++){let T=A[Z];zn.isClockWise(T)&&(A[Z]=T.reverse())}}let z=zn.triangulateShape(_,A),H=_;for(let Z=0,it=A.length;Z<it;Z++){let T=A[Z];_=_.concat(T)}function J(Z,it,T){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(it,T)}let G=_.length,j=z.length;function V(Z,it,T){let At,Q,xt,at=Z.x-it.x,It=Z.y-it.y,vt=T.x-Z.x,b=T.y-Z.y,x=at*at+It*It,O=at*b-It*vt;if(Math.abs(O)>Number.EPSILON){let q=Math.sqrt(x),K=Math.sqrt(vt*vt+b*b),X=it.x-It/q,Tt=it.y+at/q,ht=T.x-b/K,pt=T.y+vt/K,Wt=((ht-X)*b-(pt-Tt)*vt)/(at*b-It*vt);At=X+at*Wt-Z.x,Q=Tt+It*Wt-Z.y;let tt=At*At+Q*Q;if(tt<=2)return new lt(At,Q);xt=Math.sqrt(tt/2)}else{let q=!1;at>Number.EPSILON?vt>Number.EPSILON&&(q=!0):at<-Number.EPSILON?vt<-Number.EPSILON&&(q=!0):Math.sign(It)===Math.sign(b)&&(q=!0),q?(At=-It,Q=at,xt=Math.sqrt(x)):(At=at,Q=It,xt=Math.sqrt(x/2))}return new lt(At/xt,Q/xt)}let ct=[];for(let Z=0,it=H.length,T=it-1,At=Z+1;Z<it;Z++,T++,At++)T===it&&(T=0),At===it&&(At=0),ct[Z]=V(H[Z],H[T],H[At]);let ft=[],bt,ot=ct.concat();for(let Z=0,it=A.length;Z<it;Z++){let T=A[Z];bt=[];for(let At=0,Q=T.length,xt=Q-1,at=At+1;At<Q;At++,xt++,at++)xt===Q&&(xt=0),at===Q&&(at=0),bt[At]=V(T[At],T[xt],T[at]);ft.push(bt),ot=ot.concat(bt)}for(let Z=0;Z<m;Z++){let it=Z/m,T=p*Math.cos(it*Math.PI/2),At=g*Math.sin(it*Math.PI/2)+y;for(let Q=0,xt=H.length;Q<xt;Q++){let at=J(H[Q],ct[Q],At);nt(at.x,at.y,-T)}for(let Q=0,xt=A.length;Q<xt;Q++){let at=A[Q];bt=ft[Q];for(let It=0,vt=at.length;It<vt;It++){let b=J(at[It],bt[It],At);nt(b.x,b.y,-T)}}}let Yt=g+y;for(let Z=0;Z<G;Z++){let it=u?J(_[Z],ot[Z],Yt):_[Z];v?(C.copy(N.normals[0]).multiplyScalar(it.x),R.copy(N.binormals[0]).multiplyScalar(it.y),U.copy(S[0]).add(C).add(R),nt(U.x,U.y,U.z)):nt(it.x,it.y,0)}for(let Z=1;Z<=h;Z++)for(let it=0;it<G;it++){let T=u?J(_[it],ot[it],Yt):_[it];v?(C.copy(N.normals[Z]).multiplyScalar(T.x),R.copy(N.binormals[Z]).multiplyScalar(T.y),U.copy(S[Z]).add(C).add(R),nt(U.x,U.y,U.z)):nt(T.x,T.y,d/h*Z)}for(let Z=m-1;Z>=0;Z--){let it=Z/m,T=p*Math.cos(it*Math.PI/2),At=g*Math.sin(it*Math.PI/2)+y;for(let Q=0,xt=H.length;Q<xt;Q++){let at=J(H[Q],ct[Q],At);nt(at.x,at.y,d+T)}for(let Q=0,xt=A.length;Q<xt;Q++){let at=A[Q];bt=ft[Q];for(let It=0,vt=at.length;It<vt;It++){let b=J(at[It],bt[It],At);v?nt(b.x,b.y+S[h-1].y,S[h-1].x+T):nt(b.x,b.y,d+T)}}}Y(),st();function Y(){let Z=s.length/3;if(u){let it=0,T=G*it;for(let At=0;At<j;At++){let Q=z[At];yt(Q[2]+T,Q[1]+T,Q[0]+T)}it=h+m*2,T=G*it;for(let At=0;At<j;At++){let Q=z[At];yt(Q[0]+T,Q[1]+T,Q[2]+T)}}else{for(let it=0;it<j;it++){let T=z[it];yt(T[2],T[1],T[0])}for(let it=0;it<j;it++){let T=z[it];yt(T[0]+G*h,T[1]+G*h,T[2]+G*h)}}n.addGroup(Z,s.length/3-Z,0)}function st(){let Z=s.length/3,it=0;wt(H,it),it+=H.length;for(let T=0,At=A.length;T<At;T++){let Q=A[T];wt(Q,it),it+=Q.length}n.addGroup(Z,s.length/3-Z,1)}function wt(Z,it){let T=Z.length;for(;--T>=0;){let At=T,Q=T-1;Q<0&&(Q=Z.length-1);for(let xt=0,at=h+m*2;xt<at;xt++){let It=G*xt,vt=G*(xt+1),b=it+At+It,x=it+Q+It,O=it+Q+vt,q=it+At+vt;Ut(b,x,O,q)}}}function nt(Z,it,T){l.push(Z),l.push(it),l.push(T)}function yt(Z,it,T){Nt(Z),Nt(it),Nt(T);let At=s.length/3,Q=w.generateTopUV(n,s,At-3,At-2,At-1);Xt(Q[0]),Xt(Q[1]),Xt(Q[2])}function Ut(Z,it,T,At){Nt(Z),Nt(it),Nt(At),Nt(it),Nt(T),Nt(At);let Q=s.length/3,xt=w.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Xt(xt[0]),Xt(xt[1]),Xt(xt[3]),Xt(xt[1]),Xt(xt[2]),Xt(xt[3])}function Nt(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function Xt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ma[s.type]().fromJSON(s)),new i(n,t.options)}},sg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-d),new lt(u,1-g),new lt(y,1-f)]:[new lt(a,1-l),new lt(h,1-d),new lt(p,1-g),new lt(m,1-f)]}};function rg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gr=class i extends Ye{constructor(t=new ni([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;zn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let w=g[m];zn.isClockWise(w)===!0&&(g[m]=w.reverse())}let y=zn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let w=g[m];p=p.concat(w)}for(let m=0,f=p.length;m<f;m++){let w=p[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,f=y.length;m<f;m++){let w=y[m],S=w[0]+d,v=w[1]+d,N=w[2]+d;n.push(S,v,N),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return og(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function og(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var fs=class i extends Ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,d=new I,u=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let y=g/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;o.push(y,m,w),o.push(m,f,w)}this.setIndex(o),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ps=class extends ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},si=class extends ps{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function qs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nc:r=t,a=2*e-n;break;case ic:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:o=t,l=2*n-e;break;case ic:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,f=-u*m+2*u*y-u*g,w=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*y+.5*g,v=p*m-p*y;for(let N=0;N!==a;++N)r[N]=f*o[h+N]+w*o[c+N]+S*o[l+N]+v*o[d+N];return r}},ya=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ma=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Cr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Cr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ag(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Yo;var ri=class extends nn{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Qs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends nn{};Sa.prototype.ValueTypeName="color";var ba=class extends nn{};ba.prototype.ValueTypeName="number";var Ea=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},_r=class extends nn{InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends nn{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Qs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends nn{};wa.prototype.ValueTypeName="vector";var Ta=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},cg=new Ta,Aa=class{constructor(t){this.manager=t!==void 0?t:cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ra=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var ao=new ce,el=new I,nl=new I,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;el.setFromMatrixPosition(t.matrixWorld),e.position.copy(el),nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nl),e.updateMatrixWorld(),ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ia=class extends Ca{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends Ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Ia}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ha="\\[\\]\\.:\\/",lg=new RegExp("["+Ha+"]","g"),Ga="[^"+Ha+"]",hg="[^"+Ha.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",Ga),dg=/(WCOD+)?/.source.replace("WCOD",hg),fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ga),pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ga),mg=new RegExp("^"+ug+dg+fg+pg+"$"),gg=["material","materials","bones","map"],Pa=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(t){let e=mg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Pa;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xg=new Float32Array(1);var il=new ce,xr=class{constructor(t,e,n=0,s=1/0){this.ray=new ir(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return il.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(il),this}intersectObject(t,e=!0,n=[]){return La(t,this,n,e),n.sort(sl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)La(t[s],this,n,e);return n.sort(sl),n}};function sl(i,t){return i.distance-t.distance}function La(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)La(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Pl={portrait:[1.6,2.25],landscape:[2.25,1.6]},xg={left:.27,center:.5,right:.73},vs=.018,Ce=.007,fe=4,Ll=1/.05,vg=1/960,yg=2,An=72,Dl=24,Wa=.36,Vl=.095,Mg=.0135,br=.036,xs=.15,Ul=1024,Nl={glossy:{roughness:.42,metalness:0,clearcoat:1,clearcoatRoughness:.06,foil:0,anisotropy:0},matte:{roughness:.85,metalness:0,clearcoat:0,clearcoatRoughness:.6,foil:0,anisotropy:0},holographic:{roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.04,foil:1,anisotropy:0},metallic:{roughness:.36,metalness:.75,clearcoat:.5,clearcoatRoughness:.18,foil:0,anisotropy:.7}},Fl={silver:{color:"#d9dce2",roughness:.16},gold:{color:"#e4b965",roughness:.2},graphite:{color:"#4d4f55",roughness:.28}},Er=[0,.07,.93,1],Sg=[-.95,-.28,.28,.95],bg=9,Eg=`
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;
`,wg=`
vFoilUv = uv;
vFoilX = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
vFoilY = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
`,Tg=`
uniform float foilStrength;
uniform float foilAspect;
uniform vec3 foilKey;
uniform vec3 foilFill;
uniform vec3 foilTop;
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;

float foilHash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float foilBump(float t, float center, float width) {
  float x = (t - center) / width;
  return max(0.0, 1.0 - x * x);
}

vec3 foilSpectrum(float t) {
  return vec3(
    foilBump(t, 0.82, 0.32) + 0.4 * foilBump(t, 0.02, 0.12),
    foilBump(t, 0.5, 0.26),
    foilBump(t, 0.18, 0.24)
  );
}

vec3 foilGrating(float u, float spacing) {
  vec3 color = vec3(0.0);
  for (int m = 1; m <= 2; m++) {
    float order = float(m);
    float t = (spacing * abs(u) / order - 0.38) / 0.32;
    color += foilSpectrum(t) / order;
  }
  return color;
}

vec3 foilShard(vec2 p) {
  vec2 base = floor(p);
  float best = 9.0;
  float edge = 9.0;
  vec2 id = base;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      vec2 site = cell + vec2(foilHash(cell), foilHash(cell + 7.31)) * 0.9 + 0.05;
      float d = length(site - p);
      if (d < best) {
        edge = best;
        best = d;
        id = cell;
      } else if (d < edge) {
        edge = d;
      }
    }
  }
  return vec3(foilHash(id + 3.17), foilHash(id + 11.73), edge - best);
}
`,Ag=`
if (foilStrength > 0.0) {
  vec3 foilView = normalize(vViewPosition);
  vec3 foilNormal = normalize(normal);
  vec2 foilP = vec2(vFoilUv.x, vFoilUv.y * foilAspect);
  vec3 shard = foilShard(foilP * 26.0);
  vec2 ray = foilP - vec2(-1.6, 2.6 * foilAspect);
  float angle = atan(ray.y, ray.x) + (shard.x - 0.5) * 0.16;
  vec3 grating = normalize(vFoilX * cos(angle) + vFoilY * sin(angle));
  float spacing = 1.7 * (0.95 + shard.y * 0.1);
  vec3 rainbow = foilGrating(dot(foilKey + foilView, grating), spacing);
  rainbow += 0.6 * foilGrating(dot(foilTop + foilView, grating), spacing);
  rainbow *= 0.8 + 0.2 * smoothstep(0.0, 0.04, shard.z);
  rainbow = max(rainbow - 0.35 * min(rainbow.r, min(rainbow.g, rainbow.b)), 0.0);
  vec2 grid = foilP * 64.0;
  vec2 cell = floor(grid);
  vec2 jitter = vec2(foilHash(cell + 1.7), foilHash(cell + 9.2));
  float flake = smoothstep(0.32, 0.06, length(fract(grid) - jitter * 0.6 - 0.2)) * step(0.45, foilHash(cell + 4.4));
  vec3 facet = normalize(foilNormal + (vFoilX * (jitter.x - 0.5) + vFoilY * (jitter.y - 0.5)) * 0.8);
  float glint = pow(max(dot(reflect(-foilKey, facet), foilView), 0.0), 28.0);
  glint += 0.7 * pow(max(dot(reflect(-foilTop, facet), foilView), 0.0), 28.0);
  float fine = 1.0 - smoothstep(0.35, 0.9, max(fwidth(grid.x), fwidth(grid.y)));
  vec3 sparkle = flake * glint * fine * (vec3(0.7) + foilGrating(dot(foilKey + foilView, grating) + jitter.x * 0.4, spacing));
  float ink = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  float foil = foilStrength * (0.08 + 0.92 * smoothstep(0.04, 0.7, ink));
  float facing = clamp(dot(foilNormal, foilView), 0.0, 1.0);
  float tint = clamp(dot(rainbow, vec3(0.4)), 0.0, 1.0);
  outgoingLight = outgoingLight * (1.0 - foil * (0.3 + 0.32 * tint)) + (rainbow * 0.62 * (0.4 + 0.6 * facing) + sparkle * 1.6) * foil;
}
`,Hn=(i,t,e)=>Math.min(e,Math.max(t,i)),_s=(i,t,e)=>i+(t-i)*e,Xa=(i,t)=>{try{let e=document.createElement("canvas").getContext("2d");if(!e)return t;e.fillStyle="#000000",e.fillStyle=i;let n=e.fillStyle;if(n.startsWith("#")){let r=parseInt(n.slice(1),16);return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255]}let s=n.match(/[\d.]+/g);return!s||s.length<3?t:[Number(s[0])/255,Number(s[1])/255,Number(s[2])/255]}catch{return t}},Rg=i=>.2126*i[0]+.7152*i[1]+.0722*i[2],wr=(i,t=1)=>`rgba(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)}, ${t})`,kl=i=>{let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},Za=(i,t,e,n,s,r)=>{let o=Math.max(0,Math.min(r,n/2,s/2)),a=o*.4477;i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.bezierCurveTo(t+n-a,e,t+n,e+a,t+n,e+o),i.lineTo(t+n,e+s-o),i.bezierCurveTo(t+n,e+s-a,t+n-a,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.bezierCurveTo(t+a,e+s,t,e+s-a,t,e+s-o),i.lineTo(t,e+o),i.bezierCurveTo(t,e+a,t+a,e,t+o,e)},Tr=(i,t)=>{if(!t)return Promise.resolve(null);let e=i.get(t);if(e)return e;let n=new Promise(s=>{let r=new Image;r.crossOrigin="anonymous",r.decoding="async",r.onload=()=>s(r),r.onerror=()=>s(null),r.src=t});return i.set(t,n),n},Ol=(i,t)=>{let[e,n]=Pl[i]||Pl.portrait,s=_s(.03,Math.min(e,n)*.2,Hn(t,0,1)),r={width:.34,height:.07,y:n/2-.13},o=n/2-.055;return{width:e,height:n,radius:s,slot:r,ringY:o,hangY:o+Vl}},Cg=i=>{let{width:t,height:e,radius:n,slot:s}=i,r=new ni;Za(r,-t/2+Ce,-e/2+Ce,t-Ce*2,e-Ce*2,Math.max(n-Ce,.005));let o=new Bi;Za(o,-s.width/2-Ce,s.y-s.height/2-Ce,s.width+Ce*2,s.height+Ce*2,s.height/2+Ce),r.holes.push(o);let a=new ds(r,{depth:vs,bevelEnabled:!0,bevelThickness:Ce,bevelSize:Ce,bevelSegments:5,curveSegments:24}),l=a.groups.find(u=>u.materialIndex===1);a.setDrawRange(l.start,l.count),a.translate(0,0,-vs/2);let c=new gr(r,24),h=c.getAttribute("position"),d=c.getAttribute("uv");for(let u=0;u<h.count;u++)d.setXY(u,(h.getX(u)+t/2)/t,(h.getY(u)+e/2)/e);return d.needsUpdate=!0,{body:a,face:c}},Bl=i=>{let t=new ni,e=i*1.16;Za(t,-e/2+.014,-xs/2+.014,e-.028,xs-.028,.024);let n=new ds(t,{depth:.02,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:6,curveSegments:10});return n.translate(0,0,-.01),n},Ig=i=>{let t=Er.length,e=new Ye;e.setAttribute("position",new Te(new Float32Array(i*t*3),3)),e.setAttribute("normal",new Te(new Float32Array(i*t*3),3)),e.setAttribute("uv",new Te(new Float32Array(i*t*2),2));let n=[];for(let s=0;s<i-1;s++)for(let r=0;r<t-1;r++){let o=s*t+r;n.push(o,o+t,o+1,o+1,o+t,o+t+1)}return e.setIndex(n),e},Pg=i=>{let t=new os;t.background=new Gt(.035,.035,.04);let e=new Ni(1,1),n=[],s=(a,l,c,h=0)=>{let d=new Di({color:new Gt(a,a,a),side:Xe});n.push(d);let u=new ge(e,d);u.position.set(l[0],l[1],l[2]),u.scale.set(c[0],c[1],1),u.lookAt(0,0,0),u.rotateZ(h),t.add(u)};s(2.6,[0,4.5,8],[9,4]),s(6,[-5.5,.5,7],[.9,14]),s(4,[5,-.5,8],[.6,14]),s(3.5,[0,-1,9],[24,.35],Math.PI/3),s(2.5,[1,2.5,9],[24,.2],Math.PI/3),s(1.4,[0,6,-6],[12,4]),s(.5,[0,-7,1],[16,6]),s(.9,[8,0,-2],[4,10]);let r=new Fi(i),o=r.fromScene(t,.035);return r.dispose(),e.dispose(),n.forEach(a=>a.dispose()),o},qa=(i,t)=>{let e=new Oi(i);return e.colorSpace=we,e.anisotropy=t,e},Lg=()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");if(!e)return new Oi(t);let n=kl(7),s=Float32Array.from({length:16384},()=>n()),r=(l,c)=>{let h=0;for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++)h+=s[(c+d+128)%128*128+(l+u+128)%128];return h/9*1.6},o=e.createImageData(128,128);for(let l=0;l<128;l++)for(let c=0;c<128;c++){let h=r((c-1+128)%128,l)-r((c+1)%128,l),d=r(c,(l-1+128)%128)-r(c,(l+1)%128),u=Math.hypot(h,d,1),p=(l*128+c)*4;o.data[p]=(h/u*.5+.5)*255,o.data[p+1]=(d/u*.5+.5)*255,o.data[p+2]=(1/u*.5+.5)*255,o.data[p+3]=255}e.putImageData(o,0,0);let a=new Oi(t);return a.wrapS=En,a.wrapT=En,a.repeat.set(5,7),a},Dg=()=>{let e=kl(19),n=Float32Array.from({length:16384},()=>e()),s=l=>Math.sqrt(Math.max(0,1-4*l*l)),r=(l,c)=>{let h=(l%128+128)%128,d=(c%128+128)%128,u=h/128*8,p=d/128*8,g=Math.floor(u),y=Math.floor(p),m=u-g-.5,f=p-y-.5,w=(g+y)%2===0,S=s(m)*(.55+.45*Math.cos(f*Math.PI*(w?1:.6))),v=s(f)*(.55+.45*Math.cos(m*Math.PI*(w?.6:1)));return(w?Math.max(S,v*.7):Math.max(v,S*.7))+n[d*128+h]*.08},o=new Uint8Array(16384*4);for(let l=0;l<128;l++)for(let c=0;c<128;c++){let h=(r(c-1,l)-r(c+1,l))*1.6,d=(r(c,l-1)-r(c,l+1))*1.6,u=Math.hypot(h,d,1),p=(l*128+c)*4;o[p]=(h/u*.5+.5)*255,o[p+1]=(d/u*.5+.5)*255,o[p+2]=(1/u*.5+.5)*255,o[p+3]=255}let a=new ur(o,128,128);return a.wrapS=En,a.wrapT=En,a.magFilter=qe,a.minFilter=vn,a.generateMipmaps=!0,a.needsUpdate=!0,a},Ug=(i,t,e,n,s)=>{let r=(s==="contain"?Math.min:Math.max)(e/t.width,n/t.height),o=t.width*r,a=t.height*r;i.drawImage(t,(e-o)/2,(n-a)/2,o,a)},zl=(i,t,e,n)=>{let s=i.getContext("2d");s&&(s.fillStyle=wr(e),s.fillRect(0,0,i.width,i.height),t&&Ug(s,t,i.width,i.height,n))},Ng=(i,t,e)=>{let s=t?Math.max(64,Math.round(t.width/t.height*192)):384;i.width=192,i.height=s;let r=i.getContext("2d");if(!r)return s/192;if(r.fillStyle=wr(e),r.fillRect(0,0,192,s),t)return r.save(),r.translate(192,0),r.rotate(Math.PI/2),r.drawImage(t,0,0,s,192),r.restore(),s/192;let o=Rg(e)>.5?[0,0,0]:[1,1,1];r.fillStyle=wr(o,.05);for(let a=0;a<s;a+=4)r.fillRect(0,a,192,1);r.fillStyle=wr(o,.2);for(let a=0;a<s;a+=14)r.fillRect(192*.075,a,2,8),r.fillRect(192*.925-2,a,2,8);return s/192},Fg=()=>{let i=()=>Array.from({length:fe+1},()=>new I);return{nodes:i(),previous:i(),velocities:i(),lengths:new Float64Array(fe),impulses:new Float64Array(fe),rest:1,anchor:new I,body:{position:new I,previous:new I,velocity:new I,quaternion:new ke,previousQuaternion:new ke,angular:new I,mass:1,inverseInertia:new I(1,1,1),hang:new I},grab:null,turn:0,twist:0,twistRaw:0,calm:0}},ee={a:new I,b:new I,c:new I,d:new I,e:new I,f:new I,g:new I,pin:new I,q:new ke,r:new ke},$a=(i,t,e)=>(ee.r.copy(i.quaternion).invert(),e.copy(t).applyQuaternion(ee.r),e.set(e.x*i.inverseInertia.x,e.y*i.inverseInertia.y,e.z*i.inverseInertia.z),e.applyQuaternion(i.quaternion)),Hl=(i,t)=>{let{x:e,y:n,z:s,w:r}=i;i.x+=.5*(t.x*r+t.y*s-t.z*n),i.y+=.5*(t.y*r+t.z*e-t.x*s),i.z+=.5*(t.z*r+t.x*n-t.y*e),i.w+=.5*(-t.x*e-t.y*n-t.z*s),i.normalize()},Gl=(i,t,e)=>{let n=ee.c.crossVectors(t,e);return 1/i.mass+n.dot($a(i,n,ee.d))},Wl=(i,t,e)=>{i.position.addScaledVector(e,1/i.mass),Hl(i.quaternion,$a(i,ee.e.crossVectors(t,e),ee.f))},Og=(i,t,e,n)=>{let{nodes:s,body:r}=i,o=s[t],a=t===0?0:Ll,l=t===fe-1,c=ee.g,h=s[t+1];l&&(c.copy(r.hang).applyQuaternion(r.quaternion),h=ee.b.copy(r.position).add(c));let d=ee.a.subVectors(h,o),u=d.length(),p=u-i.rest;if(p<=0||u<1e-9)return;let g=d.divideScalar(u),y=l?Gl(r,c,g):Ll,m=(u-i.lengths[t])/e,w=(n.hold*Math.tanh(n.stiffness*p/n.hold)+n.spring*p+n.bandDamping*Math.max(0,m))*e*e-i.impulses[t];if(w<=0)return;let S=Math.min(p/(a+y),w);i.impulses[t]+=S,a&&o.addScaledVector(g,S*a),l?Wl(r,c,g.multiplyScalar(-S)):h.addScaledVector(g,-S*y)},Bg=(i,t,e)=>{let n=ee.g.copy(t.local).applyQuaternion(i.quaternion),s=ee.a.copy(e).sub(i.position).sub(n),r=s.length();if(r<1e-9)return;let o=s.divideScalar(r),a=r/Gl(i,n,o);Wl(i,n,o.multiplyScalar(a))},Ya=(i,t,e)=>{let{nodes:n,previous:s,velocities:r,body:o,anchor:a}=i;n[0].copy(a);for(let c=1;c<=fe;c++)n[c].copy(n[c-1]),e?n[c].x+=i.rest:n[c].y-=i.rest;o.quaternion.identity(),e&&o.quaternion.setFromAxisAngle(new I(0,0,1),Math.PI/2),o.hang.set(0,t.hangY,0);let l=ee.a.copy(o.hang).applyQuaternion(o.quaternion);o.position.copy(n[fe]).sub(l),o.previous.copy(o.position),o.previousQuaternion.copy(o.quaternion),o.velocity.set(0,0,0),o.angular.set(0,0,0);for(let c=0;c<=fe;c++)s[c].copy(n[c]),r[c].set(0,0,0);i.lengths.fill(i.rest),i.turn=0,i.twist=0,i.twistRaw=0,i.calm=0},zg=(i,t,e)=>{i.rest=e/fe;let{width:n,height:s}=t,r=i.body,o=vs+Ce*2;r.mass=1,r.inverseInertia.set(12/(s*s+o*o),12/(n*n+o*o),12/(n*n+s*s)),r.hang.set(0,t.hangY,0)},Vg=(i,t,e,n)=>{let s=Math.max(1,Math.ceil(t/vg-1e-6)),r=t/s,{nodes:o,previous:a,velocities:l,body:c}=i,h=e.breeze*(Math.sin(n*.53)*.7+Math.sin(n*1.31+1.7)*.3)*3,d=e.breeze*Math.sin(n*.37+.6)*2,u=i.grab,p=ee.pin,g=Math.exp(-e.nodeDrag*r),y=Math.exp(-e.linearDrag*r),m=Math.exp(-e.angularDrag*r);for(let w=0;w<s;w++){for(let _=1;_<fe;_++){let A=l[_];A.y-=e.gravity*r,A.x+=h*r,A.z+=d*r,a[_].copy(o[_]),o[_].addScaledVector(A,r)}c.previous.copy(c.position),c.previousQuaternion.copy(c.quaternion);let S=c.quaternion;if(u){let _=ee.q.copy(u.rotation).multiply(ee.r.copy(S).invert());_.w<0&&_.set(-_.x,-_.y,-_.z,-_.w);let A=ee.a.set(_.x,_.y,_.z).multiplyScalar(2*e.grip);A.addScaledVector(c.angular,-e.gripDamping),c.angular.addScaledVector($a(c,A,ee.b),r)}let v=ee.a.set(0,1,0).applyQuaternion(S),N=ee.b.set(-v.x*v.z,-v.y*v.z,1-v.z*v.z);if(N.lengthSq()>.001){let _=ee.d.set(0,0,1).applyQuaternion(S),A=Math.atan2(ee.e.crossVectors(N,_).dot(v),N.dot(_)),W=A-i.twistRaw;W>Math.PI?W-=Math.PI*2:W<-Math.PI&&(W+=Math.PI*2),i.twist+=W,i.twistRaw=A}if(!u){let _=c.angular.dot(v);c.angular.addScaledVector(v,(e.twist*(i.turn-i.twist)-e.twistDamping*_)*r)}c.velocity.y-=e.gravity*r,c.velocity.x+=h*.35*r,c.velocity.z+=d*.35*r,c.position.addScaledVector(c.velocity,r),Hl(c.quaternion,ee.f.copy(c.angular).multiplyScalar(r)),i.impulses.fill(0),u&&p.lerpVectors(u.from,u.target,(w+1)/s);for(let _=0;_<yg;_++){for(let A=0;A<fe;A++)Og(i,A,r,e);u&&Bg(c,u,p)}for(let _=1;_<fe;_++){let A=l[_].subVectors(o[_],a[_]).divideScalar(r).multiplyScalar(g);A.multiplyScalar(1/(1+e.nodeAir*A.length()*r))}c.velocity.subVectors(c.position,c.previous).divideScalar(r);let R=ee.q.copy(c.previousQuaternion).invert().premultiply(c.quaternion);c.angular.set(R.x,R.y,R.z).multiplyScalar(2/r*(R.w<0?-1:1));let C=ee.a.set(0,0,1).applyQuaternion(c.quaternion),U=c.velocity.dot(C),E=ee.b.copy(c.velocity).addScaledVector(C,-U);E.multiplyScalar(1/(1+e.air*E.length()*r)),c.velocity.copy(E).addScaledVector(C,U/(1+e.broadside*Math.abs(U)*r)).multiplyScalar(y),c.angular.multiplyScalar(m/(1+e.spinAir*c.angular.length()*r)),c.velocity.lengthSq()>3600&&c.velocity.setLength(60),c.angular.lengthSq()>1600&&c.angular.setLength(40),o[fe].copy(c.hang).applyQuaternion(c.quaternion).add(c.position);for(let _=0;_<fe;_++)i.lengths[_]=o[_].distanceTo(o[_+1])}u&&u.from.copy(u.target);let f=c.velocity.lengthSq()+c.angular.lengthSq()*.3;for(let w=1;w<fe;w++)f+=l[w].lengthSq()*.05;i.calm=f<2e-4?i.calm+t:0},kg={frontImage:void 0,backImage:void 0,imageFit:"cover",cardColor:"#ffffff",orientation:"portrait",finish:"glossy",cornerRadius:.3,size:.6,anchor:"center",strapLength:.5,strapImage:void 0,strapColor:"#111111",strapWidth:.65,metal:"silver",gravity:1,damping:.5,elasticity:.5,breeze:.5,interactive:!0,intro:!0};function Xl(i,t={}){if(!i)return null;let e={...kg,...t},n;try{n=new hr({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}n.setClearColor(0,0),n.outputColorSpace=we,n.toneMapping=Da,n.toneMappingExposure=1;let s=n.domElement;s.className="lanyard-canvas",s.setAttribute("aria-hidden","true"),i.appendChild(s);let r=Math.min(8,n.capabilities.getMaxAnisotropy()),o=new os,a=Pg(n);o.environment=a.texture;let l=new Re(Dl,1,1,100),c=new ms(16777215,1.6);c.position.set(-2.5,4,6);let h=new ms(16777215,.35);h.position.set(3,-1,4),o.add(c,h);let d=new Map,u={front:null,back:null,strap:null},p=document.createElement("canvas"),g=document.createElement("canvas"),y=document.createElement("canvas"),m=qa(p,r),f=qa(g,r),w=qa(y,r);w.wrapS=xn,w.wrapT=En;let S=Lg(),v=Dg(),N={foilStrength:{value:0},foilAspect:{value:1.4},foilKey:{value:new I},foilFill:{value:new I},foilTop:{value:new I}},R=et=>{Object.assign(et.uniforms,N),et.vertexShader=et.vertexShader.replace("#include <common>",`#include <common>
${Eg}`).replace("#include <project_vertex>",`#include <project_vertex>
${wg}`),et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
${Tg}`).replace("#include <opaque_fragment>",`${Ag}
#include <opaque_fragment>`)},C=new si({map:m,normalMap:S,normalScale:new lt(.06,.06)}),U=new si({map:f,normalMap:S,normalScale:new lt(.06,.06)});C.onBeforeCompile=R,U.onBeforeCompile=R;let E=new si,_=new ps({metalness:1}),A=new si({map:w,normalMap:v,normalScale:new lt(.7,.7),roughness:.68,sheen:1,sheenRoughness:.42,sheenColor:new Gt(.32,.32,.34),side:Xe}),W=new Sn,z=new ge(void 0,E),H=new ge(void 0,C),J=new ge(void 0,U),G=new ge(new fs(Vl,Mg,18,72),_);G.rotation.y=Math.PI/2-.7,W.add(z,H,J,G),o.add(W);let j=Ig(An),V=new ge(j,A);V.frustumCulled=!1,o.add(V);let ct=new Sn,ft=new ge(Bl(Wa),_);ft.position.y=br+xs/2-.004;let bt=new ge(new fs(br,.0105,14,40),_);ct.add(ft,bt),o.add(ct);let ot=Fg(),Yt=[],Y=new I,st=new I,wt=new cs(Yt,!1,"centripetal"),nt={width:1,height:1},yt=Ol("portrait",.3),Ut={},Nt=Wa,Xt=2,Z=0,it=performance.now(),T=0,At=!0,Q=!0,xt=!1,at=!1,It=null,vt=0,b=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1,x=()=>{let et=Xa(e.cardColor,[1,1,1]),Pt=Ul,ne=Math.round(Ul*yt.height/yt.width);(p.width!==Pt||p.height!==ne)&&(p.width=Pt,p.height=ne,g.width=Pt,g.height=ne,m.dispose(),f.dispose()),zl(p,u.front,et,e.imageFit),zl(g,u.back||u.front,et,e.imageFit),m.needsUpdate=!0,f.needsUpdate=!0,Dt()},O=()=>{Xt=Ng(y,u.strap,Xa(e.strapColor,[.07,.07,.07])),v.repeat.set(2,2*Xt),w.dispose(),w.needsUpdate=!0,Dt()},q=()=>{let et=nt.width/nt.height,Pt=yt.height/Hn(e.size,.15,.9),ne=yt.width/.72;Pt*et<ne&&(Pt=ne/et);let Zt=Pt*et;l.aspect=et,l.position.set(0,0,Pt/2/Math.tan(Dl*Math.PI/360)),l.lookAt(0,0,0),l.updateProjectionMatrix(),l.updateMatrixWorld(),N.foilKey.value.set(-2.5,4,6).normalize().transformDirection(l.matrixWorldInverse),N.foilFill.value.set(3,-1,4).normalize().transformDirection(l.matrixWorldInverse),N.foilTop.value.set(.5,4.5,8).normalize().transformDirection(l.matrixWorldInverse);let $e=((typeof e.anchor=="number"?e.anchor:xg[e.anchor]??.5)-.5)*Zt,Je=Pt/2+.2,cn=Pt/2-Pt*_s(.12,.42,Hn(e.strapLength,0,1))+(yt.hangY-yt.height/2);if(xt&&!ot.grab){let Fe=$e-ot.anchor.x;ot.body.position.x+=Fe;for(let He=1;He<=fe;He++)ot.nodes[He].x+=Fe,ot.previous[He].x+=Fe}ot.anchor.set($e,Je,0),zg(ot,yt,Je-cn),ot.nodes[0].copy(ot.anchor),ot.previous[0].copy(ot.anchor)},K=()=>{let et=`${e.orientation}|${e.cornerRadius}`;if(et!==Ut.layoutKey){yt=Ol(e.orientation,e.cornerRadius);let ue=Cg(yt);z.geometry.dispose(),H.geometry.dispose(),J.geometry.dispose(),z.geometry=ue.body,H.geometry=ue.face,J.geometry=ue.face.clone(),H.position.z=vs/2+Ce,J.rotation.y=Math.PI,J.position.z=-(vs/2+Ce),G.position.set(0,yt.ringY,0),Ut.framingKey=""}let Pt=`${et}|${e.size}|${e.anchor}|${e.strapLength}|${nt.width}|${nt.height}`;Pt!==Ut.framingKey&&(q(),xt?et!==Ut.layoutKey&&Ya(ot,yt,!1):(Ya(ot,yt,e.intro&&!b),xt=!0));let ne=`${e.frontImage}|${e.backImage}|${e.strapImage}`;if(ne!==Ut.imageKey){let ue=++vt;Promise.all([Tr(d,e.frontImage),Tr(d,e.backImage),Tr(d,e.strapImage)]).then(([cn,Fe,He])=>{!Q||ue!==vt||(u.front=cn,u.back=Fe,u.strap=He,x(),O())})}let Zt=`${et}|${e.cardColor}|${e.imageFit}`;Zt!==Ut.faceKey&&x(),e.strapColor!==Ut.strapColor&&O();let pe=Nl[e.finish]||Nl.glossy,$e=Xa(e.cardColor,[1,1,1]);[C,U].forEach(ue=>{ue.roughness=pe.roughness,ue.envMapIntensity=e.finish==="matte"?.25:1,ue.toneMapped=e.finish!=="matte",ue.metalness=pe.metalness,ue.clearcoat=pe.clearcoat,ue.clearcoatRoughness=pe.clearcoatRoughness,ue.anisotropy=pe.anisotropy}),N.foilStrength.value=pe.foil,N.foilAspect.value=yt.height/yt.width,E.color.setRGB($e[0]*.92,$e[1]*.92,$e[2]*.92,we),E.roughness=Math.min(pe.roughness,.35),E.metalness=pe.metalness,E.clearcoat=1,E.clearcoatRoughness=.08;let Je=Fl[e.metal]||Fl.silver;_.color.set(Je.color),_.roughness=Je.roughness,Nt=Wa*Hn(e.strapWidth,.4,2),Nt!==Ut.strapScale&&(ft.geometry.dispose(),ft.geometry=Bl(Nt)),Ut={layoutKey:et,framingKey:Pt,imageKey:ne,faceKey:Zt,strapColor:e.strapColor,strapScale:Nt},Dt()},X=Array.from({length:An},()=>new I),Tt=Array.from({length:An},()=>new I),ht=Sg.map(et=>[Math.cos(et),Math.sin(et)]),pt={tangent:new I,toCamera:new I,basis:new ce,up:new I,across:new I,facing:new I,end:new I},Wt=()=>{let et=ot.nodes[fe],Pt=br+xs+.05,ne=fe-1;for(;ne>0&&ot.nodes[ne].distanceTo(et)<Pt*1.1;)ne--;let Zt=pt.up.subVectors(ot.nodes[ne],et);Zt.lengthSq()<1e-8&&Zt.set(0,1,0).applyQuaternion(ot.body.quaternion),Zt.normalize(),Y.copy(et).addScaledVector(Zt,Pt),st.copy(et).addScaledVector(Zt,br+xs*.35),Yt.length=0;for(let F=0;F<=ne;F++)Yt.push(ot.nodes[F]);Yt.push(Y,st),wt.updateArcLengths();for(let F=0;F<An;F++)wt.getPointAt(F/(An-1),X[F]);let pe=wt.getLength(),$e=1-Y.distanceTo(st)/Math.max(pe,.001),Je=j.getAttribute("position"),ue=j.getAttribute("normal"),cn=j.getAttribute("uv"),Fe=Er.length,He=ot.rest*fe,ys=He/(Nt*Xt),Ar=Nt/Math.pow(Math.max(1,pe/Math.max(He,.001)),.35),{tangent:ln,toCamera:Ms,across:M,facing:L}=pt;for(let F=0;F<An;F++){ln.subVectors(X[Math.min(An-1,F+1)],X[Math.max(0,F-1)]),ln.lengthSq()<1e-12&&ln.set(0,-1,0),ln.normalize(),Ms.subVectors(l.position,X[F]).normalize();let B=Tt[F].crossVectors(Ms,ln);B.lengthSq()<1e-10&&B.copy(F>0?Tt[F-1]:ee.a.set(1,0,0)),B.normalize(),F>0&&B.dot(Tt[F-1])<0&&B.negate();let D=-ot.twist*Math.pow(Math.min(1,F/(An-1)/$e),1.3);L.crossVectors(ln,B),M.copy(B).multiplyScalar(Math.cos(D)).addScaledVector(L,Math.sin(D)),L.crossVectors(ln,M);let rt=X[F],_t=(1-F/(An-1))*ys;for(let St=0;St<Fe;St++){let Rt=F*Fe+St,Ot=(Er[St]-.5)*Ar,zt=ht[St][0],Ct=ht[St][1];Je.setXYZ(Rt,rt.x+M.x*Ot,rt.y+M.y*Ot,rt.z+M.z*Ot),ue.setXYZ(Rt,L.x*zt+M.x*Ct,L.y*zt+M.y*Ct,L.z*zt+M.z*Ct),cn.setXY(Rt,Er[St],_t)}}pt.end.copy(M),Je.needsUpdate=!0,ue.needsUpdate=!0,cn.needsUpdate=!0,M.copy(pt.end).addScaledVector(Zt,-pt.end.dot(Zt)).normalize(),L.crossVectors(M,Zt).normalize(),pt.basis.makeBasis(M,Zt,L),ct.quaternion.setFromRotationMatrix(pt.basis),ct.position.copy(et)},tt=()=>{W.position.copy(ot.body.position),W.quaternion.copy(ot.body.quaternion),Wt(),n.render(o,l)},Et=()=>{let et=40*Hn(e.gravity,0,3),Pt=Math.max(et,20),ne=Hn(e.elasticity,0,1),Zt=Hn(e.damping,0,1);return{gravity:et,hold:Pt*_s(2.2,5.5,ne),stiffness:Pt*10*fe,spring:Pt*_s(.1,.4,ne)*fe,bandDamping:Pt*_s(.3,.08,ne)*fe,linearDrag:.25*Math.pow(16,Zt),angularDrag:.5*Math.pow(12,Zt),air:.15,broadside:.5,spinAir:.03,nodeDrag:2,nodeAir:.2,twist:30,twistDamping:3,grip:40,gripDamping:6,breeze:b?0:Hn(e.breeze,0,1)}},Ft=et=>{if(Z=0,!Q)return;let Pt=Math.min(1/30,Math.max(1/240,(et-it)/1e3));it=et,T+=Pt;let ne=Et();Vg(ot,Pt,ne,T);let Zt=ot.body;Number.isFinite(Zt.position.x+Zt.position.y+Zt.position.z+Zt.quaternion.w)||(ot.grab=null,Ya(ot,yt,!1)),tt();let pe=ot.calm>1.2&&!ot.grab&&ne.breeze===0;At&&!pe&&(Z=requestAnimationFrame(Ft))},Dt=()=>{Z||!At||!Q||(ot.calm=0,it=performance.now(),Z=requestAnimationFrame(Ft))},Mt=new xr,qt=new lt,Bt=et=>{let Pt=s.getBoundingClientRect();qt.set((et.clientX-Pt.left)/Pt.width*2-1,-((et.clientY-Pt.top)/Pt.height)*2+1),Mt.setFromCamera(qt,l)},Qt=()=>(W.updateMatrixWorld(),Mt.intersectObjects([z,H,J],!1)[0]||null),P=et=>{let Pt=et||"";document.body.style.cursor!==Pt&&(document.body.style.cursor=Pt)},mt=et=>{let Pt=ot.body,ne=ee.a.set(0,1,0).applyQuaternion(Pt.quaternion),Zt=ot.turn>0?-1:1;if(ot.turn===0){let pe=ee.c.subVectors(et,l.position).normalize();Zt=ee.b.subVectors(et,Pt.position).cross(pe).dot(ne)<0?-1:1}ot.turn=ot.turn===0?Math.PI*Zt:0,Pt.angular.addScaledVector(ne,bg*Zt)},k=et=>{let Pt=s.getBoundingClientRect();return et.clientX>=Pt.left&&et.clientX<=Pt.right&&et.clientY>=Pt.top&&et.clientY<=Pt.bottom},$=et=>{if(!e.interactive||et.button>0||!k(et))return;Bt(et);let Pt=Qt();Pt&&(ot.grab={local:Pt.point.clone().sub(ot.body.position).applyQuaternion(ot.body.quaternion.clone().invert()),rotation:ot.body.quaternion.clone(),reach:Pt.distance,from:Pt.point.clone(),target:Pt.point.clone()},It={x:et.clientX,y:et.clientY,time:performance.now(),point:Pt.point.clone()},P("grabbing"),et.preventDefault(),Dt())},gt=et=>{if(!e.interactive)return;if(ot.grab){Bt(et),It&&Math.hypot(et.clientX-It.x,et.clientY-It.y)>6&&(It=null),Mt.ray.at(ot.grab.reach,ot.grab.target),et.preventDefault(),Dt();return}if(et.pointerType==="touch"||!k(et)){at&&(at=!1,P(""));return}Bt(et);let Pt=!!Qt();Pt!==at&&(at=Pt,P(Pt?"grab":""))},ut=et=>{ot.grab&&(ot.grab=null,It&&et.type==="pointerup"&&performance.now()-It.time<450&&mt(It.point),It=null,P(at&&et.pointerType!=="touch"?"grab":""),Dt())},Vt=et=>{!e.interactive||et.touches.length!==1||k(et.touches[0])&&(Bt(et.touches[0]),Qt()&&et.preventDefault())};s.style.pointerEvents="none",document.addEventListener("pointerdown",$,!0),document.addEventListener("pointermove",gt,{passive:!1}),document.addEventListener("pointerup",ut),document.addEventListener("pointercancel",ut),document.addEventListener("touchstart",Vt,{passive:!1});let re=()=>{nt.width=Math.max(1,i.clientWidth),nt.height=Math.max(1,i.clientHeight),n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setSize(nt.width,nt.height,!1),K(),tt()},_e=new ResizeObserver(re);_e.observe(i);let Jt=new IntersectionObserver(et=>{At=et[0].isIntersecting,At&&(document.querySelector("#gameHub.in-flight")?window.addEventListener("sheet-settled",Dt,{once:!0}):Dt())});Jt.observe(i);let Ie=()=>{document.hidden||Dt()};return document.addEventListener("visibilitychange",Ie),re(),{update(et){Object.assign(e,et),K()},destroy(){Q=!1,cancelAnimationFrame(Z),_e.disconnect(),Jt.disconnect(),document.removeEventListener("visibilitychange",Ie),document.removeEventListener("pointerdown",$,!0),document.removeEventListener("pointermove",gt),document.removeEventListener("pointerup",ut),document.removeEventListener("pointercancel",ut),document.removeEventListener("touchstart",Vt),document.body.style.cursor="",[z,H,J,G,ft,bt,V].forEach(et=>{et.geometry&&et.geometry.dispose()}),[C,U,E,_,A].forEach(et=>et.dispose()),[m,f,w,S,v].forEach(et=>et.dispose()),a.dispose(),n.dispose(),s.parentNode&&s.parentNode.removeChild(s)}}}async function ql({avatar:i,qr:t,name:e,uid:n,stats:s}){let r=new Map,[o,a]=await Promise.all([i,t].map(S=>Tr(r,S))),l=document.createElement("canvas");l.width=1024,l.height=1440;let c=l.getContext("2d"),h="#ff90b7",d="#65efd6",u="#f5faff",p="#b9cce2";function g(S,v,N,R,C,U){c.fillStyle=U,c.beginPath(),c.roundRect(S,v,N,R,C),c.fill()}function y(S,v,N,R,C,U=700){c.textAlign="center",c.font=U+" "+R+"px StudioLatin,StudioCN,sans-serif",c.fillStyle=C,c.fillText(S,v,N)}function m(){let S=c.createLinearGradient(0,0,0,540);["#101627","#354569","#ad779e","#ffb195"].forEach((v,N)=>S.addColorStop(N/3,v)),g(0,0,1024,1440,0,"#101c2d"),g(0,0,1024,540,0,S);for(let v=1;v<55;v++)g(v*197%1024,150+v*v*17%245,5,5,0,"#ffffff85");for(let v=0;v<32;v++){let N=386+Math.sin(v*.55)*52+v*23%51;g(v*32,N,32,550-N,0,"#534865");let R=478+Math.sin(v*.37)*42+v*19%49;g(v*32,R,32,560-R,0,"#101c2d"),v%3===1&&g(v*32+10,R+22,10,14,0,"#eeb996")}g(0,540,1024,900,0,"#101c2d"),c.strokeStyle="#a7dcff66",c.lineWidth=5,c.beginPath(),c.roundRect(14,14,996,1412,67),c.stroke(),y("BILIBILI",183,112,54,u,900),y("LV6",877,112,54,h,900)}m(),g(299,231,426,426,213,"#101c2d");let f=c.createLinearGradient(320,260,680,630);f.addColorStop(0,h),f.addColorStop(1,d),g(312,244,400,400,200,f),c.save(),c.beginPath(),c.arc(512,444,187,0,Math.PI*2),c.clip(),c.drawImage(o,325,257,374,374),c.restore(),y(e,512,774,100,u),g(229,821,216,84,42,"#543049"),y("\u5927\u4F1A\u5458",337,882,52,h),y("UID "+n,635,881,50,p,500),s.forEach(([S,v],N)=>{let R=208+N*304;y(S,R,1064,94,N===1?h:u),y(v,R,1159,58,p,500),N<2&&g(R+150,1006,4,130,2,"#33445a")}),g(94,1232,836,136,68,"#163b43"),y("\u70B9\u51FB\u7FFB\u9762  \xB7  \u626B\u7801\u5173\u6CE8",512,1321,56,d);let w=l.toDataURL();return m(),g(83,211,858,858,48,"white"),c.drawImage(a,312,545,482,482,161,289,702,702),y("\u626B\u7801\u5173\u6CE8\u6211\u7684 B \u7AD9",512,1190,76,u),y(e+"  \xB7  \u70B9\u51FB\u8FD4\u56DE",512,1320,55,d),{front:w,back:l.toDataURL()}}var Yl="data:image/webp;base64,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";var Zl="data:image/webp;base64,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";(async function(){let i=document.getElementById("heroLanyard");if(!i)return;let t=matchMedia("(min-width:1280px)"),e=document.querySelector(".nav-cta");function n(){let c=i.getBoundingClientRect(),h=e.getBoundingClientRect(),d=Math.min(236,Math.max(156,innerWidth*.116));return{anchor:c.width?(h.left+h.width/2-c.left)/c.width:.9,size:d/918}}let s=await ql({avatar:Yl,qr:Zl,name:"\u5B64\u72EC\u7684red\u5C18",uid:"519223893",stats:[["457","\u5173\u6CE8"],["2218","\u7C89\u4E1D"],["58","\u52A8\u6001"]]}),r=document.createElement("button");r.type="button",r.className="badge-mini",r.setAttribute("aria-label","\u70B9\u51FB\u7FFB\u9762\u67E5\u770B B \u7AD9\u4E8C\u7EF4\u7801"),r.innerHTML='<img alt="\u5B64\u72EC\u7684red\u5C18"><img alt="B \u7AD9\u4E8C\u7EF4\u7801">',r.children[0].src=s.front,r.children[1].src=s.back,i.append(r);let o,a=!1;r.onpointerdown=c=>{a=!1,o=[c.clientX,c.clientY],r.setPointerCapture(c.pointerId)},r.onpointermove=c=>{if(!o)return;let h=c.clientX-o[0],d=c.clientY-o[1];Math.hypot(h,d)>5&&(a=!0),a&&(r.style.transition="none",r.style.transform="translate("+h+"px,"+d+"px) rotate("+-h*.1+"deg)")},r.onlostpointercapture=()=>{o=null,r.style.transition="",r.style.transform=""},r.onclick=c=>{(!a||!c.detail)&&r.classList.toggle("flipped")},t.matches||await new Promise(c=>t.addEventListener("change",c,{once:!0}));try{i.__lanyard=Xl(i,{frontImage:s.front,backImage:s.back,cardColor:"#0d1523",cornerRadius:.32,...n(),strapLength:.46,strapWidth:.72,strapColor:"#0e1822",metal:"silver",finish:"matte",gravity:1,damping:.56,elasticity:.58,breeze:.16,intro:!1})}catch(c){console.warn("3D \u540A\u724C\u5207\u6362\u4E3A\u8F7B\u91CF\u7248",c)}if(!i.__lanyard){i.querySelector("canvas")?.remove();return}i.classList.add("has-3d");let l=new ResizeObserver(()=>{i.clientWidth&&i.__lanyard.update(n())});l.observe(i),l.observe(e),l.observe(document.documentElement)})();})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
