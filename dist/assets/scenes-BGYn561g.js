import{W as Mt,S as Je,P as St,B as pe,F as O,C as P,a as Pe,b as fe,N as zt,M as Q,c as M,I as Tt,d as we,D as Qe,V as Fe,G,e as y,f as be,E as Me,T as Y,g as D,h as Ce,i as Le,j as At,k as Ct,l as ge,O as Ge,m as Lt,n as $e,o as qe,L as et,p as ce,q as ye,r as kt,s as Rt,t as Pt,u as He,v as Ft,w as Gt,x as qt,y as Ht,z as Et,A as Kt,H as Ie}from"./three-BYD_mAZg.js";function Se(n,t){let a;try{a=new Mt({canvas:n,alpha:!0,antialias:!0})}catch{return null}const o=new Je,i=new St(32,1,.1,40);i.position.z=7;const s=t({scene:o,camera:i,renderer:a}),r=window.matchMedia("(prefers-reduced-motion: reduce)"),e={x:0,y:0},c={x:0,y:0};let l=0,d=0,u=0,w=!1,v=1,g=0,f=0;const h=T=>{const H=r.matches,A=1-Math.exp(-T*4);c.x+=(e.x-c.x)*A,c.y+=(e.y-c.y)*A,H||(l+=T),s.frame({delta:T,time:l,pointer:H?{x:0,y:0}:c,still:H}),s.render?s.render():a.render(o,i)},p=T=>{if(T>250||v<=.4||(g++,f+=T,f<1e3))return;const H=f/g>25;g=f=0,H&&(v*=.75,s.lighten?.(v),b())},m=T=>{p(T-d),h(Math.min(.05,Math.max(0,(T-d)/1e3))),d=T,u=requestAnimationFrame(m)},S=()=>{cancelAnimationFrame(u),r.matches?h(0):w&&(d=performance.now(),u=requestAnimationFrame(m))},b=()=>{const T=Math.max(1,n.clientWidth),H=Math.max(1,n.clientHeight);a.setPixelRatio(Math.min(window.devicePixelRatio||1,T<700?1.5:1.75)*v),a.setSize(T,H,!1),i.aspect=T/H,s.resize?.(i.aspect,T,H),i.updateProjectionMatrix(),h(0)},k=T=>{if(T.pointerType!=="mouse"||!w)return;const H=n.getBoundingClientRect();e.x=Math.max(-1,Math.min(1,(T.clientX-H.left)/H.width*2-1)),e.y=Math.max(-1,Math.min(1,(T.clientY-H.top)/H.height*2-1))},x=()=>{r.matches&&w&&h(0)},z=new ResizeObserver(b),L=new IntersectionObserver(([T])=>{w=T.isIntersecting,S()});return z.observe(n),L.observe(n),window.addEventListener("pointermove",k,{passive:!0}),window.addEventListener("scroll",x,{passive:!0}),r.addEventListener("change",S),{refresh:()=>{r.matches&&h(0)},dispose:()=>{cancelAnimationFrame(u),z.disconnect(),L.disconnect(),window.removeEventListener("pointermove",k),window.removeEventListener("scroll",x),r.removeEventListener("change",S),s.dispose?.(),a.dispose()}}}const Bt=`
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
`,Ut=`
  uniform vec3 uDust;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5 || vAlpha < 0.01) discard;
    gl_FragColor = vec4(uDust, vAlpha * smoothstep(0.5, 0.15, d));
    #include <colorspace_fragment>
  }
`;function Ve(n,t){const a=t.getAttribute("position"),o=new Float32Array(n*3),i=new Float32Array(n*3),s=Float32Array.from({length:n*4},Math.random);for(let d=0;d<n;d++){const u=Math.floor(Math.random()*a.count);o.set([a.getX(u),a.getY(u),a.getZ(u)],d*3);const w=1+3.2*Math.cbrt(Math.random()),v=Math.random()*Math.PI*2,g=Math.random()*2-1,f=Math.sqrt(1-g*g);i.set([Math.cos(v)*f*w*1.3,g*w,Math.sin(v)*f*w*.7],d*3)}const r=new pe;r.setAttribute("position",new O(o,3)),r.setAttribute("aHome",new O(i,3)),r.setAttribute("aSeed",new O(s,4));const e={uTime:{value:0},uForm:{value:0},uFade:{value:0},uDust:{value:new P("#dfe9e7")}},c=new Pe({vertexShader:Bt,fragmentShader:Ut,uniforms:e,transparent:!0,depthWrite:!1}),l=new fe(r,c);return l.frustumCulled=!1,{points:l,uniforms:e,dispose:()=>{r.dispose(),c.dispose()}}}const It=`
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
`,Vt=`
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
`;function _e(n){const a=new Float32Array(510);for(let e=0;e<170;e++){const c=Math.random()*Math.PI*2;a.set([Math.sin(c)*.95,-.3+Math.random()*1.2,Math.cos(c)*1],e*3)}const o=new pe;o.setAttribute("position",new O(a,3)),o.setAttribute("aSeed",new O(Float32Array.from({length:680},Math.random),4));const i={uFall:{value:0},uSize:{value:n},uHair:{value:new P}},s=new Pe({vertexShader:It,fragmentShader:Vt,uniforms:i,blending:zt}),r=new fe(o,s);return r.frustumCulled=!1,{points:r,update:(e,c)=>{r.visible=e>0&&e<1,i.uFall.value=e,i.uHair.value.copy(c)},dispose:()=>{o.dispose(),s.dispose()}}}const ae={hem:-1.9,layer:.3,wave:.1,volume:.6,part:.2,bang:0,bun:0,mess:.25,gloss:.8},$={natural:{...ae,hem:-1.8,layer:.75,wave:.45,volume:.75,part:.05,mess:1,gloss:.25},waves:{...ae,hem:-1.6,wave:1,volume:1,layer:.35},lob:{...ae,hem:-1.16,layer:.05,wave:.06,volume:.5,part:.25,mess:.08,gloss:1},bob:{...ae,hem:-.72,layer:.04,wave:.04,volume:.62,part:0,mess:.08,gloss:1},curls:{...ae,hem:-1.05,layer:.5,wave:2,volume:1.7,part:.1,mess:.7,gloss:.6},bun:{...ae,hem:-1.2,bun:1,volume:.3,part:0,mess:.08,gloss:.9}},_t=`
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
`,ue=new y(0,-.1,0),N=(n,t,a)=>{const o=Math.max(a-Math.abs(n-t),0)/a;return Math.min(n,t)-o*o*a*.25},X=(n,t,a,o,i,s)=>{const r=Math.hypot(n/o,t/i,a/s),e=Math.hypot(n/(o*o),t/(i*i),a/(s*s));return e===0?-Math.min(o,i,s):r*(r-1)/e},ve=(n,t,a,o,i,s,r)=>{const e=[i[0]-o[0],i[1]-o[1],i[2]-o[2]],c=[n-o[0],t-o[1],a-o[2]],l=Math.min(1,Math.max(0,(c[0]*e[0]+c[1]*e[1]+c[2]*e[2])/(e[0]*e[0]+e[1]*e[1]+e[2]*e[2])));return Math.hypot(c[0]-e[0]*l,c[1]-e[1]*l,c[2]-e[2]*l)-(s+(r-s)*l)},tt={man:{face:[.55,.78,.6],jaw:[.36,.19,.24],chin:[.3,.19,.25,.76],brow:.1,cheek:[-.1,.15],nose:[.055,.085,.98],nostril:.06,lips:[.17,.036,.14,.042,.07],neck:[.43,.46],shoulders:1.55},woman:{face:[.53,.7,.6],jaw:[.29,.17,.25],chin:[.2,.15,.23,.71],brow:.065,cheek:[-.08,.165],nose:[.04,.062,.94],nostril:.044,lips:[.145,.046,.125,.058,.088],neck:[.33,.36],shoulders:1.34}};function ne(n,t,a,o){const i=Math.abs(n);let s=X(i,t-.38,a+.1,.73,.83,.9);return s=N(s,X(i,t+.18,a-.2,o.face[0],o.face[1],o.face[2]),.18),s=N(s,X(i-o.jaw[0],t+.5,a-.05,o.jaw[1],o.jaw[2],.34),.22),s=N(s,X(i,t+o.chin[3],a-.5,o.chin[0],o.chin[1],o.chin[2]),.2),s=N(s,ve(i,t,a,[0,.27,.74],[.34,.24,.6],o.brow,o.brow*.8),.14),s=N(s,X(i-.34,t-o.cheek[0],a-.58,o.cheek[1],.12,.14),.18),s=N(s,ve(i,t,a,[0,.16,.8],[0,-.17,o.nose[2]],o.nose[0],o.nose[1]),.09),s=N(s,X(i-o.nostril*1.4,t+.19,a-.89,o.nostril,.05,.07),.05),s=N(s,X(i,t+.435,a-.8,o.lips[0],o.lips[1],o.lips[4]),.05),s=N(s,X(i,t+.5,a-.79,o.lips[2],o.lips[3],o.lips[4]+.005),.04),s=N(s,X(i-.75,t+.02,a+.06,.065,.19,.12),.06),s=N(s,ve(i,t,a,[0,-.5,-.16],[0,-1.6,-.22],o.neck[0],o.neck[1]),.14),s=N(s,X(i,t+2.18,a+.16,o.shoulders,.72,.82),.16),s=N(s,ve(i,t,a,[0,-1.36,-.2],[0,-1.44,-.2],o.neck[0]+.07,o.neck[1]+.06),.06),s}function ot(n,t,a,o,i,s,r){let e=2.6;for(let c=0;c<48;c++){const l=ne(n+o*e,t+i*e,a+s*e,r);if(l<8e-4)break;if(e-=l*.92,e<=0)return 0}return e}function nt(n,t){return new y(ne(n.x+.004,n.y,n.z,t)-ne(n.x-.004,n.y,n.z,t),ne(n.x,n.y+.004,n.z,t)-ne(n.x,n.y-.004,n.z,t),ne(n.x,n.y,n.z+.004,t)-ne(n.x,n.y,n.z-.004,t)).normalize()}const W=(n,t,a)=>{const o=Math.min(1,Math.max(0,(a-n)/(t-n)));return o*o*(3-2*o)},st=(n,t)=>{for(let a=1;a<n.length;a++)if(t<=n[a][0]){const[o,i]=n[a-1],[s,r]=n[a];return i+(r-i)*(t-o)/(s-o)}return n[n.length-1][1]},Nt=[[0,.74],[.35,.73],[.6,.66],[.8,.5],[1.05,.38],[1.2,.02],[1.42,0],[1.5,.24],[1.85,.24],[2,-.1],[2.4,-.42],[3.15,-.5]],at=n=>{const t=Math.abs(Math.atan2(n.x,n.z+.05));return W(-.015,.05,n.y-st(Nt,t))},rt=n=>{const t=Math.abs(Math.atan2(n.x,n.z+.05)),a=st([[0,-.27],[.2,-.27],[.3,-.36],[.6,-.34],[1,-.16],[1.2,.04],[1.42,.04]],t),o=Math.hypot(n.x/.2,(n.y+.475)/.085),i=W(-1,-.9,n.y);return W(0,.05,a-n.y)*i*W(1.44,1.36,t)*W(.95,1.1,o)*W(-.05,.05,n.z)},Wt=n=>n.z<.6?0:W(1.12,.86,Math.hypot(n.x/.17,(n.y+.468)/(.088-.1*Math.abs(n.x))));function Ot(n){const t=tt[n],a=240,o=168,i=[],s=[],r=[],e=[],c=new y;for(let d=0;d<=a;d++){const u=d/a,w=Math.min(1,u/.68),v=(1-w)*(Math.PI/2-.001)-w*.5,g=Math.max(0,(u-.68)/.32);for(let f=0;f<=o;f++){const h=f/o*Math.PI*2,p=Math.cos(v),m=[Math.sin(h)*p,Math.sin(v),Math.cos(h)*p],S=ue.y-g*2,b=ot(0,S,-.12*g,m[0],m[1],m[2],t);c.set(m[0]*b,S+m[1]*b,-.12*g+m[2]*b);const k=nt(c,t);i.push(c.x,c.y,c.z),s.push(k.x,k.y,k.z);const x=W(-1.25,-1.33,c.y);if(r.push(x>0?0:at(c),x>0?0:n==="man"?rt(c):Wt(c),x),d<a&&f<o){const z=d*(o+1)+f;e.push(z,z+o+1,z+1,z+1,z+o+1,z+o+2)}}}const l=new pe;return l.setAttribute("position",new O(i,3)),l.setAttribute("normal",new O(s,3)),l.setAttribute("aMarks",new O(r,3)),l.setIndex(e),l}function it(n){let t=n;return()=>(t=(t*1664525+1013904223)%4294967296,t/4294967296)}function jt(n,t,a,o){const i=tt[n],s=n==="man"?.035:.017,r=it(11),e={root:[],normal:[],kind:[]},c=[t,a,o],l=new y;for(let d=0;d<4e5&&c.some(u=>u>0);d++){const u=r()*1.75-.75,w=r()*Math.PI*2,v=Math.sqrt(Math.max(0,1-u*u)),g=Math.max(-.75,Math.min(1,u)),f=new y(Math.sin(w)*v,g,Math.cos(w)*v).normalize();let h=-1;if(c[0]<=0&&g>.55)continue;const p=ot(ue.x,ue.y,ue.z,f.x,f.y,f.z,i);l.copy(f).multiplyScalar(p).add(ue);const m=Math.atan2(Math.abs(l.x),l.z+.05),S=.305+.05*Math.sin(Math.min(1,(Math.abs(l.x)-.1)/.34)*2.4);if(Math.abs(l.x)>.1&&Math.abs(l.x)<.43&&l.z>.3&&Math.abs(l.y-S)<s?h=2:r()<at(l)?h=0:r()<rt(l)&&(h=1),h<0||c[h]<=0)continue;c[h]--;const b=nt(l,i);e.root.push(l.x,l.y,l.z),e.normal.push(b.x,b.y,b.z),e.kind.push(h,W(.42,.9,l.y),W(1.15,.2,m)*W(.6,.8,l.y))}return e}const Ne=new Map,We=new Map,oe={top:.3,side:.03,beard:0,lift:.5,sweep:-.4,part:0,quiff:0,droop:0,curl:0,mess:.3,gloss:.5},ee={grown:{...oe,top:.74,side:.3,beard:.24,lift:.22,sweep:-.85,part:.35,droop:.15,curl:.12,mess:.28,gloss:.5},overgrown:{...oe,top:1.05,side:.75,beard:.38,lift:.3,sweep:-.1,part:.35,droop:.95,curl:.28,mess:1,gloss:.2},quiff:{...oe,top:.46,side:.03,lift:.34,sweep:-1,part:.3,quiff:1,mess:.14,gloss:.7},crop:{...oe,top:.24,side:.028,lift:.42,sweep:.9,part:.12,mess:.6,gloss:.3},buzz:{...oe,top:.055,side:.028,lift:1,sweep:.1,mess:.2,gloss:.3},slick:{...oe,top:.66,side:.14,lift:.1,sweep:-1,mess:.05,gloss:1},curls:{...oe,top:.5,side:.035,lift:.95,sweep:.15,curl:1,mess:.7,gloss:.55}},Dt={clean:0,stubble:.03,short:.1,full:.3},xe=(n,t,a)=>{const o={...n},i=n,s=t;for(const r of Object.keys(i))o[r]=i[r]+(s[r]-i[r])*a;return o},Xt=`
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
`,Yt=`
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
`;function Zt(n){const t=new be;t.moveTo(-.185,.115),t.bezierCurveTo(-.06,.16,.12,.16,.2,.11),t.bezierCurveTo(.25,.02,.21,-.13,.1,-.185),t.bezierCurveTo(-.02,-.23,-.14,-.13,-.185,0),t.bezierCurveTo(-.2,.05,-.2,.09,-.185,.115);const a=new Me(t,{depth:.012,bevelEnabled:!1,curveSegments:20}),o=t.getPoints(18).slice(0,-1).map(e=>new y(e.x,e.y,.006)),i=new Y(new D(o,!0),110,.013,8,!0),s=new Ce({color:"#0a1517",roughness:.06,metalness:.35,clearcoat:1,envMapIntensity:1.3}),r=new G;for(const e of[1,-1]){const c=new G;c.add(new M(a,s),new M(i,n)),c.position.set(e*.275,.1,.89),c.scale.x=e,c.rotation.y=e*.2,r.add(c);const l=new D([new y(e*.46,.2,.83),new y(e*.645,.2,.58),new y(e*.745,.18,.1),new y(e*.755,.14,-.1),new y(e*.72,0,-.22)]);r.add(new M(new Y(l,50,.012,8),n))}for(const[e,c]of[[.205,.005],[.14,.03]]){const l=new D([new y(-.1,e,.925),new y(0,e+c,.95),new y(.1,e,.925)]);r.add(new M(new Y(l,20,.012,8),n))}return r}function Jt(n){const t=new be;t.moveTo(-.185,.09),t.bezierCurveTo(-.13,.165,.12,.165,.275,.19),t.bezierCurveTo(.285,.02,.23,-.2,.04,-.215),t.bezierCurveTo(-.15,-.22,-.22,-.03,-.185,.09);const a=new Ce({color:"#120709",roughness:.25,clearcoat:.6,envMapIntensity:.45}),o=new Ce({color:"#1c0a0e",roughness:.06,metalness:.3,clearcoat:1,envMapIntensity:.9}),i=t.getPoints(18).slice(0,-1).map(l=>new y(l.x,l.y,.008)),s=new Y(new D(i,!0),110,.022,10,!0),r=new Me(t,{depth:.012,bevelEnabled:!1,curveSegments:20}),e=new G;for(const l of[1,-1]){const d=new G;d.add(new M(r,o),new M(s,a)),d.position.set(l*.255,.1,.87),d.scale.x=l,d.rotation.y=l*.2,e.add(d);const u=new D([new y(l*.5,.26,.79),new y(l*.65,.22,.55),new y(l*.745,.18,.1),new y(l*.755,.14,-.1)]);e.add(new M(new Y(u,40,.014,8),n))}const c=new D([new y(-.1,.15,.9),new y(0,.18,.925),new y(.1,.15,.9)]);return e.add(new M(new Y(c,20,.018,8),a)),e}function Oe(n,t,a){const o=n==="man";let i=Ne.get(n);i||(i=Ot(n),Ne.set(n,i));const s=i;let r=We.get(n+t);r||(r=jt(n,t,o?Math.round(t*.42):0,o?420:260),We.set(n+t,r));const e={uHair:{value:new P("#140c09")},uScalp:{value:.9},uJaw:{value:.5},uFade:{value:0},uCape:{value:new P("#0b3b41")},uLip:{value:new P("#8e2f2c")},uHer:{value:o?0:1}},c=new Q({color:o?"#8f5636":"#a86a48",roughness:o?.6:.5,envMapIntensity:.32});c.onBeforeCompile=x=>{Object.assign(x.uniforms,e),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMarks;
varying vec3 vMarks;
varying float vHeight;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMarks = aMarks;
vHeight = position.y;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMarks;
varying float vHeight;
uniform vec3 uHair, uCape, uLip;
uniform float uScalp, uJaw, uFade, uHer;`).replace("#include <color_fragment>",`#include <color_fragment>
        // Cropped sides let more skin through towards the ears: a fade.
        float fade = mix(1.0, smoothstep(-0.25, 0.65, vHeight), uFade);
        diffuseColor.rgb = mix(diffuseColor.rgb, uHair, vMarks.x * uScalp * fade);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(uHair, uLip, uHer), vMarks.y * mix(uJaw, 0.85, uHer));
        diffuseColor.rgb = mix(diffuseColor.rgb, uCape, vMarks.z);`)};const l=new M(i,c),d=o?12:22,u=new Tt,w=[],v=[];for(let x=0;x<=d;x++)w.push(-1,x/d,0,1,x/d,0),x<d&&v.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2);u.setAttribute("position",new O(w,3)),u.setIndex(v);const g=r.root.length/3,f=it(5);u.setAttribute("aRoot",new we(new Float32Array(r.root),3)),u.setAttribute("aNormal",new we(new Float32Array(r.normal),3)),u.setAttribute("aKind",new we(new Float32Array(r.kind),3)),u.setAttribute("aSeed",new we(Float32Array.from({length:g*4},f),4)),u.instanceCount=g;const h=.0062*Math.sqrt(9e3/t),p={uTop:{value:1},uSide:{value:1},uBeard:{value:0},uLift:{value:0},uSweep:{value:0},uPart:{value:0},uQuiff:{value:0},uDroop:{value:0},uCurl:{value:0},uMess:{value:0},uGloss:{value:.5},uTime:{value:0},uWind:{value:1},uWidth:{value:h},uGrow:{value:1},uPointer:{value:new Fe},uHem:{value:-1.5},uLayer:{value:0},uWave:{value:0},uVolume:{value:.5},uBang:{value:0},uBun:{value:0},uRoot:{value:new P("#150d0a")},uTip:{value:new P("#3a2116")}},m=new Pe({vertexShader:o?Xt:_t,fragmentShader:Yt,uniforms:p,side:Qe}),S=new M(u,m);S.frustumCulled=!1;const b=new G,k=o?Zt(a):Jt(a);return b.add(l,S,k),{group:b,glasses:k,uniforms:p,cape:e.uCape.value,surface:s,setCut:x=>{if(!o){const L=x;p.uHem.value=L.hem,p.uLayer.value=L.layer,p.uWave.value=L.wave,p.uVolume.value=L.volume,p.uPart.value=L.part,p.uBang.value=L.bang,p.uBun.value=L.bun,p.uMess.value=L.mess,p.uGloss.value=L.gloss,e.uScalp.value=.95;return}const z=x;p.uTop.value=z.top,p.uSide.value=z.side,p.uBeard.value=z.beard,p.uLift.value=z.lift,p.uSweep.value=z.sweep,p.uPart.value=z.part,p.uQuiff.value=z.quiff,p.uDroop.value=z.droop,p.uCurl.value=z.curl,p.uMess.value=z.mess,p.uGloss.value=z.gloss,e.uFade.value=1-W(.05,.3,z.side),e.uScalp.value=.92,e.uJaw.value=Math.min(.82,W(0,.03,z.beard)*.5+z.beard*1.4)},setShade:(x,z)=>{p.uRoot.value.copy(x),p.uTip.value.copy(z),e.uHair.value.copy(x).lerp(z,.15)},thin:x=>{u.instanceCount=g,p.uWidth.value=h/Math.sqrt(x),u.instanceCount=Math.round(g*x)},dispose:()=>{u.dispose(),m.dispose(),c.dispose(),s.dispose()}}}class Qt extends Je{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Le;t.deleteAttribute("uv");const a=new Q({side:At}),o=new Q,i=new Ct(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new M(t,a);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const r=new ge(t,o,6),e=new Ge;e.position.set(-10.906,2.009,1.846),e.rotation.set(0,-.195,0),e.scale.set(2.328,7.905,4.651),e.updateMatrix(),r.setMatrixAt(0,e.matrix),e.position.set(-5.607,-.754,-.758),e.rotation.set(0,.994,0),e.scale.set(1.97,1.534,3.955),e.updateMatrix(),r.setMatrixAt(1,e.matrix),e.position.set(6.167,.857,7.803),e.rotation.set(0,.561,0),e.scale.set(3.927,6.285,3.687),e.updateMatrix(),r.setMatrixAt(2,e.matrix),e.position.set(-2.017,.018,6.124),e.rotation.set(0,.333,0),e.scale.set(2.002,4.566,2.064),e.updateMatrix(),r.setMatrixAt(3,e.matrix),e.position.set(2.291,-.756,-2.621),e.rotation.set(0,-.286,0),e.scale.set(1.546,1.552,1.496),e.updateMatrix(),r.setMatrixAt(4,e.matrix),e.position.set(-2.193,-.369,-5.547),e.rotation.set(0,.516,0),e.scale.set(3.875,3.487,2.986),e.updateMatrix(),r.setMatrixAt(5,e.matrix),this.add(r);const c=new M(t,re(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new M(t,re(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new M(t,re(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new M(t,re(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const w=new M(t,re(20));w.position.set(3.235,11.486,-12.541),w.scale.set(2.5,2,.1),this.add(w);const v=new M(t,re(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){super.dispose();const t=new Set;this.traverse(a=>{a.isMesh&&(t.add(a.geometry),t.add(a.material))});for(const a of t)a.dispose()}}function re(n){return new Lt({color:0,emissive:16777215,emissiveIntensity:n})}function ct(n,t){const a=new Rt(t),o=new Qt,i=a.fromScene(o,.04);return n.environment=i.texture,o.dispose(),a.dispose(),()=>i.dispose()}const lt=()=>new Q({color:"#dfe6e8",metalness:1,roughness:.2,envMapIntensity:1.15});function ut(n){const t=new be;t.moveTo(.16,-.055),t.lineTo(-.2,-.07),t.quadraticCurveTo(-.9,-.05,-1.25,.012),t.lineTo(-.1,.03),t.quadraticCurveTo(.08,.06,.16,.05);const a=new Me(t,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:24}),o=new Y(new D([new y(.1,-.005,.011),new y(.45,.02,.011),new y(.78,.1,.011),new y(.95,.15,.011)]),40,.036,14),i=new $e(.17,.034,16,56),s=d=>{const u=new G,w=new M(i,n);return w.position.set(1.1,.19,.011),w.scale.set(1.12,.92,1),u.add(new M(a,n),new M(o,n),w),u.scale.y=d,u.position.z=d*.016,u},r=s(1),e=s(-1),c=new M(new qe(.045,.045,.1,32),n);c.rotation.x=Math.PI/2;const l=new G;return l.add(r,e,c),{group:l,open:d=>{r.rotation.z=-d*.3,e.rotation.z=d*.3}}}const de=(n,t=.35)=>new Q({color:n,roughness:t,metalness:0,envMapIntensity:.8}),Ae=(n,t,a=!1)=>{const o=n.map(([i,s])=>new Fe(i,s));return new M(new et(a?new Pt(o).getPoints(70):o,56),t)};function $t(n){const t=de("#e9562f"),a=de("#0c2428",.5),o=Ae([[0,-.62],[.2,-.62],[.33,-.56],[.39,-.4],[.4,-.15],[.35,.15],[.27,.42],[.25,.62],[.22,.62],[.22,.3]],t,!0),i=Ae([[.262,.52],[.262,.68],[.2,.95],[.17,.95],[.2,.68]],a);i.scale.z=.62;const s=Ae([[.268,.5],[.28,.52],[.28,.57],[.268,.59]],n),r=new G;r.add(o,i,s);for(const u of[.09,.15,.21]){const w=new M(new $e(u,.012,8,48),a);w.rotation.x=Math.PI/2,w.position.y=-.625,r.add(w)}r.rotation.z=Math.PI/2;const e=new M(new ye(.135,.72,12,32),t);e.scale.z=.8,e.position.set(.2,-.68,0),e.rotation.z=.2;const c=new M(new ye(.035,.12,6,16),a);c.position.set(.06,-.56,0),c.rotation.z=.2;const l=new M(new Y(new D([new y(.3,-1.1,0),new y(.34,-1.35,.02),new y(.6,-1.45,-.1),new y(.85,-1.15,-.2),new y(.7,-.85,-.3),new y(.5,-1.1,-.35),new y(.75,-1.5,-.4)]),120,.03,10),a),d=new G;return d.add(r,e,c,l),d}function dt(n){const t=de("#0c2428",.32),a=de("#f0623a"),o=new G,i=new M(new ye(.2,.95,14,40),t);i.scale.z=.72;const s=new M(new qe(.204,.204,.05,48),a);s.scale.z=.73,s.position.y=.28;const r=new M(new ye(.035,.12,8,20),a);r.position.set(0,-.02,.145);const e=new M(new Le(.34,.16,.16),n);e.position.y=.66;const c=new G,l=new M(new Le(.4,.1,.05),n);c.add(l);const d=new kt(.0095,.08,6);for(let w=0;w<17;w++){const v=new M(d,n);v.position.set(-.184+w*.023,.085,0),c.add(v)}const u=l.clone();return u.scale.set(1.04,1,.6),u.position.set(0,.755,.045),c.position.set(0,.77,.005),o.add(i,s,r,e,c,u),{group:o,blade:c}}function pt(n){const t=new be;t.moveTo(-.02,0),t.lineTo(-.03,.18),t.quadraticCurveTo(-.17,.2,-.17,.3),t.lineTo(-.17,1.02),t.quadraticCurveTo(-.15,1.1,-.02,1.08),t.quadraticCurveTo(.06,1.06,.05,.95),t.lineTo(.05,.1),t.lineTo(.04,0);const a=new M(new Me(t,{depth:.014,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16}),n),o=new M(new Y(new D([new y(0,.04,0),new y(.14,-.35,0),new y(.2,-.75,0),new y(.1,-1.12,0)]),50,.062,16),de("#f0623a",.28));o.scale.z=.75;const i=new M(new qe(.028,.028,.14,20),n);i.rotation.x=Math.PI/2,i.position.set(.01,.03,0);const s=new G;s.add(a);const r=new G;return r.add(s,o,i),{group:r,edge:s}}function ht(n,t){const a=[],o=[],i=new y,s=new y;for(let e=0;e<n;e++){const c=1-e/n*1.25,l=Math.sqrt(Math.max(0,1-c*c)),d=e*2.39996,u=new y(Math.cos(d)*l,Math.sin(d)*l,c);s.set(-Math.sin(d),Math.cos(d),0),i.crossVectors(u,s).normalize();const w=t*(.72+.28*l),v=w*.42,g=(h,p,m)=>a.push(u.x*h+s.x*p+i.x*m,u.y*h+s.y*p+i.y*m,u.z*h+s.z*p+i.z*m),f=[[.12,0,0],[w*.72,-v,.02],[w,-v*.45,.07],[w*.93,0,.03],[w,v*.45,.07],[w*.72,v,.02]];for(let h=1;h<f.length-1;h++)for(const p of[f[0],f[h],f[h+1]]){g(p[0],p[1],p[2]);const m=p===f[0]?.45:.8+.2*p[0];o.push(m,m*(p===f[0]?.8:1),m)}}const r=new pe;return r.setAttribute("position",new O(a,3)),r.setAttribute("color",new O(o,3)),r.computeVertexNormals(),r}function eo(){const t=e=>new Q({color:e,vertexColors:!0,roughness:.75,side:2,envMapIntensity:.5}),a=ht(70,1),o=[new ge(a,t("#ee5a04"),74),new ge(a,t("#f09a08"),74)],i=new D([new y(0,-1.2,-.72),new y(.5,-1.28,-.4),new y(.74,-1.5,.1),new y(.52,-1.84,.62),new y(0,-2.2,.86),new y(-.52,-1.84,.62),new y(-.74,-1.5,.1),new y(-.5,-1.28,-.4)],!0),s=new Ge,r=new G;return o.forEach(e=>e.frustumCulled=!1),r.add(...o),{group:r,update:e=>{if(r.visible=e>.001,!r.visible)return;const c=1-Math.pow(1-e,3);r.position.y=(1-c)*3.4,o.forEach((l,d)=>{for(let u=0;u<74;u++){const w=(u+d*.5)/74;i.getPointAt(w,s.position),s.position.y+=d*.11-.02,s.position.x*=1-d*.1,s.position.z*=1-d*.06,s.rotation.set(-.5+Math.sin(u*2.3)*.5,s.position.x*1.1+(s.position.z<0?Math.PI:0),u*1.9),s.scale.setScalar(.098+.012*Math.sin(u*3.1)),s.updateMatrix(),l.setMatrixAt(u,s.matrix)}l.instanceMatrix.needsUpdate=!0})}}}function to(){const n=new Q({color:"#d9a441",metalness:1,roughness:.24,side:2}),t=new Q({color:"#7d1020",roughness:.15,metalness:.2}),a=new G,o=new G,i=new et([[0,.1],[.035,.095],[.07,.05],[.085,0],[.092,-.015]].map(([h,p])=>new Fe(h,p)),24),s=new ce(.014,10,8);for(const h of[1,-1]){const p=new G,m=new M(new ce(.045,16,12),n),S=new M(i,n);S.position.y=-.17,p.add(m,S);for(let b=0;b<10;b++){const k=new M(s,n),x=b/10*Math.PI*2;k.position.set(Math.cos(x)*.088,-.2,Math.sin(x)*.088),p.add(k)}p.position.set(h*.8,-.22,-.02),o.add(p)}const r=[];for(let h=0;h<=8;h++){const p=.25+h/8*.95;r.push(new y(0,.38+.835*1.07*Math.cos(p),-.1+.905*1.07*Math.sin(p)))}o.add(new M(new Y(new D(r),40,.011,8),n));const e=r[r.length-1],c=new M(new ce(.062,20,14),n);c.scale.set(1,1,.45),c.position.set(0,e.y-.05,e.z+.015);const l=new M(new ce(.034,16,12),t);l.position.set(0,e.y-.05,e.z+.035);const d=new M(new ce(.02,12,10),n);d.position.set(0,e.y-.13,e.z+.02),o.add(c,l,d);const u=30,w=new Q({color:"#fff8ec",vertexColors:!0,roughness:.8,side:2,envMapIntensity:.6}),v=new ge(ht(26,1),w,u);v.frustumCulled=!1;const g=new Ge,f=new G;return f.position.set(0,1.13,-.54),f.rotation.x=-.6,f.add(v),a.add(o,f),{group:a,update:h=>{if(a.visible=h>.001,!a.visible)return;o.visible=h>.25;const p=Math.min(1,Math.max(0,(h-.25)/.5));o.position.y=(1-p)*.25,o.scale.setScalar(.9+.1*p);for(let m=0;m<u;m++){const S=Math.min(1,Math.max(0,h*2.4-.9-m/u*.5)),b=m/u*Math.PI*2;g.position.set(Math.cos(b)*.37,.02*Math.sin(m*2.1),Math.sin(b)*.37),g.rotation.set(Math.sin(b)*.9,m*1.7,-Math.cos(b)*.9),g.scale.setScalar(.075*S+1e-4),g.updateMatrix(),v.setMatrixAt(m,g.matrix)}v.instanceMatrix.needsUpdate=!0}}}function mt(n){n.traverse(t=>{t instanceof M&&(t.geometry.dispose(),t.material.dispose())})}const{smoothstep:E,clamp:Z,lerp:J}=He,ke=()=>window.innerWidth<768,je=()=>ke()?5500:11e3;function wt({scene:n}){const t=new Ie("#fff6ec",1.9);t.position.set(2,3.4,3.2);const a=new Ie("#bfe4ee",1.4);a.position.set(-3,1,-1.5),n.add(t,a)}function vt(n){const t=ct(n.scene,n.renderer);wt(n);const a=lt(),o={head:Oe("woman",je(),a),rig:new G},i={head:Oe("man",je(),a),rig:new G};for(const{head:s,rig:r}of[o,i])r.add(s.group),n.scene.add(r);return{steel:a,her:o,him:i,lighten:s=>{o.head.thin(s),i.head.thin(s)},dispose:()=>{for(const{head:s,rig:r}of[o,i])s.dispose(),mt(r);t()}}}function Re(n,{time:t,pointer:a,still:o},i=1){n.uniforms.uTime.value=t,n.uniforms.uWind.value=o?0:i,n.uniforms.uPointer.value.set(a.x,a.y)}const De=[$.waves,$.lob,$.lob,{...$.lob,hem:-1.3,wave:.7,volume:.9,layer:.25},$.bun],Xe=[ee.grown,ee.grown,{...ee.quiff,beard:.1},{...ee.quiff,beard:.1,gloss:.9},{...ee.slick,beard:.1}];function Ye(n,t){if(!n){const s=Math.min(.62,t*.43),r=Math.min(.66,t*.52);return{her:[[-s,.34,r,.24],[0,.6,.64,-.25],[0,5,.64,-.25],[-s,.5,r,.24],[-s,.5,r,.24]],him:[[s,.44,r,-.24],[t+1.6,.6,r,-.4],[0,.58,.64,-.35],[s,.58,r,-.24],[s,.58,r,-.24]]}}const a=Math.min(1.45,t*.44),o=Math.min(.8,t*.25),i=o*.86;return{her:[[-o*.9,-.2,o*1.04,.26],[a,-.05,1,-.4],[a,5,1,-.4],[a-i,-.2,o,.2],[a-i,-.25,o,.22]],him:[[o*1.15,-.08,o*1.06,-.26],[t+2.4,-.1,.9,-.6],[a,-.12,1,-.5],[a+i,-.08,o*1.02,-.28],[a+i,-.12,o*1.02,-.28]]}}function no(n,t,a){return Se(n,o=>{const{camera:i}=o,s=vt(o),{her:r,him:e,steel:c}=s,l=ke()?4500:9e3,d=[Ve(l,r.head.surface),Ve(l,e.head.surface)],u=ke()?.5:1,w=_e(u),v=_e(u);w.points.position.y=-1.25;const g=ut(c),f=to(),h=dt(c),p=pt(c),m=eo();r.rig.add(d[0].points,g.group,f.group,w.points),e.rig.add(d[1].points,h.group,p.group,m.group,v.points);const S=[new P("#150d0a"),new P("#3a2116")],b=[new P("#3a1c0e"),new P("#d58f4c")],k=[new P("#2b1209"),new P("#9c4a1c")],x=["#0b3b41","#7c2f3d","#0b3b41","#234b66","#b39f80"].map(F=>new P(F)),z=new P,L=new P,T=new P,H=new P;let A=0,q=Ye(!0,3),C=t();const K=({rig:F},V,B,I)=>{const[R,U,te,he]=V[B],[_,se,me,ze]=V[B+1];F.position.set(J(R,_,I),J(U,se,I),0),F.scale.setScalar(J(te,me,I)),F.rotation.y=J(he,ze,I),F.visible=Math.abs(F.position.y)<4.2};return{resize:F=>{const V=Math.tan(He.degToRad(i.fov/2))*i.position.z*F;q=Ye(F>1,V)},frame:F=>{const{delta:V,time:B,pointer:I,still:R}=F;C=R?t():J(C,t(),1-Math.exp(-V*7)),R||C>.5?A=1:a()&&(A=Math.min(1,A+V/3));const U=E(A,.64,1),te=E(A,.8,1);for(const{uniforms:j,points:bt}of d)j.uTime.value=B,j.uForm.value=Z(A/.7,0,1),j.uFade.value=E(A,.72,.95),bt.visible=C<.9;for(const{head:j}of[r,e])j.group.visible=A>.58,j.group.scale.setScalar(J(.96,1,E(A,.58,.8))),j.uniforms.uGrow.value=U,j.glasses.position.set(0,(1-te)*1.1,(1-te)*.7),j.glasses.visible=te>0;const he=Z(C,0,3.999),_=Math.floor(he),se=he-_,me=E(se,.25,.8);K(r,q.her,_,me),K(e,q.him,_,me);const ze=E(se,_===0?.62:.5,.98),ft=E(se,_===1?.7:.5,1);r.head.setCut(xe(De[_],De[_+1],ze)),e.head.setCut(xe(Xe[_],Xe[_+1],ft));const ie=E(C,2.55,3)*(1-E(C,3.45,3.85));r.head.setShade(z.copy(S[0]).lerp(b[0],ie),L.copy(S[1]).lerp(b[1],ie)),e.head.setShade(T.copy(S[0]).lerp(k[0],ie),H.copy(S[1]).lerp(k[1],ie));for(const{head:j}of[r,e])j.cape.copy(x[_]).lerp(x[_+1],E(se,.42,.62));Re(r.head,F,1+2.5*ie),Re(e.head,F);const Ee=Z((C-.62)/.5,0,1);g.group.visible=C>.4&&C<1.5;const gt=1-E(C,.4,.66)+E(C,1.15,1.45);g.group.position.set(1.02-.3*Ee+gt*2.6,-1.05,.85),g.group.rotation.set(.1,-.3,1.45),g.group.scale.setScalar(.62),g.open(R||Ee>=1?.5:Math.abs(Math.sin(B*7))),w.update(Z((C-.66)/.7,0,1),z);const Ke=Z((C-1.6)/.4,0,1);h.group.visible=C>1.45&&C<2.3;const yt=1-E(C,1.5,1.68)+E(C,1.98,2.25);h.group.position.set(1.12-.12*Math.sin(Ke*Math.PI)+yt*2.6,-.75+Ke*.75,.5),h.group.rotation.set(-.1,-.5,.42),h.blade.position.x=R?0:Math.sin(B*90)*.012;const Te=Z((C-2.02)/.35,0,1);p.group.visible=C>1.95&&C<2.6;const xt=1-E(C,1.97,2.12)+E(C,2.34,2.56);p.group.position.set(.98-Te*.1+xt*2.6,-.62-Te*.28,.72),p.group.rotation.set(.1,-.45,1-Te*.25),v.update(Z((C-1.66)/.7,0,1),T);const Be=Z((C-3.4)/.5,0,1);m.update(Be),f.update(Be);const Ue=R?0:Math.sin(B*.4)*.05;r.rig.rotation.y+=I.x*.3+Ue,e.rig.rotation.y+=I.x*.3-Ue,r.rig.rotation.x=e.rig.rotation.x=I.y*.1,i.position.x=I.x*.1,i.lookAt(0,0,0)},lighten:s.lighten,dispose:()=>{d.forEach(F=>F.dispose()),w.dispose(),v.dispose(),s.dispose()}}})}function so(n,t,a){return Se(n,o=>{const{scene:i,camera:s,renderer:r}=o,e=vt(o),{her:c,him:l}=e;c.head.cape.set("#7c2f3d"),l.head.cape.set("#0b3b41");const d=[new P("#1b120e"),new P("#3d2a1f")];let u={...$.waves},w={...ee.quiff},v=1;const g=new P,f=new P,h={width:1,height:1};let p=!0;return{resize:(m,S,b)=>{h.width=S,h.height=b;const k=Math.min(1,.5+m*.65);c.rig.scale.setScalar(k*.96),l.rig.scale.setScalar(k),c.rig.position.y=-.08,l.rig.position.y=-.28},frame:m=>{const{who:S,herStyle:b,hisStyle:k,beard:x,shade:z}=t(),L=p||m.still?1:1-Math.exp(-m.delta*5);u=xe(u,$[b],L),w=xe(w,{...ee[k],beard:Dt[x]},L),g.lerp(new P(z.root),L),f.lerp(new P(z.tip),L),p=!1;const T=S==="her"?c:l;(!T.rig.visible||c.rig.visible===l.rig.visible)&&(v=m.still?0:1),c.rig.visible=S==="her",l.rig.visible=S==="him",v*=Math.exp(-m.delta*4),Re(T.head,m),T.rig.rotation.y=m.pointer.x*.55+v*2.4+(m.still?0:Math.sin(m.time*.5)*.12),T.rig.rotation.x=m.pointer.y*.12},render:()=>{const{width:m,height:S}=h,b=Math.round(m*a());r.setScissorTest(!0),c.head.setCut($.natural),l.head.setCut(ee.overgrown);for(const{head:k}of[c,l])k.setShade(d[0],d[1]);r.setScissor(0,0,b,S),b>0&&r.render(i,s),c.head.setCut(u),l.head.setCut(w);for(const{head:k}of[c,l])k.setShade(g,f);r.setScissor(b,0,m-b,S),b<m&&r.render(i,s),r.setScissorTest(!1)},lighten:e.lighten,dispose:e.dispose}})}function ao(n,t,a,o){return Se(n,({scene:i,camera:s})=>{i.fog=new Ft(o,7,17),s.fov=48;const r=2.7,e=new Gt(1.8,2.4,32,1),c=e.getAttribute("position");for(let v=0;v<c.count;v++){const g=c.getX(v);c.setZ(v,g*g*.22)}const l=new qt,d=t.map((v,g)=>{const f=new Ht({side:Qe,transparent:!0,opacity:0});l.load(v,m=>{m.colorSpace=Et,m.anisotropy=4,f.map=m,f.needsUpdate=!0});const h=new M(e,f);i.add(h);const p=g%2?1:-1;return{mesh:h,material:f,side:p,lift:Math.sin(g*2.4)*.75,tilt:Math.sin(g*1.7)*.2}});let u=a(),w=2;return{resize:v=>{w=Z(v*1.45,.75,2.5)},frame:({delta:v,time:g,pointer:f,still:h})=>{u=h?a():J(u,a(),1-Math.exp(-v*6));const p=J(-3,(d.length-1)*r+3.5,u);d.forEach(({mesh:m,material:S,side:b,lift:k,tilt:x},z)=>{const L=p-z*r,T=h?0:Math.sin(g*.5+z)*.06;m.position.set(b*(w+Math.max(0,L)*.12),k+T,L),m.rotation.set(x*.4,-b*.42,x*(.5+L*.06)),S.opacity=S.map?1-E(L,4.6,6):0,m.visible=L>-12&&S.opacity>0}),s.position.x=f.x*.35,s.position.y=-f.y*.2,s.rotation.z=f.x*-.015},dispose:()=>{e.dispose(),d.forEach(({material:v})=>{v.map?.dispose(),v.dispose()})}}})}const Ze=["clippers","scissors","razor","dryer"],le=260;function ro(n,t,a){return Se(n,o=>{const{scene:i,camera:s,renderer:r}=o,e=ct(i,r);wt(o);const c=lt(),l=ut(c);l.group.position.x=.05;const d=dt(c);d.group.scale.setScalar(1.35);const u=pt(c);u.group.position.y=.1;const w=$t(c);w.position.y=.25;const v=[d.group,l.group,u.group,w],g=[[.15,-.5,.28],[.3,-.35,-.95],[.15,-.35,-.45],[.15,.45,.08]],f=v.map((A,q)=>{const C=new G,K=new G;return K.rotation.set(g[q][0],g[q][1],g[q][2]),K.add(A),C.add(K),i.add(C),C}),h=[99,99,99,99],p=[0,0,0,0],m=new Float32Array(le*3).fill(99),S=new Float32Array(le*3),b=new Float32Array(le).fill(9),k=new pe;k.setAttribute("position",new O(m,3));const x=new Kt({color:"#dcebe8",size:.045,transparent:!0,opacity:.85}),z=new fe(k,x);z.frustumCulled=!1,i.add(z);const L=k.getAttribute("position");let T=0;const H=(A,q,C,K,F,V)=>{const B=A.scale.x;for(let I=0;I<K;I++)L.setXYZ(T,A.position.x+q*B,A.position.y+C*B,A.position.z+.3*B),S.set([-3.2*(.5+Math.random())*B,(Math.random()-.5)*V*B,(Math.random()-.3)*V*B],T*3),b[T]=0,T=(T+1)%le};return t(A=>{h[Ze.indexOf(A)]=0}),{resize:A=>{const q=Math.tan(He.degToRad(s.fov/2))*s.position.z,C=A>1;f.forEach((K,F)=>{C?K.position.set(q*A*(-.75+F*.5),.3,0):K.position.set(q*A*(F%2?.5:-.5),q*(F<2?.58:-.42),0),K.scale.setScalar(C?Math.min(1,q*A*.29):Math.min(.55,q*A*.35))})},frame:({delta:A,time:q,pointer:C,still:K})=>{const F=a();f.forEach((R,U)=>{h[U]+=A,p[U]=J(p[U],F===Ze[U]?1:0,1-Math.exp(-A*8));const te=v[U];te.position.z=p[U]*.5,R.rotation.y=C.x*.3+p[U]*.35+(K?0:Math.sin(q*.5+U*1.6)*.12),R.rotation.x=C.y*.15});const V=h[0]<1.2&&!K;d.blade.position.x=V?Math.sin(q*95)*.014:0,d.group.rotation.z=V?Math.sin(q*80)*.008:0,l.open(h[1]<.75?Math.abs(Math.cos(h[1]/.25*Math.PI)):.75);const B=h[2]<.9?Math.sin(h[2]/.9*Math.PI):0;u.edge.rotation.z=B*2.5;const I=h[3]<1.4&&!K;w.rotation.z=I?Math.sin(q*70)*.012:0,I&&H(f[3],-1,.25,3,3.2,.5);for(let R=0;R<le;R++){if(b[R]+=A,b[R]>1.1){L.setXYZ(R,0,99,0);continue}const U=Math.exp(-b[R]*2.4);L.setXYZ(R,L.getX(R)+S[R*3]*U*A,L.getY(R)+(S[R*3+1]*U-b[R]*.3)*A,L.getZ(R)+S[R*3+2]*U*A)}L.needsUpdate=!0},dispose:()=>{i.traverse(A=>A instanceof fe&&A.geometry.dispose()),x.dispose(),f.forEach(mt),e()}}})}export{Ze as TOOLS,ao as mountFlight,so as mountLook,no as mountStory,ro as mountTools};
