(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,222197,e=>{"use strict";var t=e.i(408560),a=e.i(190072),o=e.i(223490);let n=function(){function e(e){let t=e>>>0;return function(){t|=0;let e=Math.imul((t=t+0x6d2b79f5|0)^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000}}let t=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],a=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],o=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],n=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function r(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}let i=(e,t,a)=>e+(t-e)*a,l=(e,t,a)=>Math.min(a,Math.max(t,e)),s=[0,1,0];return{generate:function(h,u){let c=Object.assign({origin:[0,0,0],rootDir:null,trunkLen:1,trunkRadius:.045,segLen:.07,wobble:.22,maxDepth:3,childrenByDepth:[5,3,2],radialByDepth:[10,8,6,5],childAngle:[.55,1.05],twigLift:.05,tipLift:.09,leafDensity:1,barkDark:[.34,.27,.215],barkLight:[.47,.395,.3]},u||{}),d=e(h),f={positions:[],normals:[],colors:[],flex:[],uvs:[],indices:[],min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0],vert(e,t,a,o,n){this.positions.push(e[0],e[1],e[2]),this.normals.push(t[0],t[1],t[2]),this.colors.push(a[0],a[1],a[2]),this.flex.push(o||0),this.uvs.push(n?n[0]:.5,n?n[1]:0);for(let t=0;t<3;t++)e[t]<this.min[t]&&(this.min[t]=e[t]),e[t]>this.max[t]&&(this.max[t]=e[t]);return this.positions.length/3-1},tri(e,t,a){this.indices.push(e,t,a)}},m=[],p=c.rootDir?r(c.rootDir):r([.92,.3,(d()-.5)*.3]);!function h(u,c,d,f,m,p,v,g,w,y,x){let b=l(Math.round(p/y.segLen),4,16),M=p/b,k=[f.slice()],S=[],D=r(m),z=f.slice(),C=o(D,s);1e-4>Math.hypot(C[0],C[1],C[2])&&(C=[1,0,0]),C=a(r(C),.5>u()?1:-1);let A=(.02+.05*u())*(0===g?1.5:1);for(let e=0;e<b;e++){let o=(e+1)/b,n=y.wobble*(.75+.45*g),l=[(u()-.5)*n,(u()-.5)*n,(u()-.5)*n];l=t(l,[0,g>=2?y.twigLift:0===g?i(-.04,y.tipLift,o):.01,0]),D=r(t(t(D,l),a(C,A))),z=t(z,a(D,M)),k.push(z.slice()),S.push(D.slice())}S.push(S[S.length-1].slice()),S.unshift(S[0].slice());let I=o(S[0],.9>Math.abs(S[0][1])?s:[1,0,0]);I=r(I);let F=[];for(let e=0;e<=b;e++){let i=S[e];I=r(t(I,a(i,-n(i,I))));let l=r(o(i,I));F.push({t:i,n:I.slice(),b:l})}let L=g>=y.maxDepth-1,B=L?Math.max(.18*v,.0014):.38*v,T=[];for(let e=0;e<=b;e++)T.push(i(v,B,Math.pow(e/b,.72)));let E=l(g/y.maxDepth,0,1),N=u(),R=N<.35?[.015,.05,-.02]:N<.7?[.055,.005,-.012]:[-.025,-.015,.012],P=[i(y.barkDark[0],y.barkLight[0],E)+R[0],i(y.barkDark[1],y.barkLight[1],E)+R[1],i(y.barkDark[2],y.barkLight[2],E)+R[2]];x&&(P=[.6,.58,.55]);let W=Math.max(4,y.radialByDepth[Math.min(g,y.radialByDepth.length-1)]),G=[],V=u()*Math.PI*2,q=.05+.06*u(),O=Math.min(4+Math.floor(4*u()),Math.floor(W/2)),U=u()*Math.PI*2,_=(u()-.5)*2,j=.5+.8*u(),H=L?.05:0===g?.17:.15,Z=.05+.09*u(),K=u()*Math.PI,X=Math.floor(u()*b*2.5);for(let e=0;e<=b;e++){G.push(c.positions.length/3);let o=F[e],n=e/b,r=w+n*p,l=r/.3,s=1+q*Math.sin(1.9*e+V)+.13*Math.pow(Math.max(0,Math.sin(.83*e+1.7*V)),10),h=e===X;h&&(s*=.8);let d=2*Math.PI*T[e]*s,f=0,m=0;for(let p=0;p<=W;p++){let v=p===W,w=p/W*Math.PI*2,y=t(a(o.n,Math.cos(w)),a(o.b,Math.sin(w))),x=Math.pow(.5+.5*Math.cos(w*O+_*r*6+U+j*Math.sin(9*r+V)),2.2),b=T[e]*s*(1+Z*Math.cos(2*w+K))*(1+H*(.55-x))*(1+(u()-.5)*.1),M=(u()-.5)*.05;0===p&&(f=b,m=M),v&&(b=f,M=m);let S=t(k[e],a(y,b)),D=(b/(T[e]*s)-1)*1.9,z=g>0?1-.3*Math.exp(-(.8*e)):1,C=M+.12*D+(h?-.09:0),A=[(P[0]+C)*z,(P[1]+C)*z,(P[2]+.8*C)*z];if(L){let e=.4*n;A=[i(A[0],.42,e),i(A[1],.48,e),i(A[2],.29,e)]}c.vert(S,y,A,r,[p/W*(d/.3),l])}}for(let e=0;e<b;e++)for(let t=0;t<W;t++){let a=G[e]+t,o=G[e]+t+1,n=G[e+1]+t,r=G[e+1]+t+1;c.tri(a,n,o),c.tri(o,n,r)}{let e=F[b],o=t(k[b],a(e.t,.7*T[b])),n=c.vert(o,e.t,P,w+p);for(let e=0;e<W;e++)c.tri(G[b]+e,n,G[b]+e+1)}if(0===g){let e=F[0],o=a(e.t,-1),n=c.vert(k[0],o,[.62,.52,.38],0),r=c.positions.length/3;for(let n=0;n<W;n++){let r=n/W*Math.PI*2,i=t(a(e.n,Math.cos(r)),a(e.b,Math.sin(r)));c.vert(t(k[0],a(i,T[0])),o,[.58,.48,.35],0)}for(let e=0;e<W;e++){let t=(e+1)%W;c.tri(r+e,r+t,n)}}let Y=e=>i(v,B,Math.pow(e,.72)),$=e=>F[l(Math.round(e*b),0,b)],Q=e=>{let o=e*b,n=l(Math.floor(o),0,b-1),r=o-n;return t(a(k[n],1-r),a(k[n+1],r))};d.perches||(d.perches=[]);{let e=Math.max(1,Math.round(p/.06));for(let t=0;t<e;t++){let a=.15+.7*(1===e?.5:t/(e-1)),o=$(a);d.perches.push({c:Q(a),r:Y(a),along:o.t,d:g,t:a,flex:w+a*p})}}if(!x&&g<=1){let e=+(.32>u());for(let o=0;o<e;o++){let e=.15+.7*u(),o=u()*Math.PI*2,n=$(e),i=t(a(n.n,Math.cos(o)),a(n.b,Math.sin(o))),l=.9+.5*u(),s=r(t(t(a(n.t,Math.cos(l)),a(i,Math.sin(l))),[0,-.15*u(),0]));h(u,c,d,Q(e),s,.035+.05*u(),Math.max(.42*Y(e),.0015),y.maxDepth,w+e*p,y,!0)}}if(!x&&g<y.maxDepth){let e=Math.max(0,Math.round(y.childrenByDepth[Math.min(g,y.childrenByDepth.length-1)]+(u()-.5)*1.5)),o=u()*Math.PI*2;for(let n=0;n<e;n++){let s=l(.14+.78*((n+.8*u())/Math.max(1,e)),.12,.92);o+=2.39996323+(u()-.5)*.9;let f=$(s),m=t(a(f.n,Math.cos(o)),a(f.b,Math.sin(o))),v=i(y.childAngle[0],y.childAngle[1],u()),x=r(t(a(f.t,Math.cos(v)),a(m,Math.sin(v)))),b=p*i(.4,.62,u())*(1.25-.55*s),M=Math.max(Math.min(.72*Y(s),Y(s)*(.5+.25*u())),.0022),k=t(Q(s),a(m,.6*Y(s)));b>2.2*y.segLen&&h(u,c,d,k,x,b,M,g+1,w+s*p,y)}if(g<=y.maxDepth-2){let e=1+Math.round(1.5*u());for(let n=0;n<e;n++){let e=l(.1+.85*u(),.1,.95);o+=4.079937491+(u()-.5);let n=$(e),s=t(a(n.n,Math.cos(o)),a(n.b,Math.sin(o))),f=i(.7,1.15,u()),m=r(t(a(n.t,Math.cos(f)),a(s,Math.sin(f)))),v=p*i(.1,.2,u());v>1.6*y.segLen&&h(u,c,d,t(Q(e),a(s,.6*Y(e))),m,v,Math.max(.3*Y(e),.0016),y.maxDepth-1,w+e*p,y)}}}if(!x&&g>=1){let o=e(Math.floor(0xffffffff*u())),n=g>=(null!=y.leafOuterDepth?y.leafOuterDepth:y.maxDepth-1),r=n?y.leafDensity:.26*y.leafDensity,s=n?.12:.5,h=Math.round(p/.05*r),c=o()*Math.PI*2;for(let e=0;e<h;e++){let n=l(s+(1-s)*Math.pow(e/Math.max(1,h-1),.78),0,1);c+=2.39996323+(o()-.5)*.5;let r=.35>o()?3:.75>o()?2:1;for(let e=0;e<r;e++){let s=l(n+(e-(r-1)/2)*.055,.05,1),h=$(s),u=c+e*(2.4+.6*o()),f=t(a(h.n,Math.cos(u)),a(h.b,Math.sin(u)));d.push({p:t(t(Q(s),a(f,.8*Y(s))),a(h.t,(o()-.5)*.02)),out:f,along:h.t,c:Q(s),r:Y(s),d:g,t:s,size:i(.75,1.15,o())*(1.05-.25*s),flex:w+s*p,roll:(o()-.5)*2,droop:o()})}}let f=F[b];d.push({p:t(k[b],a(f.t,T[b])),out:f.n,along:f.t,c:k[b],r:T[b],d:g,t:1,size:i(.85,1.1,o()),flex:w+p,roll:(o()-.5)*2,droop:o()})}}(d,f,m,c.origin.slice(),p,c.trunkLen,c.trunkRadius,0,0,c);let v=1e-6;for(let e of f.flex)e>v&&(v=e);for(let e of m)e.flex>v&&(v=e.flex);let g=new Float32Array(f.flex.length);for(let e=0;e<f.flex.length;e++)g[e]=Math.pow(f.flex[e]/v,1.4);for(let e of m)e.flex=Math.pow(e.flex/v,1.4);for(let e of m.perches||[])e.flex=Math.min(1,Math.pow(e.flex/v,1.4));let w=f.positions.length/3,y=w>65535?Uint32Array:Uint16Array,x=[(f.min[0]+f.max[0])/2,(f.min[1]+f.max[1])/2,(f.min[2]+f.max[2])/2],b=.5*Math.hypot(f.max[0]-f.min[0],f.max[1]-f.min[1],f.max[2]-f.min[2]);return{positions:new Float32Array(f.positions),normals:new Float32Array(f.normals),colors:new Float32Array(f.colors),flex:g,uvs:new Float32Array(f.uvs),indices:new y(f.indices),anchors:m,perches:m.perches||[],bounds:{center:x,radius:b},stats:{vertices:w,triangles:f.indices.length/3,leaves:m.length,seed:h}}}}}(),r=[0x326eb8d5,0x794e9d91],i=[0xc2ed8dc,0x371915ac,0x641e7af9,0x52d2dd4a];e.s(["createFableHero",0,function(e,l={}){let s,h,u,c,d,f,m,p,v=e=>(l.assets||"")+e,g=[],w=(e,t,a,o)=>{e.addEventListener(t,a,o),g.push([e,t,a,o])},y=Object.assign({host:"fx-hero",canvas:"fx-hero-canvas",drawn:"drawn",overBird:"over-bird",looks:"fx-hero-looks",look:"fx-hero-look",on:"on",night:"fx-hero--night",dusk:"fx-hero--dusk",morning:"fx-hero--morning",unsupported:"fx-hero--unsupported"},l.classes);e.classList.add(y.host);let x=document.createElement("canvas");x.className=y.canvas,x.setAttribute("aria-hidden","true"),e.prepend(x);let b=matchMedia("(prefers-reduced-motion: reduce)").matches;try{(s=new t.f({canvas:x,antialias:!1,alpha:!1,powerPreference:"high-performance"})).getContext().getExtension("EXT_color_buffer_float"),s.getContext().getExtension("OES_texture_float_linear")}catch(t){return x.remove(),e.classList.add(y.unsupported),l.onUnsupported&&l.onUnsupported(t),null}s.toneMapping=a.rK,s.outputColorSpace=a.Rg;let M=new a.P6,k=new a.zm(21,1,.1,700);k.position.set(0,0,0);let S=new a.cE(0,.55,-3),D=e=>new a.Es(e),z=new a.cE(.45,.6,.42).normalize(),C=D("#6180c3"),A=D("#6483c6"),I=D("#fff3dc"),F=D("#ffe9c4"),L=`
  uniform float uLag;
  uniform vec4 uLand;   // a landing: the perch (xyz) and the time it took the weight (w) - the wood there dips and springs back
  uniform vec3 uLandK;  // that perch's spring: amplitude (m), angular frequency, decay - a twig slow and deep, a bough short and firm
  float landSpring(vec3 wp, float flex, float t) {
    float lt = t - uLand.w;
    if (lt <= 0.0 || lt > 3.0) return 0.0;
    float prox = 1.0 - smoothstep(0.0, 0.9, distance(wp, uLand.xyz)); // the wood near the perch, fading out along the branch
    return -sin(lt * uLandK.y) * exp(-lt * uLandK.z) * uLandK.x * (0.3 + 0.7 * flex) * prox;  // an immediate dip, then fading bounces
  }
  // wood, not rubber: a branch bends as ONE piece (the phase changes slowly
  // across the canopy, so neighbouring points move together instead of
  // rippling along the twig), the wood near the trunk barely moves (the
  // amplitude rises steeply toward the tips), and the quick tremble lives
  // in the outermost twigs only
  vec3 windSway(vec3 wp, float flex, float t, float wind) {
    float ph = wp.x * 0.7 + wp.z * 0.5 + wp.y * 0.3 - flex * 0.6 * uLag;
    float s1 = sin(t * 1.05 + ph);
    float s2 = sin(t * 2.30 + ph * 1.6 + 1.3);
    float s3 = sin(t * 4.70 + ph * 2.9 + 4.1) * flex * flex;
    float amp = wind * flex * flex * (0.35 + 0.65 * flex);
    vec3 dir = vec3(0.72, 0.18, 0.55);
    return dir * (s1 * 0.58 + s2 * 0.24 + s3 * 0.07) * amp * 0.085
         + vec3(0.0, 1.0, 0.0) * ((s2 * 0.45 + s3 * 0.15) * amp * 0.028 + landSpring(wp, flex, t));
  }
`,B={value:0},T={value:0},E={value:0},N={value:0},R=new a.Es("#e89a88"),P=new a.Es("#9aa6bc"),W=.42*!b,G={value:W},V={value:1},q={value:new a.$h(0,0,0,-100)},O={value:new a.cE(.02,15,3.4)},U=new a.cE,_=new a.cE,j=new a.cE,H=new a.as;function Z(e,t,a=1.4){let o=e.flex,n=Math.max(.8,Math.min(1.2,a/1.4));q.value.set(e.p[0],e.p[1],e.p[2],t),O.value.set((.006+.01*o)*n,2*Math.PI*(5-1.2*o),6+2*(1-o))}let K=`
  uniform vec3 uZenith, uHorizon, uSunDir, uSunGlow, uDuskMid, uDuskFar, uMoonDir;
  uniform float uNight, uDusk, uSkyVar;
  vec3 skyColor(vec3 dir) {
    float h = smoothstep(-0.06, 0.6, dir.y);
    vec3 col = mix(uHorizon, uZenith, pow(h, 0.85));
    // sunset: the colour lives NEAR THE SUN. Overhead stays a dusky blue; a
    // thin salmon band hugs the horizon; gold builds toward the sun's azimuth
    // and the horizon away from it is hazy blue-grey
    vec3 sunH = normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + vec3(1e-5));
    vec3 dirH = normalize(vec3(dir.x, 0.0, dir.z) + vec3(1e-5));
    float az = smoothstep(-0.4, 1.0, dot(dirH, sunH));              // 1 = toward the sun
    vec3 hor = mix(uDuskFar, uHorizon, az);
    vec3 band = mix(mix(uDuskFar, uDuskMid, 0.35), uDuskMid, az);
    vec3 dc = mix(hor, band, smoothstep(-0.01, 0.07, dir.y));
    dc = mix(dc, uZenith, smoothstep(0.02, 0.17 + 0.10 * az, dir.y));   // the blue takes over low: the warmth is a band, not a wall
    col = mix(col, dc, uDusk);
    float sd = max(dot(dir, uSunDir), 0.0);
    // by day this is the sun's glow; at night uSunDir has swung to the moon
    // and the same term becomes a soft halo around it; at dusk it swells
    col += uSunGlow * pow(sd, 14.0) * (mix(0.22, 0.06, uNight) + 0.28 * uDusk);
    col += uSunGlow * pow(sd, 4.0) * 0.14 * uDusk;                     // golden haze low over the horizon
    // (no visible sun disc: the moon is the scene's only celestial body -
    //  the sunset lives in its glow and horizon colour alone)
    // real skies are never mathematically flat - and the moon's shadow side
    // must carry the same variation, or it shows as a ghost disc
    col *= 1.0 + uSkyVar * (0.011 * sin(dir.x * 4.1 + dir.y * 6.3) * sin(dir.y * 3.7 - dir.x * 2.3)
                          + 0.006 * sin(dir.x * 11.0) * sin(dir.y * 9.0));
    return col;
  }
`,X=[48,74,-268],Y=new a.cE(...X),$=new a.kE(new a.Gu(600,48,24),new a.Zg({side:a.tw,uniforms:{uZenith:{value:C},uHorizon:{value:A},uSunDir:{value:z},uSunGlow:{value:F},uSkyVar:{value:1},uMoonDir:{value:Y.clone().normalize()},uNight:T,uDusk:E,uTime:B,uDuskMid:{value:R},uDuskFar:{value:P}},vertexShader:`
      varying vec3 vDir;
      void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform float uTime;
      ${K}
      float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      void main() {
        vec3 dir = normalize(vDir);
        vec3 col = skyColor(dir);
        float g = pow(max(dot(dir, uSunDir), 0.0), 14.0);
        if (uNight > 0.001) {
          // star field on an azimuth / elevation grid (~0.5 deg cells): one
          // candidate star per cell, most faint, a few bright, all twinkling
          vec2 ae = vec2(atan(dir.x, -dir.z), asin(clamp(dir.y, -1.0, 1.0))) * 114.6;
          vec2 c = floor(ae);
          vec2 f = fract(ae) - 0.5;
          float hs = hash(vec3(c, 1.0));
          vec2 o = vec2(hash(vec3(c, 7.3)), hash(vec3(c, 13.9))) - 0.5;
          float mag = fract(hs * 41.7);                  // 0 faint .. 1 bright
          // pin-points, not discs: a tight core the size of a pixel or two,
          // the brightest few carrying a faint soft skirt
          float rad = 0.028 + 0.035 * mag * mag;
          float dd = length(f - o * 0.7);
          float core = smoothstep(rad, rad * 0.25, dd);
          float skirt = smoothstep(rad * 4.0, 0.0, dd) * 0.08 * mag * mag;
          // a bright moon washes out all but the brightest stars: very sparse
          float star = (core + skirt) * step(0.955, hs);
          // real stars scintillate, they do not blink: a slow, slight shimmer
          float tw = 0.93 + 0.07 * sin(uTime * (0.8 + 1.2 * hs) + hs * 80.0);
          float bright = (0.16 + 0.9 * mag * mag) * tw;
          col += mix(vec3(0.78, 0.85, 1.0), vec3(1.0, 0.95, 0.85), fract(hs * 9.1))
               * star * bright * uNight * smoothstep(-0.02, 0.2, dir.y) * (1.0 - g * 0.85);
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `}));M.add($);let Q=new a.cE(-.86,.34,.18).normalize(),J=new a.kE(new a.Gu(10.2,48,32),new a.Zg({transparent:!0,depthWrite:!0,uniforms:{uMoonLight:{value:Q},uZenith:{value:C},uHorizon:{value:A},uSunDir:{value:z},uSunGlow:{value:F},uMoonGain:{value:1},uSkyVar:{value:1},uMoonDir:{value:Y.clone().normalize()},uNight:T,uDusk:E,uDuskMid:{value:R},uDuskFar:{value:P}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vNv; varying vec3 vRay;
      void main() {
        vN = normalize(position);
        vNv = normalMatrix * normal;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vRay = wp.xyz - cameraPosition;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vNv; varying vec3 vRay;
      uniform vec3 uMoonLight;
      uniform float uMoonGain;
      ${K}
      float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float vnoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash(i), n100 = hash(i + vec3(1,0,0));
        float n010 = hash(i + vec3(0,1,0)), n110 = hash(i + vec3(1,1,0));
        float n001 = hash(i + vec3(0,0,1)), n101 = hash(i + vec3(1,0,1));
        float n011 = hash(i + vec3(0,1,1)), n111 = hash(i + vec3(1,1,1));
        return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
                   mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
      }
      float fbm(vec3 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * vnoise(p); p *= 2.13; a *= 0.5; }
        return v;
      }
      void main() {
        vec3 n = normalize(vN);
        // the sky's own gradient along this exact view ray
        vec3 skyCol = skyColor(normalize(vRay));

        float edge = dot(normalize(vV), normalize(vNv));
        // broad, gentle terminator: illumination rolls off across the disc
        float litRaw = dot(n, uMoonLight);
        float lit = smoothstep(-0.22, 0.58, litRaw);
        lit = lit * lit * (3.0 - 2.0 * lit); // eased, curved terminator that wraps the sphere
        // night: one continuous fade across the whole disc - a single
        // un-eased smoothstep so the change is never concentrated anywhere
        // and there is NO locatable division line
        float litW = smoothstep(-0.45, 0.70, litRaw);
        // BY DAY the moon reads as two gradients laid over the disc (from the
        // reference frame): a LINEAR one, the moon fully there at top-left and
        // gone into the sky at bottom-right - times a RADIAL one anchored on the
        // right part of the disc, sky-coloured at the anchor and growing outward
        // from it, so the whole left limb is where the moon is strongest
        vec2 q = n.xy;                                                  // the disc as seen: x right, y up
        float g1 = smoothstep(-0.50, 0.62, dot(q, normalize(vec2(-1.0, 1.0))));   // progressive, but fully sky before the right limb: no circle shows
        float g2 = smoothstep(0.20, 1.25, length(q - vec2(0.62, -0.05)));
        lit = g1 * g2;                       // the same two gradients in every look, night included
        // surface: large maria patches + craters, strongest under grazing light
        float m = fbm(n * 3.1 + 7.0);
        float m2 = fbm(n * 1.6 + 2.0);
        float mare = 0.30 * smoothstep(0.44, 0.66, m)
                   + 0.16 * smoothstep(0.48, 0.72, m2);
        float term = smoothstep(-0.15, 0.15, litRaw) * smoothstep(0.75, 0.35, litRaw);
        float craters = (0.07 + 0.10 * term) * smoothstep(0.50, 0.85, fbm(n * 17.0 + 3.0))
                      + 0.06 * fbm(n * 9.0);
        // a further level: broad highland patches a step lighter than the rest
        // (the lunar highlands ARE brighter than the plains) - the existing
        // tones stay, these areas simply come up
        float highland = 0.11 * smoothstep(0.52, 0.72, fbm(n * 2.3 + 13.0))
                       + 0.05 * smoothstep(0.58, 0.80, fbm(n * 5.1 + 27.0));
        float detail = 1.0 - mare - craters + highland;
        // night: maria read as large, soft, clearly darker basins, plus a few
        // bright ray craters - the texture a camera actually resolves
        float mareN = 0.30 * smoothstep(0.40, 0.62, m) + 0.13 * smoothstep(0.46, 0.70, m2);
        float rays = 0.06 * smoothstep(0.78, 0.94, fbm(n * 23.0 + 11.0));
        float grain = 0.06 * (fbm(n * 41.0 + 5.0) - 0.5); // fine regolith mottle
        float detailN = clamp(1.0 - mareN - craters * 0.9 + rays + grain, 0.0, 1.2);
        detailN *= 1.0 - 0.05 * term; // barely-there: a band here would redraw the division
        detail = mix(detail, detailN, uNight);
        // per-channel gains: the daytime moon is far LESS blue than the sky
        // pale by day: barely lighter than the sky, bluish, low contrast (a daytime
        // moon is a sunlit rock seen THROUGH the whole bright atmosphere)
        vec3 daySurf = skyCol * uMoonGain * vec3(2.9, 1.9, 1.24);
        // at night the moon IS the light: bright bone-white, independent of the sky
        // exposed like a real night frame: cream-grey highlands (~#c9c4b4 after
        // the grade), maria a clear step darker - never a white disc
        vec3 nightSurf = vec3(0.30, 0.29, 0.26) * uMoonGain; // a night moon is bright, not blinding
        vec3 moonSurf = mix(daySurf, nightSurf, uNight) * detail;
        // radial: bright at the rim, translucent toward the centre (day only)
        float rim = pow(1.0 - abs(edge), 1.6);
        moonSurf = mix(moonSurf, moonSurf * vec3(1.13, 1.12, 1.09), rim); // the limb a tad lighter
        moonSurf = mix(moonSurf, mix(moonSurf, skyCol, 0.30), (1.0 - rim) * (1.0 - uNight));
        // the shaded side is not painted at all: the disc's opacity IS the lit
        // term, so whatever sky is behind it - blue, pale morning, sunset,
        // night with its stars - shows through untouched
        float limb = smoothstep(0.0, mix(0.34, 0.24, uNight), abs(edge)); // the limb dissolves; a shade crisper at night
        float alpha = smoothstep(0.02, mix(0.16, 0.12, uNight), abs(edge)) * lit * (limb * 0.97 + 0.03);
        gl_FragColor = vec4(moonSurf, alpha);
      }
    `}));J.position.copy(Y),M.add(J);let ee={value:0},et={value:0},ea=new a.kE(new a.Gu(200,48,24),new a.Zg({side:a.tw,transparent:!0,depthWrite:!1,uniforms:{uClouds:ee,uCover:{value:.7},uCloudT:et,uNight:T,uDusk:E,uMorn:N,uDeckFine:{value:1},uCoverBoost:{value:0},uWarmK:{value:1},uShelterReach:{value:.2},uShelterA:{value:new a.$h(0,0,0,0)},uShelterB:{value:new a.$h(0,0,0,0)},uShelterC:{value:new a.$h(0,0,0,0)},uShelterShift:{value:new a.wq(0,0)},uRes:{value:new a.wq(1,1)},uSunDir:{value:z},uSunGlow:{value:F},uMoonDir:{value:Y.clone().normalize()}},vertexShader:`
      varying vec3 vDir;
      void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform float uClouds, uCover, uCloudT, uNight, uDusk, uMorn, uDeckFine, uCoverBoost, uWarmK, uShelterReach;
      uniform vec3 uSunDir, uSunGlow, uMoonDir;
      float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x),
                   mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        mat2 R = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 5; i++) { v += a * vn(p); p = R * p * 2.07 + vec2(1.7, 9.2); a *= 0.5; }
        return v;
      }
      float fbm3(vec2 p) {
        float v = 0.0, a = 0.5;
        mat2 R = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 3; i++) { v += a * vn(p); p = R * p * 2.07 + vec2(1.7, 9.2); a *= 0.5; }
        return v;
      }
      // the cloud density field: broad masses, finer detail riding the other
      // way, a billow term that splits masses into rounded puffs, and a fine
      // grain for texture
      // (the lens is long - 21 degrees - so the frame sees a tiny patch of the
      //  deck; the structure has to be FINE in deck units to show several lobes
      //  across the frame, as the footage does)
      float cloudField(vec2 p, vec2 drift, float seed) {
        float base = fbm(p * 3.2 + drift + seed); // masses a third smaller: at 2.2 a wide frame showed one or two huge ones
        float fine = 0.16 * (fbm(p * 5.5 - drift * 1.4 + 4.0 + seed) - 0.5);
        float billow = 1.0 - abs(2.0 * fbm3(p * 11.0 + drift * 0.6 + 9.0 + seed) - 1.0);
        float grain = 0.06 * (fbm3(p * 26.0 + drift * 0.3 + 23.0 + seed) - 0.5);
        return base + fine + 0.14 * (billow - 0.5) + grain;
      }
      // one deck of cumulus: density, lobe-level light and shade, lit top edges.
      // sc scales the puffs (bigger = nearer), seed decorrelates the layers
      // feather (0..1) widens each puff's soft rim - 1 where the words' shelter has the deck parting
      vec4 deck(vec3 dir, vec2 p0, vec2 drift, float sc, float seed, float th0, float nearMoon, float feather) {
        p0 *= sc * uDeckFine; // phones magnify a strip of the frame: a finer deck keeps the lobes and layering the desktop shows
        // weather mask: clouds come in families with clear sky between them
        float wx = fbm3(p0 * 0.9 + drift * 0.5 + 31.0 + seed);
        // domain warp: the deck is advected, so cells bend and curl
        vec2 warp = (vec2(fbm3(p0 * 1.4 + drift + 3.0 + seed), fbm3(p0 * 1.4 + drift + 17.0 + seed)) - 0.5) * 0.25;
        vec2 p = p0 + warp;
        // (a gentle swing only: the Cover the viewer chose has to HOLD as the deck
        //  drifts - a strong weather mask made whole families build up over minutes)
        float th = th0 + (0.5 - wx) * 0.08 + nearMoon * 0.16;
        // base shapes, finer detail riding the other way, and a BILLOW term:
        // ridged noise that splits each mass into individual rounded puffs
        float field = cloudField(p, drift, seed);
        float dens = smoothstep(th, th + 0.14, field);
        // the soft rim, wider where the shelter has the deck parting: the puffs at the clearing's border feather off
        // into wisps instead of ending at a line
        float fringe = smoothstep(th - 0.08 - 0.14 * feather, th, field) * (1.0 - dens);
        float thick = smoothstep(th, th + 0.40, field);
        // LIGHT AND SHADE, the way a cumulus reads: a puff is bright on the
        // side that faces the sun and dark where a neighbouring puff stands
        // between it and the light. Two scales - the mass and the lobe - each
        // judged by how the density changes toward the sun
        vec2 Ld = normalize(uSunDir.xz + vec2(1e-4, 0.0));
        float towardBig = cloudField(p + Ld * 0.045, drift, seed) - field;     // mass scale
        float lobeHere = fbm3(p * 11.0 + drift * 0.6 + 9.0 + seed);
        float towardLobe = fbm3((p + Ld * 0.012) * 11.0 + drift * 0.6 + 9.0 + seed) - lobeHere; // puff scale
        float bigShade = smoothstep(0.08, -0.08, towardBig);                    // density falling toward the sun = lit face
        float lobeShade = smoothstep(0.10, -0.10, towardLobe);
        float lam = 0.10 + 0.90 * (0.45 * bigShade + 0.55 * lobeShade); // lit faces, mid flanks, dark hollows
        // the bellies: the mass ABOVE a point (toward the zenith) shades it
        float above = cloudField(p * 0.96, drift, seed);
        float belly = exp(-max(above - th, 0.0) * 7.0);
        float light = lam * belly;
        // the sunlit top edge of every mass: dense here, sky just above
        float topEdge = smoothstep(0.0, 0.10, th - above) * dens;
        // PRE-grade values, solved through the ACES curve so the clouds land
        // where the footage's do: peach crowns ~ (232,190,170), pink-grey
        // mid ~ (205,165,165), grey-lilac undersides ~ (170,160,175)
        // a GAMUT of crowns from mass to mass: each cloud family (the weather mask's scale) draws its own hue,
        // from a deep orange to a clear yellow - one colour per mass, blended only across a family's edge
        float hue = smoothstep(0.36, 0.64, fbm3(p0 * 0.55 + drift * 0.3 + 57.0 + seed));
        vec3 litD = mix(vec3(1.66, 0.80, 0.24), vec3(1.50, 1.06, 0.44), hue) * (1.0 - uMorn) + vec3(1.62, 0.86, 0.30) * uMorn;
        litD = mix(vec3(dot(litD, vec3(0.333))), litD, uWarmK); // phones: the crowns pushed further into their hue (their strip reads pale otherwise)
        vec3 midD = mix(vec3(0.98, 0.52, 0.26), vec3(0.92, 0.66, 0.34), hue), shdD = vec3(0.30, 0.27, 0.30); // mid close to the crown: one continuous gradient, not pools of pink
        vec3 litK = vec3(1.04, 0.62, 0.46), midK = vec3(0.52, 0.33, 0.40), shdK = vec3(0.22, 0.18, 0.34); // sunset: pink / dusty rose / violet
        litD = mix(litD, litK, uDusk); midD = mix(midD, midK, uDusk); shdD = mix(shdD, shdK, uDusk);
        vec3 litN = vec3(0.080, 0.088, 0.120), midN = vec3(0.028, 0.032, 0.047), shdN = vec3(0.006, 0.007, 0.012); // moonlit: silver-grey crowns well above the sky, mid a shade above it, the hollows below it
        // morning: paler, cooler, less warm on the crowns - the sun is low and soft
        // morning: the same peach, a touch softer against the pale sky
        litD = mix(litD, vec3(1.30, 0.62, 0.24), uMorn); midD = mix(midD, vec3(0.78, 0.44, 0.27), uMorn); shdD = mix(shdD, vec3(0.30, 0.27, 0.28), uMorn);
        // how hard the light/shade reads: moderate at noon, softer in every
        // other look so the clouds sit IN those skies instead of on them
        float contrast = 0.84 - 0.36 * uDusk - 0.16 * uNight - 0.08 * uMorn; // the crowns must REACH the lit colour: at 0.72 they stalled a quarter short of it, grey (at night the deck keeps most of its relief: a flat deck vanished into the sky)
        float lk = mix(0.5, clamp(light, 0.0, 1.0), contrast);
        vec3 dayCol = lk < 0.5 ? mix(shdD, midD, lk * 2.0) : mix(midD, litD, lk * 2.0 - 1.0);
        vec3 nightCol = lk < 0.5 ? mix(shdN, midN, lk * 2.0) : mix(midN, litN, lk * 2.0 - 1.0);
        vec3 col = mix(dayCol, nightCol, uNight);
        col += mix(litD, litN, uNight) * topEdge * 0.18;
        col *= mix(1.0, 0.90, thick); // deep cores carry a greyer underside
        col *= mix(vec3(1.0), vec3(1.02, 1.0, 0.86), lk * (1.0 - uNight)); // the sunlit crowns shed the sky's blue: warm where the light is
        // forward scatter: the sun (or moon) burns through the thin parts
        float gm = pow(max(dot(dir, uSunDir), 0.0), mix(24.0, 48.0, uNight));
        col += uSunGlow * gm * mix(0.55, 0.50, uNight) * (1.0 - thick * 0.8) * (1.0 - 0.7 * uDusk); // the moon silvers the thin cloud round it
        return vec4(col, dens + fringe * 0.5);
      }
      uniform vec4 uShelterA, uShelterB, uShelterC; uniform vec2 uRes, uShelterShift;
      // signed distance from a point to one of the words' boxes, rounded to a lozenge (negative inside). Both are in
      // frame HEIGHTS (s scales the box's fractions), so the clearing runs as far left and right of the words as above
      // and below them (in the frame's own fractions a wide frame's fade was half again as wide sideways)
      float boxDist(vec2 p, vec4 r, vec2 s) {
        if (r.z <= r.x) return 1e3;
        vec2 c = 0.5 * (r.xy + r.zw) * s, h = 0.5 * (r.zw - r.xy) * s;
        float rad = min(min(h.x, h.y), 0.12);
        vec2 d = abs(p - c) - (h - rad);
        return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - rad;
      }
      // the soft union of two distances: where two boxes meet, the join is a curve, not a notch
      float smin(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }
      // the distance (heights) to the union of the three boxes. The point is WARPED before it is judged, so the edge
      // wanders and drifts with the clouds (a straight-sided hole read as a shelf cut through the deck); a soft union
      // only ever grows the clearing, so it is safe for the words' margin
      float shelterDist(vec2 p, vec2 warp, vec2 s) {
        p += warp;
        return smin(smin(boxDist(p, uShelterA, s), boxDist(p, uShelterB, s), 0.08), boxDist(p, uShelterC, s), 0.08);
      }
      void main() {
        vec3 dir = normalize(vDir);
        if (uClouds <= 0.001 || dir.y < -0.05) discard;
        // project the dome onto a flat cloud deck overhead: perspective
        // flattens the field toward the horizon, as a real sky does
        vec2 p0 = dir.xz / (max(dir.y, 0.0) + 0.5) * 0.85;
        vec2 drift = uCloudT * vec2(0.005, 0.002);
        float nearMoon = pow(max(dot(dir, uMoonDir), 0.0), 80.0);
        float th0 = mix(0.80, 0.46, clamp(uCover + uCoverBoost, 0.0, 1.0)); // from a wisp or two up to a well-clouded sky (phones: a boost, their strip sees the deck's sparse low band)
        // text shelter: where the page's words sit there are FEWER clouds - the
        // deck's threshold rises there, so the masses shrink and part; whatever
        // remains keeps its full colour (a fade washed the crowns grey)
        // the clearing is judged in the sky's own frame, not the screen's: the camera sways and follows the pointer by a
        // few pixels, and a hole fixed to the words while the deck slid under it read as clouds morphing with the mouse.
        // The words' boxes carry padding enough that the words stay clear through the shift
        vec2 sc = gl_FragCoord.xy / uRes; sc.y = 1.0 - sc.y; sc -= uShelterShift;
        // The shelter is the words and a bounded margin, judged with a small warp so nothing wanders in over the type,
        // and a LONG ramp out from there - long enough that the field's own relief, not the ramp, draws the edge: the
        // masses on the ramp shrink and part where they are thin and hold where they are thick, and the puffs at the
        // border feather off (deck's fringe). The ramp is uneven at puff scale, so it bites deeper here and a mass
        // holds its ground there. (One short ramp that raised the threshold by a whole unit killed the deck within
        // its first few percent: the edge was a uniform soft line tracing the boxes' lozenge - a hole cut in the sky.)
        vec2 s = vec2(uRes.x / uRes.y, 1.0); // frame fractions -> frame heights
        float shelter = 0.0;
        if (shelterDist(sc * s, vec2(0.0), s) < uShelterReach + 0.06) { // within the warp's reach of the ramp's end; beyond it the shelter is nothing, and its noise is not paid for
          vec2 warp = (vec2(fbm3(p0 * 1.6 + drift + 5.0), fbm3(p0 * 1.6 + drift + 19.0)) - 0.5) * 0.08
                    + (vec2(fbm3(p0 * 4.5 + drift * 1.2 + 83.0), fbm3(p0 * 4.5 + drift * 1.2 + 97.0)) - 0.5) * 0.04; // +-6% of a height, at most: the fade starts that far out
          float d = shelterDist(sc * s, warp, s);
          shelter = 1.0 - smoothstep(0.06, uShelterReach, d);
          float margin = 1.0 - smoothstep(0.06, 0.14, d); // 1 over the words and their margin
          shelter = mix(shelter * (0.6 + 0.8 * fbm3(p0 * 7.0 + drift * 0.8 + 77.0)), shelter, margin); // even over the words' margin, uneven beyond it
          th0 += 0.6 * shelter;
          // and over the words a FLOOR the field can never reach (its terms sum to ~1.15 at most, all of them at their
          // peaks at once): the ramp's +0.6 alone left the threshold there near that ceiling at a phone's cover, so a
          // core drifting under the title could in principle have shown. Safe by construction again, whatever the cover
          th0 = max(th0, 1.3 * margin);
        }
        float feather = smoothstep(0.0, 0.45, shelter);
        // TWO decks for depth: a far one of smaller puffs, drifting slower and
        // a shade paler with distance, and the near one of big masses over it
        vec4 far = deck(dir, p0, drift * 0.6, 2.1, 41.0, th0 + 0.06, nearMoon, feather);
        far.rgb = mix(far.rgb, mix(vec3(0.82, 0.62, 0.48), vec3(0.030, 0.034, 0.050), uNight), 0.22);
        vec4 near = deck(dir, p0, drift, 1.0, 0.0, th0, nearMoon, feather);
        float alpha = near.a + far.a * 0.7 * (1.0 - near.a);
        vec3 col = (near.rgb * near.a + far.rgb * far.a * 0.7 * (1.0 - near.a)) / max(alpha, 1e-4);
        alpha *= uClouds;
        float gm = pow(max(dot(dir, uSunDir), 0.0), mix(24.0, 90.0, uNight));
        // high cirrus: a faint, streaky veil far above the decks
        vec2 pc = dir.xz / (max(dir.y, 0.0) + 0.5) * 0.55;
        vec2 q = vec2(pc.x * 0.8 + pc.y * 0.6, -pc.x * 0.6 + pc.y * 0.8);
        q = vec2(q.x * 0.5, q.y * 1.3) + drift * 0.35;
        float cir = fbm(q + 7.0) * 0.5 + fbm(q * 3.1 + 2.0) * 0.5;
        float cirMask = smoothstep(0.42, 0.64, fbm3(pc * 0.45 + drift * 0.2 + 11.0)); // patchy, not everywhere
        float cirA = smoothstep(0.58, 0.82, cir) * 0.16 * cirMask * smoothstep(0.0, 0.5, uCover) * uClouds
                   * (1.0 - nearMoon * 0.6) * (1.0 - shelter);
        vec3 cirCol = mix(mix(vec3(0.98, 0.99, 1.02), vec3(1.1, 0.9, 0.82), uDusk), vec3(0.030, 0.034, 0.050), uNight);
        cirCol += uSunGlow * gm * mix(0.35, 0.25, uNight) * (1.0 - 0.6 * uDusk);
        float aAll = 1.0 - (1.0 - alpha) * (1.0 - cirA);
        col = (col * alpha + cirCol * cirA * (1.0 - alpha)) / max(aAll, 1e-4);
        // the deck thins toward the horizon. By day the fade is gentle and long (matched to the footage); at night the
        // clouds hold nearly to the horizon - the frame's bottom sits there, and that band read as empty sky
        alpha = aAll * mix(smoothstep(-0.03, 0.10, dir.y), smoothstep(-0.05, 0.02, dir.y), uNight);
        gl_FragColor = vec4(col, alpha);
      }
    `})),eo=new a.P6;eo.add($),eo.add(J);let en=new a.P6;en.add(ea);let er=new a.ya(I,2.4);er.position.copy(z).multiplyScalar(10),M.add(er);let ei=new a.VF(D("#bcd6f7"),D("#5d7050"),1);M.add(ei);let el=Y.clone().normalize(),es={zenith:C.clone(),horizon:A.clone(),glow:F.clone(),sunDir:z.clone(),sunCol:I.clone(),sunInt:2.4,hemiSky:D("#bcd6f7"),hemiGround:D("#6e6252"),hemiInt:1.1,leafSun:I.clone().multiplyScalar(1.7),leafSky:D("#b8c9dc").multiplyScalar(.64),leafGround:D("#6b7355").multiplyScalar(.6)},eh={zenith:D("#030818"),horizon:D("#0a1631"),glow:D("#9fb0d4"),sunDir:el.clone(),sunCol:D("#9fb3d8"),sunInt:.1,hemiSky:D("#182a4a"),hemiGround:D("#070b14"),hemiInt:.08,leafSun:D("#b4c6e6").multiplyScalar(.45),leafSky:D("#3a5a8c").multiplyScalar(.16),leafGround:D("#1a2436").multiplyScalar(.12)},eu={zenith:D("#4a6cab"),horizon:D("#e59558"),glow:D("#ffb871"),sunDir:new a.cE(.66,.05,-.75).normalize(),sunCol:D("#f3c9a4"),sunInt:1.35,hemiSky:D("#c3adb0"),hemiGround:D("#5a4a44"),hemiInt:.75,leafSun:D("#ffc188").multiplyScalar(1.7),leafSky:D("#b9a9b4").multiplyScalar(.55),leafGround:D("#5a4a44").multiplyScalar(.5)},ec={zenith:D("#5f7aa4"),horizon:D("#a29aa6"),glow:D("#e8bcae"),sunDir:new a.cE(.8,.22,.3).normalize(),sunCol:D("#ffd8b8"),sunInt:2.2,hemiSky:D("#d8dcea"),hemiGround:D("#a08c84"),hemiInt:1.7,leafSun:D("#ffe4b4").multiplyScalar(1.6),leafSky:D("#d0dcea").multiplyScalar(.7),leafGround:D("#7c8462").multiplyScalar(.62),duskK:0,nightK:0},ed={d:0,n:0,t:0},ef={d:0,n:0,t:0},em=(e,t,a,o,n,r,i,l)=>{let s=1-r-i-l;return e.setRGB(t.r*s+a.r*r+o.r*i+n.r*l,t.g*s+a.g*r+o.g*i+n.g*l,t.b*s+a.b*r+o.b*i+n.b*l)},ep=(e,t,a,o,n,r,i)=>e*(1-n-r-i)+t*n+a*r+o*i;function ev(t,a,o){E.value=t+o*ec.duskK,T.value=a+o*ec.nightK,N.value=o,em(C,es.zenith,eu.zenith,eh.zenith,ec.zenith,t,a,o),em(A,es.horizon,eu.horizon,eh.horizon,ec.horizon,t,a,o),em(F,es.glow,eu.glow,eh.glow,ec.glow,t,a,o),z.set(0,0,0).addScaledVector(es.sunDir,1-t-a-o).addScaledVector(eu.sunDir,t).addScaledVector(eh.sunDir,a).addScaledVector(ec.sunDir,o).normalize(),er.position.copy(z).multiplyScalar(10),em(er.color,es.sunCol,eu.sunCol,eh.sunCol,ec.sunCol,t,a,o),er.intensity=ep(es.sunInt,eu.sunInt,eh.sunInt,ec.sunInt,t,a,o),em(ei.color,es.hemiSky,eu.hemiSky,eh.hemiSky,ec.hemiSky,t,a,o),em(ei.groundColor,es.hemiGround,eu.hemiGround,eh.hemiGround,ec.hemiGround,t,a,o),ei.intensity=ep(es.hemiInt,eu.hemiInt,eh.hemiInt,ec.hemiInt,t,a,o),em(eE.uniforms.uSunCol.value,es.leafSun,eu.leafSun,eh.leafSun,ec.leafSun,t,a,o),em(eE.uniforms.uSkyCol.value,es.leafSky,eu.leafSky,eh.leafSky,ec.leafSky,t,a,o),em(eE.uniforms.uGroundCol.value,es.leafGround,eu.leafGround,eh.leafGround,ec.leafGround,t,a,o),e.classList.toggle(y.night,a>.5),e.classList.toggle(y.dusk,t>.5),e.classList.toggle(y.morning,o>.5),eg(t,a,o)}function eg(e,t,a){for(let o of e0)o.emissiveIntensity=.12*(1-.88*t)+.05*e+.02*a,o.color.setRGB(1-.4*t+.06*e+.03*a,1-.34*t-.06*e,1-.16*t-.2*e-.05*a)}let ew=[{origin:[-1.35,-1.6,-2.55],rootDir:[.62,1,.08],trunkLen:2,trunkRadius:.017,portraitDrop:.35},{origin:[1.4,-1.78,-2.8],rootDir:[-.5,1,-.02],trunkLen:2.1,trunkRadius:.019,portraitDrop:.35},{origin:[.35,-1.9,-3.15],rootDir:[.22,1,.25],trunkLen:1.7,trunkRadius:.015,portraitDrop:.35},{origin:[1.75,-.15,-2.3],rootDir:[-1,.3,.08],trunkLen:1.9,trunkRadius:.034,leafDensity:.5,childrenByDepth:[4,3,2],portraitDrop:.5}],ey={segLen:.06,wobble:.36,maxDepth:3,childrenByDepth:[6,4,2],radialByDepth:[16,12,9,7],childAngle:[.55,1],leafDensity:.95,twigLift:.05,tipLift:.1,barkDark:[1.18,1.06,1.04],barkLight:[1.66,1.54,1.5]},ex=0,eb=new Map;function eM(e,t,a,o,r){let i=Object.assign({},ey,e);eV.portrait&&e.portraitDrop&&(i.origin=[e.origin[0],e.origin[1]-e.portraitDrop,e.origin[2]]),i.leafDensity=i.leafDensity*r;let l=Math.pow(o,.55);return i.childrenByDepth=i.childrenByDepth.map((e,t)=>Math.max(+(0===t),e*l)),i.maxDepth=4,i.leafOuterDepth=2,i.childrenByDepth=i.childrenByDepth.concat([(o-1)*1.5-.3]),n.generate(a+101*t,i)}function ek(e){let t=Math.tan(10.5*Math.PI/180);for(let a of e)for(let e of a.perches||[]){if(e.r<.0045||e.t>.85||Math.abs(e.along[1])>.7)continue;let a=-e.c[2];if(a<1.85||a>4.2)continue;let o=e.c[0]/(1.78*t*a),n=(e.c[1]-.183*a)/(t*a),r=eV.portrait?-.95:-.58,i=eV.portrait?-.35:.45;if(o>-.3&&o<.9&&n>r&&n<i)return!0}return!1}function eS(e){let t=null,a=1e9,o=3,n=Math.tan(10.5*Math.PI/180),r=e=>{if(!e.c)return{p:e.p.slice(),flex:e.flex};let t=e.along,a=t[1],o=-t[0]*a,n=1-t[1]*a,r=-t[2]*a,i=Math.hypot(o,n,r)||1;o/=i,n/=i,r/=i;let l=.92*e.r-.0025;return{p:[e.c[0]+o*l,e.c[1]+n*l,e.c[2]+r*l],flex:e.flex,along:t.slice(),r:e.r}},i=o=>{let i=0===o,l=o>=2,s=i?.0045:1===o?.0035:2===o?.0025:.0015;for(let o=0;o<e.length;o++){let h=.15*(o!==e.length-1);for(let u of e[o].perches||e[o].anchors){if(null!=u.r&&u.r<s||null!=u.t&&u.t>.85)continue;let e=u.along?Math.abs(u.along[1]):0;if(e>(i?.5:l?.8:.7))continue;let o=u.p||u.c,c=-o[2],d=null!=u.r&&u.r>=.0045,f=d?1.85:2.4;if(i&&(c<f||c>3.8)||!i&&!l&&(c<Math.min(f,2.2)||c>4.2)||l&&(c<1.7||c>4.6))continue;let m=o[0]/(1.78*n*c),p=((o[1]-.183*c)/(n*c)-eV.cy)*(eV.portrait?eV.zoom:1),v=i?.28:.08,g=eV.max-eV.min;if(!(m>eV.min+v*g/2&&m<eV.max-v*g/2))continue;if(eV.portrait){if(i&&(p<-.82||p>-.45)||!i&&!l&&(p<-.9||p>-.35)||l&&(p<-.94||p>-.3))continue}else if(i&&(p<-.55||p>.62))continue;if(!i&&Math.abs(p)>.88)continue;let w=null!=u.r?Math.max(0,.011-u.r)/.006:0,y=(eV.min+eV.max)/2,x=(eV.max-eV.min)/2,b=((m-(y+(eV.portrait?.1:.42)*x))/x)**2+(p-(eV.portrait?-.62:-.05))**2+h+.3*w*w+.5*e*e+.25*(c-(d?2.5:3))**2;b<a&&(a=b,t=r(u))}}};if(i(0),t&&(o=0),!t&&(i(1),t&&(o=1)),!t&&(i(2),t&&(o=2)),!t&&(i(3),t&&(o=3)),!t)for(let o of e.flatMap(e=>e.perches||e.anchors)){let e=o.p||o.c;if(1.8>-e[2])continue;let n=null!=o.r?Math.max(0,.007-o.r)/.004:0,i=o.along?Math.abs(o.along[1]):0,l=e[0]*e[0]+(e[1]-.3)**2+(e[2]+2.6)**2+2*n*n+3*i*i+4*(null!=o.t&&o.t>.85);l<a&&(a=l,t=r(o))}if(!t){let a=e.flatMap(e=>e.perches||e.anchors);t=a.length?r(a[0]):{p:[.4,.3,-2.6],flex:.5}}return{perch:t,pass:o,score:a}}let eD=new a.H5,ez=2,eC=()=>{ez--},eA=performance.now()+2500,eI=eD.load(v("bark_diff.webp"),eC,void 0,eC);eI.colorSpace=a.nj,eI.wrapS=eI.wrapT=a.FP,eI.anisotropy=2;let eF=eD.load(v("bark_nor.webp"),eC,void 0,eC);eF.wrapS=eF.wrapT=a.FP,eF.anisotropy=1;let eL=new a.aV({vertexColors:!0,roughness:.82,metalness:0,map:eI,normalMap:eF,normalScale:new a.wq(.55,.55)});eL.onBeforeCompile=e=>{e.uniforms.uTime=B,e.uniforms.uWind=G,e.uniforms.uLag=V,e.uniforms.uLand=q,e.uniforms.uLandK=O,e.vertexShader="attribute float aFlex;\nuniform float uTime;\nuniform float uWind;\n"+L+e.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ntransformed += windSway(position, aFlex, uTime, uWind);")};let eB=((h=document.createElement("canvas")).width=h.height=256,(u=h.getContext("2d")).clearRect(0,0,256,256),c=["h","h","y","d"],[[0,0],[128,0],[0,128],[128,128]].forEach(([e,t],a)=>(function(e,t,a,o){let n=t+64+(Math.random()-.5)*8,r=a+16,i=a+128-26,l=i-r,s=.42+.08*Math.random(),h=e=>128*s*Math.pow(Math.sin(Math.PI*Math.pow(Math.max(e,.01),.45)*.9),1.1)*(1-.85*Math.pow(e,2.5)),u=8+Math.floor(4*Math.random()),c=.11+.05*Math.random(),d=(Math.random()-.5)*.16,f=()=>Array.from({length:24},()=>.55+.9*Math.random()),m=f(),p=f(),v=Math.random(),g=Math.random(),w=(e,t,a)=>{let o=e*u+t,n=(Math.floor(o)%24+24)%24,r=Math.min(1,5*e)*Math.min(1,(1-e)*6+.1);return 1+c*Math.pow(1-Math.abs(2*(o-Math.floor(o))-1),.65)*a[n]*r},y=[];for(let e=0;e<=96;e++){let t=e/96,a=d*Math.sin(Math.PI*t)*23.04;y.push([n+a+h(1-t)*w(t,v,m),r+t*l])}for(let e=96;e>=0;e--){let t=e/96,a=d*Math.sin(Math.PI*t)*23.04;y.push([n+a-h(1-t)*w(t,g,p),r+t*l])}for(let[t,a]of(e.beginPath(),e.moveTo(y[0][0],y[0][1]),y))e.lineTo(t,a);e.closePath();let x=e.createLinearGradient(0,i,0,r),b=.92+.16*Math.random(),M=e=>Math.round(e*b).toString(16).padStart(2,"0");"y"===o?(x.addColorStop(0,"#a89a4e"),x.addColorStop(.55,"#8f8145"),x.addColorStop(1,"#7a6f3c")):(x.addColorStop(0,"#"+M(139)+M(143)+M(92)),x.addColorStop(.55,"#"+M(112)+M(120)+M(74)),x.addColorStop(1,"#"+M(91)+M(101)+M(64))),e.fillStyle=x,e.fill(),e.save(),e.clip();for(let a=0;a<40;a++){let a=t+128*Math.random(),o=r+Math.random()*l,n=5+18*Math.random();e.fillStyle=.5>Math.random()?"rgba(70,102,44,0.10)":"rgba(178,204,110,0.10)",e.beginPath(),e.arc(a,o,n,0,7),e.fill()}let k=(t,a,o,n,r)=>{e.strokeStyle="rgba(58,84,36,0.55)",e.lineWidth=r+.8,e.beginPath(),e.moveTo(t,a),e.quadraticCurveTo((t+o)/2+(o-t)*.12,(a+n)/2,o,n),e.stroke(),e.strokeStyle="rgba(196,216,140,0.8)",e.lineWidth=r,e.beginPath(),e.moveTo(t,a),e.quadraticCurveTo((t+o)/2+(o-t)*.12,(a+n)/2,o,n),e.stroke()};k(n,i+8,n,r+4,1.6);for(let e=0;e<6;e++){let t=.12+.15*e,a=i-t*l,o=.94*h(t);k(n,a,n+o,a-.13*l,1),k(n,a,n-o,a-.13*l,1)}if(e.restore(),"d"===o)for(let t=0;t<3;t++){let a=.22+.6*Math.random(),o=2===t,i=.5>Math.random()?1:-1,s=o?n+(Math.random()-.5)*h(.5):n+i*h(1-a)*.85,u=r+a*l,c=o?3+4*Math.random():6+9*Math.random();e.fillStyle="rgba(122,84,44,0.6)",e.beginPath(),e.arc(s,u,c+2.5,0,7),e.fill(),e.globalCompositeOperation="destination-out",e.beginPath(),e.arc(s,u,c,0,7),e.fill(),e.globalCompositeOperation="source-over"}e.strokeStyle="#7d7a4a",e.lineWidth=7,e.lineCap="round",e.beginPath(),e.moveTo(n,i+2),e.lineTo(n,a+128-3),e.stroke(),e.strokeStyle="#96905c",e.lineWidth=3,e.beginPath(),e.moveTo(n,i+2),e.lineTo(n,a+128-3),e.stroke()})(u,e,t,c[a])),(d=new a.Nk(h)).colorSpace=a.nj,d.anisotropy=1,d.generateMipmaps=!0,d),eT=((f=document.createElement("canvas")).width=f.height=128,(m=f.getContext("2d")).clearRect(0,0,128,128),[[0,0],[64,0],[0,64],[64,64]].forEach(([e,t],a)=>{let o=64*(.36+a%2*.06),n=64*(.78+.08*(a>>1)),r=e+32,i=t+58.88,l=m.createLinearGradient(0,i,0,i-n);l.addColorStop(0,a%2?"#6b4d36":"#7a5a40"),l.addColorStop(.55,"#8a7448"),l.addColorStop(1,a>>1?"#b5b060":"#a8ad5a"),m.fillStyle=l,m.beginPath(),m.moveTo(r,i),m.bezierCurveTo(r-.62*o,i-.25*n,r-.5*o,i-.85*n,r,i-n),m.bezierCurveTo(r+.5*o,i-.85*n,r+.62*o,i-.25*n,r,i),m.closePath(),m.fill(),m.strokeStyle="rgba(60,40,25,0.55)",m.lineWidth=1.2,m.stroke(),m.fillStyle="rgba(255,240,190,0.22)",m.beginPath(),m.ellipse(r-.16*o,i-.55*n,.14*o,.3*n,0,0,2*Math.PI),m.fill()}),(p=new a.Nk(f)).colorSpace=a.nj,p.anisotropy=1,p.generateMipmaps=!0,p),eE=new a.Zg({side:a.Vs,uniforms:{map:{value:eB},uTime:B,uWind:G,uLag:V,uLand:q,uLandK:O,uInertia:{value:1},uNight:T,uDusk:E,uSunDir:{value:z},uSunCol:{value:I.clone().multiplyScalar(1.7)},uSkyCol:{value:D("#b8c9dc").multiplyScalar(.64)},uGroundCol:{value:D("#6b7355").multiplyScalar(.6)}},vertexShader:`
    attribute mat4 instanceMatrix;
    attribute vec3 aTint;
    attribute vec3 aWindI;      // phase, flex, flutter scale
    attribute vec2 aUvCell;     // which of the 4 atlas leaves this instance wears
    varying vec2 vUv; varying vec3 vTint; varying vec3 vN; varying vec3 vW;
    uniform float uTime, uWind, uInertia;
    ${L}
    void main() {
      vUv = uv * 0.5 + aUvCell; vTint = aTint;
      vec3 pos = position;
      vec3 nrm = normal;
      // flutter: hinge at the petiole (y = 0) — but EPISODIC, not constant.
      // Real aspen leaves mostly rest; individual leaves burst into trembling
      // as gust fronts travel through the canopy.
      vec3 org0 = instanceMatrix[3].xyz;
      float front = 0.70 + 0.30 * sin(uTime * 0.6 - (org0.x + org0.z) * 0.9 + aWindI.x * 0.4);
      float episode = sin(uTime * (0.45 + fract(aWindI.x * 0.618) * 0.5) + aWindI.x * 7.0);
      // activity SWELLS in across most of the cycle - no sudden wake-up tingle
      float burst = smoothstep(0.12, 0.95, episode * 0.5 + 0.5);
      float fl = uWind * (0.35 + 0.65 * aWindI.y) * aWindI.z
               * (0.30 + 0.70 * burst) * front;
      float ang = (sin(uTime * 3.1 + aWindI.x) * 0.45
                 + sin(uTime * 6.7 + aWindI.x * 1.7) * 0.25) * fl;
      // Inertia toggle: gust kick, overshoot, ringing settle - like a spring
      float tauI = fract((uTime * (0.45 + fract(aWindI.x * 0.618) * 0.5) + aWindI.x * 7.0) * 0.159155);
      float ringI = exp(-tauI * 3.2) * sin(tauI * 44.0 + aWindI.x);
      float angI = ringI * uWind * (0.35 + 0.65 * aWindI.y) * aWindI.z * front * 0.5;
      ang = mix(ang, angI, uInertia);
      // and a leaf is NEVER perfectly still: gentle ever-present breathing
      ang += sin(uTime * 1.6 + aWindI.x * 3.3) * 0.06 * uWind * (0.5 + 0.5 * aWindI.y);
      float ca = cos(ang), sa = sin(ang);
      pos = vec3(pos.x, ca * pos.y - sa * pos.z, sa * pos.y + ca * pos.z);
      nrm = vec3(nrm.x, ca * nrm.y - sa * nrm.z, sa * nrm.y + ca * nrm.z);
      vec4 wp = instanceMatrix * vec4(pos, 1.0);
      vec3 nw = normalize(mat3(instanceMatrix) * nrm);
      wp.xyz += windSway(instanceMatrix[3].xyz, aWindI.y, uTime, uWind);
      vW = wp.xyz; vN = nw;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,fragmentShader:`
    uniform sampler2D map;
    uniform vec3 uSunDir, uSunCol, uSkyCol, uGroundCol;
    uniform float uNight, uDusk;
    varying vec2 vUv; varying vec3 vTint; varying vec3 vN; varying vec3 vW;
    void main() {
      vec4 tex = texture2D(map, vUv);
      if (tex.a < 0.5) discard;
      vec3 albedo = tex.rgb * vTint;
      vec3 N = normalize(vN);
      if (!gl_FrontFacing) {
        N = -N;
        // aspen-pale underside (kept subtle so shade stays shaded)
        albedo = albedo * vec3(1.18, 1.15, 1.06) + 0.03;
      }
      float ndl = dot(N, uSunDir);
      float diff = max(ndl, 0.0);
      float hemi = 0.5 + 0.5 * N.y;
      vec3 amb = mix(uGroundCol, uSkyCol, hemi);
      float trans = max(-ndl, 0.0);
      vec3 V = normalize(cameraPosition - vW);
      float spec = pow(max(dot(reflect(-uSunDir, N), V), 0.0), 24.0);
      vec3 col = albedo * (amb + uSunCol * diff)
               + albedo * uSunCol * trans * mix(vec3(1.0, 0.98, 0.55), vec3(0.75, 0.85, 1.0), uNight) * (mix(0.7, 0.35, uNight) + 0.35 * uDusk)
               + uSunCol * spec * mix(0.06, 0.14, uNight); // moonlight glints harder
      // sun-washed blades: strongly lit surfaces go LIGHTER and PALER,
      // like the cream highlights in the footage
      float energy = diff + trans * 0.7;
      float wash = smoothstep(0.55, 1.35, energy);
      float lumaW = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(lumaW) * 1.28 + 0.055, wash * 0.5 * (1.0 - uNight * 0.9));
      // pull toward the footage's muted khaki-olive
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, mix(0.80, 0.55, uNight)); // moonlight drains colour
      col = mix(col, col * vec3(0.8, 0.9, 1.15), uNight * 0.6); // and what is left is blue
      gl_FragColor = vec4(col, 1.0);
    }
  `}),eN=null,eR=null,eP=null,eW=null,eG=null,eV={min:-1,max:1,portrait:!1,cx:.62,zoom:1,cy:0},eq=new a.nd,eO=new a.cE,eU=new a.cE,e_=new a.cE,ej=new a.cE,eH=new a.as;function eZ(e){eN&&(M.remove(eN),eN.geometry.dispose()),eR&&(M.remove(eR),eR.geometry.dispose()),eP&&(M.remove(eP),eP.geometry.dispose(),eP=null);let t=function(e){let t=function(e){let t=ew.map((t,a)=>eM(t,a,e,1,2.2));if(!ek(t)){let a=Math.tan(10.5*Math.PI/180);for(let o=0;o<6;o++){let n=((e+7919*o)*0x9e3779b1>>>0)/0x100000000,r=((e+99+104729*o)*0x9e3779b1>>>0)/0x100000000,i=2.3+.5*r,l=1.78*a*i,s=[(.15+.3*n)*l,.183*i+(eV.portrait?-.65+(r-.5)*.2:(r-.5)*.3)*a*i,-i],h=[1.3*l,s[1]+.1+.25*n,-i-.35+.5*r],u=[s[0]-h[0],s[1]-h[1],s[2]-h[2]],c=Math.hypot(u[0],u[1],u[2]),d=eM({origin:h,rootDir:u.map(e=>e/c),trunkLen:1.7*c,trunkRadius:.012,wobble:.22,leafDensity:.7,childrenByDepth:[3,2,1]},ew.length+3+o,e,1,2.2);if(ek([d])||5===o){t.splice(ew.length-1,0,d);break}}}return t}(e),a=(eb.has(e)||eb.set(e,-1),eb.get(e));a<0&&(a=t.reduce((e,t)=>e+t.anchors.length,0),eb.set(e,a)),ex=a;let o=0,n=0;for(let e of t)o+=e.positions.length/3,n+=e.indices.length;let r=new Float32Array(3*o),i=new Float32Array(3*o),l=new Float32Array(3*o),s=new Float32Array(o),h=new Float32Array(2*o),u=new(o>65535?Uint32Array:Uint16Array)(n),c=0,d=0,f=[];for(let e of t){r.set(e.positions,3*c),i.set(e.normals,3*c),l.set(e.colors,3*c),s.set(e.flex,c),h.set(e.uvs,2*c);for(let t=0;t<e.indices.length;t++)u[d+t]=e.indices[t]+c;c+=e.positions.length/3,d+=e.indices.length,f.push(...e.anchors)}let{perch:m}=eS(t);return{pos:r,nor:i,col:l,flx:s,uv:h,ind:u,anchors:f,perch:m,parts:t}}(e);eG=eV.portrait?function(e){let t=null,a=.62,o=1;e:for(let n of[1,1.15]){for(let r of[.62,.7,.78,.54,.46,.86]){eV.zoom=n,eV.cx=r,a9();let i=eS(e);if((!t||i.pass<t.pass||i.pass===t.pass&&i.score<t.score)&&(t=i,a=r,o=n),0===i.pass)break e}if(t.pass<=1)break}return eV.zoom=o,eV.cx=a,a9(),t.perch}(t.parts):t.perch,tP();let o=new a.ld;o.setAttribute("position",new a.f5(t.pos,3)),o.setAttribute("normal",new a.f5(t.nor,3)),o.setAttribute("color",new a.f5(t.col,3)),o.setAttribute("aFlex",new a.f5(t.flx,1)),o.setAttribute("uv",new a.f5(t.uv,2)),o.setIndex(new a.f5(t.ind,1)),(eN=new a.kE(o,eL)).frustumCulled=!1,M.add(eN);let n=t.anchors.slice();{let t=e>>>0||1,a=()=>(t=1664525*t+0x3c6ef35f>>>0)/0x100000000;for(let e=n.length-1;e>0;e--){let t=Math.floor(a()*(e+1)),o=n[e];n[e]=n[t],n[t]=o}}let r=n.slice(0,Math.min(n.length,Math.round(0*ex/2.2))),i=t.anchors;t.anchors=r;let l=t.anchors.length,s=new a.Kx,h=function(){let e=new a.CQ(1,1,1,2);e.translate(0,.5,0);let t=e.attributes.position;for(let e=0;e<t.count;e++){let a=t.getX(e),o=t.getY(e);t.setZ(e,-.16*o*o+.09*Math.abs(a))}e.translate(0,.16,0);let o=e.attributes.uv;for(let e=0;e<o.count;e++)o.setY(e,.105+.895*o.getY(e));e.computeVertexNormals();let n=e.attributes.position.array,r=e.attributes.normal.array,i=e.attributes.uv.array,l=e.index.array,s=n.length/3,h=new a.ld,u=new Float32Array(n.length+12);u.set(n),u.set([-.02,0,0,.02,0,0,-.014,.16,0,.014,.16,0],n.length);let c=new Float32Array(r.length+12);c.set(r),c.set([0,0,1,0,0,1,0,0,1,0,0,1],r.length);let d=new Float32Array(i.length+8);d.set(i),d.set([.485,.01,.515,.01,.485,.095,.515,.095],i.length);let f=new Uint16Array(l.length+6);return f.set(l),f.set([s,s+1,s+2,s+1,s+3,s+2],l.length),h.setAttribute("position",new a.f5(u,3)),h.setAttribute("normal",new a.f5(c,3)),h.setAttribute("uv",new a.f5(d,2)),h.setIndex(new a.f5(f,1)),h}();s.index=h.index,s.attributes.position=h.attributes.position,s.attributes.normal=h.attributes.normal,s.attributes.uv=h.attributes.uv;let u=new Float32Array(16*l),c=new Float32Array(3*l),d=new Float32Array(3*l),f=new Float32Array(2*l),m=[[0,0],[.5,0],[0,.5],[.5,.5]],p=new Float32Array(3*l),v=new Float32Array(3*l),g=new Float32Array(l);for(let e=0;e<l;e++){let a=t.anchors[e];eU.set(a.out[0],a.out[1],a.out[2]).addScaledVector(ej.set(a.along[0],a.along[1],a.along[2]),.55),eU.y+=.05-.6*a.droop,eU.normalize(),eO.crossVectors(eU,ej.set(0,1,0)),1e-6>eO.lengthSq()&&eO.set(1,0,0),eO.normalize(),e_.crossVectors(eO,eU).normalize(),eH.setFromAxisAngle(eU,.8*a.roll),e_.applyQuaternion(eH),p.set([eU.x,eU.y,eU.z],3*e),v.set([e_.x,e_.y,e_.z],3*e),g[e]=a.size}let w=new Float32Array(3*l);for(let e=0;e<l;e++){let a=t.anchors[e];w.set([a.p[0],a.p[1],a.p[2]],3*e)}{let e=new Map,t=(e,t,a)=>e+","+t+","+a,a=new Float32Array(3*l);for(let o=0;o<l;o++){let n=.094*g[o]*.55;a[3*o]=w[3*o]+p[3*o]*n,a[3*o+1]=w[3*o+1]+p[3*o+1]*n,a[3*o+2]=w[3*o+2]+p[3*o+2]*n;let r=t(Math.round(a[3*o]/.1034),Math.round(a[3*o+1]/.1034),Math.round(a[3*o+2]/.1034));e.has(r)||e.set(r,[]),e.get(r).push(o)}for(let o=0;o<3;o++){let n=2===o;for(let o=0;o<l;o++){let r=Math.round(a[3*o]/.1034),i=Math.round(a[3*o+1]/.1034),l=Math.round(a[3*o+2]/.1034);for(let s=-1;s<=1;s++)for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let c=e.get(t(r+s,i+h,l+u));if(c)for(let e of c){if(e<=o)continue;let t=a[3*e]-a[3*o],r=a[3*e+1]-a[3*o+1],i=a[3*e+2]-a[3*o+2],l=Math.hypot(t,r,i),s=.1034*(g[o]+g[e])*.5;if(l>=s)continue;let h=.25+.65*(1-l/s),u=v[3*o]*v[3*e]+v[3*o+1]*v[3*e+1]+v[3*o+2]*v[3*e+2]<0?-1:1,c=0,d=0,f=0;for(let t=0;t<3;t++){let a=v[3*o+t],n=v[3*e+t];v[3*o+t]=a+n*u*h,v[3*e+t]=n+a*u*h}let m=Math.hypot(v[3*o],v[3*o+1],v[3*o+2])||1;if(c=v[3*o]/m,d=v[3*o+1]/m,f=v[3*o+2]/m,n&&l<.55*s){let a=t*c+r*d+i*f>=0?1:-1,n=Math.min(.007,(.55*s-l)*.5);for(let t=0;t<3;t++){let r=[c,d,f][t]*a*n;w[3*e+t]+=r,w[3*o+t]-=r}if(l<.3*s){let t=g[o]<g[e]?o:e;g[t]=Math.max(.5,.82*g[t])}}}}}}}for(let e=0;e<l;e++){let a,o=t.anchors[e];eU.set(p[3*e],p[3*e+1],p[3*e+2]),e_.set(v[3*e],v[3*e+1],v[3*e+2]).normalize(),eO.crossVectors(eU,e_).normalize(),e_.crossVectors(eO,eU).normalize();let n=.094*g[e],r=n*(.85+.3*Math.random()),i=n*(.7+.9*Math.random());eq.makeBasis(eO.multiplyScalar(r),eU.multiplyScalar(n),e_.multiplyScalar(i)),eq.setPosition(w[3*e],w[3*e+1],w[3*e+2]),u.set(eq.elements,16*e);let l=Math.random();a=l<.1?[1.14,1.05,.7]:l<.48?[.36,.41,.28]:l<.68?[.62,.68,.5]:[1,1,1];let s=(.85+.35*Math.random())*(.62+.42*o.flex)*1;c.set([a[0]*s,a[1]*s,a[2]*s],3*e),d.set([Math.random()*Math.PI*2,o.flex,.5+.55*Math.random()],3*e),f.set(m[4*Math.random()|0],2*e)}let y=new a.VZ(u,16);s.setAttribute("instanceMatrix",y),s.setAttribute("aTint",new a.VZ(c,3)),s.setAttribute("aWindI",new a.VZ(d,3)),s.setAttribute("aUvCell",new a.VZ(f,2)),s.instanceCount=l,(eR=new a.kE(s,eE)).frustumCulled=!1,M.add(eR),function(e,t){if(!e.length)return;eW||((eW=eE.clone()).uniforms=Object.assign({},eE.uniforms,{map:{value:eT}}));let o=7*t+13>>>0||1,n=()=>(o=1664525*o+0x3c6ef35f>>>0)/0x100000000,r=[],i=Math.min(e.length,1300)/e.length;for(let t of e)n()<i&&r.push(t);let l=r.length,s=new a.Kx,h=new a.CQ(1,1,1,1);h.translate(0,.5,0),s.index=h.index,s.attributes.position=h.attributes.position,s.attributes.normal=h.attributes.normal,s.attributes.uv=h.attributes.uv;let u=new Float32Array(16*l),c=new Float32Array(3*l),d=new Float32Array(3*l),f=new Float32Array(2*l),m=[[0,0],[.5,0],[0,.5],[.5,.5]];for(let e=0;e<l;e++){let t=r[e];eU.set(t.along[0],t.along[1],t.along[2]).addScaledVector(ej.set(t.out[0],t.out[1],t.out[2]),.7).normalize(),eO.crossVectors(eU,ej.set(0,1,0)),1e-6>eO.lengthSq()&&eO.set(1,0,0),eO.normalize(),e_.crossVectors(eO,eU).normalize();let a=.013+.01*n();eq.makeBasis(eO.multiplyScalar(.55*a),eU.multiplyScalar(a),e_.multiplyScalar(.55*a)),eq.setPosition(t.p[0],t.p[1],t.p[2]),u.set(eq.elements,16*e);let o=.85+.3*n();c.set([o,o*(.96+.06*n()),.9*o],3*e),d.set([n()*Math.PI*2,t.flex,.15],3*e),f.set(m[4*n()|0],2*e)}s.setAttribute("instanceMatrix",new a.VZ(u,16)),s.setAttribute("aTint",new a.VZ(c,3)),s.setAttribute("aWindI",new a.VZ(d,3)),s.setAttribute("aUvCell",new a.VZ(f,2)),s.instanceCount=l,(eP=new a.kE(s,eW)).frustumCulled=!1,M.add(eP)}(i,e);let x=0;for(let e of i)x+=Math.hypot(e.p[0],e.p[1],e.p[2]);aP=Math.max(1.2,x/Math.max(1,i.length)*.92)}let eK=new a.C9;eK.visible=!1,M.add(eK);let eX=[],eY=[.3,.14,.06],e$=!1,eQ=null,eJ=[],e0=[],e1=new a.H5,e2=(e,t)=>{let o=e1.load(e,e=>{try{s.initTexture(e)}catch(e){}});return o.flipY=!1,t&&(o.colorSpace=a.nj),o.anisotropy=4,o},e5={map:e2(v("tit_diff.webp"),!0),normal:e2(v("tit_norm.webp"),!1),rough:e2(v("tit_rgh.webp"),!1)};function e3(e,t){e.traverse(e=>{e.isMesh&&(e.frustumCulled=!1,e.material=new a.aV({map:e5.map,normalMap:e5.normal,normalScale:new a.wq(.45,.45),roughnessMap:e5.rough,roughness:.72,metalness:0,alphaTest:.5,side:a.Vs,emissive:new a.Es(0xffffff),emissiveMap:e5.map,emissiveIntensity:.18}),e0.push(e.material),eg(ed.d,ed.n,ed.t),t<1&&(e.material.transparent=!0,e.material.opacity=t,e.material.depthWrite=!1))});let o=new a.EV(e),n=o.clipAction(eQ.flap),r=o.clipAction(eQ.perch),i=o.clipAction(eQ.fold);return n.play(),r.play(),i.play(),r.setEffectiveWeight(0),i.setEffectiveWeight(0),{root:e,mixer:o,flap:n,perch:r,fold:i,bones:function(e){let t={list:[],clean:[],cleanScale:[],rest:{}};for(let a of tt){let o=e.getObjectByName(a);o&&(t.list.push(o),t.clean.push(o.quaternion.clone()),t.cleanScale.push(o.scale.clone()),t.rest[a]=o.quaternion.clone(),t[a]=o)}return t}(e)}}let e4=[0,.085,.545];Promise.resolve(l.bird||v("tit.glb")).then(e=>new o.f().load(e,e=>{var t;let o,n,r,i=t=>e.animations.find(e=>e.name.toLowerCase().includes(t))||e.animations[0];for(let l of(eQ={flap:i("flap"),perch:i("perch"),fold:e.animations.find(e=>e.name.toLowerCase().includes("fold"))||i("perch")},e.scene.scale.setScalar(1.1*(eV.portrait?.82:1)),t=e.scene,o=new a.cE,n=new a.cE(...e4),r=new a.cE,t.traverse(e=>{if(!e.isSkinnedMesh)return;let t=e.geometry.attributes.position,i=e.geometry.attributes.skinIndex,l=e.geometry.attributes.skinWeight,s=e.skeleton.bones.map(e=>e.name);for(let e=0;e<t.count;e++){let a=0,h=-1;for(let t=0;t<4;t++){let o=l.getComponent(e,t);o>h&&(h=o,a=i.getComponent(e,t))}let u=s[a];if(o.fromBufferAttribute(t,e),"body"===u||"head"===u){let e=(o.z-.06)/(o.z<.06?.52:1),t=Math.sqrt(Math.max(.2,1-e*e));o.x*=t,o.y=.04+(o.y-.04)*t;let a=.55*tR((o.z-.38)/.14),i=o.z>.64&&.08>Math.abs(o.x)&&o.y>.05&&o.y<.17;if(a>0&&!i){r.copy(o).sub(n);let e=r.length()||1;o.lerp(r.multiplyScalar(.195/e).add(n),a)}}else if("tail"===u){let e=Math.max(0,(-.218-o.z)/.544);o.z=-.218+(o.z- -.218)*.85,o.x*=1+(1.35-1)*e}t.setXYZ(e,o.x,o.y,o.z)}t.needsUpdate=!0;let h=e.geometry;h.setAttribute("normal",new a.f5(new Float32Array(3*t.count),3)),h.computeVertexNormals();let u=h.attributes.normal;for(let e=0;e<u.count;e++).5>Math.hypot(u.getX(e),u.getY(e),u.getZ(e))&&u.setXYZ(e,0,1,0);h.computeBoundingSphere()}),function(e){let t=new Map;e.traverse(e=>{e.isSkinnedMesh&&(t.has(e.skeleton)||t.set(e.skeleton,[]),t.get(e.skeleton).push(e))});let o=new a.nd,n=new a.nd,r=new a.cE,i=new a.cE,l=new a.cE;for(let[e,s]of t){let t=e.bones.slice(),h=e.boneInverses.map(e=>e.clone()),u=s.map(e=>({mesh:e,geo:e.geometry,slotOf:new Int8Array(e.geometry.attributes.position.count),dist:new Float32Array(e.geometry.attributes.position.count)}));for(let e of["L","R"]){let s=t.findIndex(t=>t.name==="wing"+e);if(s<0)continue;let c=t[s];o.copy(h[s]).invert(),r.setFromMatrixPosition(o);let d=0;for(let e of(i.copy(r),u)){let t=e.geo.attributes.position,a=e.geo.attributes.skinIndex,o=e.geo.attributes.skinWeight;n.copy(e.mesh.bindMatrix);for(let h=0;h<t.count;h++){let u=-1;for(let e=0;e<4;e++)a.getComponent(h,e)===s&&o.getComponent(h,e)>0&&(u=e);if(e.slotOf[h]=u,u<0)continue;let c=e.dist[h]=l.fromBufferAttribute(t,h).applyMatrix4(n).distanceTo(r);o.getComponent(h,u)>=.5&&c>d&&(d=c,i.copy(l))}}if(d<1e-4)continue;let f=new a.So;f.name="wrist"+e,f.position.copy(l.copy(r).lerp(i,.5).applyMatrix4(h[s])),c.add(f),c.updateMatrixWorld(!0),t.push(f),h.push(o.multiply(f.matrix).clone().invert());let m=t.length-1;for(let e of u){let t=e.geo.attributes.skinIndex,a=e.geo.attributes.skinWeight;for(let o=0;o<e.slotOf.length;o++){let n=e.slotOf[o];if(n<0)continue;let r=tR((e.dist[o]/d-.39)/.22);if(r<=0)continue;let i=a.getComponent(o,n),l=-1;for(let e=0;e<4;e++)if(e!==n&&0===a.getComponent(o,e)){l=e;break}if(l<0){r>.5&&t.setComponent(o,n,m);continue}a.setComponent(o,n,i*(1-r)),t.setComponent(o,l,m),a.setComponent(o,l,i*r)}t.needsUpdate=!0,a.needsUpdate=!0}}let c=new a.S$(t,h);for(let e of s)e.bind(c,e.bindMatrix)}}(e.scene),eK.add(e.scene),eJ.push(e3(e.scene,1)),eY)){let t=new a.C9,o=function(e){let t=new Map,a=new Map,o=e.clone(),n=(e,t,a)=>{a(e,t);for(let o=0;o<e.children.length;o++)n(e.children[o],t.children[o],a)};return n(e,o,(e,o)=>{t.set(o,e),a.set(e,o)}),o.traverse(e=>{if(!e.isSkinnedMesh)return;let o=t.get(e);e.skeleton=o.skeleton.clone(),e.bindMatrix.copy(o.bindMatrix),e.skeleton.bones=o.skeleton.bones.map(e=>a.get(e)),e.bind(e.skeleton,e.bindMatrix)}),o}(e.scene);t.add(o),t.visible=!1,M.add(t),eX.push(t),eJ.push(e3(o,l))}let l=eK.visible;for(let e of(eK.visible=!0,eX))e.visible=!0;try{s.compile(M,k)}catch(e){}for(let e of(eK.visible=l,eX))e.visible=!1;e$=!0}));let e6=.9,e8=new a.as,e7=new a.cE(1,0,0),e9=new a.cE(0,1,0),te=new a.cE(0,0,1),tt=["wingL","wingR","wristL","wristR","tail","head","legs"],ta=1,to=new a.as,tn=(e,t,a)=>e.quaternion.multiply(e8.setFromAxisAngle(t,a));function tr(e,t,a,o=0){let n=Math.min(1,t+o*(1-t));e.flap.setEffectiveWeight(1-n),e.perch.setEffectiveWeight(t),e.fold.setEffectiveWeight(o*(1-t));e.flap.time=(.52*a%1.04+1.04)%1.04;let r=e.bones;for(let e=0;e<r.list.length;e++)r.list[e].quaternion.copy(r.clean[e]),r.list[e].scale.copy(r.cleanScale[e]);e.mixer.update(0);for(let e=0;e<r.list.length;e++)r.clean[e].copy(r.list[e].quaternion),r.cleanScale[e].copy(r.list[e].scale);let i=.07*Math.sin(7.31*Math.floor(a)+1.7)*(1-n),l=Math.min(1,Math.max(0,(1-e6)*(1-n)+i));return l>.001&&(r.wingL&&r.wingL.quaternion.slerp(r.rest.wingL,l),r.wingR&&r.wingR.quaternion.slerp(r.rest.wingR,l)),r.tail&&(r.tail.scale.x=1+1.5*ti*(1-t)),r.legs&&(r.legs.quaternion.slerpQuaternions(r.rest.legs,to.copy(r.rest.legs).multiply(e8.setFromAxisAngle(e7,.96)),1-ta),r.legs.scale.setScalar(.55+.8*ta)),(1-n)*e6}let ti=0;function tl(e,t,a,o,n){let r=.7*t[0]+.5*t[2]+.3*t[1]-.6*a*V.value,i=Math.sin(1.05*o+r),l=Math.sin(2.3*o+1.6*r+1.3),s=Math.sin(4.7*o+2.9*r+4.1)*a*a,h=n*a*a*(.35+.65*a),u=(.58*i+.24*l+.07*s)*h*.085,c=o-q.value.w,d=t[0]-q.value.x,f=t[1]-q.value.y,m=t[2]-q.value.z,p=Math.sqrt(d*d+f*f+m*m),v=1-Math.min(1,Math.max(0,p/.9))**2*(3-2*Math.min(1,p/.9)),g=O.value,w=c>0&&c<3?-Math.sin(c*g.y)*Math.exp(-c*g.z)*g.x*(.3+.7*a)*v:0;return e.set(.72*u,.18*u+(.45*l+.15*s)*h*.028+w,.55*u),e}let ts="away",th=0,tu=0,tc=0,td=0,tf=0,tm=0,tp=0,tv=0,tg=()=>"in"===ts?9:"out"===ts?12:ty,tw=0,ty=10,tx=0,tb=[];function tM(e){tb=[];let t=0,a=0;for(eV.portrait,tx=0;t<e+2;){let e=24+Math.floor(17*Math.random()),o=e/ty,n=.09+.07*Math.random();tb.push({t0:t,on:o,off:n,beats:e,beat0:a}),t+=o+n,a+=e}}let tk=()=>({flapW:1,beat:0,y:0,burst:0}),tS=tk(),tD=tk();function tz(e,t=tS){tb.length||tM(6);let a=tb[tb.length-1];for(let t of tb)if(e>=t.t0)a=t;else break;let o=e-a.t0,n=o<a.on,r=n?o/a.on:Math.min(1,(o-a.on)/a.off);return t.flapW=Math.min(tR((o+.02)/.11),tR((a.on+.05-o)/.16)),t.beat=a.beat0+(n?r*a.beats:a.beats),t.y=n?-Math.cos(r*Math.PI):Math.cos(r*Math.PI),t.burst=n?Math.sin(r*Math.PI):0,t}let tC=0,tA=1,tI=1,tF=new a.cE,tL=new a.cE,tB=new a.cE,tT=new a.cE,tE=new a.cE,tN=new a.cE,tR=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e);function tP(){for(let e of(ts="away",eK.visible=!1,eX))e.visible=!1;td=B.value+(B.value<1?3:14+20*Math.random())}function tW(){let e=3.55*Math.tan(10.5*Math.PI/180),t=eV.portrait?.25+.15*Math.random():.9+.5*Math.random(),a=3.55-(t<0?-(.5*t):0),o=e=>.183*a+Math.tan(10.5*Math.PI/180)*a*((eV.portrait?e/eV.zoom:e)+eV.cy),n=ea.material.uniforms.uShelterA.value,r=n.w>n.y?n.y-.015:0,i=!eV.portrait&&r-.13>=.06,l=o(eV.portrait?-.24:i?1-2*r:.14),s=o(eV.portrait?.1:i?1-2*(.13+.4*(r-.13)):.52),h=o(eV.portrait?.14:i?.74:.58),u=l+Math.random()*(s-l),c=l+Math.random()*(s-l),d=(eV.max-eV.min)/2*e*(16/9),f=eV.portrait?d:e*(eV.w/eV.h),m=eV.portrait?(eV.min+eV.max)/2*e*(16/9):0,p=f+(eV.portrait?.35:.5),v=(.5>Math.random()?1:-1)*(eV.portrait?.45+.2*Math.random():.9+.5*Math.random());tF.set(m-p,u,-3.55-v/2+(Math.random()-.5)*.2),tB.set(m+p,c,tF.z+v),tL.copy(tF).lerp(tB,.4+.2*Math.random()),tL.y=Math.min(tL.y+.04+.12*Math.random(),h),tL.z+=-t,tC=6.28*Math.random(),tA=.8+.5*Math.random(),tQ(),tM(6),ts="cross",tu=tK/(eV.portrait?1.5:3),th=0,eK.visible=!0,tv=0}function tG(e,t){ts="perched",eK.visible=!0,tv=1,an=0,at=null,ao=0,aa=e+t,tc=e+12+14*Math.random(),tf=e+1.5,tm=0,tp=0}let tV=.42,tq=-1,tO=new a.as,tU=new a.as,t_=new a.as,tj=new a.t;function tH(){if(!eG)return;tq=-1,ai(tF),at=null,ao=0,tL.set(tF.x+1.1*tq,tF.y+.12+.06*Math.random(),tF.z+.2);let e=tF.z-1.4-.4*Math.random(),t=-e,a=eV.min*Math.tan(10.5*Math.PI/180)*t*(16/9);tB.set(Math.min(tF.x-2.6,a-.6),tF.y+.75+.2*Math.random(),e),tC=6.28*Math.random(),tA=.8+.5*Math.random(),tQ(),tM(4),ts="out",tu=2,th=0,tO.copy(eK.quaternion),tj.position.copy(eK.position),tj.lookAt(tF.x+ +tq,tF.y+.02,tF.z+.22),tj.rotateX(-.3),tU.copy(tj.quaternion),tV=tq<0?.42:.68}let tZ=new Float32Array(65),tK=1,tX=new a.cE,tY=new a.cE;function t$(e,t){let a=1-t;return e.set(a*a*tF.x+2*a*t*tL.x+t*t*tB.x,a*a*tF.y+2*a*t*tL.y+t*t*tB.y,a*a*tF.z+2*a*t*tL.z+t*t*tB.z)}function tQ(){let e=0;tZ[0]=0,t$(tX,0);for(let t=1;t<=64;t++)t$(tY,t/64),e+=tY.distanceTo(tX),tZ[t]=e,tX.copy(tY);tK=e||1;for(let e=1;e<=64;e++)tZ[e]/=tK}let tJ=new a.as,t0=0,t1=-10,t2=0,t5=-10;function t3(e,t,a,o){return e.set(2*t-1,-(2*a-1),.5).unproject(k).sub(k.position).normalize().multiplyScalar(o).add(k.position),e}function t4(){if(!eG||!e$)return;tB.fromArray(eG.p),tB.y+=.004,ac.set(tB.x,tB.y,tB.z).project(k);let e=(ac.x+1)/2,t=(1-ac.y)/2,a=tB.distanceTo(k.position);t3(tF,1.1,Math.min(.96,t+.17+.06*Math.random()),a+1.1+.3*Math.random()),t3(tL,Math.min(.98,e+.1+.03*Math.random()),Math.min(.97,t+.1+.03*Math.random()),a+.3),tC=6.28*Math.random(),tA=.8+.5*Math.random(),tQ(),tj.position.copy(tB),tj.lookAt(tB.x-1,tB.y+.02,tB.z+.22),tj.rotateX(-.3),tJ.copy(tj.quaternion),ts="in",tu=1.5,th=0,t0=0,eK.visible=!0,tv=0}function t6(e,t,a){return t$(e,function(e){if(e<=0)return 0;if(e>=1)return 1;let t=0,a=64;for(;a-t>1;){let o=t+a>>1;tZ[o]<=e?t=o:a=o}let o=tZ[a]-tZ[t];return(t+(o>1e-9?(e-tZ[t])/o:0))/64}(t)),a&&(e.y+=tx*a.y*tw),e}let t8=.016,t7=0,t9=0;function ae(e,t,a,o,n,r){let i=Math.min(1,Math.max(0,a+(.022*Math.sin(1.1*r*tA+tC)*tI+("in"===ts?0:.0015*Math.sin(2*o*Math.PI-1.2)))+(n?0*n.y*tw:0))),l=n&&tx>0?tz(r+.02*tu,tD):n;t6(tT,i,n),t6(tE,Math.min(1,i+.02),l),n&&tx>0&&(tE.y-=tx*(l.y-n.y)*tw*.55),tT.z+=0,tE.z+=0+.03*Math.cos(1.4*r+tC)*.6*tI,tT.y+=0,tE.y+=0,e.position.copy(tT),tE.distanceToSquared(tT)>1e-9&&e.lookAt(tE),t6(_,Math.min(1,i+.06),l),_.z+=0,_.y+=0,j.copy(_).sub(tE),au.copy(e.quaternion).invert(),j.applyQuaternion(au);let s=Math.max(-.26,Math.min(.26,-(5*(j.lengthSq()>1e-9?Math.atan2(j.x,j.z):0))))*(1-t9);e===eK&&(t7+=(s-t7)*(1-Math.exp(-(6*(t8||.016))))),e.rotateZ((e===eK?t7:s)+("cross"===ts?.06:.05)*Math.sin(1.4*r*tA+tC)*tI);let h=n?.012*n.burst*tw:0,u=(o%1+1)%1;e.rotateX(-h+.025*Math.sin((u-.23)*2*Math.PI)*(1-tv)),"in"!==ts&&(e.position.y+=.0025*Math.sin(2*o*Math.PI-.6));let c=tr(t,tv,o,n?.55*(1-n.flapW)*tw:0);if(n){var d,f;let a;!function(e,t,a){if(a<=.001)return;let o=e.bones,n=o.wingL,r=o.wingR;if(!n||!r)return;let i=Math.cos((t-.23-.25)*2*Math.PI),l=Math.max(0,-i),s=(i>0?-.14*i:.3*l)*a,h=.3*l*a;if(tn(n,te,s),tn(n,e9,h),tn(r,te,-s),tn(r,e9,-h),o.wristL&&o.wristR){let e=l*l*.62*a,n=.35*l*a,r=.3*Math.sin((t-.23)*2*Math.PI)*a;tn(o.wristL,te,e),tn(o.wristL,e7,r-n),tn(o.wristR,te,-e),tn(o.wristR,e7,r-n)}}(t,t.flap.time%.52/.52,c),d=e===eK?t7:s,f=1-t9,a=t.bones,!(f<=.001)&&(a.head&&tn(a.head,e9,-(.65*d)*f),a.tail&&(tn(a.tail,e7,-(.5*h)*f),tn(a.tail,te,.6*d*f)))}else t.bones.head&&t9>0&&tn(t.bones.head,e7,.55*t9)}let at=null,aa=0,ao=0,an=0,ar=new a.cE;function ai(e){return e.fromArray(eG.p),an&&eG.along&&e.addScaledVector(ar.fromArray(eG.along),an),e}function al(e){return ai(e),e.x-=1,e.y+=.02,e.z+=.22,e}let as=0,ah=0,au=new a.as,ac=new a.cE,ad=new a.cE,af=!1,am=!1,ap=()=>{af=!0,b||"perched"===ts&&(tc=1/0)},av=()=>{!af||(af=!1,b||("perched"===ts?tc=B.value+12+14*Math.random():"away"===ts?t4():"in"!==ts&&(am=!0)))},ag=!0,aw=null;"u">typeof IntersectionObserver&&(aw=new IntersectionObserver(e=>{for(let t of e)ag=t.isIntersecting,t.intersectionRatio<.15?ap():t.intersectionRatio>.6&&av()},{threshold:[0,.1,.15,.6,.7]})).observe(e),w(document,"visibilitychange",()=>{document.hidden?ap():av()}),w(window,"blur",ap),w(window,"focus",av);let ay=0;w(window,"wheel",e=>{(ay=Math.max(0,Math.min(1400,ay+e.deltaY)))>800?ap():ay<120&&av()},{passive:!0});let ax=null,ab=null,aM=null,ak=null,aS=null,aD=!1,az=100,aC=new a.Zg({uniforms:{tSrc:{value:null}},transparent:!0,depthTest:!1,depthWrite:!1,blending:a.UM,blendSrc:a.Vt,blendDst:a.oL,blendSrcAlpha:a.Vt,blendDstAlpha:a.oL,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"precision highp float; varying vec2 vUv; uniform sampler2D tSrc; void main() { gl_FragColor = texture2D(tSrc, vUv); }"}),aA=`
  vec4 finite4(vec4 v) {
    uvec4 b = floatBitsToUint(v);
    uvec4 keep = (uvec4(1u) - uvec4(equal(b & uvec4(0x7F800000u), uvec4(0x7F800000u)))) * uvec4(0xFFFFFFFFu);
    return uintBitsToFloat(b & keep);
  }
`,aI="",aF=(e,t,a)=>{for(let o=0;o<e;o++){let n=o/e*Math.PI*2+a,r=(Math.cos(n)*t).toFixed(4),i=(Math.sin(n)*t).toFixed(4);aI+=`{
      vec2 uv2 = vUv + (ROT * vec2(${r}, ${i})) * uRadNow * uTexel;
      vec4 s = texture2D(tSrc, uv2);
      s.rgb *= 1.0 + smoothstep(1.15, 2.6, dot(s.rgb, vec3(0.3333))) * 0.7;
      accum += vec4(s.rgb * s.a, s.a);
    }
`}};aF(1,0,0),aF(5,.16,.7),aF(8,.38,.3),aF(10,.55,.5),aF(12,.72,0),aF(20,.87,.4),aF(16,1,.15);let aL=new a.Zg({depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uTexel:{value:new a.wq},uRadNow:{value:0},uMaxCoC:{value:36},uBgCap:{value:10},uFgBlur:{value:0},uBgBlur:{value:10},uExposure:{value:1},uGrain:{value:.028},uNear:{value:.1},uFar:{value:700},uFocus:{value:2.4},uCocScale:{value:96}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
  `,fragmentShader:`
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D tSrc;
    uniform vec2 uTexel;
    uniform float uRadNow;
    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    void main() {
      float kang = hash12(vUv * 517.3) * 6.28318;
      float kc = cos(kang), ks = sin(kang);
      mat2 ROT = mat2(kc, ks, -ks, kc);
      vec4 accum = vec4(0.0);
      ${aI}
      gl_FragColor = accum / 72.0;
    }
  `}),aB=new a.Zg({depthTest:!1,depthWrite:!1,uniforms:{tFol:{value:null},tFolB:{value:null},tSky:{value:null},tSkyB:{value:null},uFgBlur:aL.uniforms.uFgBlur,uBgBlur:aL.uniforms.uBgBlur,uExposure:aL.uniforms.uExposure,uTime:B,uGrain:aL.uniforms.uGrain,uGrainT:{value:.37},uWrap:{value:1},uGlow:{value:1},uCA:{value:0},uNight:T,uDusk:E},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
  `,fragmentShader:`
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D tFol, tFolB, tSky, tSkyB;
    uniform float uFgBlur, uBgBlur, uExposure, uTime, uGrain, uGrainT, uWrap, uGlow, uCA, uNight, uDusk;
    vec3 aces(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }
    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    ${aA}
    vec4 caTex(sampler2D t, vec2 uv, vec2 off) {
      return finite4(vec4(texture2D(t, uv + off).r, texture2D(t, uv).g,
                          texture2D(t, uv - off).b, texture2D(t, uv).a));
    }
    void main() {
      // Lens toggle: chromatic fringing grows toward the frame edges
      vec2 caOff = (vUv - 0.5) * uCA * 0.0011;
      float kF = smoothstep(0.25, 1.4, uFgBlur);
      float kB = smoothstep(0.25, 1.4, uBgBlur);
      vec3 bgS = caTex(tSky, vUv, caOff).rgb;
      vec4 bgB = caTex(tSkyB, vUv, caOff);
      vec3 bg = mix(bgS, bgB.rgb / max(bgB.a, 1e-4), kB);
      vec4 fS = caTex(tFol, vUv, caOff);
      vec4 fB = caTex(tFolB, vUv, caOff);
      vec3 folCol = mix(fS.rgb, fB.rgb / max(fB.a, 1e-4), kF);
      float folA = mix(fS.a, fB.a, kF);
      // Wrap toggle: bright sky optically bleeds over sharp silhouettes
      folCol += bg * (uWrap * (1.0 - kF) * 0.55 * clamp(1.0 - fB.a, 0.0, 1.0));
      vec3 col = mix(bg, folCol, clamp(folA, 0.0, 1.0));
      // Finish toggle: gentle glow from the brightest content (moon, glints)
      vec3 glowSrc = max(bgB.rgb / max(bgB.a, 1e-4) - 1.15, 0.0)
                   + max(fB.rgb / max(fB.a, 1e-4) - 1.15, 0.0);
      col += glowSrc * 0.30 * uGlow;
      col = aces(col * uExposure);
      // half-step red trim: the day sky lands exactly on #648BBA; night lifts blue instead
      col = col * 0.972 + mix(vec3(0.0074, 0.006, 0.006), vec3(0.0, 0.0015, 0.006), uNight)
          + uDusk * vec3(0.005, 0.002, 0.0); // sunset: a whisper of warmth, nothing more
      float d2 = distance(vUv, vec2(0.5));
      col *= 1.0 - smoothstep(0.42, 0.86, d2) * mix(0.15, 0.20, uNight); // a touch heavier at night, but not so much that the low corners lose their silhouettes
      float g = hash12(vUv * 913.0 + uGrainT * 517.0) - 0.5; // the grain re-seeds each frame (frozen under reduced motion)
      // grain, but not in the blacks: added flat, it pushed near-black pixels below zero, and the clamp then flipped them
      // between black and dark grey at random - a speckle of hard squares over anything dark (the bird's black head,
      // blurred to a soft blob, drew as a cloud of black squares). Film grain is multiplicative in the darks anyway
      col += g * uGrain * (1.0 - uNight * 0.45) * (0.15 + 0.85 * smoothstep(0.0, 0.1, dot(col, vec3(0.333))));
      gl_FragColor = vec4(pow(max(col, 0.0), vec3(1.0 / 2.2)), 1.0);
    }
  `}),aT=new a.P6,aE=new a.Sc(-1,1,1,-1,0,1),aN=new a.kE(new a.CQ(2,2),aL);function aR(e){s.setRenderTarget(ab),s.setClearColor(0,1),s.render(eo,k),ee.value>.001&&(s.setRenderTarget(aS),ea.material.uniforms.uRes.value.set(aS.width,aS.height),s.setClearColor(0,0),s.clear(),s.render(en,k),aC.uniforms.tSrc.value=aS.texture,aN.material=aC,s.setRenderTarget(ab),s.autoClear=!1,s.render(aT,aE),s.autoClear=!0),s.setRenderTarget(ax),s.setClearColor(0,0),s.render(M,k),aN.material=aL,aL.uniforms.tSrc.value=ax.texture,aL.uniforms.uRadNow.value=aL.uniforms.uFgBlur.value,s.setRenderTarget(aM),s.render(aT,aE),aL.uniforms.tSrc.value=ab.texture,aL.uniforms.uRadNow.value=aL.uniforms.uBgBlur.value,s.setRenderTarget(ak),s.render(aT,aE),aB.uniforms.tFol.value=ax.texture,aB.uniforms.tFolB.value=aM.texture,aB.uniforms.tSky.value=ab.texture,aB.uniforms.tSkyB.value=ak.texture,aN.material=aB,s.setRenderTarget(e),s.render(aT,aE)}aT.add(aN);let aP=2.4,aW=Y.length();function aG(e,t,a){Y.set(e,t,a),J.position.copy(Y);let o=Y.clone().normalize();for(let e of[$.material,J.material,ea.material])e.uniforms.uMoonDir&&e.uniforms.uMoonDir.value.copy(o);el.copy(o),eh.sunDir.copy(o)}let aV=1/aW,aq=1/aW;w(x,"click",t=>{if(b)return;let a=e.getBoundingClientRect();"perched"===ts?a6(t.clientX-a.left,t.clientY-a.top)&&tH():"away"===ts&&tW()});let aO=e.clientWidth<e.clientHeight,aU=(aO?l.seeds?.mobile:l.seeds?.desktop)||(aO?i:r),a_=l.seed||aU[Math.floor(Math.random()*aU.length)],aj=!b,aH=1,aZ=!0,aK=document.createElement("div");aK.className=y.looks,aK.setAttribute("role","group"),aK.setAttribute("aria-label","Time of day");let aX={};for(let[e,t,a]of[["day","Noon","#7ea9de"],["night","Night","#1a2237"],["morning","Morning","#dcc4b3"]]){let o=document.createElement("button");o.type="button",o.className=y.look,o.style.setProperty("--sw",a),o.title=t,o.setAttribute("aria-label",t),o.textContent=t,aK.appendChild(o),aX[e]=o}!1!==l.looks&&e.appendChild(aK);let aY="day";function a$(e){for(let t in aX[e]||(e="day"),aY=e,ef.d=0,ef.n=+("night"===e),ef.t=+("morning"===e),aX)aX[t].classList.toggle(y.on,t===e);l.onLook&&l.onLook(e)}for(let e in aX)aX[e].addEventListener("click",()=>a$(e));let aQ=0,aJ=0,a0=0,a1=0,a2=-1,a5=-1;w(window,"pointermove",t=>{let a=e.getBoundingClientRect();a.width&&a.height&&(a0=(t.clientX-a.left)/a.width*2-1,a1=(t.clientY-a.top)/a.height*2-1,a2=t.clientX-a.left,a5=t.clientY-a.top)});let a3=new a.cE;function a4(){return a3.copy(eK.position),a3.y+=.045,a3.project(k),[(a3.x+1)/2*eV.w,(1-a3.y)/2*eV.h]}function a6(e,t){if(!eK.visible||e<0)return!1;let[a,o]=a4(),n=Math.max(.5,eK.position.distanceTo(k.position)),r=Math.max(32,.06*(eV.h/(2*Math.tan(k.fov/2*Math.PI/180)*n)*(eV.portrait?eV.zoom:1))+6);return a3.z<1&&Math.hypot(a-e,o-t)<r}let a8={w:0,h:0,dpr:0};function a7(t,o){let n=t||e.clientWidth,r=o||e.clientHeight;if(!n||!r)return;let i=t?1:Math.min(devicePixelRatio||1,1.5);if(n===a8.w&&r===a8.h&&i===a8.dpr)return;a8.w=n,a8.h=r,a8.dpr=i,s.setPixelRatio(i),s.setSize(n,r,!1),k.aspect=n/r,k.fov=21;let l=eV.portrait;eV.w=n,eV.h=r,a9(),l!==eV.portrait&&void 0!==eG&&eG&&!t&&eZ(a_);let h=Math.round(n*i*1),u=Math.round(r*i*1);u>1150&&(h=Math.round(1150*h/u),u=1150);var c=h,d=u;for(let e of[ax,ab,aM,ak,aS])e&&e.dispose();let f={type:a.HN,minFilter:a.VV,magFilter:a.VV,depthBuffer:!0};ax=new a.qL(c,d,f),ab=new a.qL(c,d,f);let m=Math.max(2,c>>1),p=Math.max(2,d>>1),v={type:a.HN,minFilter:a.VV,magFilter:a.VV,depthBuffer:!1};aM=new a.qL(m,p,v),ak=new a.qL(m,p,v),aS=new a.qL(m,p,v),aL.uniforms.uTexel.value.set(1/h,1/u),aL.uniforms.uMaxCoC.value=.018*u,aL.uniforms.uBgCap.value=.0095*u,az=.14*u,aL.uniforms.uCocScale.value=az,aD&&aR(null)}function a9(){let e=eV.w,t=eV.h;eV.portrait=e/t<1;let a=eV.portrait?eV.zoom:1,o=e/t,n=Math.min(1,Math.max(0,(16/9-o)/(16/9-1))),r=eV.portrait?0:.35*n;if(void 0!==ea&&ea){let e=Math.min(1,Math.max(0,(1-o)/.5)),t=(e,t,a)=>e+(t-e)*a;ea.material.uniforms.uDeckFine.value=t(1+.8*n,2,e),ea.material.uniforms.uShelterReach.value=t(.2+.06*n,.18,e),ea.material.uniforms.uCoverBoost.value=t(-.18*n,.06,e),ea.material.uniforms.uWarmK.value=t(1,1.08,e)}if(e/t<16/9){let o=t*a,n=16*o/9,i=Math.max(0,Math.min(n-e,n*(eV.portrait?eV.cx:.5)-e/2)),l=eV.portrait?o-t:-r*t;k.setViewOffset(n,o,i,l,e,t),eV.min=i/n*2-1,eV.max=(i+e)/n*2-1,eV.cy=eV.portrait?-1+1/a:2*r}else k.clearViewOffset(),eV.min=-1,eV.max=1,eV.cy=0;eV.portrait?aG(88.4*((eV.min+eV.max)/2+.06),(.66/a+eV.cy)*49.6+49,-268):aG(X[0],X[1]+49.6*eV.cy,X[2]),k.updateProjectionMatrix()}w(window,"resize",()=>a7());let oe=null;"u">typeof ResizeObserver&&(oe=new ResizeObserver(()=>a7())).observe(e);let ot=new a.mR,oa=new a.as;k.lookAt(S),oa.copy(k.quaternion);let oo=new a.FS;a7(),eZ(a_),a$(l.look||"day"),Object.assign(ed,ef),ed.d=ef.d,ed.n=ef.n,ed.t=ef.t,ev(ed.d,ed.n,ed.t),ee.value=1;let on=0,or=0;function oi(e,t,a){ea.material.uniforms.uShelterA.value.set(e[0],e[1],e[2],e[3]),ea.material.uniforms.uShelterB.value.set(t[0],t[1],t[2],t[3]);let o=a||[0,0,0,0];ea.material.uniforms.uShelterC.value.set(o[0],o[1],o[2],o[3])}return s.setAnimationLoop(e=>{if(!ag||e-or<("cross"===ts||"out"===ts||"in"===ts?4:30))return;or=e;let t=ot.getDelta();t>2.5&&B.value>6&&!b&&(ap(),av());let a=Math.min(t*aH,.05);B.value+=a;let o=B.value;if(G.value=W*(.62+.28*Math.sin(.21*o)+.1*Math.sin(.57*o+1.7)),ed.d!==ef.d||ed.n!==ef.n||ed.t!==ef.t){let e=1-Math.exp(-a*(b?60:2.2));for(let t of["d","n","t"])ed[t]+=(ef[t]-ed[t])*e,.001>Math.abs(ed[t]-ef[t])&&(ed[t]=ef[t]);ev(ed.d,ed.n,ed.t)}if(1!==ee.value){let e=ee.value+(1-ee.value)*(1-Math.exp(-a*(b?60:.9)));.002>Math.abs(e-1)&&(e=1),ee.value=e}aj&&(et.value+=a),function(e,t){var a,o;let n,r;if(!e$)return;if(b){if(!eG)return;"perched"!==ts&&function(){if(eG&&e$)for(let e of(tG(B.value,2),eX))e.visible=!1}(),ai(eK.position),eK.position.y+=.004,eK.lookAt(al(tT)),eK.rotateX(-.3),eK.scale.setScalar(1),ta=1,tr(eJ[0],1,0);return}if("away"===ts){if(t0&&t>t0?t4():t>td&&tW(),"away"===ts)return;e=0}if("out"===ts&&th<tV){let a=(th+=e)/tV;tl(tN,eG.p,eG.flex,t,G.value),ai(eK.position).add(tN);let o=tq>0?Math.min(1,a/.55):1;eK.quaternion.slerpQuaternions(tO,tU,o*o*(3-2*o)),eK.position.y+=.004+(tq>0?.006*Math.sin(Math.PI*o):0)-.012*Math.sin(Math.PI*a),eK.rotateX(.1*Math.sin(Math.PI*a)),tv=1-Math.min(1,Math.max(0,(a-.3)/.7)),ta=1,tr(eJ[0],tv,.23),th+e>=tV&&tO.copy(tU);return}if("cross"===ts||"out"===ts||"in"===ts){th+=e;let a="out"===ts?th-tV:th,o=Math.min(1,a/tu),n=o;if("out"===ts&&(n=(o<.16?.15*o+.425*o*o/.16:.092+(o-.16))/(.092+.84)),"in"===ts){let e=o-.7;n=(o<.7?o:.7+e-.333*e*e/.3)/.9001}let r="in"===ts?tR((o-.76)/.24):0;tI=Math.min(1,a/.6)*("cross"===ts?1:.5*("out"===ts))*(1-r);let i="cross"===ts||"out"===ts;tw=i?Math.min(1,Math.max(0,(a-("out"===ts?.55:.1))/.5)):0,tv=0,t8=e;let l="in"===ts?tR((o-.66)/.24):0;ta="in"===ts?tR((o-.55)/.35):"out"===ts?1-Math.min(1,a/.45):0,t9=l,ti="in"===ts?.15+.85*l:"out"===ts?.15+.85*(1-Math.min(1,a/.6)):.15,e6="in"===ts?.72+.26*l:"out"===ts?1-(1-.9)*tw:.9;let s=i?tz(a):null,h=s?s.beat*tw+a*tg()*(1-tw):a*tg()*(1+.07*Math.sin(1.1*a+.3)+.08*l);for(let e of(t2="out"===ts?.23+h:h,ae(eK,eJ[0],n,t2,s,a),eK.scale.setScalar(1),eX))e.scale.setScalar(1);if("in"===ts&&(eK.rotateX(-.55*l*1),r>0&&(tl(tN,eG.p,eG.flex,t,G.value),tT.fromArray(eG.p).add(tN),tT.y+=.004,eK.position.lerp(tT,r)),H.copy(eK.quaternion)),"in"!==ts&&(t9=0),"out"===ts){let e=Math.min(1,a/.45);t_.copy(eK.quaternion),eK.quaternion.slerpQuaternions(tO,t_,e*e*(3-2*e)),eK.rotateX(-.3*e*(1-Math.min(1,a/.7))),tl(tN,eG.p,eG.flex,t,G.value),eK.position.addScaledVector(tN,1-e)}for(let e=0;e<eX.length;e++){let t=eX[e],o=.009*(e+1);if(t.visible=n>o&&"cross"===ts,t.visible){let r=a-o*tu;ae(t,eJ[e+1],n-o,t2,i?tz(r):null,r)}}let u="in"===ts&&(o>=1||o>.9&&.05>eK.position.distanceTo(tB)),c=e>0?eK.position.distanceTo(U)/e:0;U.copy(eK.position),(o>=1||u)&&("in"===ts?(tG(B.value,2.5+2*Math.random()),t5=t1=B.value,Z(eG,B.value,c)):(tP(),am&&(am=!1,t0=B.value+1.2+Math.random())));return}let i=at?Math.min(1,(t-at.t0)/at.dur):0;at&&"hop"===at.kind&&(an=at.a+(at.b-at.a)*tR(i)),tl(tN,eG.p,eG.flex,t,G.value),ai(eK.position).add(tN),eK.position.y+=.004;{let e=t-t5;e>0&&e<1&&(eK.position.y-=.004*Math.sin(17*e)*Math.exp(-(7*e)))}eK.lookAt(al(tT).add(tN)),eK.rotateX(-.3);let l=t-t1;if(l>=0&&l<.4){let e=tR(l/.4);t_.copy(eK.quaternion),eK.quaternion.slerpQuaternions(H,t_,e)}let s=tR(l/.28),h=tR((l-.18)/.32);ta=1,ti=1-tR(l/.5),tr(eJ[0],h,t2,s),t>tf&&(tp=(Math.random()-.5)*1.2,tf=t+1.4+2.8*Math.random()),tm+=(tp-tm)*(1-Math.exp(-(8*e))),eK.rotateY(.04*tm),at?(a=i,o=t,n=at,r=eJ[0].bones,"tail"===n.kind?r.tail&&tn(r.tail,e7,n.a*Math.sin(a*Math.PI)):"shuffle"===n.kind?(eK.rotateY(n.a*Math.sin(2*a*Math.PI)*(1-a)),eK.position.y-=.003*Math.sin(a*Math.PI)):"peer"===n.kind?ao=n.a*tR(a/.2)*tR((1-a)/.25):"hop"===n.kind&&(eK.position.y+=.022*Math.sin(a*Math.PI),eK.rotateX(-.22*Math.sin(a*Math.PI))),a>=1&&("hop"===n.kind&&(t5=o,Z(eG,o,1)),ao=0,at=null)):t>aa&&t>t5+1.2&&t<tc-.8&&function(e){let t=Math.random(),a=t<.32?"tail":t<.55?"shuffle":t<.82?"peer":eG.along?"hop":"shuffle";if(at={kind:a,t0:e,dur:"tail"===a?.26:"shuffle"===a?.42:"peer"===a?1.6:.34,a:0,b:0},"hop"===a){let e=(.025+.02*Math.random())*(an>.01?-1:an<-.01?1:.5>Math.random()?-1:1);at.a=an,at.b=an+e}else"peer"===a?at.a=.6>Math.random()?.26:-.2:"shuffle"===a?at.a=(Math.random()-.5)*.3:at.a=.3+.15*Math.random();aa=e+at.dur+2+4.5*Math.random()}(t),function(e){let t=eJ[0];if(!t)return;let a=t.bones.head;if(!a)return;let o=0,n=0;a2>=0&&!eV.portrait&&(ac.set(a2/eV.w*2-1,-(a5/eV.h*2-1),.5).unproject(k).sub(k.position).normalize(),ac.multiplyScalar(eK.position.distanceTo(k.position)).add(k.position),eK.worldToLocal(ac),a.getWorldPosition(ad),eK.worldToLocal(ad),ac.sub(ad),o=Math.max(-.3,Math.min(.3,.6*Math.atan2(ac.x,ac.z)))),o+=.5*tm,n+=ao;let r=1-Math.exp(-(3.2*e));as+=(o-as)*r,ah+=(n-ah)*r,tn(a,te,-(.85*as)),ah&&tn(a,e7,ah)}(e),t>tc&&tH()}(a,o),aV+=(aq-aV)*(1-Math.exp(-a*(b?60:3))),aL.uniforms.uFocus.value=1/aV;let n=1/aP,r=Math.min(1,Math.max(0,(n-aV)/(n-1/aW)));r=Math.min(1,Math.max(0,(r-.02)/.96)),aL.uniforms.uFgBlur.value=aZ?aL.uniforms.uMaxCoC.value*r:0,aL.uniforms.uBgBlur.value=aZ?aL.uniforms.uBgCap.value*(1-r):0,aQ+=(a0-aQ)*(1-Math.exp(-(3*a))),aJ+=(a1-aJ)*(1-Math.exp(-(3*a)));let i=+!b,l=(.55*Math.sin(.062*o)+.3*Math.sin(.151*o+2.1))*.0022*i-.0045*aQ*i,s=(.5*Math.sin(.083*o+1.2)+.3*Math.sin(.19*o))*.0018*i-.00275*aJ*i;oo.set(s,l,0,"YXZ"),k.quaternion.copy(oa).multiply(eH.setFromEuler(oo));{let e=k.projectionMatrix,t=ea.material.uniforms.uShelterShift.value;a3.set(0,0,-1).applyQuaternion(t_.copy(eH).invert()).applyMatrix4(e);let a=a3.x,o=a3.y;a3.set(0,0,-1).applyMatrix4(e),t.set((a-a3.x)*.5,-(.5*(o-a3.y)))}aB.uniforms.uGrainT.value=b?.37:B.value%1,aR(null),(3&on)==0&&x.classList.toggle(y.overBird,a6(a2,a5)),on>=2&&!aD&&(ez<=0||performance.now()>eA)&&(aD=!0,x.classList.add(y.drawn)),on++}),l.shelters&&oi(...l.shelters),{setLook:a$,setShelters:oi,dispose:function(){for(let[e,t,a,o]of(s.setAnimationLoop(null),g))e.removeEventListener(t,a,o);for(let e of(oe&&oe.disconnect(),aw&&aw.disconnect(),M.traverse(e=>{for(let t of(e.geometry&&e.geometry.dispose(),Array.isArray(e.material)?e.material:e.material?[e.material]:[])){for(let e in t){let a=t[e];a&&a.isTexture&&a.dispose()}t.dispose()}}),[ax,aM,ab,ak,aS]))e&&e.dispose();s.dispose(),x.remove(),aK.remove(),e.classList.remove(y.host,y.night,y.dusk,y.morning)},setSpeed:function(e){aH=null==e?1:e},setBlur:function(e){aZ=!!e},cue:function(){"perched"===ts?tH():"away"===ts&&tW()},get look(){return aY},get seed(){return a_},get ready(){return e$},get bird(){return ts},get birdXY(){return eK.visible?a4():null}}}],222197)}]);