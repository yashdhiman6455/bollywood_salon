import{W as oo,P as no,S as Tt,a as so,M as y,O as ao,B as ye,F as Y,D as ro,R as io,L as co,b as lo,H as Ft,U as uo,c as ze,d as po,e as mo,C as R,f as Ze,V as ne,g as Ce,N as fo,h as Re,i as b,j as ho,k as vo,l as At,m as Ue,n as wo,o as Me,p as ue,I as go,q as _e,r as Ct,G as B,s as Ie,E as We,T as J,t as $,u as ce,v as Fe,w as oe,x as fe,y as xo,z as yo,A as De,J as ot,K as bo,Q as ae,X as le,Y as kt,Z as Mo,_ as So,$ as nt,a0 as zo,a1 as st,a2 as To,a3 as Fo,a4 as Ao,a5 as Co,a6 as dt}from"./three-V7h9pN1r.js";function Ne(t,e){let s;try{s=new oo({canvas:t,alpha:!0,antialias:!0})}catch{return null}s.shadowMap.enabled=!0,s.shadowMap.type=no;const n=new Tt,r=new so(32,1,.1,40);r.position.z=7;const a=e({scene:n,camera:r,renderer:s}),i=window.matchMedia("(prefers-reduced-motion: reduce)"),o={x:0,y:0},l={x:0,y:0};let c=0,u=0,p=0,w=!1,f=1,h=0,g=0,m=120;const d=T=>{const C=i.matches,L=1-Math.exp(-T*4);l.x+=(o.x-l.x)*L,l.y+=(o.y-l.y)*L,C||(c+=T),a.frame({delta:T,time:c,pointer:C?{x:0,y:0}:l,still:C});const{finish:W}=a;if(!W){s.render(n,r);return}a.render?a.render(W):W.draw(n),W.develop(c)},v=T=>{if(m-- >0||T>250||f<=.4||(h++,g+=T,g<1e3))return;const C=g/h>25;h=g=0,C&&(f*=.75,a.lighten?.(f),a.finish?.lighten(f),k())},x=T=>{v(T-u),d(Math.min(.05,Math.max(0,(T-u)/1e3))),u=T,p=requestAnimationFrame(x)},z=()=>{cancelAnimationFrame(p),i.matches?d(0):w&&(u=performance.now(),p=requestAnimationFrame(x))},k=()=>{const T=Math.max(1,t.clientWidth),C=Math.max(1,t.clientHeight);s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)*f),s.setSize(T,C,!1),a.finish?.resize(),r.aspect=T/C,a.resize?.(r.aspect,T,C),r.updateProjectionMatrix(),d(0)},S=T=>{if(T.pointerType!=="mouse"||!w)return;const C=t.getBoundingClientRect();o.x=Math.max(-1,Math.min(1,(T.clientX-C.left)/C.width*2-1)),o.y=Math.max(-1,Math.min(1,(T.clientY-C.top)/C.height*2-1))},M=()=>{i.matches&&w&&d(0)},A=new ResizeObserver(k),D=new IntersectionObserver(([T])=>{w=T.isIntersecting,z()});return A.observe(t),D.observe(t),window.addEventListener("pointermove",S,{passive:!0}),window.addEventListener("scroll",M,{passive:!0}),i.addEventListener("change",z),{refresh:()=>{i.matches&&d(0)},dispose:()=>{cancelAnimationFrame(p),A.disconnect(),D.disconnect(),window.removeEventListener("pointermove",S),window.removeEventListener("scroll",M),i.removeEventListener("change",z),a.dispose?.(),a.finish?.dispose(),s.dispose()}}}const ko=new ao(-1,1,1,-1,0,1);class _o extends ye{constructor(){super(),this.setAttribute("position",new Y([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Y([0,2,0,0,2,0],2))}}const Lo=new _o;class Po{constructor(e){this._mesh=new y(Lo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ko)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const _=256;function at(t){let e=t;return()=>(e=(e*1664525+1013904223)%4294967296)/4294967296}function xe(t,e,s){const n=at(s),r=Float32Array.from({length:t*e},n),a=i=>i*i*(3-2*i);return(i,o)=>{const l=i*t,c=o*e,u=Math.floor(l),p=Math.floor(c),w=a(l-u),f=a(c-p),h=(d,v)=>r[v%e*t+d%t],g=h(u,p)+(h(u+1,p)-h(u,p))*w,m=h(u,p+1)+(h(u+1,p+1)-h(u,p+1))*w;return g+(m-g)*f}}function Ge(t,e){const s=new Float32Array(_*_);for(let l=0;l<_;l++)for(let c=0;c<_;c++)s[l*_+c]=t(c/_,l/_);const n=[xe(4,4,3),xe(8,8,4),xe(16,16,5),xe(32,32,6)],r=(l,c)=>s[(c+_)%_*_+(l+_)%_],a=l=>Math.max(0,Math.min(255,Math.round(l))),i=new Uint8Array(_*_*4);for(let l=0;l<_;l++)for(let c=0;c<_;c++){const u=(l*_+c)*4;let p=0;n.forEach((w,f)=>p+=w(c/_,l/_)/2**(f+1)),i[u]=a(128+(r(c+1,l)-r(c-1,l))*e*127),i[u+1]=a(128+(r(c,l+1)-r(c,l-1))*e*127),i[u+2]=a(r(c,l)*255),i[u+3]=a(p/.9375*255)}const o=new ro(i,_,_);return o.wrapS=o.wrapT=io,o.magFilter=co,o.minFilter=lo,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}function Ro(){const e=at(21),s=Float32Array.from({length:676*2},e);return Ge((n,r)=>{const a=n*26,i=r*26;let o=9,l=9;for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++){const p=Math.floor(a)+u,w=Math.floor(i)+c,f=((w+26)%26*26+(p+26)%26)*2,h=Math.hypot(p+.15+s[f]*.7-a,w+.15+s[f+1]*.7-i);h<o?[o,l]=[h,o]:h<l&&(l=h)}return .35+.4*Math.min(1,(l-o)*2.6)-.35*Math.exp(-((o/.2)**2))},1.5)}function Uo(){return Ge((e,s)=>{const n=e*32,r=s*32,a=(Math.floor(n)+Math.floor(r))%4<2,i=o=>Math.sin(Math.PI*(o-Math.floor(o)));return a?.45+.5*i(n):.15+.5*i(r)},.8)}function Do(){const t=xe(5,128,31),e=xe(9,256,32);return Ge((s,n)=>t(s,n)*.55+e(s,n)*.45,.5)}function Bo(){const t=at(41),e=[];for(let n=0;n<5e3&&e.length<150;n++){const r=.007+.03*t()**3.2,a=t(),i=t(),o=(l,c)=>Math.min(Math.abs(l-c),1-Math.abs(l-c));e.every(l=>Math.hypot(o(a,l[0]),o(i,l[1]))>(r+l[2])*1.15)&&e.push([a,i,r])}const s=new Float32Array(_*_);for(const[n,r,a]of e){const i=Math.ceil(a*_)+1;for(let o=-i;o<=i;o++)for(let l=-i;l<=i;l++){const c=Math.round(n*_)+l,u=Math.round(r*_)+o,p=Math.hypot(c/_-n,u/_-r)/a;p<1&&(s[(u+_)%_*_+(c+_)%_]=Math.sqrt(1-p*p)*Math.min(1,a/.02))}}return Ge((n,r)=>s[Math.round(r*_)*_+Math.round(n*_)],2.2)}const pt=new Map,Le=t=>()=>{let e=pt.get(t);return e||pt.set(t,e=t()),e},me={skin:Le(Ro),cloth:Le(Uo),brushed:Le(Do),drops:Le(Bo)},_t=`
  varying vec3 vSpot, vFacing;
`,Lt=`
  varying vec3 vSpot, vFacing;
  uniform mat3 normalMatrix;
  /** xyz: slope in object space. w: height. */
  vec4 relief(sampler2D map, vec3 p, vec3 facing) {
    vec3 w = pow(abs(facing), vec3(4.0));
    w /= w.x + w.y + w.z + 1e-5;
    vec4 a = texture2D(map, p.zy), b = texture2D(map, p.xz), c = texture2D(map, p.xy);
    vec2 sa = a.xy * 2.008 - 1.008, sb = b.xy * 2.008 - 1.008, sc = c.xy * 2.008 - 1.008;
    return vec4(
      w.x * vec3(0.0, sa.y, sa.x) + w.y * vec3(sb.x, 0.0, sb.y) + w.z * vec3(sc.xy, 0.0),
      dot(w, vec3(a.z, b.z, c.z)));
  }
  vec3 tilt(vec3 n, vec3 slope) {
    vec3 s = normalMatrix * slope;
    s *= length(slope) / max(length(s), 1e-5);
    return normalize(n - (s - n * dot(s, n)));
  }
`;function qe(t,{map:e,scale:s,bump:n,rough:r,wet:a=0}){const i=o=>o.toFixed(3);return t.onBeforeCompile=o=>{o.uniforms.uDetail={value:me[e]()},o.uniforms.uDrops={value:me.drops()},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${_t}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSpot = position;
vFacing = normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDetail, uDrops;
${Lt}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        vec4 grain = relief(uDetail, vSpot * ${i(s)}, normalize(vFacing));
        vec4 beads = relief(uDrops, vSpot * 1.9, normalize(vFacing)) * ${i(a)};
        float water = smoothstep(0.02, 0.2, beads.w);
        roughnessFactor = clamp(roughnessFactor + (grain.w - 0.5) * ${i(r)}, 0.04, 1.0);
        roughnessFactor = mix(roughnessFactor, 0.05, water);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = tilt(normal, grain.xyz * ${i(n)} * (1.0 - water) + beads.xyz * 0.8);`).replace("#include <clearcoat_normal_fragment_maps>",`#ifdef USE_CLEARCOAT
          clearcoatNormal = tilt(clearcoatNormal, beads.xyz);
        #endif`)},t.customProgramCacheKey=()=>[e,s,n,r,a].join(),t}const Eo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Io=`
  #include <packing>
  varying vec2 vUv;
  uniform sampler2D tDepth, tNoise;
  uniform mat4 uUnproject;
  uniform vec3 uEye, uForward, uAir, uLamp, uAim;
  uniform vec4 uBodies[2];
  uniform vec2 uClip, uEdge;
  uniform float uTime, uDensity, uBeam;

  // How much lamp light gets past the heads to this point.
  float lit(vec3 p) {
    vec3 to = uLamp - p;
    float reach = length(to);
    to /= reach;
    float light = smoothstep(0.86, 0.97, dot(-to, normalize(uAim - uLamp)));
    for (int i = 0; i < 2; i++) {
      vec3 c = uBodies[i].xyz - p;
      float along = dot(c, to);
      float miss = length(c - to * along) / max(uBodies[i].w, 0.001);
      if (along > 0.0) light *= mix(1.0, smoothstep(0.7, 1.25, miss), step(0.001, uBodies[i].w));
    }
    return light;
  }

  void main() {
    vec4 far = uUnproject * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
    vec3 ray = normalize(far.xyz / far.w - uEye);
    float depth = -perspectiveDepthToViewZ(texture2D(tDepth, vUv).x, uClip.x, uClip.y) / dot(ray, uForward);
    float near = 5.9, end = min(11.5, depth);
    float stride = max(0.0, end - near) / float(STEPS);
    float shift = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float through = 1.0, glow = 0.0;
    for (int i = 0; i < STEPS; i++) {
      vec3 p = uEye + ray * (near + stride * (float(i) + shift));
      float mist = texture2D(tNoise, p.xy * 0.13 + vec2(uTime * 0.012, p.z * 0.07)).a
                 * texture2D(tNoise, p.zy * 0.21 - vec2(uTime * 0.016, p.x * 0.05)).a * 4.0;
      float low = 0.55 + 0.75 * smoothstep(0.8, -2.0, p.y);
      float d = uDensity * smoothstep(0.35, 1.7, mist) * low * stride;
      float keep = exp(-d);
      glow += through * (1.0 - keep) * (0.5 + uBeam * lit(p));
      through *= keep;
    }
    // Thins out at the edges, so the canvas has no visible border.
    float border = smoothstep(0.0, uEdge.y, 1.0 - vUv.y) * smoothstep(0.0, uEdge.x, min(vUv.x, 1.0 - vUv.x));
    gl_FragColor = vec4(uAir * glow, 1.0 - through) * border;
  }
`,Wo=`
  varying vec2 vUv;
  uniform sampler2D tFrom;
  uniform vec2 uTexel;
  uniform float uBright;
  vec3 tap(vec2 uv) {
    vec3 c = min(texture2D(tFrom, uv).rgb, vec3(5.0));
    float peak = max(c.r, max(c.g, c.b));
    return c * mix(1.0, smoothstep(1.0, 2.4, peak), uBright);
  }
  void main() {
    vec3 c = tap(vUv) * 4.0;
    c += tap(vUv + uTexel) + tap(vUv - uTexel) + tap(vUv + uTexel * vec2(1, -1)) + tap(vUv + uTexel * vec2(-1, 1));
    gl_FragColor = vec4(c / 8.0, 1.0);
  }
`,No=`
  varying vec2 vUv;
  uniform sampler2D tFrom, tSame;
  uniform vec2 uTexel;
  void main() {
    vec3 c = vec3(0.0);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) {
      float w = (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0);
      c += texture2D(tFrom, vUv + uTexel * vec2(x, y)).rgb * w;
    }
    gl_FragColor = vec4(c / 16.0 * 0.8 + texture2D(tSame, vUv).rgb, 1.0);
  }
`,Go=`
  varying vec2 vUv;
  uniform sampler2D tScene, tFog, tGlow;
  uniform vec2 uFogTexel;
  uniform vec3 uBack, uShade, uLight;
  uniform float uGlow, uTime;

  vec3 grade(vec3 c) {
    c = max(c, 0.0);
    // Contrast around mid grey, cool shadows, warm highlights.
    c = 0.18 * pow(c / 0.18, vec3(1.07));
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c *= mix(uShade, uLight, smoothstep(0.01, 0.5, l));
    c = max(mix(vec3(l), c, 1.02), 0.0);
    // Highlights roll off like film instead of clipping.
    return mix(c, 0.72 + 0.28 * (1.0 - exp(-(c - 0.72) / 0.28)), step(0.72, c));
  }

  void main() {
    vec4 s = texture2D(tScene, vUv);
    vec4 fog = texture2D(tFog, vUv) * 2.0;
    for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2)
      fog += texture2D(tFog, vUv + uFogTexel * vec2(x, y) * 1.5) * 1.5;
    fog /= 8.0;
    vec3 glow = texture2D(tGlow, vUv).rgb * uGlow;

    float a = s.a * (1.0 - fog.a) + fog.a;
    vec3 c = (s.rgb * (1.0 - fog.a) + fog.rgb) / max(a, 1e-4);
    vec3 solid = linearToOutputTexel(vec4(grade(c + glow), 1.0)).rgb;
    // Over the bare page, glow adds only what it would add to that colour.
    vec3 spill = linearToOutputTexel(vec4(min(uBack + glow, 1.0), 1.0)).rgb - linearToOutputTexel(vec4(uBack, 1.0)).rgb;
    vec3 rgb = solid * a + spill * (1.0 - a);
    a = max(a, max(rgb.r, max(rgb.g, rgb.b)) * step(0.002, max(spill.r, max(spill.g, spill.b))));
    float noise = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    gl_FragColor = vec4(rgb + noise * 0.018 * a, a);
  }
`;function rt(t,e){const s=t.extensions.has("EXT_color_buffer_float")?Ft:uo,n={depthBuffer:!1,type:s},r=new ze(1,1,{samples:4,type:s,depthTexture:new po(1,1,mo)}),a=new ze(1,1,n),i=5,o=Array.from({length:i},()=>new ze(1,1,n)),l=Array.from({length:i-1},()=>new ze(1,1,n)),c=new ne,u=(d,v,x={})=>new Ce({vertexShader:Eo,fragmentShader:d,uniforms:v,defines:x,depthTest:!1,depthWrite:!1,blending:fo}),p=u(Io,{tDepth:{value:r.depthTexture},tNoise:{value:me.skin()},uUnproject:{value:new Ze},uEye:{value:new b},uForward:{value:new b},uAir:{value:new R("#7cc4c0")},uLamp:{value:new b(-3.4,4.6,1.2)},uAim:{value:new b(.6,-1,0)},uBodies:{value:[new Re,new Re]},uClip:{value:new ne},uEdge:{value:new ne(1e-4,1e-4)},uTime:{value:0},uDensity:{value:.1},uBeam:{value:1.6}},{STEPS:16}),w=u(Wo,{tFrom:{value:null},uTexel:{value:new ne},uBright:{value:1}}),f=u(No,{tFrom:{value:null},tSame:{value:null},uTexel:{value:new ne}}),h=u(Go,{tScene:{value:r.texture},tFog:{value:a.texture},tGlow:{value:l[0].texture},uFogTexel:{value:new ne},uBack:{value:new R("#0b3b41")},uShade:{value:new R(.9,1.02,1.07)},uLight:{value:new R(1.02,1,.965)},uGlow:{value:.24},uTime:{value:0}}),g=new Po,m=(d,v)=>{g.material=d,t.setRenderTarget(v),g.render(t)};return{air:p.uniforms.uAir.value,back:h.uniforms.uBack.value,bodies:p.uniforms.uBodies.value,density:p.uniforms.uDensity,edge:p.uniforms.uEdge.value,beam:p.uniforms.uBeam,glow:h.uniforms.uGlow,resize:()=>{t.getDrawingBufferSize(c);const d=v=>[Math.max(1,Math.ceil(c.x/v)),Math.max(1,Math.ceil(c.y/v))];r.setSize(c.x,c.y),a.setSize(...d(3)),o.forEach((v,x)=>v.setSize(...d(2**(x+1)))),l.forEach((v,x)=>v.setSize(...d(2**(x+1)))),h.uniforms.uFogTexel.value.set(1/a.width,1/a.height)},draw:(d,v=0,x=1)=>{const z=Math.round(r.width*v),k=Math.round(r.width*x)-z;k<=0||(r.scissorTest=v>0||x<1,r.scissor.set(z,0,k,r.height),t.setRenderTarget(r),t.render(d,e))},develop:d=>{const v=p.uniforms;v.uUnproject.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),v.uEye.value.setFromMatrixPosition(e.matrixWorld),e.getWorldDirection(v.uForward.value),v.uClip.value.set(e.near,e.far),v.uTime.value=h.uniforms.uTime.value=d,m(p,a);let x=r;o.forEach((z,k)=>{w.uniforms.tFrom.value=x.texture,w.uniforms.uTexel.value.set(1/x.width,1/x.height),w.uniforms.uBright.value=k===0?1:0,m(w,z),x=z});for(let z=i-2;z>=0;z--)f.uniforms.tFrom.value=x.texture,f.uniforms.tSame.value=o[z].texture,f.uniforms.uTexel.value.set(1/x.width,1/x.height),m(f,l[z]),x=l[z];m(h,null)},lighten:d=>{p.defines.STEPS=d<.6?6:10,p.needsUpdate=!0},dispose:()=>{r.depthTexture?.dispose(),[r,a,...o,...l].forEach(d=>d.dispose()),[p,w,f,h].forEach(d=>d.dispose()),g.dispose()}}}class He extends y{constructor(e,s={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,r=s.color!==void 0?new R(s.color):new R(8355711),a=s.textureWidth||512,i=s.textureHeight||512,o=s.clipBias||0,l=s.shader||He.ReflectorShader,c=s.multisample!==void 0?s.multisample:4,u=new vo,p=new b,w=new b,f=new b,h=new Ze,g=new b(0,0,-1),m=new Re,d=new b,v=new b,x=new Re,z=new Ze,k=new ze(a,i,{samples:c,type:Ft}),S=new Ce({name:l.name!==void 0?l.name:"unspecified",uniforms:ho.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=k.texture,S.uniforms.color.value=r,S.uniforms.textureMatrix.value=z,this.material=S,this.onBeforeRender=function(M,A,D){const T=this.getReflectionCamera(D);if(w.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(D.matrixWorld),h.extractRotation(n.matrixWorld),p.set(0,0,1),p.applyMatrix4(h),d.subVectors(w,f),d.dot(p)>0===!0&&this.forceUpdate===!1)return;d.reflect(p).negate(),d.add(w),h.extractRotation(D.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(f),v.subVectors(w,g),v.reflect(p).negate(),v.add(w),T.position.copy(d),T.up.set(0,1,0),T.up.applyMatrix4(h),T.up.reflect(p),T.lookAt(v),T.far=D.far,T.updateMatrixWorld(),T.projectionMatrix.copy(D.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,z.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),z.multiply(T.projectionMatrix),z.multiply(T.matrixWorldInverse),z.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(p,w),u.applyMatrix4(T.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const L=T.projectionMatrix;T.isOrthographicCamera?(x.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],x.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],x.z=-D.far,x.w=1):(x.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],x.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],x.z=-1,x.w=(1+L.elements[10])/L.elements[14]),m.multiplyScalar(2/m.dot(x)),L.elements[2]=m.x,L.elements[6]=m.y,T.isOrthographicCamera?(L.elements[10]=m.z-o,L.elements[14]=m.w-1):(L.elements[10]=m.z+1-o,L.elements[14]=m.w),n.visible=!1;const W=M.getRenderTarget(),U=M.xr.enabled,F=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(k),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(A,T),M.xr.enabled=U,M.shadowMap.autoUpdate=F,M.setRenderTarget(W);const N=D.viewport;N!==void 0&&M.state.viewport(N),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return k},this.dispose=()=>{super.dispose(),k.dispose(),n.material.dispose()},this.getReflectionCamera=function(M){let A=this._reflectionCameras.get(M);return A===void 0&&(A=M.clone(),this._reflectionCameras.set(M,A)),A}}}He.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function qo(){const t=new He(new At(26,9),{color:"#0a2b30",textureWidth:1024,textureHeight:512,shader:{name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tNoise:{value:null},uTime:{value:0}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 vMirror;
        varying vec3 vWorld;
        void main() {
          vMirror = textureMatrix * vec4(position, 1.0);
          vec4 world = modelMatrix * vec4(position, 1.0);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,fragmentShader:`
        uniform vec3 color;
        uniform sampler2D tDiffuse, tNoise;
        uniform float uTime;
        varying vec4 vMirror;
        varying vec3 vWorld;
        void main() {
          vec2 ground = vWorld.xz;
          float damp = texture2D(tNoise, ground * 0.16).a;
          float puddle = smoothstep(0.42, 0.56, damp);
          vec2 ripple = vec2(
            texture2D(tNoise, ground * 0.31 + uTime * 0.011).a - texture2D(tNoise, ground * 0.37 - uTime * 0.013).a,
            texture2D(tNoise, ground * 0.43 - uTime * 0.012).a - 0.5);
          vec2 at = vMirror.xy / vMirror.w + ripple * mix(0.05, 0.016, puddle);
          // Reflections smear towards the viewer, more where the floor is only damp.
          float smear = mix(0.05, 0.007, puddle);
          vec4 seen = vec4(0.0);
          for (int i = -3; i <= 3; i++) seen += texture2D(tDiffuse, at + vec2(float(i) * 0.15, float(i)) * smear * 0.33);
          seen /= 7.0;
          vec3 eye = normalize(cameraPosition - vWorld);
          float fresnel = 0.28 + 0.72 * pow(1.0 - max(0.0, eye.y), 4.0);
          float edge = smoothstep(-5.4, -2.6, vWorld.z) * smoothstep(13.0, 6.0, abs(vWorld.x));
          vec3 mirrored = min(seen.rgb, 3.0) * fresnel * mix(0.45, 1.0, puddle);
          float body = 0.55 * edge;
          gl_FragColor = vec4((color * body + mirrored * edge), max(body, seen.a * fresnel * edge));
          #include <colorspace_fragment>
        }
      `}}),e=t.material;return e.uniforms.tNoise.value=me.skin(),e.transparent=!0,e.premultipliedAlpha=!0,t.rotation.x=-Math.PI/2,t.position.z=-1,{floor:t,tint:e.uniforms.color.value,update:s=>e.uniforms.uTime.value=s,dispose:()=>{t.dispose(),t.geometry.dispose()}}}const Ho=`
  attribute vec3 aHome;
  attribute vec4 aSeed;
  uniform float uTime, uForm, uFade;
  varying float vAlpha;
  const float TAU = 6.2831853;

  void main() {
    float t = clamp(uForm * 1.7 - aSeed.x * 0.7, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 away = aHome + 0.16 * vec3(
      sin(uTime * 0.23 + aSeed.y * TAU), cos(uTime * 0.19 + aSeed.z * TAU), sin(uTime * 0.17 + aSeed.w * TAU));
    // Swirl in around the head instead of flying straight at it.
    float spin = (1.0 - t) * 2.2;
    away.xz = mat2(cos(spin), -sin(spin), sin(spin), cos(spin)) * away.xz;
    // A few grains never settle; they stay in the air.
    float loose = step(0.95, aSeed.z);
    vec4 view = modelViewMatrix * vec4(mix(away, position, t * (1.0 - loose)), 1.0);
    vAlpha = mix(1.0 - uFade, 0.55 + 0.45 * sin(uTime + aSeed.y * TAU), loose);
    gl_PointSize = 2.4 * (0.6 + aSeed.w) * 7.0 / -view.z;
    gl_Position = projectionMatrix * view;
  }
`,Vo=`
  uniform vec3 uDust;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5 || vAlpha < 0.01) discard;
    gl_FragColor = vec4(uDust, vAlpha * smoothstep(0.5, 0.15, d));
    #include <colorspace_fragment>
  }
`;function mt(t,e){const s=e.getAttribute("position"),n=new Float32Array(t*3),r=new Float32Array(t*3),a=Float32Array.from({length:t*4},Math.random);for(let u=0;u<t;u++){const p=Math.floor(Math.random()*s.count);n.set([s.getX(p),s.getY(p),s.getZ(p)],u*3);const w=1+3.2*Math.cbrt(Math.random()),f=Math.random()*Math.PI*2,h=Math.random()*2-1,g=Math.sqrt(1-h*h);r.set([Math.cos(f)*g*w*1.3,h*w,Math.sin(f)*g*w*.7],u*3)}const i=new ye;i.setAttribute("position",new Y(n,3)),i.setAttribute("aHome",new Y(r,3)),i.setAttribute("aSeed",new Y(a,4));const o={uTime:{value:0},uForm:{value:0},uFade:{value:0},uDust:{value:new R("#dfe9e7").multiplyScalar(1.5)}},l=new Ce({vertexShader:Ho,fragmentShader:Vo,uniforms:o,transparent:!0,depthWrite:!1}),c=new Ue(i,l);return c.frustumCulled=!1,{points:c,uniforms:o,dispose:()=>{i.dispose(),l.dispose()}}}const Ko=`
  attribute vec4 aSeed;
  uniform float uFall, uSize;
  varying float vTurn;
  void main() {
    // Each tuft lets go at its own moment, then drops under gravity.
    float t = clamp(uFall * 1.9 - aSeed.x * 0.9, 0.0, 1.0);
    vec3 pos = position + vec3((aSeed.y - 0.5) * 0.9, 0.0, (aSeed.z - 0.2) * 0.8) * t;
    pos.y -= t * t * 4.2;
    vec4 view = modelViewMatrix * vec4(pos, 1.0);
    vTurn = aSeed.w * 6.283 + t * 9.0 * (aSeed.y - 0.5);
    gl_PointSize = (t <= 0.0 || t >= 1.0) ? 0.0 : (26.0 + 26.0 * aSeed.z) * uSize * 7.0 / -view.z;
    gl_Position = projectionMatrix * view;
  }
`,jo=`
  uniform vec3 uHair;
  varying float vTurn;
  void main() {
    // A short curved snip of hair drawn inside each point.
    vec2 p = gl_PointCoord - 0.5;
    p = mat2(cos(vTurn), -sin(vTurn), sin(vTurn), cos(vTurn)) * p;
    float arc = abs(length(p - vec2(0.0, 0.5)) - 0.5);
    if (arc > 0.022 || abs(p.x) > 0.34) discard;
    gl_FragColor = vec4(uHair, 1.0);
    #include <colorspace_fragment>
  }
`;function ft(t){const s=new Float32Array(510);for(let o=0;o<170;o++){const l=Math.random()*Math.PI*2;s.set([Math.sin(l)*.95,-.3+Math.random()*1.2,Math.cos(l)*1],o*3)}const n=new ye;n.setAttribute("position",new Y(s,3)),n.setAttribute("aSeed",new Y(Float32Array.from({length:680},Math.random),4));const r={uFall:{value:0},uSize:{value:t},uHair:{value:new R}},a=new Ce({vertexShader:Ko,fragmentShader:jo,uniforms:r,blending:wo}),i=new Ue(n,a);return i.frustumCulled=!1,{points:i,update:(o,l)=>{i.visible=o>0&&o<1,r.uFall.value=o,r.uHair.value.copy(l)},dispose:()=>{n.dispose(),a.dispose()}}}const we={hem:-1.9,layer:.3,wave:.1,volume:.6,part:.2,bang:0,bun:0,mess:.25,gloss:.8},re={natural:{...we,hem:-1.8,layer:.75,wave:.45,volume:.75,part:.05,mess:1,gloss:.25},waves:{...we,hem:-1.6,wave:1,volume:1,layer:.35},lob:{...we,hem:-1.16,layer:.05,wave:.06,volume:.5,part:.25,mess:.08,gloss:1},bob:{...we,hem:-.72,layer:.04,wave:.04,volume:.62,part:0,mess:.08,gloss:1},curls:{...we,hem:-1.05,layer:.5,wave:2,volume:1.7,part:.1,mess:.7,gloss:.6},bun:{...we,hem:-1.2,bun:1,volume:.3,part:0,mess:.08,gloss:.9}},Oo=`
  attribute vec3 aRoot, aNormal, aKind;
  attribute vec4 aSeed;
  uniform float uHem, uLayer, uWave, uVolume, uPart, uBang, uBun, uMess;
  uniform float uTime, uWind, uWidth, uGrow;
  uniform vec2 uPointer;
  varying vec3 vTangent, vView, vNormalV;
  varying float vAlong, vTone, vShade, vBeard;

  const float TAU = 6.2831853;
  const float R = 0.84;
  const vec3 SKULL = vec3(0.0, 0.38, -0.1);
  const vec3 SKULL_R = vec3(0.735, 0.835, 0.905);
  const vec3 CHEST = vec3(0.0, -2.18, -0.16);
  const vec3 CHEST_R = vec3(1.38, 0.72, 0.8);
  const vec3 KNOT = vec3(0.0, 1.2, -0.62);

  vec3 skullPoint(float polar, float around, float rest) {
    return SKULL + SKULL_R * rest * vec3(sin(polar) * sin(around), cos(polar), sin(polar) * cos(around));
  }

  vec3 loose(float s, vec3 q) {
    float polar = acos(clamp(q.y, -1.0, 1.0));
    float from = atan(q.x, q.z);
    float side = q.x - uPart * 0.3 * smoothstep(-0.3, 0.4, q.z) >= 0.0 ? 1.0 : -1.0;
    // Hair that starts over the face is combed round to the temple.
    float to = side * max(abs(from), 1.12 + 0.3 * aSeed.x);
    float fringe = uBang * smoothstep(0.85, 0.6, abs(from)) * step(0.35, polar);
    to = mix(to, from * 1.08, fringe);
    float edge = mix(1.62, 1.5, fringe);
    float arc = R * max(0.02, edge - polar);
    float ends = uHem + uLayer * (aSeed.y - 0.25) + 0.05 * (aSeed.w - 0.5);
    float fall = max(0.0, SKULL.y + SKULL_R.y * cos(edge) - ends) * (1.0 - fringe);
    float d = s * (arc + fall) * uGrow;
    float along = min(1.0, d / arc);
    float drop = max(0.0, d - arc);

    float around = mix(from, to, smoothstep(0.0, 0.8, along));
    float lock = floor(around * 9.0 + aSeed.x * 1.5);
    float rest = 1.012 + (0.06 + 0.16 * aSeed.z) * uVolume * smoothstep(0.0, 0.35, d);
    vec3 p = skullPoint(mix(polar, edge, along), around, rest);
    vec3 outward = vec3(sin(around), 0.0, cos(around));
    vec3 across = vec3(cos(around), 0.0, -sin(around));
    p.y -= drop;

    // Falls in towards the neck, and out again over the shoulders.
    float tuck = smoothstep(0.0, 1.0, drop) * (0.14 - 0.05 * uVolume);
    p -= outward * tuck;
    float pitch = mix(5.2, 12.0, smoothstep(1.0, 2.0, uWave));
    float phase = d * pitch + lock * 0.7 + aSeed.y * 0.4;
    float swing = min(uWave, 1.3) * 0.15 * smoothstep(0.1, 0.9, d) * (1.0 - fringe);
    p += (across * sin(phase) + outward * (cos(phase) * 0.8 + 0.5)) * swing;
    p += (aSeed.ywz - 0.5) * uMess * 0.2 * smoothstep(0.2, 1.6, d);
    p.x += drop * (uWind * 0.03 * sin(uTime * 1.1 + around * 2.0 + p.y * 1.4) - uPointer.x * 0.05);

    vec3 c = (p - CHEST) / CHEST_R;
    float out1 = length(c);
    float over = 1.03 + 0.07 * aSeed.z;
    if (out1 < over) p = CHEST + c / out1 * over * CHEST_R;
    return p;
  }

  vec3 knotted(float s, vec3 q) {
    vec3 crown = normalize((KNOT - SKULL) / SKULL_R);
    float u = s * 2.0 * uGrow;
    vec3 way = normalize(mix(q, crown, smoothstep(0.0, 1.0, min(1.0, u))) + 0.0001);
    vec3 p = SKULL + SKULL_R * (1.012 + 0.05 * aSeed.z) * way;
    // Every strand circles the knot on its own great circle.
    vec3 axis = normalize(vec3(aSeed.x - 0.5, 0.9 * (aSeed.y - 0.5), aSeed.w - 0.5) + vec3(0.0, 0.35, 0.25));
    vec3 e1 = normalize(cross(axis, vec3(0.3, 0.1, 1.0)));
    vec3 e2 = cross(axis, e1);
    float turn = (u - 1.0) * 4.4 + aSeed.z * TAU;
    vec3 ball = KNOT + (0.29 + 0.07 * aSeed.y) * (e1 * cos(turn) + e2 * sin(turn));
    return mix(p, ball, smoothstep(0.9, 1.2, u));
  }

  vec3 strand(float s, vec3 q) {
    vec3 p = vec3(0.0);
    if (uBun < 0.999) p += loose(s, q) * (1.0 - uBun);
    if (uBun > 0.001) p += knotted(s, q) * uBun;
    return p;
  }

  vec3 browStrand(float s) {
    vec3 flow = vec3(sign(aRoot.x), 0.35 - abs(aRoot.x) * 1.1, 0.0);
    return aRoot + aNormal * 0.012 * s + flow * 0.085 * s * uGrow;
  }

  void main() {
    float brow = step(1.5, aKind.x);
    vec3 q = normalize((aRoot - SKULL) / SKULL_R);
    float s = position.y;
    vec3 pos = brow > 0.5 ? browStrand(s) : strand(s, q);
    vec3 ahead = brow > 0.5 ? browStrand(s + 0.03) : strand(s + 0.025, q);
    vec4 view = modelViewMatrix * vec4(pos, 1.0);
    vec3 t = normalize((modelViewMatrix * vec4(ahead - pos + vec3(0.0, -0.00001, 0.0), 0.0)).xyz);
    vec3 eye = normalize(-view.xyz);
    float width = uWidth * mix(1.5, 0.75, brow) * (1.0 - 0.7 * s * s * s) * step(0.01, uGrow);
    view.xyz += normalize(cross(t, eye)) * position.x * width;

    vec3 n = (pos - SKULL) / SKULL_R;
    n.y = max(n.y, -0.15);
    n = normalize(mix(n, normalize(pos - KNOT + 0.0001), uBun * step(0.55, s)));
    if (brow > 0.5) n = aNormal;
    vTangent = t;
    vView = eye;
    vNormalV = normalize((modelViewMatrix * vec4(n, 0.0)).xyz);
    vAlong = s;
    vTone = aSeed.w;
    // Strands near the scalp sit in the shade of those above.
    vShade = mix(1.0, 0.55 + 0.45 * smoothstep(0.0, 1.0, aSeed.z), 1.0 - brow) * mix(0.75, 1.0, smoothstep(0.0, 0.2, s));
    vBeard = brow;
    gl_Position = projectionMatrix * view;
  }
`,Te=new b(0,-.1,0),Ae=(t,e,s=0)=>Math.sqrt(t*t+e*e+s*s),K=(t,e,s)=>{const n=Math.max(s-Math.abs(t-e),0)/s;return Math.min(t,e)-n*n*s*.25},Oe=(t,e,s)=>-K(-t,e,s),O=(t,e,s,n,r,a)=>{const i=Ae(t/n,e/r,s/a),o=Ae(t/(n*n),e/(r*r),s/(a*a));return o===0?-Math.min(n,r,a):i*(i-1)/o},Pe=(t,e,s,n,r,a,i)=>{const o=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],l=[t-n[0],e-n[1],s-n[2]],c=Math.min(1,Math.max(0,(l[0]*o[0]+l[1]*o[1]+l[2]*o[2])/(o[0]*o[0]+o[1]*o[1]+o[2]*o[2])));return Ae(l[0]-o[0]*c,l[1]-o[1]*c,l[2]-o[2]*c)-(a+(i-a)*c)},Pt={man:{face:[.55,.78,.6],jaw:[.36,.19,.24],chin:[.3,.19,.25,.76],brow:.1,cheek:[-.1,.15],nose:[.055,.085,.98],nostril:.06,lips:[.17,.036,.14,.042,.07],neck:[.43,.46],shoulders:1.55},woman:{face:[.53,.7,.6],jaw:[.29,.17,.25],chin:[.2,.15,.23,.71],brow:.065,cheek:[-.08,.165],nose:[.04,.062,.94],nostril:.044,lips:[.145,.046,.125,.058,.088],neck:[.33,.36],shoulders:1.34}};function se(t,e,s,n){const r=Math.abs(t);let a=O(r,e-.38,s+.1,.73,.83,.9);if(a=K(a,O(r,e+.18,s-.2,n.face[0],n.face[1],n.face[2]),.18),a=K(a,O(r-n.jaw[0],e+.5,s-.05,n.jaw[1],n.jaw[2],.34),.22),a=K(a,O(r,e+n.chin[3],s-.5,n.chin[0],n.chin[1],n.chin[2]),.2),a=K(a,Pe(r,e,s,[0,.27,.74],[.34,.24,.6],n.brow,n.brow*.8),.14),a=K(a,O(r-.34,e-n.cheek[0],s-.58,n.cheek[1],.12,.14),.18),a=K(a,Pe(r,e,s,[0,.16,.8],[0,-.17,n.nose[2]],n.nose[0],n.nose[1]),.09),a=K(a,O(r-n.nostril*1.4,e+.19,s-.89,n.nostril,.05,.07),.05),a=K(a,O(r,e+.435,s-.8,n.lips[0],n.lips[1],n.lips[4]),.05),a=K(a,O(r,e+.5,s-.79,n.lips[2],n.lips[3],n.lips[4]+.005),.04),s>.4&&e>-.1&&e<.3){a=K(a,O(r-.25,e-.09,s-.66,.125,.075,.085),.04);const i=e-.06+.9*(r-.25)**2*-1;a+=.012*Math.exp(-((i/.011)**2))*V(.13,.08,Math.abs(r-.25))}if(s>.5&&e<-.1&&e>-.62){a=Oe(a,O(r-n.nostril*1.15,e+.25,s-.92,n.nostril*.42,.03,.045),.03),a+=.008*Math.exp(-((r/.028)**2))*V(-.4,-.36,e)*V(-.26,-.3,e);const i=e+.468-.25*r*r;a+=.02*Math.exp(-((i/.014)**2))*V(n.lips[0]+.02,n.lips[0]-.05,r)}if(a=K(a,O(r-.75,e+.02,s+.06,.075,.2,.125),.05),r>.6&&(a=Oe(a,O(r-.835,e+.045,s+.02,.05,.075,.05),.025),a=Oe(a,O(r-.835,e-.085,s+.07,.03,.045,.055),.03)),a=K(a,Pe(r,e,s,[0,-.5,-.16],[0,-1.6,-.22],n.neck[0],n.neck[1]),.14),a=K(a,O(r,e+2.18,s+.16,n.shoulders,.72,.82),.16),e<-1.4){const i=Math.atan2(r,s+.16);a+=(.013*Math.sin(i*6+Math.sin(i*2.3)*1.5+e)+.004*Math.sin(i*15+e*3))*V(-1.42,-1.95,e)}return a=K(a,Pe(r,e,s,[0,-1.36,-.2],[0,-1.44,-.2],n.neck[0]+.07,n.neck[1]+.06),.06),a}function Rt(t,e,s,n,r,a,i,o=2.6){let l=o;o<2.6&&se(t+n*l,e+r*l,s+a*l,i)<.02&&(l=2.6);for(let c=0;c<48;c++){const u=se(t+n*l,e+r*l,s+a*l,i);if(u<8e-4)break;if(l-=u*.92,l<=0)return 0}return l}function Ut(t,e){return new b(se(t.x+.004,t.y,t.z,e)-se(t.x-.004,t.y,t.z,e),se(t.x,t.y+.004,t.z,e)-se(t.x,t.y-.004,t.z,e),se(t.x,t.y,t.z+.004,e)-se(t.x,t.y,t.z-.004,e)).normalize()}const V=(t,e,s)=>{const n=Math.min(1,Math.max(0,(s-t)/(e-t)));return n*n*(3-2*n)},Dt=(t,e)=>{for(let s=1;s<t.length;s++)if(e<=t[s][0]){const[n,r]=t[s-1],[a,i]=t[s];return r+(i-r)*(e-n)/(a-n)}return t[t.length-1][1]},Xo=[[0,.74],[.35,.73],[.6,.66],[.8,.5],[1.05,.38],[1.2,.02],[1.42,0],[1.5,.24],[1.85,.24],[2,-.1],[2.4,-.42],[3.15,-.5]],Bt=t=>{const e=Math.abs(Math.atan2(t.x,t.z+.05));return V(-.015,.05,t.y-Dt(Xo,e))},Et=t=>{const e=Math.abs(Math.atan2(t.x,t.z+.05)),s=Dt([[0,-.27],[.2,-.27],[.3,-.36],[.6,-.34],[1,-.16],[1.2,.04],[1.42,.04]],e),n=Ae(t.x/.2,(t.y+.475)/.085),r=V(-1,-.9,t.y);return V(0,.05,s-t.y)*r*V(1.44,1.36,e)*V(.95,1.1,n)*V(-.05,.05,t.z)},Zo=t=>t.z<.6?0:V(1.12,.86,Ae(t.x/.17,(t.y+.468)/(.088-.1*Math.abs(t.x))));function $o(t,e){const s=Pt[t],n=e?340:260,r=e?250:190,a=[],i=[],o=[],l=[],c=[],u=new b,p=new Float32Array(r+1).fill(2.6);for(let w=0;w<=n;w++){const f=w/n,h=Math.min(1,f/.68),g=(1-h)*(Math.PI/2-.001)-h*.5,m=Math.max(0,(f-.68)/.32);for(let d=0;d<=r;d++){const v=d/r*Math.PI*2,x=v-.42*Math.sin(v),z=Math.cos(g),k=[Math.sin(x)*z,Math.sin(g),Math.cos(x)*z],S=Te.y-m*2,M=Rt(0,S,-.12*m,k[0],k[1],k[2],s,Math.min(2.6,p[d]+.12));p[d]=M,u.set(k[0]*M,S+k[1]*M,-.12*m+k[2]*M);const A=Ut(u,s);a.push(u.x,u.y,u.z),i.push(A.x,A.y,A.z);let D=0;for(let C=1;C<=4;C++){const L=.022*C*C;D+=Math.max(0,L-se(u.x+A.x*L,u.y+A.y*L,u.z+A.z*L,s))/L/2**(C*.5)}l.push(Math.max(.15,1-D*.62));const T=V(-1.25,-1.33,u.y);if(o.push(T>0?0:Bt(u),T>0?0:t==="man"?Et(u):Zo(u),T),w<n&&d<r){const C=w*(r+1)+d;c.push(C,C+r+1,C+1,C+1,C+r+1,C+r+2)}}}return{positions:new Float32Array(a),normals:new Float32Array(i),marks:new Float32Array(o),shelter:new Float32Array(l),index:new Uint32Array(c)}}function It(t){let e=t;return()=>(e=(e*1664525+1013904223)%4294967296,e/4294967296)}function Qo(t,e,s,n){const r=Pt[t],a=t==="man"?.035:.017,i=It(11),o={root:[],normal:[],kind:[]},l=[e,s,n],c=new b;for(let u=0;u<4e5&&l.some(p=>p>0);u++){const p=i()*1.75-.75,w=i()*Math.PI*2,f=Math.sqrt(Math.max(0,1-p*p)),h=Math.max(-.75,Math.min(1,p)),g=new b(Math.sin(w)*f,h,Math.cos(w)*f).normalize();let m=-1;if(l[0]<=0&&h>.55)continue;const d=Rt(Te.x,Te.y,Te.z,g.x,g.y,g.z,r,1.5);c.copy(g).multiplyScalar(d).add(Te);const v=Math.atan2(Math.abs(c.x),c.z+.05),x=.305+.05*Math.sin(Math.min(1,(Math.abs(c.x)-.1)/.34)*2.4);if(Math.abs(c.x)>.1&&Math.abs(c.x)<.43&&c.z>.3&&Math.abs(c.y-x)<a?m=2:i()<Bt(c)?m=0:i()<Et(c)&&(m=1),m<0||l[m]<=0)continue;l[m]--;const z=Ut(c,r);o.root.push(c.x,c.y,c.z),o.normal.push(z.x,z.y,z.z),o.kind.push(m,V(.42,.9,c.y),V(1.15,.2,v)*V(.6,.8,c.y))}return{root:new Float32Array(o.root),normal:new Float32Array(o.normal),kind:new Float32Array(o.kind)}}function Yo({figure:t,strands:e,fine:s}){const n=t==="man";return{...$o(t,s),roots:Qo(t,e,n?Math.round(e*.42):0,n?420:260)}}const $e=new Map,Wt=({positions:t,normals:e,marks:s,shelter:n,index:r,roots:a})=>{const i=new ye;return i.setAttribute("position",new Me(t,3)),i.setAttribute("normal",new Me(e,3)),i.setAttribute("aMarks",new Me(s,3)),i.setAttribute("aShelter",new Me(n,1)),i.setIndex(new Me(r,1)),{bust:i,roots:a}},Qe=(t,e)=>({figure:t,strands:e,fine:window.innerWidth>=768}),ht=t=>new Promise(e=>{let s;try{s=new Worker(new URL(""+new URL("sculpt.worker-caiW6ASj.js",import.meta.url).href,import.meta.url),{type:"module"})}catch{return e()}const n=()=>{s.terminate(),e()};s.onmessage=({data:r})=>{$e.set(t.figure+t.strands,Wt(r)),n()},s.onerror=n,s.postMessage(t)}),vt=new Map;function Jo(t){let e=vt.get(t);return e||vt.set(t,e=Promise.all([ht(Qe("man",t)),ht(Qe("woman",t))])),e}const pe={top:.3,side:.03,beard:0,lift:.5,sweep:-.4,part:0,quiff:0,droop:0,curl:0,mess:.3,gloss:.5},ie={grown:{...pe,top:.74,side:.3,beard:.24,lift:.22,sweep:-.85,part:.35,droop:.15,curl:.12,mess:.28,gloss:.5},overgrown:{...pe,top:1.05,side:.75,beard:.38,lift:.3,sweep:-.1,part:.35,droop:.95,curl:.28,mess:1,gloss:.2},quiff:{...pe,top:.46,side:.03,lift:.34,sweep:-1,part:.3,quiff:1,mess:.14,gloss:.7},crop:{...pe,top:.24,side:.028,lift:.42,sweep:.9,part:.12,mess:.6,gloss:.3},buzz:{...pe,top:.055,side:.028,lift:1,sweep:.1,mess:.2,gloss:.3},slick:{...pe,top:.66,side:.14,lift:.1,sweep:-1,mess:.05,gloss:1},curls:{...pe,top:.5,side:.035,lift:.95,sweep:.15,curl:1,mess:.7,gloss:.55}},en={clean:0,stubble:.03,short:.1,full:.3},Be=(t,e,s)=>{const n={...t},r=t,a=e;for(const i of Object.keys(r))n[i]=r[i]+(a[i]-r[i])*s;return n},tn=`
  attribute vec3 aRoot, aNormal, aKind;
  attribute vec4 aSeed;
  uniform float uTop, uSide, uBeard, uLift, uSweep, uPart, uQuiff, uDroop, uCurl, uMess;
  uniform float uTime, uWind, uWidth, uGrow;
  uniform vec2 uPointer;
  varying vec3 vTangent, vView, vNormalV;
  varying float vAlong, vTone, vShade, vBeard;

  const float TAU = 6.2831853;
  const vec3 SKULL = vec3(0.0, 0.38, -0.1);
  const vec3 SKULL_R = vec3(0.735, 0.835, 0.905);

  vec3 strand(float s, float len, vec3 flow, vec3 bend, float lift, float curl, vec3 stray) {
    vec3 n = aNormal;
    vec3 p = aRoot + len * (n * lift * s * (1.0 - 0.45 * s) + flow * s + bend * s * s);
    p += stray * len * s;
    vec3 across = normalize(cross(n, flow + vec3(0.001, 0.002, 0.0)));
    float turn = s * len * 15.0 + aSeed.y * 1.4 + dot(aRoot, vec3(7.0, 5.0, 6.0));
    float coil = curl * min(1.0, s * 3.0) * min(0.075, len * 0.16);
    p += (across * cos(turn) + n * (sin(turn) + 0.6)) * coil;
    float give = len * len * s * s;
    p.x += give * (uWind * 0.05 * sin(uTime * 1.3 + aRoot.y * 3.0 + aSeed.x * 2.0) - uPointer.x * 0.07);

    // Lie on the skull, each strand at its own height, rather than in it.
    float rest = 1.008 + (0.012 + 0.13 * aSeed.z) * min(1.0, len * 1.6) * smoothstep(0.0, 0.25, s);
    vec3 q = (p - SKULL) / SKULL_R;
    float r = length(q);
    if (r < rest && aKind.x < 0.5) p = SKULL + q / r * rest * SKULL_R;
    return p;
  }

  void main() {
    float beard = step(0.5, aKind.x) * step(aKind.x, 1.5);
    float brow = step(1.5, aKind.x);
    float crown = aKind.y, fringe = aKind.z;

    float len = mix(uSide, uTop, crown) * (1.0 + 0.22 * fringe * uQuiff);
    vec3 down = normalize(vec3(0.0, -1.0, 0.0) + aNormal * aNormal.y);
    vec3 comb = vec3(uPart + aRoot.x * 0.25, 0.0, uSweep);
    vec3 flow = comb - aNormal * dot(comb, aNormal);
    flow = mix(down * 0.55, flow, clamp(crown + 0.25, 0.0, 1.0));
    vec3 bend = vec3(aRoot.x * 0.5, -1.0, 0.0) * uDroop * 0.75;
    float lift = uLift;

    // A quiff rises off the forehead, then rolls back.
    float roll = fringe * uQuiff;
    flow = mix(flow, vec3(uPart * 0.5, 0.85, 0.2), roll * 0.85);
    bend = mix(bend, vec3(uPart * 0.8, -0.3, -1.25), roll);
    lift *= 1.0 - 0.6 * roll;

    // Combed hair follows the curve of the head.
    bend -= aNormal * len * 1.1 * (1.0 - lift) * (1.0 - roll);

    flow = mix(flow, vec3(aRoot.x * 0.5, -0.9, 0.25), beard);
    bend = mix(bend, vec3(-aRoot.x * 0.55, -0.15, 0.0), beard);
    lift = mix(lift, 0.55, beard);
    len = mix(len, uBeard * (0.65 + 0.9 * smoothstep(-0.45, -0.85, aRoot.y)), beard);

    flow = mix(flow, vec3(sign(aRoot.x) * 1.0, 0.25 - abs(aRoot.x) * 0.9, 0.0), brow);
    bend *= 1.0 - brow;
    lift = mix(lift, 0.12, brow);
    len = mix(len, 0.1, brow);

    len *= (0.72 + 0.4 * aSeed.x) * uGrow;
    vec3 stray = (aSeed.yzw - 0.5) * uMess * mix(0.75, 0.5, beard) * (1.0 - brow);
    // Neighbours share a direction, which reads as tufts.
    vec3 tuft = vec3(sin(aRoot.x * 17.0 + aRoot.z * 9.0), 0.4 * sin(aRoot.y * 15.0), cos(aRoot.z * 16.0 + aRoot.x * 8.0));
    stray += tuft * uMess * 0.2 * (1.0 - brow) * (1.0 - beard);
    float curl = mix(uCurl, 0.35, beard) * (1.0 - brow);

    float s = position.y;
    vec3 pos = strand(s, len, flow, bend, lift, curl, stray);
    vec3 ahead = strand(s + 0.03, len, flow, bend, lift, curl, stray);
    vec4 view = modelViewMatrix * vec4(pos, 1.0);
    vec3 t = normalize((modelViewMatrix * vec4(ahead - pos + aNormal * 0.00001, 0.0)).xyz);
    vec3 eye = normalize(-view.xyz);
    float width = uWidth * mix(0.55, 1.0, smoothstep(0.02, 0.35, len)) * mix(1.0, 1.25, brow) * (1.0 - 0.75 * s * s) * step(0.004, len);
    view.xyz += normalize(cross(t, eye)) * position.x * width;

    vTangent = t;
    vView = eye;
    vNormalV = normalize((modelViewMatrix * vec4(normalize((pos - SKULL) / SKULL_R), 0.0)).xyz);
    if (beard + brow > 0.5) vNormalV = normalize((modelViewMatrix * vec4(aNormal, 0.0)).xyz);
    vAlong = s;
    vTone = aSeed.w;
    vShade = mix(1.0, 0.42 + 0.58 * s, min(1.0, len * 4.0));
    vBeard = beard + brow;
    gl_Position = projectionMatrix * view;
  }
`,on=`
  uniform vec3 uRoot, uTip;
  uniform float uGloss;
  varying vec3 vTangent, vView, vNormalV;
  varying float vAlong, vTone, vShade, vBeard;

  float lobe(vec3 t, vec3 h, float power) {
    float d = dot(t, h);
    return pow(sqrt(max(0.0, 1.0 - d * d)), power);
  }

  void main() {
    vec3 tint = mix(uRoot, uTip, smoothstep(0.1, 0.95, vAlong + (vTone - 0.5) * 0.5) * (1.0 - 0.75 * vBeard));
    tint *= 0.72 + 0.56 * vTone;
    vec3 t = normalize(vTangent);
    vec3 eye = normalize(vView);
    vec3 n = normalize(vNormalV);
    vec3 key = normalize(vec3(0.5, 0.85, 0.7));
    vec3 h = normalize(key + eye);
    float wrap = 0.3 + 0.7 * smoothstep(-0.5, 0.9, dot(n, key));
    float jitter = (vTone - 0.5) * 0.25;
    vec3 color = tint * (0.3 + 0.9 * sqrt(max(0.0, 1.0 - pow(dot(t, key), 2.0)))) * wrap;
    color += (tint * 1.7 + 0.015) * lobe(normalize(t - eye * (0.12 - jitter)), h, 22.0) * mix(0.25, 0.9, uGloss) * wrap;
    color += (tint * 2.2 + vec3(0.12)) * lobe(normalize(t + eye * (0.06 + jitter)), h, 90.0) * mix(0.1, 0.9, uGloss) * wrap * (1.0 - 0.75 * vBeard);
    float rim = pow(1.0 - max(0.0, dot(n, eye)), 3.0);
    color += (tint + 0.04) * rim * 0.5;
    // Wet-look strands catch the cool light from behind.
    vec3 back = normalize(vec3(-0.85, 0.35, -0.4));
    color += vec3(0.5, 0.72, 0.8) * pow(max(0.0, dot(n, back)), 2.0) * lobe(t, normalize(back + eye), 30.0) * (0.25 + 0.6 * uGloss) * (0.4 + vTone);
    gl_FragColor = vec4(color * vShade, 1.0);
    #include <colorspace_fragment>
  }
`;function Nt(t,e,s,n,r){const a=new ue({color:"#d9c8b8",roughness:.3,clearcoat:1,transparent:!0,opacity:.75});for(const i of[1,-1]){const o=new y(new ce(.035,.045,.05),e);o.position.set(i*s,n,r),o.rotation.y=i*.5;const l=new y(new Fe(.009,.009,.056,12),e);l.position.copy(o.position);const c=new y(new oe(.03,16,12),a);c.scale.set(.45,1.2,.8),c.position.set(i*.098,.03,.9),c.rotation.z=i*.35,t.add(o,l,c)}}function nn(t){const e=new Ie;e.moveTo(-.185,.115),e.bezierCurveTo(-.06,.16,.12,.16,.2,.11),e.bezierCurveTo(.25,.02,.21,-.13,.1,-.185),e.bezierCurveTo(-.02,-.23,-.14,-.13,-.185,0),e.bezierCurveTo(-.2,.05,-.2,.09,-.185,.115);const s=new We(e,{depth:.012,bevelEnabled:!1,curveSegments:20}),n=e.getPoints(18).slice(0,-1).map(o=>new b(o.x,o.y,.006)),r=new J(new $(n,!0),110,.013,8,!0),a=new ue({color:"#0a1517",roughness:.06,metalness:.35,clearcoat:1,envMapIntensity:1.3}),i=new B;for(const o of[1,-1]){const l=new B;l.add(new y(s,a),new y(r,t)),l.position.set(o*.275,.1,.89),l.scale.x=o,l.rotation.y=o*.2,i.add(l);const c=new $([new b(o*.46,.2,.83),new b(o*.645,.2,.58),new b(o*.745,.18,.1),new b(o*.755,.14,-.1),new b(o*.72,0,-.22)]);i.add(new y(new J(c,50,.012,8),t))}Nt(i,t,.47,.19,.835);for(const[o,l]of[[.205,.005],[.14,.03]]){const c=new $([new b(-.1,o,.925),new b(0,o+l,.95),new b(.1,o,.925)]);i.add(new y(new J(c,20,.012,8),t))}return i}function sn(t){const e=new Ie;e.moveTo(-.185,.09),e.bezierCurveTo(-.13,.165,.12,.165,.275,.19),e.bezierCurveTo(.285,.02,.23,-.2,.04,-.215),e.bezierCurveTo(-.15,-.22,-.22,-.03,-.185,.09);const s=qe(new ue({color:"#120709",roughness:.25,clearcoat:.8,envMapIntensity:.6}),{map:"skin",scale:3,bump:.05,rough:.2}),n=new ue({color:"#1c0a0e",roughness:.06,metalness:.3,clearcoat:1,envMapIntensity:.9}),r=e.getPoints(18).slice(0,-1).map(c=>new b(c.x,c.y,.008)),a=new J(new $(r,!0),110,.022,10,!0),i=new We(e,{depth:.012,bevelEnabled:!1,curveSegments:20}),o=new B;for(const c of[1,-1]){const u=new B;u.add(new y(i,n),new y(a,s)),u.position.set(c*.255,.1,.87),u.scale.x=c,u.rotation.y=c*.2,o.add(u);const p=new $([new b(c*.5,.26,.79),new b(c*.65,.22,.55),new b(c*.745,.18,.1),new b(c*.755,.14,-.1)]);o.add(new y(new J(p,40,.014,8),t))}Nt(o,t,.5,.25,.8);const l=new $([new b(-.1,.15,.9),new b(0,.18,.925),new b(.1,.15,.9)]);return o.add(new y(new J(l,20,.018,8),s)),o}function wt(t,e,s){const n=t==="man";let r=$e.get(t+e);r||$e.set(t+e,r=Wt(Yo(Qe(t,e))));const{bust:a,roots:i}=r,o={uHair:{value:new R("#140c09")},uScalp:{value:.9},uJaw:{value:.5},uFade:{value:0},uCape:{value:new R("#0b3b41")},uLip:{value:new R("#8e2f2c")},uHer:{value:n?0:1},uPores:{value:me.skin()},uCloth:{value:me.cloth()},uDrops:{value:me.drops()}},l=new ue({clearcoat:1,color:n?"#8a5740":"#a36c52",roughness:n?.6:.5,envMapIntensity:.32});l.onBeforeCompile=S=>{Object.assign(S.uniforms,o),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMarks;
attribute float aShelter;
varying vec3 vMarks;
varying float vShelter;
`+_t).replace("#include <begin_vertex>",`#include <begin_vertex>
vMarks = aMarks;
vShelter = aShelter;
vSpot = position;
vFacing = normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMarks;
varying float vShelter;
uniform sampler2D uPores, uCloth, uDrops;
uniform vec3 uHair, uCape, uLip;
uniform float uScalp, uJaw, uFade, uHer;
`+Lt).replace("#include <color_fragment>",`#include <color_fragment>
        float cape = vMarks.z;
        vec3 facing = normalize(vFacing);
        vec4 pores = relief(uPores, vSpot * 2.6, facing);
        vec4 weave = relief(uCloth, vSpot * 2.4, facing);
        vec4 beads = relief(uDrops, vSpot * 1.15, facing) * cape;
        float water = smoothstep(0.02, 0.2, beads.w);
        float blotch = texture2D(uPores, vSpot.xy * 0.45 + vSpot.z * 0.2).a - 0.5;
        // Blood shows at the nose, cheeks and ears.
        float flush = exp(-pow(length((vec3(abs(vSpot.x), vSpot.yz) - vec3(0.36, -0.14, 0.72)) / vec3(0.24, 0.2, 0.4)), 2.0))
          + 0.8 * exp(-pow(length((vSpot - vec3(0.0, -0.16, 1.0)) / vec3(0.12, 0.12, 0.2)), 2.0))
          + 0.8 * smoothstep(0.74, 0.82, abs(vSpot.x)) * step(-0.3, vSpot.y);
        diffuseColor.rgb *= 1.0 + 0.16 * blotch + 0.14 * (pores.w - 0.6);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(1.08, 0.9, 0.88), min(1.0, flush) * 0.8);
        // Cropped sides let more skin through towards the ears: a fade.
        float fade = mix(1.0, smoothstep(-0.25, 0.65, vSpot.y), uFade);
        diffuseColor.rgb = mix(diffuseColor.rgb, uHair, vMarks.x * uScalp * fade);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(uHair, uLip, uHer), vMarks.y * mix(uJaw, 0.85, uHer));
        diffuseColor.rgb = mix(diffuseColor.rgb, uCape * (0.82 + 0.3 * weave.w), cape);
        float lip = vMarks.y * uHer;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor + (0.6 - pores.w) * 0.25 - 0.1 * lip, 0.62 - 0.15 * weave.w, cape);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = tilt(normal, mix(pores.xyz * 0.3, weave.xyz * 0.3 * (1.0 - water) + beads.xyz * 0.5, cape));`).replace("#include <clearcoat_normal_fragment_maps>","clearcoatNormal = tilt(clearcoatNormal, beads.xyz * 0.9 + pores.xyz * 0.12 * (1.0 - cape));").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        // Skin has a little natural oil, lipstick shines, and the cape is rained on.
        float oil = 0.1 + 0.2 * min(1.0, flush);
        material.clearcoat = mix(mix(oil, 0.3, lip), mix(0.55, 1.0, water), cape) * vShelter;
        material.clearcoatRoughness = mix(mix(0.42, 0.28, lip), mix(0.24, 0.04, water), cape);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        // Light travels a little way under skin, so the edge of a shadow glows red.
        float facingSun = dot(normal, directionalLights[0].direction);
        float band = smoothstep(-0.45, 0.05, facingSun) * smoothstep(0.5, 0.05, facingSun);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(0.24, 0.05, 0.03) * band * (1.0 - cape) * vShelter;`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= vShelter;
        reflectedLight.directDiffuse *= mix(1.0, vShelter, 0.45);
        reflectedLight.indirectSpecular *= vShelter * vShelter;
        clearcoatSpecularIndirect *= vShelter;`)};const c=new y(a,l);c.castShadow=c.receiveShadow=!0;const u=n?12:22,p=new go,w=[],f=[];for(let S=0;S<=u;S++)w.push(-1,S/u,0,1,S/u,0),S<u&&f.push(S*2,S*2+1,S*2+2,S*2+1,S*2+3,S*2+2);p.setAttribute("position",new Y(w,3)),p.setIndex(f);const h=i.root.length/3,g=It(5);p.setAttribute("aRoot",new _e(i.root,3)),p.setAttribute("aNormal",new _e(i.normal,3)),p.setAttribute("aKind",new _e(i.kind,3)),p.setAttribute("aSeed",new _e(Float32Array.from({length:h*4},g),4)),p.instanceCount=h;const m=.0062*Math.sqrt(9e3/e),d={uTop:{value:1},uSide:{value:1},uBeard:{value:0},uLift:{value:0},uSweep:{value:0},uPart:{value:0},uQuiff:{value:0},uDroop:{value:0},uCurl:{value:0},uMess:{value:0},uGloss:{value:.5},uTime:{value:0},uWind:{value:1},uWidth:{value:m},uGrow:{value:1},uPointer:{value:new ne},uHem:{value:-1.5},uLayer:{value:0},uWave:{value:0},uVolume:{value:.5},uBang:{value:0},uBun:{value:0},uRoot:{value:new R("#150d0a")},uTip:{value:new R("#3a2116")}},v=new Ce({vertexShader:n?tn:Oo,fragmentShader:on,uniforms:d,side:Ct}),x=new y(p,v);x.frustumCulled=!1;const z=new B,k=n?nn(s):sn(s);return k.traverse(S=>S.castShadow=!0),z.add(c,x,k),{group:z,glasses:k,uniforms:d,cape:o.uCape.value,surface:a,setCut:S=>{if(!n){const A=S;d.uHem.value=A.hem,d.uLayer.value=A.layer,d.uWave.value=A.wave,d.uVolume.value=A.volume,d.uPart.value=A.part,d.uBang.value=A.bang,d.uBun.value=A.bun,d.uMess.value=A.mess,d.uGloss.value=A.gloss,o.uScalp.value=.95;return}const M=S;d.uTop.value=M.top,d.uSide.value=M.side,d.uBeard.value=M.beard,d.uLift.value=M.lift,d.uSweep.value=M.sweep,d.uPart.value=M.part,d.uQuiff.value=M.quiff,d.uDroop.value=M.droop,d.uCurl.value=M.curl,d.uMess.value=M.mess,d.uGloss.value=M.gloss,o.uFade.value=1-V(.05,.3,M.side),o.uScalp.value=.92,o.uJaw.value=Math.min(.82,V(0,.03,M.beard)*.5+M.beard*1.4)},setShade:(S,M)=>{d.uRoot.value.copy(S),d.uTip.value.copy(M),o.uHair.value.copy(S).lerp(M,.15)},thin:S=>{p.instanceCount=h,d.uWidth.value=m/Math.sqrt(S),p.instanceCount=Math.round(h*S)},dispose:()=>{p.dispose(),v.dispose(),l.dispose(),a.dispose()}}}class an extends Tt{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new ce;e.deleteAttribute("uv");const s=new fe({side:xo}),n=new fe,r=new yo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const a=new y(e,s);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const i=new De(e,n,6),o=new ot;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),i.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),i.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),i.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),i.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),i.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),i.setMatrixAt(5,o.matrix),this.add(i);const l=new y(e,ge(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new y(e,ge(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new y(e,ge(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const p=new y(e,ge(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const w=new y(e,ge(20));w.position.set(3.235,11.486,-12.541),w.scale.set(2.5,2,.1),this.add(w);const f=new y(e,ge(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const e=new Set;this.traverse(s=>{s.isMesh&&(e.add(s.geometry),e.add(s.material))});for(const s of e)s.dispose()}}function ge(t){return new bo({color:0,emissive:16777215,emissiveIntensity:t})}function Gt(t,e){const s=new So(e),n=new an;for(const[a,i,o,l]of[[-4.2,2.5,"#bfe9f2",7],[4.4,1.5,"#ffe6d2",5],[.5,-5,"#f0623a",4]]){const c=new y(new ce(.35,4.2,.35),new nt);c.material.color.set(o).multiplyScalar(l),c.position.set(a,2.6,i),n.add(c)}const r=s.fromScene(n,.04);return t.environment=r.texture,n.dispose(),s.dispose(),()=>r.dispose()}const qt=()=>qe(new fe({color:"#b4bcbf",metalness:1,roughness:.17,envMapIntensity:.6}),{map:"brushed",scale:1.3,bump:.05,rough:.16,wet:.35}),Ye=t=>new fe({color:"#0a0a0a",roughness:.4,emissive:t,emissiveIntensity:2});function Ht(t){t.traverse(e=>{e instanceof y&&(e.castShadow=e.receiveShadow=!0)})}function Vt(t){const e=new Ie;e.moveTo(.16,-.055),e.lineTo(-.2,-.07),e.quadraticCurveTo(-.9,-.05,-1.25,.012),e.lineTo(-.1,.03),e.quadraticCurveTo(.08,.06,.16,.05);const s=new We(e,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:24}),n=new J(new $([new b(.1,-.005,.011),new b(.45,.02,.011),new b(.78,.1,.011),new b(.95,.15,.011)]),40,.036,14),r=new ae(.17,.034,16,56),a=g=>{const m=new B,d=new y(r,t);return d.position.set(1.1,.19,.011),d.scale.set(1.12,.92,1),m.add(new y(s,t),new y(n,t),d),m.scale.y=g,m.position.z=g*.016,m},i=a(1),o=a(-1),l=new y(new Fe(.045,.045,.1,32),t);l.rotation.x=Math.PI/2;const c=new y(new ce(.062,.012,.01),he("#0c2428"));c.position.z=.049,c.rotation.z=.6;const u=new y(new ae(.056,.011,12,40),t);u.position.z=.04;const p=new y(new J(new $([new b(1.25,.24,.011),new b(1.38,.27,.011),new b(1.47,.2,.011),new b(1.5,.09,.011)]),24,.024,12),t),w=new y(new oe(.03,16,12),t);w.position.set(1.5,.09,.011),i.add(p,w);const f=new y(new le(.03,.03,8,16),he("#f0623a"));f.position.set(.93,.09,.011),o.add(f);const h=new B;return h.add(i,o,l,c,u),{group:h,open:g=>{i.rotation.z=-g*.3,o.rotation.z=g*.3}}}const he=(t,e=.35)=>qe(new ue({color:t,roughness:e,metalness:0,clearcoat:.85,clearcoatRoughness:.1,envMapIntensity:.8}),{map:"skin",scale:2.2,bump:.07,rough:.2,wet:1}),Xe=(t,e,s=!1)=>{const n=t.map(([r,a])=>new ne(r,a));return new y(new kt(s?new zo(n).getPoints(70):n,56),e)};function rn(t){const e=he("#e9562f"),s=he("#0c2428",.5),n=Xe([[0,-.62],[.2,-.62],[.33,-.56],[.39,-.4],[.4,-.15],[.35,.15],[.27,.42],[.25,.62],[.22,.62],[.22,.3]],e,!0),r=Xe([[.262,.52],[.262,.68],[.2,.95],[.17,.95],[.2,.68]],s);r.scale.z=.62;const a=Xe([[.268,.5],[.28,.52],[.28,.57],[.268,.59]],t),i=new B;i.add(n,r,a);for(const f of[.09,.15,.21]){const h=new y(new ae(f,.012,8,48),s);h.rotation.x=Math.PI/2,h.position.y=-.625,i.add(h)}i.rotation.z=Math.PI/2;const o=Ye("#ff5a1f");for(const[f,h]of[[.15,.9],[.1,.86],[.05,.84]]){const g=new y(new ae(f,.013,10,48),o);g.rotation.x=Math.PI/2,g.scale.y=.62,g.position.y=h,i.add(g)}for(let f=0;f<5;f++){const h=new y(new ae(.386-Math.abs(f-2)*.004,.009,8,64),s);h.rotation.x=Math.PI/2,h.position.y=-.38+f*.055,i.add(h)}for(let f=0;f<12;f++){const h=f/12*Math.PI*2,g=new y(new ce(.2,.012,.014),s);g.position.set(Math.cos(h)*.12,-.622,Math.sin(h)*.12),g.rotation.y=-h,i.add(g)}const l=new y(new le(.135,.72,20,48),e);l.scale.z=.8,l.position.set(.2,-.68,0),l.rotation.z=.2;const c=new y(new le(.035,.12,6,16),s);c.position.set(.06,-.56,0),c.rotation.z=.2;const u=new y(new J(new $([new b(.3,-1.1,0),new b(.34,-1.35,.02),new b(.6,-1.45,-.1),new b(.85,-1.15,-.2),new b(.7,-.85,-.3),new b(.5,-1.1,-.35),new b(.75,-1.5,-.4)]),120,.03,10),s),p=new B,w=new y(new oe(.018,12,10),Ye("#8fe6ff"));w.position.set(.085,-.43,.06),p.add(i,l,c,u,w);for(let f=0;f<6;f++){const h=new y(new ae(.135,.008,8,40),s);h.rotation.set(Math.PI/2,.2,0),h.scale.y=.8,h.position.set(.255+f*.0085,-.82-f*.042,0),p.add(h)}return{group:p,heat:f=>o.emissiveIntensity=1.2+f*7}}function Kt(t){const e=he("#0c2428",.32),s=he("#f0623a"),n=new B,r=new y(new le(.2,.95,14,40),e);r.scale.z=.72;const a=new y(new Fe(.204,.204,.05,48),s);a.scale.z=.73,a.position.y=.28;const i=new y(new le(.035,.12,8,20),s);i.position.set(0,-.02,.145);const o=new y(new ce(.34,.16,.16),t);o.position.y=.66;const l=Ye("#7fe3ff"),c=new y(new ae(.203,.009,10,64),l);c.rotation.x=Math.PI/2,c.scale.y=.73,c.position.y=.225,n.add(c);for(let m=0;m<8;m++){const d=new y(new ae(.2,.008,8,56),e);d.rotation.x=Math.PI/2,d.scale.y=.73,d.position.y=-.2-m*.045,n.add(d)}const u=new y(new le(.02,.2,8,16),t);u.position.set(.205,.46,.02),u.rotation.z=.12;for(const m of[-.11,.11]){const d=new y(new Fe(.022,.022,.02,20),t);d.rotation.x=Math.PI/2,d.position.set(m,.66,.085);const v=new y(new ce(.032,.007,.006),e);v.position.set(m,.66,.096),v.rotation.z=m*6,n.add(d,v)}const p=new y(new ae(.045,.011,10,32),t);p.position.y=-.71,n.add(u,p);const w=new B,f=new y(new ce(.4,.1,.05),t);w.add(f);const h=new Mo(.0095,.08,6);for(let m=0;m<17;m++){const d=new y(h,t);d.position.set(-.184+m*.023,.085,0),w.add(d)}const g=f.clone();return g.scale.set(1.04,1,.6),g.position.set(0,.755,.045),w.position.set(0,.77,.005),n.add(r,a,i,o,w,g),{group:n,blade:w,power:m=>l.emissiveIntensity=1.6+m*5}}function jt(t){const e=new Ie;e.moveTo(-.02,0),e.lineTo(-.03,.18),e.quadraticCurveTo(-.17,.2,-.17,.3),e.lineTo(-.17,1.02),e.quadraticCurveTo(-.15,1.1,-.02,1.08),e.quadraticCurveTo(.06,1.06,.05,.95),e.lineTo(.05,.1),e.lineTo(.04,0);const s=new y(new We(e,{depth:.014,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16}),t),n=new y(new J(new $([new b(0,.04,0),new b(.14,-.35,0),new b(.2,-.75,0),new b(.1,-1.12,0)]),50,.062,16),he("#f0623a",.28));n.scale.z=.75;const r=new y(new Fe(.028,.028,.14,20),t);r.rotation.x=Math.PI/2,r.position.set(.01,.03,0);const a=new B;a.add(s);const i=new y(new le(.03,.66,8,20),t);i.scale.z=.35,i.position.set(.012,.62,.016),a.add(i);const o=new fe({color:"#d9a441",metalness:1,roughness:.25}),l=[[.14,-.35],[.2,-.75],[.12,-1.08]].map(([u,p])=>{const w=new y(new oe(.022,16,10),o);return w.scale.z=.5,w.position.set(u,p,.047),w}),c=new B;return c.add(a,n,r,...l),{group:c,edge:a}}function Ot(t,e){const s=[],n=[],r=new b,a=new b;for(let o=0;o<t;o++){const l=1-o/t*1.25,c=Math.sqrt(Math.max(0,1-l*l)),u=o*2.39996,p=new b(Math.cos(u)*c,Math.sin(u)*c,l);a.set(-Math.sin(u),Math.cos(u),0),r.crossVectors(p,a).normalize();const w=e*(.72+.28*c),f=w*.42,h=(m,d,v)=>s.push(p.x*m+a.x*d+r.x*v,p.y*m+a.y*d+r.y*v,p.z*m+a.z*d+r.z*v),g=[[.12,0,0],[w*.72,-f,.02],[w,-f*.45,.07],[w*.93,0,.03],[w,f*.45,.07],[w*.72,f,.02]];for(let m=1;m<g.length-1;m++)for(const d of[g[0],g[m],g[m+1]]){h(d[0],d[1],d[2]);const v=d===g[0]?.45:.8+.2*d[0];n.push(v,v*(d===g[0]?.8:1),v)}}const i=new ye;return i.setAttribute("position",new Y(s,3)),i.setAttribute("color",new Y(n,3)),i.computeVertexNormals(),i}function cn(){const e=o=>new ue({color:o,vertexColors:!0,roughness:.6,sheen:.25,sheenRoughness:.5,sheenColor:"#ff9a3c",clearcoat:.25,clearcoatRoughness:.2,side:2,envMapIntensity:.5}),s=Ot(70,1),n=[new De(s,e("#ee5a04"),74),new De(s,e("#f09a08"),74)],r=new $([new b(0,-1.2,-.72),new b(.5,-1.28,-.4),new b(.74,-1.5,.1),new b(.52,-1.84,.62),new b(0,-2.2,.86),new b(-.52,-1.84,.62),new b(-.74,-1.5,.1),new b(-.5,-1.28,-.4)],!0),a=new ot,i=new B;return n.forEach(o=>o.frustumCulled=!1),i.add(...n),{group:i,update:o=>{if(i.visible=o>.001,!i.visible)return;const l=1-Math.pow(1-o,3);i.position.y=(1-l)*3.4,n.forEach((c,u)=>{for(let p=0;p<74;p++){const w=(p+u*.5)/74;r.getPointAt(w,a.position),a.position.y+=u*.11-.02,a.position.x*=1-u*.1,a.position.z*=1-u*.06,a.rotation.set(-.5+Math.sin(p*2.3)*.5,a.position.x*1.1+(a.position.z<0?Math.PI:0),p*1.9),a.scale.setScalar(.098+.012*Math.sin(p*3.1)),a.updateMatrix(),c.setMatrixAt(p,a.matrix)}c.instanceMatrix.needsUpdate=!0})}}}function ln(){const t=qe(new fe({color:"#e0a83e",metalness:1,roughness:.2,side:2,envMapIntensity:1.3}),{map:"skin",scale:4,bump:.14,rough:.15}),e=new ue({color:"#9c1226",roughness:.08,clearcoat:1,emissive:"#c0102c",emissiveIntensity:.5}),s=new B,n=new B,r=new kt([[0,.1],[.035,.095],[.07,.05],[.085,0],[.092,-.015]].map(([m,d])=>new ne(m,d)),24),a=new oe(.014,10,8);for(const m of[1,-1]){const d=new B,v=new y(new oe(.045,16,12),t),x=new y(r,t);x.position.y=-.17,d.add(v,x);for(let z=0;z<10;z++){const k=new y(a,t),S=z/10*Math.PI*2;k.position.set(Math.cos(S)*.088,-.2,Math.sin(S)*.088),d.add(k)}d.position.set(m*.8,-.22,-.02),n.add(d)}const i=[];for(let m=0;m<=8;m++){const d=.25+m/8*.95;i.push(new b(0,.38+.835*1.07*Math.cos(d),-.1+.905*1.07*Math.sin(d)))}n.add(new y(new J(new $(i),40,.011,8),t));const o=i[i.length-1],l=new y(new oe(.062,20,14),t);l.scale.set(1,1,.45),l.position.set(0,o.y-.05,o.z+.015);const c=new y(new oe(.034,16,12),e);c.position.set(0,o.y-.05,o.z+.035);const u=new y(new oe(.02,12,10),t);u.position.set(0,o.y-.13,o.z+.02),n.add(l,c,u);for(let m=0;m<16;m++){const d=m/16*Math.PI*2,v=new y(new oe(.0095,8,6),t);v.position.set(Math.cos(d)*.05,o.y-.05+Math.sin(d)*.05,o.z+.038),n.add(v)}const p=30,w=new fe({color:"#fff8ec",vertexColors:!0,roughness:.8,side:2,envMapIntensity:.6}),f=new De(Ot(26,1),w,p);f.frustumCulled=!1;const h=new ot,g=new B;return g.position.set(0,1.13,-.54),g.rotation.x=-.6,g.add(f),s.add(n,g),{group:s,update:m=>{if(s.visible=m>.001,!s.visible)return;n.visible=m>.25;const d=Math.min(1,Math.max(0,(m-.25)/.5));n.position.y=(1-d)*.25,n.scale.setScalar(.9+.1*d);for(let v=0;v<p;v++){const x=Math.min(1,Math.max(0,m*2.4-.9-v/p*.5)),z=v/p*Math.PI*2;h.position.set(Math.cos(z)*.37,.02*Math.sin(v*2.1),Math.sin(z)*.37),h.rotation.set(Math.sin(z)*.9,v*1.7,-Math.cos(z)*.9),h.scale.setScalar(.075*x+1e-4),h.updateMatrix(),f.setMatrixAt(v,h.matrix)}f.instanceMatrix.needsUpdate=!0}}}function Xt(t){t.traverse(e=>{e instanceof y&&(e.geometry.dispose(),e.material.dispose())})}const{smoothstep:H,clamp:ee,lerp:te}=st,Ee=()=>window.innerWidth<768,Je=()=>Ee()?5500:11e3,dn=()=>Jo(Je());function Zt({scene:t}){const e=new dt("#fff6ec",1.9);e.position.set(2,3.4,3.2),e.castShadow=!0,e.shadow.mapSize.setScalar(Ee()?1024:2048),e.shadow.normalBias=.025,e.shadow.radius=4,Object.assign(e.shadow.camera,{left:-4.5,right:4.5,top:3,bottom:-3,near:.5,far:12});const s=new dt("#bfe4ee",1.4);s.position.set(-3,1,-1.5),t.add(e,s)}function $t(t){const e=Gt(t.scene,t.renderer);Zt(t);const s=qt(),n={head:wt("woman",Je(),s),rig:new B},r={head:wt("man",Je(),s),rig:new B};for(const{head:a,rig:i}of[n,r])i.add(a.group),t.scene.add(i);return{steel:s,her:n,him:r,lighten:a=>{n.head.thin(a),r.head.thin(a)},dispose:()=>{for(const{head:a,rig:i}of[n,r])a.dispose(),Xt(i);e()}}}function et(t,e,s){const n=s.visible?s.scale.x:0;t.bodies[e].set(s.position.x,s.position.y+.2*n,s.position.z,.85*n)}const gt=["#6fc3c0","#fff3ee","#ffffff","#eef8ff","#8fd6a0"].map(t=>new R(t)),xt=["#0b3b41","#e7c8c1","#dfe9e7","#9cc6de","#1f4f30"].map(t=>new R(t)),yt=[.085,.03,.025,.03,.07];function tt(t,{time:e,pointer:s,still:n},r=1){t.uniforms.uTime.value=e,t.uniforms.uWind.value=n?0:r,t.uniforms.uPointer.value.set(s.x,s.y)}const bt=[re.waves,re.lob,re.lob,{...re.lob,hem:-1.3,wave:.7,volume:.9,layer:.25},re.bun],Mt=[ie.grown,ie.grown,{...ie.quiff,beard:.1},{...ie.quiff,beard:.1,gloss:.9},{...ie.slick,beard:.1}];function St(t,e){if(!t){const a=Math.min(.62,e*.43),i=Math.min(.66,e*.52);return{her:[[-a,.34,i,.24],[0,.6,.64,-.25],[0,5,.64,-.25],[-a,.5,i,.24],[-a,.5,i,.24]],him:[[a,.44,i,-.24],[e+1.6,.6,i,-.4],[0,.58,.64,-.35],[a,.58,i,-.24],[a,.58,i,-.24]]}}const s=Math.min(1.45,e*.44),n=Math.min(.8,e*.25),r=n*.86;return{her:[[-n*.9,-.2,n*1.04,.26],[s,-.05,1,-.4],[s,5,1,-.4],[s-r,-.2,n,.2],[s-r,-.25,n,.22]],him:[[n*1.15,-.08,n*1.06,-.26],[e+2.4,-.1,.9,-.6],[s,-.12,1,-.5],[s+r,-.08,n*1.02,-.28],[s+r,-.12,n*1.02,-.28]]}}function pn(t,e,s){return Ne(t,n=>{const{camera:r,renderer:a}=n,i=rt(a,r),o=$t(n),{her:l,him:c,steel:u}=o,p=Ee()?4500:9e3,w=[mt(p,l.head.surface),mt(p,c.head.surface)],f=Ee()?.4:.7,h=ft(f),g=ft(f);h.points.position.y=-1.25;const m=Vt(u),d=ln(),v=Kt(u),x=jt(u),z=cn();l.rig.add(w[0].points,m.group,d.group,h.points),c.rig.add(w[1].points,v.group,x.group,z.group,g.points);for(const P of[m,v,x,z,d])Ht(P.group);const k=[new R("#150d0a"),new R("#3a2116")],S=[new R("#3a1c0e"),new R("#d58f4c")],M=[new R("#2b1209"),new R("#9c4a1c")],A=["#0b3b41","#7c2f3d","#0b3b41","#234b66","#b39f80"].map(P=>new R(P)),D=new R,T=new R,C=new R,L=new R;let W=0,U=St(!0,3),F=e();const N=({rig:P},j,X,G)=>{const[Z,E,q,ve]=j[X],[I,de,ke,Ve]=j[X+1];P.position.set(te(Z,I,G),te(E,de,G),0),P.scale.setScalar(te(q,ke,G)),P.rotation.y=te(ve,Ve,G),P.visible=Math.abs(P.position.y)<4.2};return{finish:i,resize:P=>{const j=Math.tan(st.degToRad(r.fov/2))*r.position.z*P;U=St(P>1,j)},frame:P=>{const{delta:j,time:X,pointer:G,still:Z}=P;F=Z?e():te(F,e(),1-Math.exp(-j*7)),Z||F>.5?W=1:s()&&(W=Math.min(1,W+j/3));const E=H(W,.64,1),q=H(W,.8,1);for(const{uniforms:Q,points:to}of w)Q.uTime.value=X,Q.uForm.value=ee(W/.7,0,1),Q.uFade.value=H(W,.72,.95),to.visible=F<.9;for(const{head:Q}of[l,c])Q.group.visible=W>.58,Q.group.scale.setScalar(te(.96,1,H(W,.58,.8))),Q.uniforms.uGrow.value=E,Q.glasses.position.set(0,(1-q)*1.1,(1-q)*.7),Q.glasses.visible=q>0;const ve=ee(F,0,3.999),I=Math.floor(ve),de=ve-I,ke=H(de,.25,.8);N(l,U.her,I,ke),N(c,U.him,I,ke);const Ve=H(de,I===0?.62:.5,.98),Qt=H(de,I===1?.7:.5,1);l.head.setCut(Be(bt[I],bt[I+1],Ve)),c.head.setCut(Be(Mt[I],Mt[I+1],Qt));const be=H(F,2.55,3)*(1-H(F,3.45,3.85));l.head.setShade(D.copy(k[0]).lerp(S[0],be),T.copy(k[1]).lerp(S[1],be)),c.head.setShade(C.copy(k[0]).lerp(M[0],be),L.copy(k[1]).lerp(M[1],be));for(const{head:Q}of[l,c])Q.cape.copy(A[I]).lerp(A[I+1],H(de,.42,.62));const Ke=H(de,.42,.62);i.air.copy(gt[I]).lerp(gt[I+1],Ke),i.back.copy(xt[I]).lerp(xt[I+1],Ke),i.density.value=te(yt[I],yt[I+1],Ke),et(i,0,l.rig),et(i,1,c.rig),tt(l.head,P,1+2.5*be),tt(c.head,P);const it=ee((F-.62)/.5,0,1);m.group.visible=F>.4&&F<1.5;const Yt=1-H(F,.4,.66)+H(F,1.15,1.45);m.group.position.set(1.02-.3*it+Yt*2.6,-1.05,.85),m.group.rotation.set(.1,-.3,1.45),m.group.scale.setScalar(.62),m.open(Z||it>=1?.5:Math.abs(Math.sin(X*7))),h.update(ee((F-.66)/.7,0,1),D);const ct=ee((F-1.6)/.4,0,1);v.group.visible=F>1.45&&F<2.3;const Jt=1-H(F,1.5,1.68)+H(F,1.98,2.25);v.group.position.set(1.12-.12*Math.sin(ct*Math.PI)+Jt*2.6,-.75+ct*.75,.5),v.group.rotation.set(-.1,-.5,.42),v.blade.position.x=Z?0:Math.sin(X*90)*.012,v.power(1);const je=ee((F-2.02)/.35,0,1);x.group.visible=F>1.95&&F<2.6;const eo=1-H(F,1.97,2.12)+H(F,2.34,2.56);x.group.position.set(.98-je*.1+eo*2.6,-.62-je*.28,.72),x.group.rotation.set(.1,-.45,1-je*.25),g.update(ee((F-1.66)/.7,0,1),C);const lt=ee((F-3.4)/.5,0,1);z.update(lt),d.update(lt);const ut=Z?0:Math.sin(X*.4)*.05;l.rig.rotation.y+=G.x*.3+ut,c.rig.rotation.y+=G.x*.3-ut,l.rig.rotation.x=c.rig.rotation.x=G.y*.1,r.position.x=G.x*.1,r.lookAt(0,0,0)},lighten:o.lighten,dispose:()=>{w.forEach(P=>P.dispose()),h.dispose(),g.dispose(),o.dispose()}}})}function mn(t,e,s){return Ne(t,n=>{const{scene:r,camera:a,renderer:i}=n,o=rt(i,a);o.air.set("#ffffff"),o.back.set("#dfe9e7"),o.density.value=.02,o.edge.set(.25,.25);const l=$t(n),{her:c,him:u}=l;c.head.cape.set("#7c2f3d"),u.head.cape.set("#0b3b41");const p=[new R("#1b120e"),new R("#3d2a1f")];let w={...re.waves},f={...ie.quiff},h=1;const g=new R,m=new R;let d=!0;return{finish:o,resize:v=>{const x=Math.min(1,.5+v*.65);c.rig.scale.setScalar(x*.96),u.rig.scale.setScalar(x),c.rig.position.y=-.08,u.rig.position.y=-.28},frame:v=>{const{who:x,herStyle:z,hisStyle:k,beard:S,shade:M}=e(),A=d||v.still?1:1-Math.exp(-v.delta*5);w=Be(w,re[z],A),f=Be(f,{...ie[k],beard:en[S]},A),g.lerp(new R(M.root),A),m.lerp(new R(M.tip),A),d=!1;const D=x==="her"?c:u;(!D.rig.visible||c.rig.visible===u.rig.visible)&&(h=v.still?0:1),c.rig.visible=x==="her",u.rig.visible=x==="him",h*=Math.exp(-v.delta*4),tt(D.head,v),D.rig.rotation.y=v.pointer.x*.55+h*2.4+(v.still?0:Math.sin(v.time*.5)*.12),D.rig.rotation.x=v.pointer.y*.12,et(o,0,D.rig)},render:()=>{const v=ee(s(),0,1);c.head.setCut(re.natural),u.head.setCut(ie.overgrown);for(const{head:x}of[c,u])x.setShade(p[0],p[1]);o.draw(r,0,v),c.head.setCut(w),u.head.setCut(f);for(const{head:x}of[c,u])x.setShade(g,m);o.draw(r,v,1)},lighten:l.lighten,dispose:l.dispose}})}function fn(t,e,s,n){return Ne(t,({scene:r,camera:a})=>{r.fog=new To(n,7,17),a.fov=48;const i=2.7,o=new At(1.8,2.4,32,1),l=o.getAttribute("position");for(let f=0;f<l.count;f++){const h=l.getX(f);l.setZ(f,h*h*.22)}const c=new Fo,u=e.map((f,h)=>{const g=new nt({side:Ct,transparent:!0,opacity:0});c.load(f,v=>{v.colorSpace=Ao,v.anisotropy=4,g.map=v,g.needsUpdate=!0});const m=new y(o,g);r.add(m);const d=h%2?1:-1;return{mesh:m,material:g,side:d,lift:Math.sin(h*2.4)*.75,tilt:Math.sin(h*1.7)*.2}});let p=s(),w=2;return{resize:f=>{w=ee(f*1.45,.75,2.5)},frame:({delta:f,time:h,pointer:g,still:m})=>{p=m?s():te(p,s(),1-Math.exp(-f*6));const d=te(-3,(u.length-1)*i+3.5,p);u.forEach(({mesh:v,material:x,side:z,lift:k,tilt:S},M)=>{const A=d-M*i,D=m?0:Math.sin(h*.5+M)*.06;v.position.set(z*(w+Math.max(0,A)*.12),k+D,A),v.rotation.set(S*.4,-z*.42,S*(.5+A*.06)),x.opacity=x.map?1-H(A,4.6,6):0,v.visible=A>-12&&x.opacity>0}),a.position.x=g.x*.35,a.position.y=-g.y*.2,a.rotation.z=g.x*-.015},dispose:()=>{o.dispose(),u.forEach(({material:f})=>{f.map?.dispose(),f.dispose()})}}})}const zt=["clippers","scissors","razor","dryer"],Se=260;function hn(t,e,s){return Ne(t,n=>{const{scene:r,camera:a,renderer:i}=n,o=rt(i,a);o.air.set("#4fa3a6"),o.back.set("#0e3a40"),o.density.value=.1,o.edge.set(1e-4,.55);const l=Gt(r,i);Zt(n);const c=qo(),u=new y(new le(.022,1,8,16),new nt);u.material.color.set("#ff7a4d").multiplyScalar(3.2),u.rotation.z=Math.PI/2,r.add(c.floor,u);const p=qt(),w=Vt(p);w.group.position.x=.05;const f=Kt(p);f.group.scale.setScalar(1.35);const h=jt(p);h.group.position.y=.1;const g=rn(p);g.group.position.y=.25;const m=[f.group,w.group,h.group,g.group];m.forEach(Ht);const d=[[.15,-.5,.28],[.3,-.35,-.95],[.15,-.35,-.45],[.15,.45,.08]],v=m.map((U,F)=>{const N=new B,P=new B;return P.rotation.set(d[F][0],d[F][1],d[F][2]),P.add(U),N.add(P),r.add(N),N}),x=[99,99,99,99],z=[0,0,0,0],k=new Float32Array(Se*3).fill(99),S=new Float32Array(Se*3),M=new Float32Array(Se).fill(9),A=new ye;A.setAttribute("position",new Y(k,3));const D=new Co({color:"#dcebe8",size:.045,transparent:!0,opacity:.85}),T=new Ue(A,D);T.frustumCulled=!1,r.add(T);const C=A.getAttribute("position");let L=0;const W=(U,F,N,P,j,X)=>{const G=U.scale.x;for(let Z=0;Z<P;Z++)C.setXYZ(L,U.position.x+F*G,U.position.y+N*G,U.position.z+.3*G),S.set([-3.2*(.5+Math.random())*G,(Math.random()-.5)*X*G,(Math.random()-.3)*X*G],L*3),M[L]=0,L=(L+1)%Se};return e(U=>{x[zt.indexOf(U)]=0}),{finish:o,resize:U=>{const F=Math.tan(st.degToRad(a.fov/2))*a.position.z,N=U>1;c.floor.position.y=N?-1.3:-F*.86,u.position.set(0,c.floor.position.y+.1,-2.4),u.scale.y=F*U*2.9,v.forEach((P,j)=>{N?P.position.set(F*U*(-.75+j*.5),.3,0):P.position.set(F*U*(j%2?.5:-.5),F*(j<2?.58:-.42),0),P.scale.setScalar(N?Math.min(1,F*U*.29):Math.min(.55,F*U*.35))})},frame:({delta:U,time:F,pointer:N,still:P})=>{const j=s();v.forEach((E,q)=>{x[q]+=U,z[q]=te(z[q],j===zt[q]?1:0,1-Math.exp(-U*8));const ve=m[q];ve.position.z=z[q]*.5,E.rotation.y=N.x*.3+z[q]*.35+(P?0:Math.sin(F*.5+q*1.6)*.12),E.rotation.x=N.y*.15}),c.update(F);const X=x[0]<1.2&&!P;f.power(x[0]<1.2?1:0),f.blade.position.x=X?Math.sin(F*95)*.014:0,f.group.rotation.z=X?Math.sin(F*80)*.008:0,w.open(x[1]<.75?Math.abs(Math.cos(x[1]/.25*Math.PI)):.75);const G=x[2]<.9?Math.sin(x[2]/.9*Math.PI):0;h.edge.rotation.z=G*2.5;const Z=x[3]<1.4&&!P;g.heat(x[3]<1.4?1:.25*Math.exp(1.4-x[3])),g.group.rotation.z=Z?Math.sin(F*70)*.012:0,Z&&W(v[3],-1,.25,3,3.2,.5);for(let E=0;E<Se;E++){if(M[E]+=U,M[E]>1.1){C.setXYZ(E,0,99,0);continue}const q=Math.exp(-M[E]*2.4);C.setXYZ(E,C.getX(E)+S[E*3]*q*U,C.getY(E)+(S[E*3+1]*q-M[E]*.3)*U,C.getZ(E)+S[E*3+2]*q*U)}C.needsUpdate=!0},dispose:()=>{r.traverse(U=>U instanceof Ue&&U.geometry.dispose()),D.dispose(),v.forEach(Xt),c.dispose(),u.geometry.dispose(),u.material.dispose(),l()}}})}export{zt as TOOLS,fn as mountFlight,mn as mountLook,pn as mountStory,hn as mountTools,dn as prepare};
