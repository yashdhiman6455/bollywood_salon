import{W as bt,P as St,S as tt,a as Tt,M as y,O as zt,B as be,F as X,D as Ft,R as At,L as Dt,b as ot,H as nt,U as Ct,c as de,d as Pt,e as Ut,C as V,f as _e,V as Q,g as Ge,N as Et,h as we,i as A,j as _t,k as Bt,l as Se,m as J,n as me,o as Rt,p as It,I as Be,q as st,r as Wt,s as kt,t as Te,u as at,E as rt,T as ge,v as xe,w as $,x as ye,y as Le,z as Z,G as O,A as Gt,J as it,K as Lt,Q as Ot,X as Re,Y as ze,Z as ct,_ as lt,$ as Ze,a0 as jt,a1 as Nt,a2 as qt}from"./three-PdVAw2YG.js";function Oe(o,e){let a;try{a=new bt({canvas:o,alpha:!0,antialias:!0})}catch{return null}a.shadowMap.enabled=!0,a.shadowMap.type=St;const m=new tt,d=new Tt(32,1,.1,40);d.position.z=7;const c=e({scene:m,camera:d,renderer:a}),n=window.matchMedia("(prefers-reduced-motion: reduce)"),t={x:0,y:0},r={x:0,y:0};let i=0,l=0,s=0,f=!1,u=1,p=0,w=0,v=120;const h=x=>{const C=n.matches,U=1-Math.exp(-x*4);r.x+=(t.x-r.x)*U,r.y+=(t.y-r.y)*U,C||(i+=x),c.frame({delta:x,time:i,pointer:C?{x:0,y:0}:r,still:C});const{finish:k}=c;if(!k){a.render(m,d);return}k.draw(m),k.develop(i)},g=x=>{if(v-- >0||x>250||u<=.4||(p++,w+=x,w<1e3))return;const C=w/p>25;p=w=0,C&&(u*=.75,c.lighten?.(u),c.finish?.lighten(u),_())},M=x=>{g(x-l),h(Math.min(.05,Math.max(0,(x-l)/1e3))),l=x,s=requestAnimationFrame(M)},b=()=>{cancelAnimationFrame(s),n.matches?h(0):f&&(l=performance.now(),s=requestAnimationFrame(M))},_=()=>{const x=Math.max(1,o.clientWidth),C=Math.max(1,o.clientHeight);a.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)*u),a.setSize(x,C,!1),c.finish?.resize(),d.aspect=x/C,c.resize?.(d.aspect,x,C),d.updateProjectionMatrix(),h(0)},z=x=>{if(x.pointerType!=="mouse"||!f)return;const C=o.getBoundingClientRect();t.x=Math.max(-1,Math.min(1,(x.clientX-C.left)/C.width*2-1)),t.y=Math.max(-1,Math.min(1,(x.clientY-C.top)/C.height*2-1))},F=()=>{n.matches&&f&&h(0)},S=new ResizeObserver(_),P=new IntersectionObserver(([x])=>{f=x.isIntersecting,b()});return S.observe(o),P.observe(o),window.addEventListener("pointermove",z,{passive:!0}),window.addEventListener("scroll",F,{passive:!0}),n.addEventListener("change",b),{refresh:()=>{n.matches&&h(0)},dispose:()=>{cancelAnimationFrame(s),S.disconnect(),P.disconnect(),window.removeEventListener("pointermove",z),window.removeEventListener("scroll",F),n.removeEventListener("change",b),c.dispose?.(),c.finish?.dispose(),a.dispose()}}}const Ht=new zt(-1,1,1,-1,0,1);class Vt extends be{constructor(){super(),this.setAttribute("position",new X([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new X([0,2,0,0,2,0],2))}}const $t=new Vt;class Xt{constructor(e){this._mesh=new y($t,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ht)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const T=256;function je(o){let e=o;return()=>(e=(e*1664525+1013904223)%4294967296)/4294967296}function re(o,e,a){const m=je(a),d=Float32Array.from({length:o*e},m),c=n=>n*n*(3-2*n);return(n,t)=>{const r=n*o,i=t*e,l=Math.floor(r),s=Math.floor(i),f=c(r-l),u=c(i-s),p=(h,g)=>d[g%e*o+h%o],w=p(l,s)+(p(l+1,s)-p(l,s))*f,v=p(l,s+1)+(p(l+1,s+1)-p(l,s+1))*f;return w+(v-w)*u}}function Ne(o,e){const a=new Float32Array(T*T);for(let r=0;r<T;r++)for(let i=0;i<T;i++)a[r*T+i]=o(i/T,r/T);const m=[re(4,4,3),re(8,8,4),re(16,16,5),re(32,32,6)],d=(r,i)=>a[(i+T)%T*T+(r+T)%T],c=r=>Math.max(0,Math.min(255,Math.round(r))),n=new Uint8Array(T*T*4);for(let r=0;r<T;r++)for(let i=0;i<T;i++){const l=(r*T+i)*4;let s=0;m.forEach((f,u)=>s+=f(i/T,r/T)/2**(u+1)),n[l]=c(128+(d(i+1,r)-d(i-1,r))*e*127),n[l+1]=c(128+(d(i,r+1)-d(i,r-1))*e*127),n[l+2]=c(d(i,r)*255),n[l+3]=c(s/.9375*255)}const t=new Ft(n,T,T);return t.wrapS=t.wrapT=At,t.magFilter=Dt,t.minFilter=ot,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t}function Zt(){const e=je(21),a=Float32Array.from({length:676*2},e);return Ne((m,d)=>{const c=m*26,n=d*26;let t=9,r=9;for(let i=-1;i<=1;i++)for(let l=-1;l<=1;l++){const s=Math.floor(c)+l,f=Math.floor(n)+i,u=((f+26)%26*26+(s+26)%26)*2,p=Math.hypot(s+.15+a[u]*.7-c,f+.15+a[u+1]*.7-n);p<t?[t,r]=[p,t]:p<r&&(r=p)}return .35+.4*Math.min(1,(r-t)*2.6)-.35*Math.exp(-((t/.2)**2))},1.5)}function Yt(){const o=re(5,128,31),e=re(9,256,32);return Ne((a,m)=>o(a,m)*.55+e(a,m)*.45,.5)}function Kt(){const o=je(41),e=[];for(let m=0;m<5e3&&e.length<150;m++){const d=.007+.03*o()**3.2,c=o(),n=o(),t=(r,i)=>Math.min(Math.abs(r-i),1-Math.abs(r-i));e.every(r=>Math.hypot(t(c,r[0]),t(n,r[1]))>(d+r[2])*1.15)&&e.push([c,n,d])}const a=new Float32Array(T*T);for(const[m,d,c]of e){const n=Math.ceil(c*T)+1;for(let t=-n;t<=n;t++)for(let r=-n;r<=n;r++){const i=Math.round(m*T)+r,l=Math.round(d*T)+t,s=Math.hypot(i/T-m,l/T-d)/c;s<1&&(a[(l+T)%T*T+(i+T)%T]=Math.sqrt(1-s*s)*Math.min(1,c/.02))}}return Ne((m,d)=>a[Math.round(d*T)*T+Math.round(m*T)],2.2)}const Ye=new Map,Pe=o=>()=>{let e=Ye.get(o);return e||Ye.set(o,e=o()),e},Me={grain:Pe(Zt),brushed:Pe(Yt),drops:Pe(Kt)},Qt=`
  varying vec3 vSpot, vFacing;
`,Jt=`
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
`;function ut(o,{map:e,scale:a,bump:m,rough:d,wet:c=0}){const n=t=>t.toFixed(3);return o.onBeforeCompile=t=>{t.uniforms.uDetail={value:Me[e]()},t.uniforms.uDrops={value:Me.drops()},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
${Qt}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSpot = position;
vFacing = normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDetail, uDrops;
${Jt}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        vec4 grain = relief(uDetail, vSpot * ${n(a)}, normalize(vFacing));
        vec4 beads = relief(uDrops, vSpot * 1.9, normalize(vFacing)) * ${n(c)};
        float water = smoothstep(0.02, 0.2, beads.w);
        roughnessFactor = clamp(roughnessFactor + (grain.w - 0.5) * ${n(d)}, 0.04, 1.0);
        roughnessFactor = mix(roughnessFactor, 0.05, water);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = tilt(normal, grain.xyz * ${n(m)} * (1.0 - water) + beads.xyz * 0.8);`).replace("#include <clearcoat_normal_fragment_maps>",`#ifdef USE_CLEARCOAT
          clearcoatNormal = tilt(clearcoatNormal, beads.xyz);
        #endif`)},o.customProgramCacheKey=()=>[e,a,m,d,c].join(),o}const eo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,to=`
  #include <packing>
  varying vec2 vUv;
  uniform sampler2D tDepth, tNoise;
  uniform mat4 uUnproject;
  uniform vec3 uEye, uForward, uAir, uLamp, uAim;
  uniform vec4 uBodies[2];
  uniform vec2 uClip, uEdge;
  uniform float uTime, uDensity, uBeam;

  // How much lamp light gets past the photos to this point.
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
`,oo=`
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
`,no=`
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
`,so=`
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
`;function dt(o,e){const a=o.extensions.has("EXT_color_buffer_float")?nt:Ct,m={depthBuffer:!1,type:a},d=new de(1,1,{samples:4,type:a,depthTexture:new Pt(1,1,Ut)}),c=new de(1,1,m),n=5,t=Array.from({length:n},()=>new de(1,1,m)),r=Array.from({length:n-1},()=>new de(1,1,m)),i=new Q,l=(h,g,M={})=>new Ge({vertexShader:eo,fragmentShader:h,uniforms:g,defines:M,depthTest:!1,depthWrite:!1,blending:Et}),s=l(to,{tDepth:{value:d.depthTexture},tNoise:{value:Me.grain()},uUnproject:{value:new _e},uEye:{value:new A},uForward:{value:new A},uAir:{value:new V("#7cc4c0")},uLamp:{value:new A(-3.4,4.6,1.2)},uAim:{value:new A(.6,-1,0)},uBodies:{value:[new we,new we]},uClip:{value:new Q},uEdge:{value:new Q(1e-4,1e-4)},uTime:{value:0},uDensity:{value:.1},uBeam:{value:1.6}},{STEPS:16}),f=l(oo,{tFrom:{value:null},uTexel:{value:new Q},uBright:{value:1}}),u=l(no,{tFrom:{value:null},tSame:{value:null},uTexel:{value:new Q}}),p=l(so,{tScene:{value:d.texture},tFog:{value:c.texture},tGlow:{value:r[0].texture},uFogTexel:{value:new Q},uBack:{value:new V("#0b3b41")},uShade:{value:new V(.9,1.02,1.07)},uLight:{value:new V(1.02,1,.965)},uGlow:{value:.24},uTime:{value:0}}),w=new Xt,v=(h,g)=>{w.material=h,o.setRenderTarget(g),w.render(o)};return{air:s.uniforms.uAir.value,back:p.uniforms.uBack.value,bodies:s.uniforms.uBodies.value,density:s.uniforms.uDensity,edge:s.uniforms.uEdge.value,beam:s.uniforms.uBeam,glow:p.uniforms.uGlow,resize:()=>{o.getDrawingBufferSize(i);const h=g=>[Math.max(1,Math.ceil(i.x/g)),Math.max(1,Math.ceil(i.y/g))];d.setSize(i.x,i.y),c.setSize(...h(3)),t.forEach((g,M)=>g.setSize(...h(2**(M+1)))),r.forEach((g,M)=>g.setSize(...h(2**(M+1)))),p.uniforms.uFogTexel.value.set(1/c.width,1/c.height)},draw:h=>{o.setRenderTarget(d),o.render(h,e)},develop:h=>{const g=s.uniforms;g.uUnproject.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),g.uEye.value.setFromMatrixPosition(e.matrixWorld),e.getWorldDirection(g.uForward.value),g.uClip.value.set(e.near,e.far),g.uTime.value=p.uniforms.uTime.value=h,v(s,c);let M=d;t.forEach((b,_)=>{f.uniforms.tFrom.value=M.texture,f.uniforms.uTexel.value.set(1/M.width,1/M.height),f.uniforms.uBright.value=_===0?1:0,v(f,b),M=b});for(let b=n-2;b>=0;b--)u.uniforms.tFrom.value=M.texture,u.uniforms.tSame.value=t[b].texture,u.uniforms.uTexel.value.set(1/M.width,1/M.height),v(u,r[b]),M=r[b];v(p,null)},lighten:h=>{s.defines.STEPS=h<.6?6:10,s.needsUpdate=!0},dispose:()=>{d.depthTexture?.dispose(),[d,c,...t,...r].forEach(h=>h.dispose()),[s,f,u,p].forEach(h=>h.dispose()),w.dispose()}}}class Fe extends y{constructor(e,a={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const m=this,d=a.color!==void 0?new V(a.color):new V(8355711),c=a.textureWidth||512,n=a.textureHeight||512,t=a.clipBias||0,r=a.shader||Fe.ReflectorShader,i=a.multisample!==void 0?a.multisample:4,l=new Bt,s=new A,f=new A,u=new A,p=new _e,w=new A(0,0,-1),v=new we,h=new A,g=new A,M=new we,b=new _e,_=new de(c,n,{samples:i,type:nt}),z=new Ge({name:r.name!==void 0?r.name:"unspecified",uniforms:_t.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});z.uniforms.tDiffuse.value=_.texture,z.uniforms.color.value=d,z.uniforms.textureMatrix.value=b,this.material=z,this.onBeforeRender=function(F,S,P){const x=this.getReflectionCamera(P);if(f.setFromMatrixPosition(m.matrixWorld),u.setFromMatrixPosition(P.matrixWorld),p.extractRotation(m.matrixWorld),s.set(0,0,1),s.applyMatrix4(p),h.subVectors(f,u),h.dot(s)>0===!0&&this.forceUpdate===!1)return;h.reflect(s).negate(),h.add(f),p.extractRotation(P.matrixWorld),w.set(0,0,-1),w.applyMatrix4(p),w.add(u),g.subVectors(f,w),g.reflect(s).negate(),g.add(f),x.position.copy(h),x.up.set(0,1,0),x.up.applyMatrix4(p),x.up.reflect(s),x.lookAt(g),x.far=P.far,x.updateMatrixWorld(),x.projectionMatrix.copy(P.projectionMatrix),x.projectionMatrix.elements[8]*=-1,x.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(x.projectionMatrix),b.multiply(x.matrixWorldInverse),b.multiply(m.matrixWorld),l.setFromNormalAndCoplanarPoint(s,f),l.applyMatrix4(x.matrixWorldInverse),v.set(l.normal.x,l.normal.y,l.normal.z,l.constant);const U=x.projectionMatrix;x.isOrthographicCamera?(M.x=(Math.sign(v.x)+U.elements[8])/U.elements[0],M.y=(Math.sign(v.y)+U.elements[9])/U.elements[5],M.z=-P.far,M.w=1):(M.x=(Math.sign(v.x)+U.elements[8])/U.elements[0],M.y=(Math.sign(v.y)+U.elements[9])/U.elements[5],M.z=-1,M.w=(1+U.elements[10])/U.elements[14]),v.multiplyScalar(2/v.dot(M)),U.elements[2]=v.x,U.elements[6]=v.y,x.isOrthographicCamera?(U.elements[10]=v.z-t,U.elements[14]=v.w-1):(U.elements[10]=v.z+1-t,U.elements[14]=v.w),m.visible=!1;const k=F.getRenderTarget(),D=F.xr.enabled,E=F.shadowMap.autoUpdate;F.xr.enabled=!1,F.shadowMap.autoUpdate=!1,F.setRenderTarget(_),F.state.buffers.depth.setMask(!0),F.autoClear===!1&&F.clear(),F.render(S,x),F.xr.enabled=D,F.shadowMap.autoUpdate=E,F.setRenderTarget(k);const I=P.viewport;I!==void 0&&F.state.viewport(I),m.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=()=>{super.dispose(),_.dispose(),m.material.dispose()},this.getReflectionCamera=function(F){let S=this._reflectionCameras.get(F);return S===void 0&&(S=F.clone(),this._reflectionCameras.set(F,S)),S}}}Fe.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ao(){const o=new Fe(new Se(26,9),{color:"#0a2b30",textureWidth:1024,textureHeight:512,shader:{name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tNoise:{value:null},uTime:{value:0}},vertexShader:`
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
      `}}),e=o.material;return e.uniforms.tNoise.value=Me.grain(),e.transparent=!0,e.premultipliedAlpha=!0,o.rotation.x=-Math.PI/2,o.position.z=-1,{floor:o,tint:e.uniforms.color.value,update:a=>e.uniforms.uTime.value=a,dispose:()=>{o.dispose(),o.geometry.dispose()}}}class ro extends tt{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new J;e.deleteAttribute("uv");const a=new me({side:Rt}),m=new me,d=new It(16777215,900,28,2);d.position.set(.418,16.199,.3),this.add(d);const c=new y(e,a);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const n=new Be(e,m,6),t=new st;t.position.set(-10.906,2.009,1.846),t.rotation.set(0,-.195,0),t.scale.set(2.328,7.905,4.651),t.updateMatrix(),n.setMatrixAt(0,t.matrix),t.position.set(-5.607,-.754,-.758),t.rotation.set(0,.994,0),t.scale.set(1.97,1.534,3.955),t.updateMatrix(),n.setMatrixAt(1,t.matrix),t.position.set(6.167,.857,7.803),t.rotation.set(0,.561,0),t.scale.set(3.927,6.285,3.687),t.updateMatrix(),n.setMatrixAt(2,t.matrix),t.position.set(-2.017,.018,6.124),t.rotation.set(0,.333,0),t.scale.set(2.002,4.566,2.064),t.updateMatrix(),n.setMatrixAt(3,t.matrix),t.position.set(2.291,-.756,-2.621),t.rotation.set(0,-.286,0),t.scale.set(1.546,1.552,1.496),t.updateMatrix(),n.setMatrixAt(4,t.matrix),t.position.set(-2.193,-.369,-5.547),t.rotation.set(0,.516,0),t.scale.set(3.875,3.487,2.986),t.updateMatrix(),n.setMatrixAt(5,t.matrix),this.add(n);const r=new y(e,ae(50));r.position.set(-16.116,14.37,8.208),r.scale.set(.1,2.428,2.739),this.add(r);const i=new y(e,ae(50));i.position.set(-16.109,18.021,-8.207),i.scale.set(.1,2.425,2.751),this.add(i);const l=new y(e,ae(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const s=new y(e,ae(43));s.position.set(-.462,8.89,14.52),s.scale.set(4.38,5.441,.088),this.add(s);const f=new y(e,ae(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const u=new y(e,ae(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();const e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(const a of e)a.dispose()}}function ae(o){return new Wt({color:0,emissive:16777215,emissiveIntensity:o})}function pt(o,e){const a=new kt(e),m=new ro;for(const[c,n,t,r]of[[-4.2,2.5,"#bfe9f2",7],[4.4,1.5,"#ffe6d2",5],[.5,-5,"#f0623a",4]]){const i=new y(new J(.35,4.2,.35),new Te);i.material.color.set(t).multiplyScalar(r),i.position.set(c,2.6,n),m.add(i)}const d=a.fromScene(m,.04);return o.environment=d.texture,m.dispose(),a.dispose(),()=>d.dispose()}const mt=()=>ut(new me({color:"#b4bcbf",metalness:1,roughness:.17,envMapIntensity:.6}),{map:"brushed",scale:1.3,bump:.05,rough:.16,wet:.35}),Ie=o=>new me({color:"#0a0a0a",roughness:.4,emissive:o,emissiveIntensity:2});function ft(o){o.traverse(e=>{e instanceof y&&(e.castShadow=e.receiveShadow=!0)})}function ht(o){const e=new at;e.moveTo(.16,-.055),e.lineTo(-.2,-.07),e.quadraticCurveTo(-.9,-.05,-1.25,.012),e.lineTo(-.1,.03),e.quadraticCurveTo(.08,.06,.16,.05);const a=new rt(e,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:24}),m=new ge(new xe([new A(.1,-.005,.011),new A(.45,.02,.011),new A(.78,.1,.011),new A(.95,.15,.011)]),40,.036,14),d=new $(.17,.034,16,56),c=w=>{const v=new O,h=new y(d,o);return h.position.set(1.1,.19,.011),h.scale.set(1.12,.92,1),v.add(new y(a,o),new y(m,o),h),v.scale.y=w,v.position.z=w*.016,v},n=c(1),t=c(-1),r=new y(new ye(.045,.045,.1,32),o);r.rotation.x=Math.PI/2;const i=new y(new J(.062,.012,.01),ee("#0c2428"));i.position.z=.049,i.rotation.z=.6;const l=new y(new $(.056,.011,12,40),o);l.position.z=.04;const s=new y(new ge(new xe([new A(1.25,.24,.011),new A(1.38,.27,.011),new A(1.47,.2,.011),new A(1.5,.09,.011)]),24,.024,12),o),f=new y(new Le(.03,16,12),o);f.position.set(1.5,.09,.011),n.add(s,f);const u=new y(new Z(.03,.03,8,16),ee("#f0623a"));u.position.set(.93,.09,.011),t.add(u);const p=new O;return p.add(n,t,r,i,l),{group:p,open:w=>{n.rotation.z=-w*.3,t.rotation.z=w*.3}}}const ee=(o,e=.35)=>ut(new it({color:o,roughness:e,metalness:0,clearcoat:.85,clearcoatRoughness:.1,envMapIntensity:.8}),{map:"grain",scale:2.2,bump:.07,rough:.2,wet:1}),Ue=(o,e,a=!1)=>{const m=o.map(([d,c])=>new Q(d,c));return new y(new Lt(a?new Ot(m).getPoints(70):m,56),e)};function vt(o){const e=ee("#e9562f"),a=ee("#0c2428",.5),m=Ue([[0,-.62],[.2,-.62],[.33,-.56],[.39,-.4],[.4,-.15],[.35,.15],[.27,.42],[.25,.62],[.22,.62],[.22,.3]],e,!0),d=Ue([[.262,.52],[.262,.68],[.2,.95],[.17,.95],[.2,.68]],a);d.scale.z=.62;const c=Ue([[.268,.5],[.28,.52],[.28,.57],[.268,.59]],o),n=new O;n.add(m,d,c);for(const u of[.09,.15,.21]){const p=new y(new $(u,.012,8,48),a);p.rotation.x=Math.PI/2,p.position.y=-.625,n.add(p)}n.rotation.z=Math.PI/2;const t=Ie("#ff5a1f");for(const[u,p]of[[.15,.9],[.1,.86],[.05,.84]]){const w=new y(new $(u,.013,10,48),t);w.rotation.x=Math.PI/2,w.scale.y=.62,w.position.y=p,n.add(w)}for(let u=0;u<5;u++){const p=new y(new $(.386-Math.abs(u-2)*.004,.009,8,64),a);p.rotation.x=Math.PI/2,p.position.y=-.38+u*.055,n.add(p)}for(let u=0;u<12;u++){const p=u/12*Math.PI*2,w=new y(new J(.2,.012,.014),a);w.position.set(Math.cos(p)*.12,-.622,Math.sin(p)*.12),w.rotation.y=-p,n.add(w)}const r=new y(new Z(.135,.72,20,48),e);r.scale.z=.8,r.position.set(.2,-.68,0),r.rotation.z=.2;const i=new y(new Z(.035,.12,6,16),a);i.position.set(.06,-.56,0),i.rotation.z=.2;const l=new y(new ge(new xe([new A(.3,-1.1,0),new A(.34,-1.35,.02),new A(.6,-1.45,-.1),new A(.85,-1.15,-.2),new A(.7,-.85,-.3),new A(.5,-1.1,-.35),new A(.75,-1.5,-.4)]),120,.03,10),a),s=new O,f=new y(new Le(.018,12,10),Ie("#8fe6ff"));f.position.set(.085,-.43,.06),s.add(n,r,i,l,f);for(let u=0;u<6;u++){const p=new y(new $(.135,.008,8,40),a);p.rotation.set(Math.PI/2,.2,0),p.scale.y=.8,p.position.set(.255+u*.0085,-.82-u*.042,0),s.add(p)}return{group:s,heat:u=>t.emissiveIntensity=1.2+u*7}}function wt(o){const e=ee("#0c2428",.32),a=ee("#f0623a"),m=new O,d=new y(new Z(.2,.95,14,40),e);d.scale.z=.72;const c=new y(new ye(.204,.204,.05,48),a);c.scale.z=.73,c.position.y=.28;const n=new y(new Z(.035,.12,8,20),a);n.position.set(0,-.02,.145);const t=new y(new J(.34,.16,.16),o);t.position.y=.66;const r=Ie("#7fe3ff"),i=new y(new $(.203,.009,10,64),r);i.rotation.x=Math.PI/2,i.scale.y=.73,i.position.y=.225,m.add(i);for(let v=0;v<8;v++){const h=new y(new $(.2,.008,8,56),e);h.rotation.x=Math.PI/2,h.scale.y=.73,h.position.y=-.2-v*.045,m.add(h)}const l=new y(new Z(.02,.2,8,16),o);l.position.set(.205,.46,.02),l.rotation.z=.12;for(const v of[-.11,.11]){const h=new y(new ye(.022,.022,.02,20),o);h.rotation.x=Math.PI/2,h.position.set(v,.66,.085);const g=new y(new J(.032,.007,.006),e);g.position.set(v,.66,.096),g.rotation.z=v*6,m.add(h,g)}const s=new y(new $(.045,.011,10,32),o);s.position.y=-.71,m.add(l,s);const f=new O,u=new y(new J(.4,.1,.05),o);f.add(u);const p=new Gt(.0095,.08,6);for(let v=0;v<17;v++){const h=new y(p,o);h.position.set(-.184+v*.023,.085,0),f.add(h)}const w=u.clone();return w.scale.set(1.04,1,.6),w.position.set(0,.755,.045),f.position.set(0,.77,.005),m.add(d,c,n,t,f,w),{group:m,blade:f,power:v=>r.emissiveIntensity=1.6+v*5}}function gt(o){const e=new at;e.moveTo(-.02,0),e.lineTo(-.03,.18),e.quadraticCurveTo(-.17,.2,-.17,.3),e.lineTo(-.17,1.02),e.quadraticCurveTo(-.15,1.1,-.02,1.08),e.quadraticCurveTo(.06,1.06,.05,.95),e.lineTo(.05,.1),e.lineTo(.04,0);const a=new y(new rt(e,{depth:.014,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16}),o),m=new y(new ge(new xe([new A(0,.04,0),new A(.14,-.35,0),new A(.2,-.75,0),new A(.1,-1.12,0)]),50,.062,16),ee("#f0623a",.28));m.scale.z=.75;const d=new y(new ye(.028,.028,.14,20),o);d.rotation.x=Math.PI/2,d.position.set(.01,.03,0);const c=new O;c.add(a);const n=new y(new Z(.03,.66,8,20),o);n.scale.z=.35,n.position.set(.012,.62,.016),c.add(n);const t=new me({color:"#d9a441",metalness:1,roughness:.25}),r=[[.14,-.35],[.2,-.75],[.12,-1.08]].map(([l,s])=>{const f=new y(new Le(.022,16,10),t);return f.scale.z=.5,f.position.set(l,s,.047),f}),i=new O;return i.add(c,m,d,...r),{group:i,edge:c}}function io(o,e){const a=[],m=[],d=new A,c=new A;for(let t=0;t<o;t++){const r=1-t/o*1.25,i=Math.sqrt(Math.max(0,1-r*r)),l=t*2.39996,s=new A(Math.cos(l)*i,Math.sin(l)*i,r);c.set(-Math.sin(l),Math.cos(l),0),d.crossVectors(s,c).normalize();const f=e*(.72+.28*i),u=f*.42,p=(v,h,g)=>a.push(s.x*v+c.x*h+d.x*g,s.y*v+c.y*h+d.y*g,s.z*v+c.z*h+d.z*g),w=[[.12,0,0],[f*.72,-u,.02],[f,-u*.45,.07],[f*.93,0,.03],[f,u*.45,.07],[f*.72,u,.02]];for(let v=1;v<w.length-1;v++)for(const h of[w[0],w[v],w[v+1]]){p(h[0],h[1],h[2]);const g=h===w[0]?.45:.8+.2*h[0];m.push(g,g*(h===w[0]?.8:1),g)}}const n=new be;return n.setAttribute("position",new X(a,3)),n.setAttribute("color",new X(m,3)),n.computeVertexNormals(),n}function co(o){const a=i=>new it({color:i,vertexColors:!0,roughness:.6,sheen:.25,sheenRoughness:.5,sheenColor:"#ff9a3c",clearcoat:.25,clearcoatRoughness:.2,side:2,envMapIntensity:.5}),m=io(70,1),d=new Be(m,a("#ee5a04"),46),c=new Be(m,a("#f09a08"),20),n=new st,t=new O;d.frustumCulled=c.frustumCulled=!1,t.add(d,c);const r=(i,l,s,f,u,p)=>{n.position.set(s,f+(1-p)*1.6,.16+.07*s*s),n.rotation.set(Math.sin(l*2.3)*.5,Math.cos(l*1.7)*.5,l*1.9),n.scale.setScalar(u*p+1e-4),n.updateMatrix(),i.setMatrixAt(l,n.matrix)};return{group:t,update:i=>{if(t.visible=i>.001,!t.visible)return;const l=s=>{const f=Math.min(1,Math.max(0,i*1.8-s*.8));return 1-Math.pow(1-f,3)};for(let s=0;s<46;s++){const f=s/45;r(d,s,(f-.5)*(o+.16),1.53-.3*Math.abs(Math.sin(f*Math.PI*2)),.085,l(f))}for(let s=0;s<20;s++){const f=s%2?1:-1;r(c,s,f*(o+.16)/2,1.44-Math.floor(s/2)*.105,.078-s*8e-4,l(.5+s/40))}d.instanceMatrix.needsUpdate=c.instanceMatrix.needsUpdate=!0}}}function We(o){o.traverse(e=>{e instanceof y&&(e.geometry.dispose(),e.material.dispose())})}const lo=`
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
`,uo=`
  uniform vec3 uDust;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5 || vAlpha < 0.01) discard;
    gl_FragColor = vec4(uDust, vAlpha * smoothstep(0.5, 0.15, d));
    #include <colorspace_fragment>
  }
`;function po(o,e){const a=e.getAttribute("position"),m=new Float32Array(o*3),d=new Float32Array(o*3),c=Float32Array.from({length:o*4},Math.random);for(let l=0;l<o;l++){const s=Math.floor(Math.random()*a.count);m.set([a.getX(s),a.getY(s),a.getZ(s)],l*3);const f=1+3.2*Math.cbrt(Math.random()),u=Math.random()*Math.PI*2,p=Math.random()*2-1,w=Math.sqrt(1-p*p);d.set([Math.cos(u)*w*f*1.3,p*f,Math.sin(u)*w*f*.7],l*3)}const n=new be;n.setAttribute("position",new X(m,3)),n.setAttribute("aHome",new X(d,3)),n.setAttribute("aSeed",new X(c,4));const t={uTime:{value:0},uForm:{value:0},uFade:{value:0},uDust:{value:new V("#dfe9e7").multiplyScalar(1.5)}},r=new Ge({vertexShader:lo,fragmentShader:uo,uniforms:t,transparent:!0,depthWrite:!1}),i=new Re(n,r);return i.frustumCulled=!1,{points:i,uniforms:t,dispose:()=>{n.dispose(),r.dispose()}}}const{smoothstep:K,clamp:le,lerp:Ee}=ze,pe=2.25,xt=3,mo=["hero-her","hero-him","style-her","style-him","style-colour","style-wedding"],Ke=["#6fc3c0","#fff3ee","#ffffff","#eef8ff","#8fd6a0"].map(o=>new V(o)),Qe=["#0b3b41","#e7c8c1","#dfe9e7","#9cc6de","#1f4f30"].map(o=>new V(o)),Je=[.1,.03,.025,.03,.08];function fo(o){const e=new Se(pe,xt,24,32),a={value:0},m=new Te({transparent:!0,opacity:0});m.onBeforeCompile=n=>{n.uniforms.uBend=a,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uBend;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z += position.x * position.x * 0.07 - position.y * position.y * uBend;`)},new ct().load(`photos/${o}.jpg`,n=>{n.colorSpace=lt,n.anisotropy=8,n.minFilter=ot,m.map=n,m.needsUpdate=!0});const d=new y(e,m),c=new O;return c.add(d),{rig:c,mesh:d,material:m,geometry:e,bend:a}}function go(o,e,a){return Oe(o,m=>{const{scene:d,camera:c,renderer:n}=m,t=dt(n,c),r=pt(d,n);Mt(m);const i=mt(),l=mo.map(fo);l.forEach(S=>d.add(S.rig));const s=new Se(pe,xt,90,120),f=[0,1].map(S=>{const P=po(yt()?4500:9e3,s);return l[S].rig.add(P.points),P}),u=ht(i),p=wt(i),w=gt(i),v=vt(i),h=co(pe),g=[u.group,p.group,w.group,v.group];g.forEach(S=>{ft(S),d.add(S)}),l[5].rig.add(h.group);let M=0,b=!0,_=3,z=e(),F=0;return{finish:t,resize:S=>{b=S>1,_=Math.tan(ze.degToRad(c.fov/2))*c.position.z*S},frame:({delta:S,time:P,pointer:x,still:C})=>{const U=z;z=C?e():Ee(z,e(),1-Math.exp(-S*7)),S>0&&(F=Ee(F,(z-U)/S,1-Math.exp(-S*8))),C||z>.5?M=1:a()&&(M=Math.min(1,M+S/2.6)),f.forEach(({uniforms:G,points:ie})=>{G.uTime.value=P,G.uForm.value=le(M/.7,0,1),G.uFade.value=K(M,.7,.95),ie.visible=z<.9});const k=b?Math.min(1.16,_*.4):Math.min(.82,_*.72),D=b?Math.min(1.5,_*.45):0,E=b?-.12:.52;l.forEach(({rig:G,mesh:ie,material:oe,bend:Ce},ne)=>{const he=ne<2,ce=ne===0?-1:1,Ve=z-(he?0:ne-1),Y=he?0:1-K(Ve,-.82,-.2),H=K(Ve,.3,.92),$e=C?0:Math.sin(P*.6+ne*2.1)*.03;if(he){const se=b?Math.min(1.06,_*.33):_*.44,ve=b?Math.min(.88,_*.275):Math.min(.62,_*.42);G.scale.setScalar(ve),G.position.set((b?.24:0)+ce*(se+H*(_+1.5)),(b?-.5:.32)+ce*.12+$e+H*.6,ce*.12),G.rotation.set(0,-ce*(.2+H*.9),-ce*(.025+H*.25))}else{const se=ne%2?1:-1,ve=ne===5?.14:0;G.scale.setScalar(k*(1-ve*.7)),G.position.set(D+Y*se*.7,E-ve+$e-Y*5+H*5,-Y*1.5-H*1.2),G.rotation.set(-Y*.7+H*.6,(b?-.16:-.06)+Y*se*.5,Y*se*.16-H*se*.1)}G.rotation.y+=x.x*.16,G.rotation.x+=x.y*.07,Ce.value=le(F*.05,-.12,.12);const Xe=he?K(M,.55,.95):1;oe.opacity=oe.map?Xe:0,oe.depthWrite=Xe>.98,ie.visible=oe.opacity>0,G.visible=Y<1&&H<1});const I=le(z,0,3.999),B=Math.floor(I),j=K(I-B,.42,.62);t.air.copy(Ke[B]).lerp(Ke[B+1],j),t.back.copy(Qe[B]).lerp(Qe[B+1],j),t.density.value=Ee(Je[B],Je[B+1],j);const N=l[B===0&&j<.5?0:Math.round(I)+1].rig,L=l[1].rig;t.bodies[0].set(N.position.x,N.position.y,N.position.z,1.2*N.scale.x),t.bodies[1].set(L.position.x,L.position.y,L.position.z,L.visible?1.2*L.scale.x:0);const q=_+2,R=(G,ie,oe,Ce)=>1-K(z,G,ie)+K(z,oe,Ce),W=D+k*pe*(b?.5:.4)-(b?.5:.2),te=C?0:Math.sin(P*.9)*.05,fe=b?.72:.5;u.group.visible=z>.4&&z<1.7;const qe=R(.5,.92,1.25,1.6);u.group.position.set(W+(b?-.05:.12)+qe*q,E-(b?.75:1.15)*k+te,1),u.group.rotation.set(.15+x.y*.1,-.35+x.x*.2,-.5+qe*.8),u.group.scale.setScalar(fe),u.open(C?.6:.15+.75*Math.abs(Math.sin(P*2.4))),p.group.visible=z>1.4&&z<2.7;const He=R(1.5,1.92,2.25,2.6);p.group.position.set(W+.02+He*q,E-.55*k-te,1),p.group.rotation.set(-.1+x.y*.1,-.5+x.x*.2,.5-He*.6),p.group.scale.setScalar(fe*1.15),p.blade.position.x=C?0:Math.sin(P*90)*.012,p.power(1),w.group.visible=z>1.4&&z<2.7&&b;const Ae=R(1.6,2,2.22,2.55);w.group.position.set(D-k*pe*.6+Ae*.4,E+.9*k+Ae*4+te,.9),w.group.rotation.set(.15,-.4+x.x*.2,.75+Ae),w.group.scale.setScalar(fe*.85),v.group.visible=z>2.4&&z<3.7;const De=R(2.5,2.92,3.25,3.6);v.group.position.set(W+.18+De*q,E-.5*k+te,1),v.group.rotation.set(.1+x.y*.1,.35+x.x*.2,-.2+De*.5),v.group.scale.setScalar(fe*.9),v.heat(1-le(De,0,1)),h.update(le((z-3.45)/.5,0,1)),c.position.x=x.x*.12,c.lookAt(0,0,0)},dispose:()=>{f.forEach(S=>S.dispose()),s.dispose(),l.forEach(({geometry:S,material:P})=>{P.map?.dispose(),S.dispose(),P.dispose()}),g.forEach(We),We(h.group),r()}}})}const{smoothstep:ho,clamp:vo,lerp:ke}=ze,yt=()=>window.innerWidth<768;function Mt({scene:o}){const e=new Ze("#fff6ec",1.9);e.position.set(2,3.4,3.2),e.castShadow=!0,e.shadow.mapSize.setScalar(yt()?1024:2048),e.shadow.normalBias=.025,e.shadow.radius=4,Object.assign(e.shadow.camera,{left:-4.5,right:4.5,top:3,bottom:-3,near:.5,far:12});const a=new Ze("#bfe4ee",1.4);a.position.set(-3,1,-1.5),o.add(e,a)}function xo(o,e,a,m){return Oe(o,({scene:d,camera:c})=>{d.fog=new jt(m,7,17),c.fov=48;const n=2.7,t=new Se(1.8,2.4,32,1),r=t.getAttribute("position");for(let u=0;u<r.count;u++){const p=r.getX(u);r.setZ(u,p*p*.22)}const i=new ct,l=e.map((u,p)=>{const w=new Te({side:Nt,transparent:!0,opacity:0});i.load(u,g=>{g.colorSpace=lt,g.anisotropy=4,w.map=g,w.needsUpdate=!0});const v=new y(t,w);d.add(v);const h=p%2?1:-1;return{mesh:v,material:w,side:h,lift:Math.sin(p*2.4)*.75,tilt:Math.sin(p*1.7)*.2}});let s=a(),f=2;return{resize:u=>{f=vo(u*1.45,.75,2.5)},frame:({delta:u,time:p,pointer:w,still:v})=>{s=v?a():ke(s,a(),1-Math.exp(-u*6));const h=ke(-3,(l.length-1)*n+3.5,s);l.forEach(({mesh:g,material:M,side:b,lift:_,tilt:z},F)=>{const S=h-F*n,P=v?0:Math.sin(p*.5+F)*.06;g.position.set(b*(f+Math.max(0,S)*.12),_+P,S),g.rotation.set(z*.4,-b*.42,z*(.5+S*.06)),M.opacity=M.map?1-ho(S,4.6,6):0,g.visible=S>-12&&M.opacity>0}),c.position.x=w.x*.35,c.position.y=-w.y*.2,c.rotation.z=w.x*-.015},dispose:()=>{t.dispose(),l.forEach(({material:u})=>{u.map?.dispose(),u.dispose()})}}})}const et=["clippers","scissors","razor","dryer"],ue=260;function yo(o,e,a){return Oe(o,m=>{const{scene:d,camera:c,renderer:n}=m,t=dt(n,c);t.air.set("#4fa3a6"),t.back.set("#0e3a40"),t.density.value=.1,t.edge.set(1e-4,.55);const r=pt(d,n);Mt(m);const i=ao(),l=new y(new Z(.022,1,8,16),new Te);l.material.color.set("#ff7a4d").multiplyScalar(3.2),l.rotation.z=Math.PI/2,d.add(i.floor,l);const s=mt(),f=ht(s);f.group.position.x=.05;const u=wt(s);u.group.scale.setScalar(1.35);const p=gt(s);p.group.position.y=.1;const w=vt(s);w.group.position.y=.25;const v=[u.group,f.group,p.group,w.group];v.forEach(ft);const h=[[.15,-.5,.28],[.3,-.35,-.95],[.15,-.35,-.45],[.15,.45,.08]],g=v.map((D,E)=>{const I=new O,B=new O;return B.rotation.set(h[E][0],h[E][1],h[E][2]),B.add(D),I.add(B),d.add(I),I}),M=[99,99,99,99],b=[0,0,0,0],_=new Float32Array(ue*3).fill(99),z=new Float32Array(ue*3),F=new Float32Array(ue).fill(9),S=new be;S.setAttribute("position",new X(_,3));const P=new qt({color:"#dcebe8",size:.045,transparent:!0,opacity:.85}),x=new Re(S,P);x.frustumCulled=!1,d.add(x);const C=S.getAttribute("position");let U=0;const k=(D,E,I,B,j,N)=>{const L=D.scale.x;for(let q=0;q<B;q++)C.setXYZ(U,D.position.x+E*L,D.position.y+I*L,D.position.z+.3*L),z.set([-3.2*(.5+Math.random())*L,(Math.random()-.5)*N*L,(Math.random()-.3)*N*L],U*3),F[U]=0,U=(U+1)%ue};return e(D=>{M[et.indexOf(D)]=0}),{finish:t,resize:D=>{const E=Math.tan(ze.degToRad(c.fov/2))*c.position.z,I=D>1;i.floor.position.y=I?-1.3:-E*.86,l.position.set(0,i.floor.position.y+.1,-2.4),l.scale.y=E*D*2.9,g.forEach((B,j)=>{I?B.position.set(E*D*(-.75+j*.5),.3,0):B.position.set(E*D*(j%2?.5:-.5),E*(j<2?.58:-.42),0),B.scale.setScalar(I?Math.min(1,E*D*.29):Math.min(.55,E*D*.35))})},frame:({delta:D,time:E,pointer:I,still:B})=>{const j=a();g.forEach((R,W)=>{M[W]+=D,b[W]=ke(b[W],j===et[W]?1:0,1-Math.exp(-D*8));const te=v[W];te.position.z=b[W]*.5,R.rotation.y=I.x*.3+b[W]*.35+(B?0:Math.sin(E*.5+W*1.6)*.12),R.rotation.x=I.y*.15}),i.update(E);const N=M[0]<1.2&&!B;u.power(M[0]<1.2?1:0),u.blade.position.x=N?Math.sin(E*95)*.014:0,u.group.rotation.z=N?Math.sin(E*80)*.008:0,f.open(M[1]<.75?Math.abs(Math.cos(M[1]/.25*Math.PI)):.75);const L=M[2]<.9?Math.sin(M[2]/.9*Math.PI):0;p.edge.rotation.z=L*2.5;const q=M[3]<1.4&&!B;w.heat(M[3]<1.4?1:.25*Math.exp(1.4-M[3])),w.group.rotation.z=q?Math.sin(E*70)*.012:0,q&&k(g[3],-1,.25,3,3.2,.5);for(let R=0;R<ue;R++){if(F[R]+=D,F[R]>1.1){C.setXYZ(R,0,99,0);continue}const W=Math.exp(-F[R]*2.4);C.setXYZ(R,C.getX(R)+z[R*3]*W*D,C.getY(R)+(z[R*3+1]*W-F[R]*.3)*D,C.getZ(R)+z[R*3+2]*W*D)}C.needsUpdate=!0},dispose:()=>{d.traverse(D=>D instanceof Re&&D.geometry.dispose()),P.dispose(),g.forEach(We),i.dispose(),l.geometry.dispose(),l.material.dispose(),r()}}})}export{et as TOOLS,Mt as addSun,yt as isSmall,xo as mountFlight,go as mountStory,yo as mountTools};
