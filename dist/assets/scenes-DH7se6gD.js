import{W as Ze,S as Pe,P as Je,B as ce,F as _,C as R,a as xe,b as fe,N as Qe,M as ee,c as b,I as $e,d as le,D as Fe,V as Re,G as I,e as M,f as ye,E as be,T as Q,g as Y,h as et,i as ve,j as tt,k as ot,l as ge,O as ke,m as nt,n as pe,o as Se,p as st,q as at,r as Le,L as rt,s as it,t as ze,u as ct,v as lt,w as ut,x as dt,y as ft,z as pt,A as Te}from"./three-BZCvu4Ih.js";function me(e,n){let a;try{a=new Ze({canvas:e,alpha:!0,antialias:!0})}catch{return null}const r=new Pe,s=new Je(32,1,.1,40);s.position.z=7;const i=n({scene:r,camera:s,renderer:a}),o=window.matchMedia("(prefers-reduced-motion: reduce)"),t={x:0,y:0},c={x:0,y:0};let d=0,m=0,p=0,u=!1,f=1,x=0,v=0;const w=y=>{const A=o.matches,S=1-Math.exp(-y*4);c.x+=(t.x-c.x)*S,c.y+=(t.y-c.y)*S,A||(d+=y),i.frame({delta:y,time:d,pointer:A?{x:0,y:0}:c,still:A}),i.render?i.render():a.render(r,s)},l=y=>{if(y>250||f<=.4||(x++,v+=y,v<1e3))return;const A=v/x>25;x=v=0,A&&(f*=.75,i.lighten?.(f),T())},h=y=>{l(y-m),w(Math.min(.05,Math.max(0,(y-m)/1e3))),m=y,p=requestAnimationFrame(h)},z=()=>{cancelAnimationFrame(p),o.matches?w(0):u&&(m=performance.now(),p=requestAnimationFrame(h))},T=()=>{const y=Math.max(1,e.clientWidth),A=Math.max(1,e.clientHeight);a.setPixelRatio(Math.min(window.devicePixelRatio||1,y<700?1.5:1.75)*f),a.setSize(y,A,!1),s.aspect=y/A,i.resize?.(s.aspect,y,A),s.updateProjectionMatrix(),w(0)},g=y=>{if(y.pointerType!=="mouse"||!u)return;const A=e.getBoundingClientRect();t.x=Math.max(-1,Math.min(1,(y.clientX-A.left)/A.width*2-1)),t.y=Math.max(-1,Math.min(1,(y.clientY-A.top)/A.height*2-1))},G=()=>{o.matches&&u&&w(0)},H=new ResizeObserver(T),C=new IntersectionObserver(([y])=>{u=y.isIntersecting,z()});return H.observe(e),C.observe(e),window.addEventListener("pointermove",g,{passive:!0}),window.addEventListener("scroll",G,{passive:!0}),o.addEventListener("change",z),{refresh:()=>{o.matches&&w(0)},dispose:()=>{cancelAnimationFrame(p),H.disconnect(),C.disconnect(),window.removeEventListener("pointermove",g),window.removeEventListener("scroll",G),o.removeEventListener("change",z),i.dispose?.(),a.dispose()}}}const mt=`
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
`,wt=`
  uniform vec3 uDust;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5 || vAlpha < 0.01) discard;
    gl_FragColor = vec4(uDust, vAlpha * smoothstep(0.5, 0.15, d));
    #include <colorspace_fragment>
  }
`;function ht(e,n){const a=n.getAttribute("position"),r=new Float32Array(e*3),s=new Float32Array(e*3),i=Float32Array.from({length:e*4},Math.random);for(let m=0;m<e;m++){const p=Math.floor(Math.random()*a.count);r.set([a.getX(p),a.getY(p),a.getZ(p)],m*3);const u=1+3.2*Math.cbrt(Math.random()),f=Math.random()*Math.PI*2,x=Math.random()*2-1,v=Math.sqrt(1-x*x);s.set([Math.cos(f)*v*u*1.3,x*u,Math.sin(f)*v*u*.7],m*3)}const o=new ce;o.setAttribute("position",new _(r,3)),o.setAttribute("aHome",new _(s,3)),o.setAttribute("aSeed",new _(i,4));const t={uTime:{value:0},uForm:{value:0},uFade:{value:0},uDust:{value:new R("#dfe9e7")}},c=new xe({vertexShader:mt,fragmentShader:wt,uniforms:t,transparent:!0,depthWrite:!1}),d=new fe(o,c);return d.frustumCulled=!1,{points:d,uniforms:t,dispose:()=>{o.dispose(),c.dispose()}}}const vt=`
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
`,gt=`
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
`;function Mt(e){const a=new Float32Array(1260);for(let t=0;t<420;t++){const c=Math.random()*Math.PI*2;a.set([Math.sin(c)*.95,-.3+Math.random()*1.2,Math.cos(c)*1],t*3)}const r=new ce;r.setAttribute("position",new _(a,3)),r.setAttribute("aSeed",new _(Float32Array.from({length:420*4},Math.random),4));const s={uFall:{value:0},uSize:{value:e},uHair:{value:new R}},i=new xe({vertexShader:vt,fragmentShader:gt,uniforms:s,blending:Qe}),o=new fe(r,i);return o.frustumCulled=!1,{points:o,update:(t,c)=>{o.visible=t>0&&t<1,s.uFall.value=t,s.uHair.value.copy(c)},dispose:()=>{r.dispose(),i.dispose()}}}const ue=12,ae=new M(0,-.1,0),B=(e,n,a)=>{const r=Math.max(a-Math.abs(e-n),0)/a;return Math.min(e,n)-r*r*a*.25},D=(e,n,a,r,s,i)=>{const o=Math.hypot(e/r,n/s,a/i),t=Math.hypot(e/(r*r),n/(s*s),a/(i*i));return t===0?-Math.min(r,s,i):o*(o-1)/t},de=(e,n,a,r,s,i,o)=>{const t=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],c=[e-r[0],n-r[1],a-r[2]],d=Math.min(1,Math.max(0,(c[0]*t[0]+c[1]*t[1]+c[2]*t[2])/(t[0]*t[0]+t[1]*t[1]+t[2]*t[2])));return Math.hypot(c[0]-t[0]*d,c[1]-t[1]*d,c[2]-t[2]*d)-(i+(o-i)*d)};function j(e,n,a){const r=Math.abs(e);let s=D(r,n-.38,a+.1,.73,.83,.9);return s=B(s,D(r,n+.18,a-.2,.55,.78,.6),.18),s=B(s,D(r-.36,n+.5,a-.05,.19,.24,.34),.22),s=B(s,D(r,n+.76,a-.5,.3,.19,.25),.2),s=B(s,de(r,n,a,[0,.27,.74],[.34,.24,.6],.1,.08),.14),s=B(s,D(r-.34,n+.1,a-.58,.15,.12,.14),.18),s=B(s,de(r,n,a,[0,.16,.8],[0,-.17,.98],.055,.085),.09),s=B(s,D(r-.085,n+.19,a-.89,.06,.05,.07),.05),s=B(s,D(r,n+.435,a-.8,.17,.036,.07),.05),s=B(s,D(r,n+.5,a-.79,.14,.042,.075),.04),s=B(s,D(r-.75,n+.02,a+.06,.065,.19,.12),.06),s=B(s,de(r,n,a,[0,-.5,-.16],[0,-1.6,-.22],.43,.46),.14),s=B(s,D(r,n+2.18,a+.16,1.55,.72,.82),.16),s=B(s,de(r,n,a,[0,-1.36,-.2],[0,-1.44,-.2],.5,.52),.06),s}function Ge(e,n,a,r,s,i){let o=2.6;for(let t=0;t<48;t++){const c=j(e+r*o,n+s*o,a+i*o);if(c<8e-4)break;if(o-=c*.92,o<=0)return 0}return o}function Ie(e){return new M(j(e.x+.004,e.y,e.z)-j(e.x-.004,e.y,e.z),j(e.x,e.y+.004,e.z)-j(e.x,e.y-.004,e.z),j(e.x,e.y,e.z+.004)-j(e.x,e.y,e.z-.004)).normalize()}const N=(e,n,a)=>{const r=Math.min(1,Math.max(0,(a-e)/(n-e)));return r*r*(3-2*r)},qe=(e,n)=>{for(let a=1;a<e.length;a++)if(n<=e[a][0]){const[r,s]=e[a-1],[i,o]=e[a];return s+(o-s)*(n-r)/(i-r)}return e[e.length-1][1]},xt=[[0,.74],[.35,.73],[.6,.66],[.8,.5],[1.05,.38],[1.2,.02],[1.42,0],[1.5,.24],[1.85,.24],[2,-.1],[2.4,-.42],[3.15,-.5]],Ee=e=>{const n=Math.abs(Math.atan2(e.x,e.z+.05));return N(-.015,.05,e.y-qe(xt,n))},Ve=e=>{const n=Math.abs(Math.atan2(e.x,e.z+.05)),a=qe([[0,-.27],[.2,-.27],[.3,-.36],[.6,-.34],[1,-.16],[1.2,.04],[1.42,.04]],n),r=Math.hypot(e.x/.2,(e.y+.475)/.085),s=N(-1,-.9,e.y);return N(0,.05,a-e.y)*s*N(1.44,1.36,n)*N(.95,1.1,r)*N(-.05,.05,e.z)};function yt(){const a=[],r=[],s=[],i=[],o=new M;for(let c=0;c<=210;c++){const d=c/210,m=Math.min(1,d/.68),p=(1-m)*(Math.PI/2-.001)-m*.5,u=Math.max(0,(d-.68)/.32);for(let f=0;f<=168;f++){const x=f/168*Math.PI*2,v=Math.cos(p),w=[Math.sin(x)*v,Math.sin(p),Math.cos(x)*v],l=ae.y-u*1.35,h=Ge(0,l,-.12*u,w[0],w[1],w[2]);o.set(w[0]*h,l+w[1]*h,-.12*u+w[2]*h);const z=Ie(o);a.push(o.x,o.y,o.z),r.push(z.x,z.y,z.z);const T=N(-1.25,-1.33,o.y);if(s.push(T>0?0:Ee(o),T>0?0:Ve(o),T),c<210&&f<168){const g=c*169+f;i.push(g,g+168+1,g+1,g+1,g+168+1,g+168+2)}}}const t=new ce;return t.setAttribute("position",new _(a,3)),t.setAttribute("normal",new _(r,3)),t.setAttribute("aMarks",new _(s,3)),t.setIndex(i),t}function Be(e){let n=e;return()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296)}function bt(e,n,a){const r=Be(11),s={root:[],normal:[],kind:[]},i=[e,n,a],o=new M;for(let t=0;t<4e5&&i.some(c=>c>0);t++){const c=r()*1.75-.75,d=r()*Math.PI*2,m=Math.sqrt(Math.max(0,1-c*c)),p=Math.max(-.75,Math.min(1,c)),u=new M(Math.sin(d)*m,p,Math.cos(d)*m).normalize();let f=-1;if(i[0]<=0&&p>.55)continue;const x=Ge(ae.x,ae.y,ae.z,u.x,u.y,u.z);o.copy(u).multiplyScalar(x).add(ae);const v=Math.atan2(Math.abs(o.x),o.z+.05),w=.305+.05*Math.sin(Math.min(1,(Math.abs(o.x)-.1)/.34)*2.4);if(Math.abs(o.x)>.1&&Math.abs(o.x)<.43&&o.z>.3&&Math.abs(o.y-w)<.035?f=2:r()<Ee(o)?f=0:r()<Ve(o)&&(f=1),f<0||i[f]<=0)continue;i[f]--;const l=Ie(o);s.root.push(o.x,o.y,o.z),s.normal.push(l.x,l.y,l.z),s.kind.push(f,N(.42,.9,o.y),N(1.15,.2,v)*N(.6,.8,o.y))}return s}let oe=null;const Ae=new Map,Z={top:.3,side:.03,beard:0,lift:.5,sweep:-.4,part:0,quiff:0,droop:0,curl:0,mess:.3,gloss:.5},O={overgrown:{...Z,top:1.05,side:.75,beard:.38,lift:.3,sweep:-.1,part:.35,droop:.95,curl:.28,mess:1,gloss:.2},quiff:{...Z,top:.46,side:.03,lift:.34,sweep:-1,part:.3,quiff:1,mess:.14,gloss:.7},crop:{...Z,top:.24,side:.028,lift:.42,sweep:.9,part:.12,mess:.6,gloss:.3},buzz:{...Z,top:.055,side:.028,lift:1,sweep:.1,mess:.2,gloss:.3},slick:{...Z,top:.66,side:.14,lift:.1,sweep:-1,mess:.05,gloss:1},curls:{...Z,top:.5,side:.035,lift:.95,sweep:.15,curl:1,mess:.7,gloss:.55}},St={clean:0,stubble:.03,short:.1,full:.3},re=(e,n,a)=>{const r={...e};for(const s of Object.keys(e))r[s]=e[s]+(n[s]-e[s])*a;return r},zt=`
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
`,Tt=`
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
    gl_FragColor = vec4(color * vShade, 1.0);
    #include <colorspace_fragment>
  }
`;function At(e){const n=new ye;n.moveTo(-.185,.115),n.bezierCurveTo(-.06,.16,.12,.16,.2,.11),n.bezierCurveTo(.25,.02,.21,-.13,.1,-.185),n.bezierCurveTo(-.02,-.23,-.14,-.13,-.185,0),n.bezierCurveTo(-.2,.05,-.2,.09,-.185,.115);const a=new be(n,{depth:.012,bevelEnabled:!1,curveSegments:20}),r=n.getPoints(18).slice(0,-1).map(t=>new M(t.x,t.y,.006)),s=new Q(new Y(r,!0),110,.013,8,!0),i=new et({color:"#0a1517",roughness:.06,metalness:.35,clearcoat:1,envMapIntensity:1.3}),o=new I;for(const t of[1,-1]){const c=new I;c.add(new b(a,i),new b(s,e)),c.position.set(t*.275,.1,.89),c.scale.x=t,c.rotation.y=t*.2,o.add(c);const d=new Y([new M(t*.46,.2,.83),new M(t*.645,.2,.58),new M(t*.745,.18,.1),new M(t*.755,.14,-.1),new M(t*.72,0,-.22)]);o.add(new b(new Q(d,50,.012,8),e))}for(const[t,c]of[[.205,.005],[.14,.03]]){const d=new Y([new M(-.1,t,.925),new M(0,t+c,.95),new M(.1,t,.925)]);o.add(new b(new Q(d,20,.012,8),e))}return o}function Ct(e,n){oe??(oe=yt());let a=Ae.get(e);a||(a=bt(e,Math.round(e*.42),420),Ae.set(e,a));const r={uHair:{value:new R("#140c09")},uScalp:{value:.9},uJaw:{value:.5},uFade:{value:0},uCape:{value:new R("#0b3b41")}},s=new ee({color:"#8f5636",roughness:.6,envMapIntensity:.32});s.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMarks;
varying vec3 vMarks;
varying float vHeight;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMarks = aMarks;
vHeight = position.y;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMarks;
varying float vHeight;
uniform vec3 uHair, uCape;
uniform float uScalp, uJaw, uFade;`).replace("#include <color_fragment>",`#include <color_fragment>
        // Cropped sides let more skin through towards the ears: a fade.
        float fade = mix(1.0, smoothstep(-0.25, 0.65, vHeight), uFade);
        diffuseColor.rgb = mix(diffuseColor.rgb, uHair, vMarks.x * uScalp * fade);
        diffuseColor.rgb = mix(diffuseColor.rgb, uHair, vMarks.y * uJaw);
        diffuseColor.rgb = mix(diffuseColor.rgb, uCape, vMarks.z);`)};const i=new b(oe,s),o=new $e,t=[],c=[];for(let l=0;l<=ue;l++)t.push(-1,l/ue,0,1,l/ue,0),l<ue&&c.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);o.setAttribute("position",new _(t,3)),o.setIndex(c);const d=a.root.length/3,m=Be(5);o.setAttribute("aRoot",new le(new Float32Array(a.root),3)),o.setAttribute("aNormal",new le(new Float32Array(a.normal),3)),o.setAttribute("aKind",new le(new Float32Array(a.kind),3)),o.setAttribute("aSeed",new le(Float32Array.from({length:d*4},m),4)),o.instanceCount=d;const p=.0062*Math.sqrt(9e3/e),u={uTop:{value:1},uSide:{value:1},uBeard:{value:0},uLift:{value:0},uSweep:{value:0},uPart:{value:0},uQuiff:{value:0},uDroop:{value:0},uCurl:{value:0},uMess:{value:0},uGloss:{value:.5},uTime:{value:0},uWind:{value:1},uWidth:{value:p},uGrow:{value:1},uPointer:{value:new Re},uRoot:{value:new R("#150d0a")},uTip:{value:new R("#3a2116")}},f=new xe({vertexShader:zt,fragmentShader:Tt,uniforms:u,side:Fe}),x=new b(o,f);x.frustumCulled=!1;const v=new I,w=At(n);return v.add(i,x,w),{group:v,aviators:w,uniforms:u,cape:r.uCape.value,surface:oe,setCut:l=>{u.uTop.value=l.top,u.uSide.value=l.side,u.uBeard.value=l.beard,u.uLift.value=l.lift,u.uSweep.value=l.sweep,u.uPart.value=l.part,u.uQuiff.value=l.quiff,u.uDroop.value=l.droop,u.uCurl.value=l.curl,u.uMess.value=l.mess,u.uGloss.value=l.gloss,r.uFade.value=1-N(.05,.3,l.side),r.uScalp.value=.92,r.uJaw.value=Math.min(.82,N(0,.03,l.beard)*.5+l.beard*1.4)},setShade:(l,h)=>{u.uRoot.value.copy(l),u.uTip.value.copy(h),r.uHair.value.copy(l).lerp(h,.15)},thin:l=>{o.instanceCount=d,u.uWidth.value=p/Math.sqrt(l),o.instanceCount=Math.round(d*l)},dispose:()=>{o.dispose(),f.dispose(),s.dispose(),oe?.dispose()}}}class Pt extends Pe{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const n=new ve;n.deleteAttribute("uv");const a=new ee({side:tt}),r=new ee,s=new ot(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const i=new b(n,a);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const o=new ge(n,r,6),t=new ke;t.position.set(-10.906,2.009,1.846),t.rotation.set(0,-.195,0),t.scale.set(2.328,7.905,4.651),t.updateMatrix(),o.setMatrixAt(0,t.matrix),t.position.set(-5.607,-.754,-.758),t.rotation.set(0,.994,0),t.scale.set(1.97,1.534,3.955),t.updateMatrix(),o.setMatrixAt(1,t.matrix),t.position.set(6.167,.857,7.803),t.rotation.set(0,.561,0),t.scale.set(3.927,6.285,3.687),t.updateMatrix(),o.setMatrixAt(2,t.matrix),t.position.set(-2.017,.018,6.124),t.rotation.set(0,.333,0),t.scale.set(2.002,4.566,2.064),t.updateMatrix(),o.setMatrixAt(3,t.matrix),t.position.set(2.291,-.756,-2.621),t.rotation.set(0,-.286,0),t.scale.set(1.546,1.552,1.496),t.updateMatrix(),o.setMatrixAt(4,t.matrix),t.position.set(-2.193,-.369,-5.547),t.rotation.set(0,.516,0),t.scale.set(3.875,3.487,2.986),t.updateMatrix(),o.setMatrixAt(5,t.matrix),this.add(o);const c=new b(n,J(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const d=new b(n,J(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const m=new b(n,J(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const p=new b(n,J(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const u=new b(n,J(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new b(n,J(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const n=new Set;this.traverse(a=>{a.isMesh&&(n.add(a.geometry),n.add(a.material))});for(const a of n)a.dispose()}}function J(e){return new nt({color:0,emissive:16777215,emissiveIntensity:e})}function Ne(e,n){const a=new at(n),r=new Pt,s=a.fromScene(r,.04);return e.environment=s.texture,r.dispose(),a.dispose(),()=>s.dispose()}const _e=()=>new ee({color:"#dfe6e8",metalness:1,roughness:.2,envMapIntensity:1.15});function Ft(e){const n=new ye;n.moveTo(.16,-.055),n.lineTo(-.2,-.07),n.quadraticCurveTo(-.9,-.05,-1.25,.012),n.lineTo(-.1,.03),n.quadraticCurveTo(.08,.06,.16,.05);const a=new be(n,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:24}),r=new Q(new Y([new M(.1,-.005,.011),new M(.45,.02,.011),new M(.78,.1,.011),new M(.95,.15,.011)]),40,.036,14),s=new Le(.17,.034,16,56),i=m=>{const p=new I,u=new b(s,e);return u.position.set(1.1,.19,.011),u.scale.set(1.12,.92,1),p.add(new b(a,e),new b(r,e),u),p.scale.y=m,p.position.z=m*.016,p},o=i(1),t=i(-1),c=new b(new Se(.045,.045,.1,32),e);c.rotation.x=Math.PI/2;const d=new I;return d.add(o,t,c),{group:d,open:m=>{o.rotation.z=-m*.3,t.rotation.z=m*.3}}}const ie=(e,n=.35)=>new ee({color:e,roughness:n,metalness:0,envMapIntensity:.8}),he=(e,n,a=!1)=>{const r=e.map(([s,i])=>new Re(s,i));return new b(new rt(a?new it(r).getPoints(70):r,56),n)};function Rt(e){const n=ie("#e9562f"),a=ie("#0c2428",.5),r=he([[0,-.62],[.2,-.62],[.33,-.56],[.39,-.4],[.4,-.15],[.35,.15],[.27,.42],[.25,.62],[.22,.62],[.22,.3]],n,!0),s=he([[.262,.52],[.262,.68],[.2,.95],[.17,.95],[.2,.68]],a);s.scale.z=.62;const i=he([[.268,.5],[.28,.52],[.28,.57],[.268,.59]],e),o=new I;o.add(r,s,i);for(const p of[.09,.15,.21]){const u=new b(new Le(p,.012,8,48),a);u.rotation.x=Math.PI/2,u.position.y=-.625,o.add(u)}o.rotation.z=Math.PI/2;const t=new b(new pe(.135,.72,12,32),n);t.scale.z=.8,t.position.set(.2,-.68,0),t.rotation.z=.2;const c=new b(new pe(.035,.12,6,16),a);c.position.set(.06,-.56,0),c.rotation.z=.2;const d=new b(new Q(new Y([new M(.3,-1.1,0),new M(.34,-1.35,.02),new M(.6,-1.45,-.1),new M(.85,-1.15,-.2),new M(.7,-.85,-.3),new M(.5,-1.1,-.35),new M(.75,-1.5,-.4)]),120,.03,10),a),m=new I;return m.add(o,t,c,d),m}function He(e){const n=ie("#0c2428",.32),a=ie("#f0623a"),r=new I,s=new b(new pe(.2,.95,14,40),n);s.scale.z=.72;const i=new b(new Se(.204,.204,.05,48),a);i.scale.z=.73,i.position.y=.28;const o=new b(new pe(.035,.12,8,20),a);o.position.set(0,-.02,.145);const t=new b(new ve(.34,.16,.16),e);t.position.y=.66;const c=new I,d=new b(new ve(.4,.1,.05),e);c.add(d);const m=new st(.0095,.08,6);for(let u=0;u<17;u++){const f=new b(m,e);f.position.set(-.184+u*.023,.085,0),c.add(f)}const p=d.clone();return p.scale.set(1.04,1,.6),p.position.set(0,.755,.045),c.position.set(0,.77,.005),r.add(s,i,o,t,c,p),{group:r,blade:c}}function Ue(e){const n=new ye;n.moveTo(-.02,0),n.lineTo(-.03,.18),n.quadraticCurveTo(-.17,.2,-.17,.3),n.lineTo(-.17,1.02),n.quadraticCurveTo(-.15,1.1,-.02,1.08),n.quadraticCurveTo(.06,1.06,.05,.95),n.lineTo(.05,.1),n.lineTo(.04,0);const a=new b(new be(n,{depth:.014,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16}),e),r=new b(new Q(new Y([new M(0,.04,0),new M(.14,-.35,0),new M(.2,-.75,0),new M(.1,-1.12,0)]),50,.062,16),ie("#f0623a",.28));r.scale.z=.75;const s=new b(new Se(.028,.028,.14,20),e);s.rotation.x=Math.PI/2,s.position.set(.01,.03,0);const i=new I;i.add(a);const o=new I;return o.add(i,r,s),{group:o,edge:i}}function kt(e,n){const a=[],r=[],s=new M,i=new M;for(let t=0;t<e;t++){const c=1-t/e*1.25,d=Math.sqrt(Math.max(0,1-c*c)),m=t*2.39996,p=new M(Math.cos(m)*d,Math.sin(m)*d,c);i.set(-Math.sin(m),Math.cos(m),0),s.crossVectors(p,i).normalize();const u=n*(.72+.28*d),f=u*.42,x=(w,l,h)=>a.push(p.x*w+i.x*l+s.x*h,p.y*w+i.y*l+s.y*h,p.z*w+i.z*l+s.z*h),v=[[.12,0,0],[u*.72,-f,.02],[u,-f*.45,.07],[u*.93,0,.03],[u,f*.45,.07],[u*.72,f,.02]];for(let w=1;w<v.length-1;w++)for(const l of[v[0],v[w],v[w+1]]){x(l[0],l[1],l[2]);const h=l===v[0]?.45:.8+.2*l[0];r.push(h,h*(l===v[0]?.8:1),h)}}const o=new ce;return o.setAttribute("position",new _(a,3)),o.setAttribute("color",new _(r,3)),o.computeVertexNormals(),o}function Lt(){const n=t=>new ee({color:t,vertexColors:!0,roughness:.75,side:2,envMapIntensity:.5}),a=kt(70,1),r=[new ge(a,n("#ee5a04"),74),new ge(a,n("#f09a08"),74)],s=new Y([new M(0,-1.2,-.72),new M(.5,-1.28,-.4),new M(.74,-1.5,.1),new M(.52,-1.84,.62),new M(0,-2.2,.86),new M(-.52,-1.84,.62),new M(-.74,-1.5,.1),new M(-.5,-1.28,-.4)],!0),i=new ke,o=new I;return r.forEach(t=>t.frustumCulled=!1),o.add(...r),{group:o,update:t=>{if(o.visible=t>.001,!o.visible)return;const c=1-Math.pow(1-t,3);o.position.y=(1-c)*3.4,r.forEach((d,m)=>{for(let p=0;p<74;p++){const u=(p+m*.5)/74;s.getPointAt(u,i.position),i.position.y+=m*.11-.02,i.position.x*=1-m*.1,i.position.z*=1-m*.06,i.rotation.set(-.5+Math.sin(p*2.3)*.5,i.position.x*1.1+(i.position.z<0?Math.PI:0),p*1.9),i.scale.setScalar(.098+.012*Math.sin(p*3.1)),i.updateMatrix(),d.setMatrixAt(p,i.matrix)}d.instanceMatrix.needsUpdate=!0})}}}function Ke(e){e.traverse(n=>{n instanceof b&&(n.geometry.dispose(),n.material.dispose())})}const{smoothstep:F,clamp:X,lerp:$}=ze,Me=()=>window.innerWidth<768,De=()=>Me()?7e3:16e3;function We({scene:e}){const n=new Te("#fff6ec",1.9);n.position.set(2,3.4,3.2);const a=new Te("#bfe4ee",1.4);a.position.set(-3,1,-1.5),e.add(n,a)}function Oe(e,n){const a=Ne(e.scene,e.renderer);We(e);const r=_e(),s=Ct(n,r),i=new I;return i.add(s.group),e.scene.add(i),{rig:i,steel:r,head:s,lighten:s.thin,dispose:()=>{s.dispose(),Ke(i),a()}}}function je(e,{time:n,pointer:a,still:r}){e.uniforms.uTime.value=n,e.uniforms.uWind.value=r?0:1,e.uniforms.uPointer.value.set(a.x,a.y)}const ne={before:O.overgrown,cut:{...O.quiff,beard:O.overgrown.beard},beard:{...O.quiff,beard:.1},colour:{...O.quiff,beard:.1,gloss:.9},groom:{...O.slick,beard:.1}};function It(e,n,a){return me(e,r=>{const{camera:s}=r,i=Oe(r,De()),{head:o,rig:t}=i,c=ht(Me()?7e3:16e3,o.surface),d=He(i.steel),m=Ue(i.steel),p=Lt(),u=Mt(Me()?.5:1);t.add(c.points,d.group,m.group,p.group,u.points);const f=[new R("#150d0a"),new R("#3a2116")],x=[new R("#2b1209"),new R("#b4561d")],v=["#0b3b41","#071c20","#f0623a","#0b3b41","#a89a82"].map(G=>new R(G)),w=new R,l=new R;let h=0,z=!0,T=3,g=n();return{resize:G=>{z=G>1,T=Math.tan(ze.degToRad(s.fov/2))*s.position.z*G,t.scale.setScalar(z?1:.72)},frame:G=>{const{delta:H,time:C,pointer:y,still:A}=G;g=A?n():$(g,n(),1-Math.exp(-H*7)),A||g>.5?h=1:a()&&(h=Math.min(1,h+H/3.2)),c.uniforms.uTime.value=C,c.uniforms.uForm.value=X(h/.7,0,1),c.uniforms.uFade.value=F(h,.72,.95),c.points.visible=g<.9,o.group.visible=h>.6,o.group.scale.setScalar($(.96,1,F(h,.6,.8))),o.uniforms.uGrow.value=F(h,.66,1);const S=F(h,.82,1);o.aviators.position.set(0,(1-S)*1.1,(1-S)*.7),o.aviators.visible=S>0,je(o,G);const k=F(g,.62,1),E=F(g,1.55,1.95),L=F(g,2.5,2.95),K=F(g,3.45,3.85);let V=re(ne.before,ne.cut,k);V=re(V,ne.beard,E),V=re(V,ne.colour,L),V=re(V,ne.groom,K),o.setCut(V),w.copy(f[0]).lerp(x[0],L).lerp(f[0],K),l.copy(f[1]).lerp(x[1],L).lerp(f[1],K),o.setShade(w,l);const U=X(g,0,3.999),W=Math.floor(U);o.cape.copy(v[W]).lerp(v[W+1],F(U-W,.42,.62));const P=X((g-.5)/.55,0,1);d.group.visible=g>.36&&g<1.5;const q=1-F(g,.36,.58)+F(g,1.15,1.45);d.group.position.set(1.12-.12*Math.sin(P*Math.PI)+q*2.6,-.75+P*.75,.5),d.group.rotation.set(-.1,-.5,.42),d.blade.position.x=A?0:Math.sin(C*90)*.012;const te=X((g-1.5)/.5,0,1);m.group.visible=g>1.36&&g<2.5;const Xe=1-F(g,1.36,1.56)+F(g,2.15,2.45);m.group.position.set(.98-te*.1+Xe*2.6,-.62-te*.28,.72),m.group.rotation.set(.1,-.45,1-te*.25),u.update(X((g-.62)/.75,0,1),w),p.update(X((g-3.4)/.5,0,1));const we=F(g,.2,.7);t.position.set(z?we*Math.min(1.35,T*.42):0,z?-.12:$(.42,.62,we),0);const Ye=-.3*we-.3*F(g,.4,.8)+.25*F(g,1.3,1.7)+.3*F(g,2.2,2.7)+.05*F(g,3.2,3.8);t.rotation.y=Ye+y.x*.35+(A?0:Math.sin(C*.4)*.05),t.rotation.x=y.y*.1,s.position.x=y.x*.1,s.lookAt(0,0,0)},lighten:i.lighten,dispose:()=>{c.dispose(),u.dispose(),i.dispose()}}})}function qt(e,n,a){return me(e,r=>{const{scene:s,camera:i,renderer:o}=r,t=Oe(r,De()),{head:c,rig:d}=t;c.cape.set("#f0623a");const m=[new R("#1b120e"),new R("#3d2a1f")];let p={...O.quiff};const u=new R,f=new R,x={width:1,height:1};let v=!0;return{resize:(w,l,h)=>{x.width=l,x.height=h,d.scale.setScalar(Math.min(1,.5+w*.65)),d.position.y=-.28},frame:w=>{const{style:l,beard:h,shade:z}=n(),T=v||w.still?1:1-Math.exp(-w.delta*5);v=!1,p=re(p,{...O[l],beard:St[h]},T),u.lerp(new R(z.root),T),f.lerp(new R(z.tip),T),je(c,w),d.rotation.y=w.pointer.x*.55+(w.still?0:Math.sin(w.time*.5)*.12),d.rotation.x=w.pointer.y*.12},render:()=>{const{width:w,height:l}=x,h=Math.round(w*a());o.setScissorTest(!0),c.setCut(O.overgrown),c.setShade(m[0],m[1]),o.setScissor(0,0,h,l),h>0&&o.render(s,i),c.setCut(p),c.setShade(u,f),o.setScissor(h,0,w-h,l),h<w&&o.render(s,i),o.setScissorTest(!1)},lighten:t.lighten,dispose:t.dispose}})}function Et(e,n,a,r){return me(e,({scene:s,camera:i})=>{s.fog=new ct(r,7,17),i.fov=48;const o=2.7,t=new lt(1.8,2.4,32,1),c=t.getAttribute("position");for(let f=0;f<c.count;f++){const x=c.getX(f);c.setZ(f,x*x*.22)}const d=new ut,m=n.map((f,x)=>{const v=new dt({side:Fe,transparent:!0,opacity:0});d.load(f,h=>{h.colorSpace=ft,h.anisotropy=4,v.map=h,v.needsUpdate=!0});const w=new b(t,v);s.add(w);const l=x%2?1:-1;return{mesh:w,material:v,side:l,lift:Math.sin(x*2.4)*.75,tilt:Math.sin(x*1.7)*.2}});let p=a(),u=2;return{resize:f=>{u=X(f*1.45,.75,2.5)},frame:({delta:f,time:x,pointer:v,still:w})=>{p=w?a():$(p,a(),1-Math.exp(-f*6));const l=$(-3,(m.length-1)*o+3.5,p);m.forEach(({mesh:h,material:z,side:T,lift:g,tilt:G},H)=>{const C=l-H*o,y=w?0:Math.sin(x*.5+H)*.06;h.position.set(T*(u+Math.max(0,C)*.12),g+y,C),h.rotation.set(G*.4,-T*.42,G*(.5+C*.06)),z.opacity=z.map?1-F(C,4.6,6):0,h.visible=C>-12&&z.opacity>0}),i.position.x=v.x*.35,i.position.y=-v.y*.2,i.rotation.z=v.x*-.015},dispose:()=>{t.dispose(),m.forEach(({material:f})=>{f.map?.dispose(),f.dispose()})}}})}const Ce=["clippers","scissors","razor","dryer"],se=260;function Vt(e,n,a){return me(e,r=>{const{scene:s,camera:i,renderer:o}=r,t=Ne(s,o);We(r);const c=_e(),d=Ft(c);d.group.position.x=.05;const m=He(c);m.group.scale.setScalar(1.35);const p=Ue(c);p.group.position.y=.1;const u=Rt(c);u.position.y=.25;const f=[m.group,d.group,p.group,u],x=[[.15,-.5,.28],[.3,-.35,-.95],[.15,-.35,-.45],[.15,.45,.08]],v=f.map((S,k)=>{const E=new I,L=new I;return L.rotation.set(x[k][0],x[k][1],x[k][2]),L.add(S),E.add(L),s.add(E),E}),w=[99,99,99,99],l=[0,0,0,0],h=new Float32Array(se*3).fill(99),z=new Float32Array(se*3),T=new Float32Array(se).fill(9),g=new ce;g.setAttribute("position",new _(h,3));const G=new pt({color:"#dcebe8",size:.045,transparent:!0,opacity:.85}),H=new fe(g,G);H.frustumCulled=!1,s.add(H);const C=g.getAttribute("position");let y=0;const A=(S,k,E,L,K,V)=>{const U=S.scale.x;for(let W=0;W<L;W++)C.setXYZ(y,S.position.x+k*U,S.position.y+E*U,S.position.z+.3*U),z.set([-3.2*(.5+Math.random())*U,(Math.random()-.5)*V*U,(Math.random()-.3)*V*U],y*3),T[y]=0,y=(y+1)%se};return n(S=>{w[Ce.indexOf(S)]=0}),{resize:S=>{const k=Math.tan(ze.degToRad(i.fov/2))*i.position.z,E=S>1;v.forEach((L,K)=>{E?L.position.set(k*S*(-.75+K*.5),.3,0):L.position.set(k*S*(K%2?.5:-.5),k*(K<2?.58:-.42),0),L.scale.setScalar(E?Math.min(1,k*S*.29):Math.min(.55,k*S*.35))})},frame:({delta:S,time:k,pointer:E,still:L})=>{const K=a();v.forEach((P,q)=>{w[q]+=S,l[q]=$(l[q],K===Ce[q]?1:0,1-Math.exp(-S*8));const te=f[q];te.position.z=l[q]*.5,P.rotation.y=E.x*.3+l[q]*.35+(L?0:Math.sin(k*.5+q*1.6)*.12),P.rotation.x=E.y*.15});const V=w[0]<1.2&&!L;m.blade.position.x=V?Math.sin(k*95)*.014:0,m.group.rotation.z=V?Math.sin(k*80)*.008:0,d.open(w[1]<.75?Math.abs(Math.cos(w[1]/.25*Math.PI)):.75);const U=w[2]<.9?Math.sin(w[2]/.9*Math.PI):0;p.edge.rotation.z=U*2.5;const W=w[3]<1.4&&!L;u.rotation.z=W?Math.sin(k*70)*.012:0,W&&A(v[3],-1,.25,3,3.2,.5);for(let P=0;P<se;P++){if(T[P]+=S,T[P]>1.1){C.setXYZ(P,0,99,0);continue}const q=Math.exp(-T[P]*2.4);C.setXYZ(P,C.getX(P)+z[P*3]*q*S,C.getY(P)+(z[P*3+1]*q-T[P]*.3)*S,C.getZ(P)+z[P*3+2]*q*S)}C.needsUpdate=!0},dispose:()=>{s.traverse(S=>S instanceof fe&&S.geometry.dispose()),G.dispose(),v.forEach(Ke),t()}}})}export{Ce as TOOLS,Et as mountFlight,qt as mountLook,It as mountStory,Vt as mountTools};
