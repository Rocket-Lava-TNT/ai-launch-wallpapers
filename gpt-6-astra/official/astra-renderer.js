(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,947344,e=>{let t;var r=e.i(409703),i=e.i(695418),o=e.i(361489),a=r;let n=`
  #include <common>
  uniform sampler2D inputBuffer;
  uniform vec2 sourceTexelSize;
  uniform float threshold;
  uniform float smoothing;
  varying vec2 vUv;
  void main() {
    vec2 offset = sourceTexelSize * 0.5;
    vec4 color = (
      texture2D(inputBuffer, vUv + vec2(-offset.x, -offset.y)) +
      texture2D(inputBuffer, vUv + vec2( offset.x, -offset.y)) +
      texture2D(inputBuffer, vUv + vec2(-offset.x,  offset.y)) +
      texture2D(inputBuffer, vUv + vec2( offset.x,  offset.y))
    ) * 0.25;
    gl_FragColor = color * smoothstep(threshold, threshold + smoothing, luminance(color.rgb));
  }
`,s=`
  uniform sampler2D source;
  uniform vec2 stepSize;
  varying vec2 vUv;
  void main() {
    vec4 color = texture2D(source, vUv) * 0.2270270270;
    color += (texture2D(source, vUv + stepSize * 1.3846153846)
      + texture2D(source, vUv - stepSize * 1.3846153846)) * 0.3162162162;
    color += (texture2D(source, vUv + stepSize * 3.2307692308)
      + texture2D(source, vUv - stepSize * 3.2307692308)) * 0.0702702703;
    gl_FragColor = color;
  }
`;class l extends a.B{sourceTexelSize=new i.MY(new i.wq);blurSource=new i.MY(null);blurStep=new i.MY(new i.wq);horizontalTarget=new i.qL(1,1,{type:i.HN,depthBuffer:!1});verticalTarget=this.horizontalTarget.clone();reconstruction=new a.j(new i.Zg({uniforms:{source:this.blurSource,stepSize:this.blurStep},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = position.xy * 0.5 + 0.5;
          gl_Position = vec4(position.xy, 1.0, 1.0);
        }
      `,fragmentShader:s,blending:i.A1,depthTest:!1,depthWrite:!1,toneMapped:!1}));constructor(e){super(e),this.luminanceMaterial.uniforms.sourceTexelSize=this.sourceTexelSize,this.luminanceMaterial.fragmentShader=n,this.luminanceMaterial.needsUpdate=!0,this.uniforms.set("map",new i.MY(this.verticalTarget.texture))}setSize(e,t){super.setSize(e,t);let r=Math.max(1,Math.round(.5*e)),i=Math.max(1,Math.round(.5*t));this.horizontalTarget?.setSize(r,i),this.verticalTarget?.setSize(r,i)}update(e,t,r){this.sourceTexelSize.value.set(1/t.width,1/t.height),super.update(e,t,r),this.blurSource.value=super.texture,this.blurStep.value.set(1/this.horizontalTarget.width,0),this.reconstruction.render(e,null,this.horizontalTarget),this.blurSource.value=this.horizontalTarget.texture,this.blurStep.value.set(0,1/this.verticalTarget.height),this.reconstruction.render(e,null,this.verticalTarget)}}var u=e.i(384051);class c{texture=new i.MY(null);sourceUvs=new Map;scene=new i.P6;particles=[];materials=[];age=new i.MY(u.u);pointer=new i.MY(new i.wq);previous=new i.MY(new i.wq);impulse=new i.MY(new i.wq);clearColor=new i.Es;front;back;epoch=-1;initialized=!1;frame=-1;enabled=new i.MY(1);programs=null;prepared=!1;prepare(e,t){if(this.prepared)return!0;if(null===this.programs){let r=e.getRenderTarget(),o=new i.qL(1,1,{depthBuffer:!1,stencilBuffer:!1});try{e.setRenderTarget(o),e.compile(this.scene,t)}finally{e.setRenderTarget(r),o.dispose()}return this.programs=(e.info.programs??[]).map(e=>e.program),!1}let r=e.getContext(),o=e.extensions.get("KHR_parallel_shader_compile");return this.programs.every(e=>r.getProgramParameter(e,o.COMPLETION_STATUS_KHR))&&(this.prepared=!0,this.programs=[]),this.prepared}constructor(e){let t=[];e.group.traverse(e=>{e instanceof i.sy&&e.material instanceof i.Zg&&t.push(e)});let r=Math.max(1,Math.ceil(t.reduce((e,t)=>e+t.geometry.getAttribute("position").count,0)/128));this.front=new i.qL(128,r,{type:i.HN,minFilter:i.r8,magFilter:i.r8,depthBuffer:!1,stencilBuffer:!1}),this.back=this.front.clone(),this.texture.value=this.front.texture;let o=0;for(let a of t){let t=a.material,n=a.geometry.getAttribute("position").count,s=new Float32Array(3*n),l=a.geometry.getAttribute("starScale"),c=a.geometry.getAttribute("particleScale");for(let e=0;e<n;e++)s[3*e]=((o+e)%128+.5)/128,s[3*e+1]=(Math.floor((o+e)/128)+.5)/r,s[3*e+2]=(0,u.p)(l?.35+3.8*l.getX(e):1+1.35*c.getX(e));o+=n,a.geometry.setAttribute("particleMotionUv",new i.ki(s,3)),Object.assign(t.uniforms,{uParticleMotionEnabled:this.enabled,uParticleMotionTexture:this.texture,uParticleMotionAge:this.age,uParticleMotionPointer:this.pointer,uParticleMotionPrevious:this.previous,uParticleMotionImpulse:this.impulse}),t.needsUpdate=!0;let h=new i.Zg({uniforms:t.uniforms,defines:{...t.defines,ASTRA_PARTICLE_SIMULATION:1},vertexShader:t.vertexShader,fragmentShader:"varying vec4 vParticleMotionState; void main() { gl_FragColor = vParticleMotionState; }",blending:i.A1,depthTest:!1,depthWrite:!1,toneMapped:!1});this.materials.push(h);let f=new i.sy(a.geometry,h);f.matrixAutoUpdate=!1,f.frustumCulled=!1,this.scene.add(f),this.particles.push({source:a,simulation:f});let d=e.pathLayers.find(e=>e.starMaterial===t),p=a.geometry.getAttribute("starHero");if(d?.flareSource&&p){for(let e=0;e<p.count;e++)if(p.getX(e)>.5){this.sourceUvs.set(d.flareSource,new i.cE(s[3*e],s[3*e+1],s[3*e+2]));break}}}}reset(){this.initialized=!1,this.age.value=u.u}update(e,t,r){if(r.frame===this.frame||(this.frame=r.frame,(r.epoch!==this.epoch||r.remaining<=0)&&this.reset(),this.epoch=r.epoch,this.age.value=Math.min(u.u,this.age.value+Math.max(r.delta,0)),r.scrollCooldown>0||(r.active||r.remaining>0)&&!this.prepare(e,t)||1e-8>=r.impulse.lengthSq()))return;let i=e.getRenderTarget(),o=e.getClearAlpha();e.getClearColor(this.clearColor),e.setClearColor(0,0);try{for(let{source:t,simulation:i}of(this.initialized||(e.setRenderTarget(this.front),e.clear(),this.age.value=0,this.initialized=!0),this.pointer.value.copy(r.pointer),this.previous.value.copy(r.previous),this.impulse.value.copy(r.impulse),this.particles))t.updateWorldMatrix(!0,!1),i.matrix.copy(t.matrixWorld);e.setRenderTarget(this.back),e.render(this.scene,t),[this.front,this.back]=[this.back,this.front],this.texture.value=this.front.texture,this.age.value=0}finally{e.setRenderTarget(i),e.setClearColor(this.clearColor,o)}}dispose(){for(let e of(this.programs=[],this.front.dispose(),this.back.dispose(),this.materials))e.dispose();this.scene.clear(),this.sourceUvs.clear()}}var h=e.i(861045);function f(e,t,r){return Math.min(r,Math.max(t,e))}function d(e,t,r){let i=f((r-e)/(t-e),0,1);return i*i*(3-2*i)}function p(e,t){return void 0!==e&&Number.isFinite(e)?f(Math.floor(e),16,1024):t}function m(e,t,r){let i=new Float32Array(e*t);for(let e=0;e<i.length;e+=1)i[e]=r();return{columns:e,rows:t,values:i}}function y(e,t,r){let i=f(t,0,1)*(e.columns-1),o=f(r,0,1)*(e.rows-1),a=Math.floor(i),n=Math.floor(o),s=Math.min(a+1,e.columns-1),l=Math.min(n+1,e.rows-1),u=d(0,1,i-a),c=d(0,1,o-n);return(e.values[n*e.columns+a]*(1-u)+e.values[n*e.columns+s]*u)*(1-c)+(e.values[l*e.columns+a]*(1-u)+e.values[l*e.columns+s]*u)*c}function v(e){return(e()+e()+e()+e()+e()+e()-3)/3}function g(e,t,r,i,o,a,n,s){let l=Math.max(a,.5),u=Math.max(0,Math.floor(i-l-1)),c=Math.min(t-1,Math.ceil(i+l+1)),h=Math.max(0,Math.floor(o-l-1)),f=Math.min(r-1,Math.ceil(o+l+1));for(let r=h;r<=f;r+=1)for(let a=u;a<=c;a+=1){let u=Math.hypot(a-i,r-o)/l;if(u>=1)continue;let c=function(e,t,r){let i=Math.imul(e+31*r,0x466f45d);return i^=Math.imul(t+17*r,0x127409f),(((i=Math.imul(i^i>>>13,0x4bf19f61))^i>>>16)>>>0)/0x100000000}(a,r,s);if(u>.42&&c<.3+.24*u)continue;let h=.52+.48*c,f=n*(1-d(.48,1,u))*h,p=r*t+a;e[p]=Math.max(e[p],f)}}function x(e,t,r){let i=function(e,t,r){let i,o=(i=r>>>0,()=>{let e=i+=0x6d2b79f5;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}),a=m(13,10,o),n=m(47,35,o),s=Array.from({length:7},()=>{let e=o()*Math.PI;return{centerX:.08+.84*o(),centerY:.08+.84*o(),cosine:Math.cos(e),frequency:8+18*o(),phase:o()*Math.PI*2,radiusX:.08+.18*o(),radiusY:.035+.09*o(),sine:Math.sin(e),strength:.035+.075*o()}}),l=new Float32Array(e*t);for(let r=0;r<t;r+=1){let i=r/Math.max(t-1,1);for(let t=0;t<e;t+=1){let u=t/Math.max(e-1,1),c=y(a,u,i),h=y(n,u,i),f=o(),p=d(.43,.74,.68*c+.32*h),m=.018+.032*c+.022*h+.012*f+p*(.038+.032*f);for(let e of s){let t=u-e.centerX,r=i-e.centerY,o=(t*e.cosine+r*e.sine)/e.radiusX,a=(-t*e.sine+r*e.cosine)/e.radiusY,n=o*o+a*a;if(n>=1)continue;let s=1-d(.18,1,Math.sqrt(n)),l=Math.pow(.5+.5*Math.sin((.72*o+a)*e.frequency+e.phase),8);m+=e.strength*s*(.18+.82*l)*(.5+.5*f)}let v=o();v>.965&&(m+=.5*Math.pow((v-.965)/.035,1.8)),l[r*e+t]=m}}let u=Array.from({length:18},()=>({x:o()*e,y:o()*t,spreadX:e*(.022+.095*o()),spreadY:t*(.018+.075*o())})),c=Math.max(32,Math.round(e*t/58));for(let i=0;i<c;i+=1){let a=o()*e,n=o()*t;if(.58>o()){let e=u[Math.floor(o()*u.length)];a=e.x+v(o)*e.spreadX,n=e.y+v(o)*e.spreadY}g(l,e,t,a,n,.52+1.15*Math.pow(o(),3),.24+.7*Math.pow(o(),1.8),r+i)}let h=Math.max(6,Math.round(e*t/4e3));for(let i=0;i<h;i+=1){let a=o()*e,n=o()*t,s=2+Math.floor(4*o()),u=.28+.5*o();for(let c=0;c<s;c+=1)g(l,e,t,a+3.5*v(o),n+3.5*v(o),1.2+3.8*o(),u*(.55+.45*o()),r+7*i+c)}let f=Math.max(3,Math.round(e*t/2e4));for(let i=0;i<f;i+=1){let a=o()*e,n=o()*t,s=o()*Math.PI*2,u=e*(.08+.22*o()),c=Math.max(1,Math.ceil(u/.7)),h=.07+.15*o();for(let f=0;f<=c;f+=1){if(.28>o())continue;let d=f/c,p=.9*v(o);g(l,e,t,a+Math.cos(s)*u*d-Math.sin(s)*p,n+Math.sin(s)*u*d+Math.cos(s)*p,.45+.45*o(),h*(.55+.45*o()),r+131*i+f)}}return l}(e,t,r),o=new Uint8Array(e*t*4);for(let e=0;e<i.length;e+=1){let t=Math.round(255*Math.pow(f(i[e],0,1),.94)),r=4*e;o[r]=t,o[r+1]=t,o[r+2]=t,o[r+3]=255}return o}var b=r;Object.freeze({animated:!0,enabled:!0,ghosts:.1,halo:.12,intensity:.3,secondary:.25,streakLength:1,streaks:.18,verticalStreaks:0});let w=Object.freeze({distortion:.68,drift:!0,driftStrength:.28,enabled:!0,grain:.031,procedural:0,texture:0}),M=`
  uniform sampler2D uParticleMotionTexture;
  uniform float uParticleMotionAge;
  uniform vec3 uPrimaryMotionUv;
  uniform vec3 uSecondaryMotionUvs[5];
  varying vec2 vPrimaryMotion;
  varying vec2 vSecondaryMotion[5];
  ${u._}
  vec2 particleOffset(vec3 particleUv) {
    if (particleUv.x < 0.0 || uParticleMotionAge >= ${u.u}.0) return vec2(0.0);
    return astraCoast(texture2D(uParticleMotionTexture, particleUv.xy), particleUv.z, uParticleMotionAge).xy * 0.5;
  }
  void mainSupport() {
    vPrimaryMotion = particleOffset(uPrimaryMotionUv);
    for (int i = 0; i < 5; i++) vSecondaryMotion[i] = particleOffset(uSecondaryMotionUvs[i]);
  }
`,S=`
  uniform sampler2D uDirtTexture;
  varying vec2 vPrimaryMotion;
  varying vec2 vSecondaryMotion[5];
  uniform vec2 uCenter;
  uniform float uAnimated;
  uniform float uAspect;
  uniform float uDirtyGlassEnabled;
  uniform float uDistortion;
  uniform float uDirtTextureAspect;
  uniform vec2 uDirtTextureOffset;
  uniform float uDirtTextureRotation;
  uniform float uFlareEnabled;
  uniform float uGhosts;
  uniform float uGrain;
  uniform float uHalo;
  uniform float uIntensity;
  uniform float uProceduralDirt;
  uniform vec2 uSecondaryCenters[5];
  uniform float uSecondaryIntensity;
  uniform float uSecondaryVisibility[5];
  uniform float uStreakLength;
  uniform float uStreaks;
  uniform float uTime;
  uniform float uTextureDirt;
  uniform float uVerticalStreaks;
  uniform float uVisibility;

  float astraHash(vec2 point) {
    return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float softDisc(vec2 point, float radius, float softness) {
    return 1.0 - smoothstep(radius - softness, radius + softness, length(point));
  }

  float softRing(vec2 point, float radius, float width) {
    float distanceToRing = abs(length(point) - radius);
    return 1.0 - smoothstep(width, width * 2.0, distanceToRing);
  }

  vec2 aspectCorrect(vec2 point) {
    point.x *= uAspect;
    return point;
  }

  vec2 coverTextureUv(vec2 uv, float viewportAspect, float textureAspect) {
    vec2 centeredUv = uv - 0.5;

    if (viewportAspect > textureAspect) {
      centeredUv.y *= textureAspect / viewportAspect;
    } else {
      centeredUv.x *= viewportAspect / textureAspect;
    }

    return centeredUv + 0.5;
  }

  float secondaryFlare(vec2 center, vec2 uv) {
    vec2 point = aspectCorrect(uv - center);
    float distanceToSource = length(point);
    // The matched particle and bloom already provide the sharp stellar core.
    // Optics should add only a soft halo and restrained glass streaks so a
    // tiny tracking difference can never read as a second, detached star.
    float nearHalo = exp(-distanceToSource * distanceToSource * 520.0) * 0.1;
    float halo = exp(-distanceToSource * 17.0) * 0.055;
    float horizontalWindow = 1.0 - smoothstep(
      uStreakLength * 0.72,
      uStreakLength,
      abs(point.x)
    );
    float verticalWindow = 1.0 - smoothstep(
      uStreakLength * 0.72,
      uStreakLength,
      abs(point.y)
    );
    horizontalWindow = mix(horizontalWindow, 1.0, step(0.99, uStreakLength));
    verticalWindow = mix(verticalWindow, 1.0, step(0.99, uStreakLength));
    float horizontalStreak = exp(-abs(point.y) * 360.0)
      * exp(-abs(point.x) * 10.0) * horizontalWindow * 0.24;
    float verticalStreak = exp(-abs(point.x) * 360.0)
      * exp(-abs(point.y) * 10.0) * verticalWindow * 0.24 * uVerticalStreaks;

    return nearHalo + halo + horizontalStreak + verticalStreak;
  }

  void mainImage(
    const in vec4 inputColor,
    const in vec2 uv,
    out vec4 outputColor
  ) {
    vec3 base = inputColor.rgb;
    vec2 movingCenter = uCenter + vPrimaryMotion;
    vec2 source = aspectCorrect(uv - movingCenter);
    float sourceDistance = length(source);

    float core = exp(-sourceDistance * sourceDistance * 480.0) * 0.18;
    float halo = exp(-sourceDistance * 11.5) * uHalo;
    halo += softRing(source, 0.105, 0.006) * 0.05 * uHalo;

    float horizontalWindow = 1.0 - smoothstep(
      uStreakLength * 0.72,
      uStreakLength,
      abs(source.x)
    );
    float verticalWindow = 1.0 - smoothstep(
      uStreakLength * 0.72,
      uStreakLength,
      abs(source.y)
    );
    horizontalWindow = mix(horizontalWindow, 1.0, step(0.99, uStreakLength));
    verticalWindow = mix(verticalWindow, 1.0, step(0.99, uStreakLength));
    float horizontalStreak = exp(-abs(source.y) * 310.0)
      * exp(-abs(source.x) * 7.5) * horizontalWindow;
    float softHorizontalStreak = exp(-abs(source.y) * 78.0)
      * exp(-abs(source.x) * 5.2) * horizontalWindow * 0.16;
    float verticalStreak = exp(-abs(source.x) * 310.0)
      * exp(-abs(source.y) * 7.5) * verticalWindow;
    float softVerticalStreak = exp(-abs(source.x) * 78.0)
      * exp(-abs(source.y) * 5.2) * verticalWindow * 0.16;
    float streak = (
      horizontalStreak +
      softHorizontalStreak +
      (verticalStreak + softVerticalStreak) * uVerticalStreaks
    ) * uStreaks;

    vec2 opticalAxis = vec2(0.5) - movingCenter;
    vec2 ghostA = aspectCorrect(uv - (movingCenter + opticalAxis * 0.82));
    vec2 ghostB = aspectCorrect(uv - (movingCenter + opticalAxis * 1.38));
    vec2 ghostC = aspectCorrect(uv - (movingCenter + opticalAxis * 1.82));
    float ghosts = 0.0;
    ghosts += softDisc(ghostA, 0.016, 0.014) * 0.18;
    ghosts += softRing(ghostB, 0.046, 0.006) * 0.11;
    ghosts += softDisc(ghostC, 0.025, 0.02) * 0.08;
    ghosts *= uGhosts;

    // Source motion owns the animation. An independent optical pulse made the
    // flare breathe against its matched particle and exposed tiny offsets.
    float flare = (core + halo + streak + ghosts) * uIntensity;
    float secondary = 0.0;
    float secondaryDirtHalo = 0.0;
    for (int i = 0; i < ASTRA_SECONDARY_SOURCES; i++) {
      vec2 secondaryCenter = uSecondaryCenters[i] + vSecondaryMotion[i];
      secondary += secondaryFlare(secondaryCenter, uv)
        * uSecondaryVisibility[i];
      secondaryDirtHalo += exp(
        -length(aspectCorrect(uv - secondaryCenter)) * 10.0
      ) * uSecondaryVisibility[i];
    }
    secondary *= uIntensity * uSecondaryIntensity;
    vec3 flareColor = vec3(0.956, 0.956, 0.956)
      * (flare * uVisibility + secondary) * uFlareEnabled;

    vec3 opticalColor = base + flareColor;
    float baseLuminance = dot(base, vec3(0.2126, 0.7152, 0.0722));
    float reveal = smoothstep(0.025, 0.72, baseLuminance);
    vec2 driftingDirtUv = uv - 0.5;
    float dirtRotationCos = cos(uDirtTextureRotation);
    float dirtRotationSin = sin(uDirtTextureRotation);
    driftingDirtUv = mat2(
      dirtRotationCos,
      -dirtRotationSin,
      dirtRotationSin,
      dirtRotationCos
    ) * driftingDirtUv;
    driftingDirtUv += uDirtTextureOffset;
    vec2 dirtTextureUv = clamp(coverTextureUv(
      driftingDirtUv + 0.5,
      uAspect,
      uDirtTextureAspect
    ), vec2(0.001), vec2(0.999));
    vec3 dirtTextureColor = texture2D(uDirtTexture, dirtTextureUv).rgb;
    float dirtTextureLuminance = dot(
      dirtTextureColor,
      vec3(0.2126, 0.7152, 0.0722)
    );
    float photographicDirt = smoothstep(0.1, 0.72, dirtTextureLuminance);
    // The generated map already contains broad clouds, wipe marks, and fine
    // grit. A softer transfer of the same field replaces two four-octave FBM
    // evaluations that previously repeated that work for every screen pixel.
    float proceduralDirt = smoothstep(0.025, 0.32, dirtTextureLuminance);
    float textureDirtAmount = uTextureDirt * uDirtyGlassEnabled;
    float proceduralDirtAmount = uProceduralDirt * uDirtyGlassEnabled;
    float dirtMask = clamp(
      photographicDirt * textureDirtAmount +
      proceduralDirt * proceduralDirtAmount,
      0.0,
      1.0
    );
    float dirtVariation = clamp(
      (photographicDirt - 0.4) * textureDirtAmount +
      (proceduralDirt - 0.4) * proceduralDirtAmount,
      -0.7,
      0.9
    );
    // Dirt responds to the rendered scene, not to the flare it is currently
    // generating. This removes the feedback-like pop at transition peaks.
    float dirtReveal = smoothstep(0.008, 0.2, baseLuminance)
      * (1.0 - smoothstep(0.9, 3.0, baseLuminance) * 0.68);
    float primaryDirtHalo = exp(-sourceDistance * 6.5) * uVisibility;
    float dirtHalo = (
      primaryDirtHalo + secondaryDirtHalo * uSecondaryIntensity
    ) * uIntensity * uFlareEnabled;

    #if ASTRA_DISTORTION == 1
    vec2 warpUvX = dirtTextureUv * vec2(0.72, 0.78) + vec2(0.17, 0.08);
    vec2 warpUvY = vec2(1.0 - dirtTextureUv.y, dirtTextureUv.x)
      * vec2(0.74, 0.7) + vec2(0.12, 0.16);
    float warpSampleX = texture2D(
      uDirtTexture,
      warpUvX
    ).r;
    float warpSampleY = texture2D(
      uDirtTexture,
      warpUvY
    ).r;
    vec2 warpField = clamp(
      (vec2(warpSampleX, warpSampleY) - dirtTextureLuminance) * 6.0,
      vec2(-0.5),
      vec2(0.5)
    );
    vec2 warp = warpField
      * vec2(1.0 / max(uAspect, 0.001), 1.0)
      * uDistortion * 0.004;
    vec3 warpedBase = texture2D(
      inputBuffer,
      clamp(uv + warp, vec2(0.001), vec2(0.999))
    ).rgb;
    opticalColor += (warpedBase - base)
      * reveal * uDirtyGlassEnabled * 0.55;
    #endif
    opticalColor *= 1.0 + dirtVariation
      * dirtReveal * 0.82;
    opticalColor += vec3(max(dirtVariation, 0.0))
      * dirtReveal
      * (0.022 + min(baseLuminance, 0.8) * 0.055);
    opticalColor += vec3(0.956)
      * dirtHalo
      * dirtMask * 0.14;

    float grain = astraHash(floor(uv * vec2(1536.0, 1024.0)));
    opticalColor += vec3((grain - 0.5) * uGrain)
      * (0.18 + reveal * 0.82) * uDirtyGlassEnabled;

    outputColor = vec4(max(opticalColor, vec3(0.0)), inputColor.a);
  }
`;function A(e){if(!Number.isFinite(e.x)||!Number.isFinite(e.y)||e.z<-1||e.z>1)return 0;let t=Math.max(Math.abs(e.x),Math.abs(e.y));return 1-i.rB.smoothstep(t,.88,1.08)}function k(e,t,r){if(!t)return;let o=e.x,a=e.y,n=2*i.rB.clamp(t.config.radius,32,360)/Math.max(r,1),s=Math.hypot(o-t.lensPointer.x,a-t.lensPointer.y),l=1+(1-i.rB.smoothstep(s,0,n))*Math.max(t.lensStrength,0)*i.rB.clamp(t.config.magnification,-.3,.8);e.x=t.lensPointer.x+(o-t.lensPointer.x)*l,e.y=t.lensPointer.y+(a-t.lensPointer.y)*l}class T extends b.x{parameters;dirtDriftOffset=new i.wq;dirtDriftRotation=0;projectedPosition=new i.cE;secondaryProjectedPositions=Array.from({length:5},()=>new i.cE);animated;viewportAspect=1;viewportHeight=1;constructor(e,t,r=w,o={}){var a,n,s,l;let c,h=(n=e,s=t,l=r,{uParticleMotionTexture:new i.MY(null),uParticleMotionAge:new i.MY(u.u),uPrimaryMotionUv:new i.MY(new i.cE(-1,-1,1)),uSecondaryMotionUvs:new i.MY(Array.from({length:5},()=>new i.cE(-1,-1,1))),uAnimated:new i.MY(Number(n.animated)),uAspect:new i.MY(1),uCenter:new i.MY(new i.wq(.5,.5)),uDirtTexture:new i.MY(s),uDirtTextureAspect:new i.MY((c=s.image,c?.width&&c.height?c.width/c.height:2/3)),uDirtTextureOffset:new i.MY(new i.wq),uDirtTextureRotation:new i.MY(0),uDirtyGlassEnabled:new i.MY(Number(l.enabled)),uDistortion:new i.MY(l.distortion),uFlareEnabled:new i.MY(Number(n.enabled)),uGhosts:new i.MY(n.ghosts),uGrain:new i.MY(l.grain),uHalo:new i.MY(n.halo),uIntensity:new i.MY(n.intensity),uProceduralDirt:new i.MY(l.procedural),uSecondaryCenters:new i.MY(Array.from({length:5},()=>new i.wq(-2,-2))),uSecondaryIntensity:new i.MY(n.secondary),uSecondaryVisibility:new i.MY(Array.from({length:5},()=>0)),uStreakLength:new i.MY(n.streakLength),uStreaks:new i.MY(n.streaks),uTime:new i.MY(0),uTextureDirt:new i.MY(l.texture),uVerticalStreaks:new i.MY(n.verticalStreaks),uVisibility:new i.MY(1)});super("AstraLensFlare",S,{blendFunction:b.d.NORMAL,vertexShader:M,defines:new Map([["ASTRA_SECONDARY_SOURCES",String(void 0!==(a=o.secondarySourceCount)&&Number.isFinite(a)?i.rB.clamp(Math.floor(a),0,5):5)],["ASTRA_DISTORTION",!1===o.distortion?"0":"1"]]),uniforms:new Map(Object.entries(h))}),this.parameters=h,this.animated=e.animated}setConfig(e){this.animated=e.animated,this.uniform("uAnimated").value=Number(this.animated),this.uniform("uFlareEnabled").value=Number(e.enabled),this.uniform("uGhosts").value=e.ghosts,this.uniform("uHalo").value=e.halo,this.uniform("uIntensity").value=e.intensity,this.uniform("uSecondaryIntensity").value=e.secondary,this.uniform("uStreakLength").value=e.streakLength,this.uniform("uStreaks").value=e.streaks,this.uniform("uVerticalStreaks").value=e.verticalStreaks}setDirtyGlass(e){this.uniform("uDirtyGlassEnabled").value=Number(e.enabled),this.uniform("uDistortion").value=e.distortion,this.uniform("uGrain").value=e.grain,this.uniform("uProceduralDirt").value=e.procedural,this.uniform("uTextureDirt").value=e.texture}updateDirtDrift(e,t,r,o,a){let n=o.drift&&!a?i.rB.clamp(o.driftStrength,0,1):0;this.dirtDriftOffset.set(-(.032*Math.sin(t+.35*r))*n,.032*Math.sin(e-.2*r)*n),this.dirtDriftRotation=-(.055*Math.sin(r+.5*t))*n,this.uniform("uDirtTextureOffset").value.copy(this.dirtDriftOffset),this.uniform("uDirtTextureRotation").value=this.dirtDriftRotation}setViewport(e,t){this.viewportAspect=Math.max(e,1)/Math.max(t,1),this.viewportHeight=Math.max(t,1),this.uniform("uAspect").value=this.viewportAspect}setParticleMotion(e,t,r,i){this.uniform("uParticleMotionTexture").value=e,this.uniform("uParticleMotionAge").value=t;let o=this.uniform("uPrimaryMotionUv").value;r?o.copy(r):o.set(-1,-1,1);for(let e=0;e<5;e++){let t=i[e],r=this.uniform("uSecondaryMotionUvs").value[e];t?r.copy(t):r.set(-1,-1,1)}}updateSources(e,t,r,o,a,n=1,s){r.updateMatrixWorld(),e.getWorldPosition(this.projectedPosition).project(r),k(this.projectedPosition,s,this.viewportHeight),this.uniform("uCenter").value.set(.5*this.projectedPosition.x+.5,.5*this.projectedPosition.y+.5),this.uniform("uTime").value=a?0:o,this.uniform("uAnimated").value=Number(!a&&this.animated),this.uniform("uVisibility").value=A(this.projectedPosition)*i.rB.clamp(n,0,1)*i.rB.clamp(e.scale.x,0,1);let l=this.uniform("uSecondaryCenters").value,u=this.uniform("uSecondaryVisibility").value;for(let e=0;e<5;e+=1){let o=t[e],a=this.secondaryProjectedPositions[e],n=l[e];if(!o){n.set(-2,-2),u[e]=0;continue}o.getWorldPosition(a).project(r),k(a,s,this.viewportHeight),n.set(.5*a.x+.5,.5*a.y+.5),u[e]=i.rB.clamp(o.scale.x,0,1)*A(a)}}uniform(e){return this.parameters[e]}}function C(e,t,r,i){let[o,a]=e.getDpr(),n=Number.isFinite(a)?Math.min(1.5,Math.max(.1,a)):1;void 0!==r&&void 0!==i&&Number.isFinite(r)&&Number.isFinite(i)&&r>0&&i>0&&(n=Math.min(n,Math.max(.5,Math.sqrt(24e5/(r*i)))));let s=Number.isFinite(o)?Math.min(n,Math.max(.1,o)):Math.min(n,1),l=Math.min(n,Math.max(s,Number.isFinite(t)?t:1));return Math.min(n,Math.max(.1,Math.floor(100*l)/100))}function P(e){try{e?.dispose()}catch{}}function D(e){return Number.isFinite(e)?Math.max(1,Math.floor(e)):1}e.s(["createAstraRenderer",0,function(e,a,n,s={}){let u,f,d,m,y,v,g,b,w,M=()=>e.ownerDocument.defaultView?.devicePixelRatio??1,S=function(e,t=1,r,i){let o=e.canUseWebGL(),a=o?e.getPostprocessing():"none",n=o&&e.getAntialias(),s=e.getMaxParticleCount(),l=e.getMaxShaderSamples(),u="full"===a;return{available:o,tier:o?e.tier:0,pixelRatio:C(e,t,r,i),antialias:n,maxParticleCount:o&&Number.isFinite(s)?Math.max(0,Math.floor(s)):0,continuousMotion:o&&e.shouldUseContinuousMotion(),postprocessing:a,multisampling:"none"!==a&&n?2:0,bloomLevels:u?5:3*("selective"===a),bloomResolutionScale:u||"selective"===a?.5:0,optics:u?{secondarySourceCount:l>=16?5:l>=8?3:1,distortion:l>=16}:null}}(n,M(),e.clientWidth||void 0,e.clientHeight||void 0);if(!S.available)throw Error("Astra requires a supported WebGL renderer profile.");let A=!1,k=new Set,R=new Set,L=new WeakSet,q=new i.P6,U=new i.C9,z=new i.C9,E=new i.Sc(-1,1,1,-1,.1,40);E.position.set(0,1.2,12),q.background=new i.Es(0),q.add(U),U.add(z);let I=()=>{},N=new Promise(e=>{I=e});function O(e=!0){I(),e&&!A&&s.invalidate?.()}function Y(){if(!A){for(let e of(A=!0,O(!1),k))P(e);for(let e of(k.clear(),P(f),f=void 0,P(d),[...R]))R.delete(e),L.has(e)||(L.add(e),P(e)),e.image=null;m=void 0,y=void 0,v=void 0,g=void 0,b=void 0,w=void 0,z.clear(),U.clear(),q.clear(),P(u)}}function B(e){return k.add(e),e}function W(e){if(f)try{f.addPass(e)}finally{f.passes.includes(e)&&k.delete(e)}}try{let s,P=u=new o.T({canvas:e,alpha:!1,antialias:S.antialias,depth:!1,powerPreference:"high-performance"});P.debug.checkShaderErrors=!0,P.debug.onShaderError=(e,t,r,i)=>{let o=[e.getProgramInfoLog(t),e.getShaderInfoLog(r),e.getShaderInfoLog(i)].filter(Boolean).join("\n");throw Error(`Astra shader compilation failed. ${o}`)},P.outputColorSpace=i.nj,P.toneMapping="none"===S.postprocessing?i.c2:i.rK,P.toneMappingExposure=1,P.setClearColor(0,1),P.setPixelRatio(S.pixelRatio);let L=d=(0,h.z)(a,{tier:S.tier,maxParticleCount:S.maxParticleCount,pixelRatio:S.pixelRatio,trackOpticalSources:null!==S.optics});for(let e of(z.add(L.group),L.pathLayers))e.starMaterial.uniforms.uBackgroundModelMatrix.value=U.matrixWorld;let I=P.extensions.has("EXT_color_buffer_float")&&P.extensions.has("KHR_parallel_shader_compile")?B(new c(L)):void 0,V=I?.sourceUvs.get(L.coreSource),H=L.secondarySources.map(e=>I?.sourceUvs.get(e));L.particleMotionEnabled=!!I;let _=!1;if("none"===S.postprocessing)for(let e of new Set([...L.pathLayers.flatMap(e=>e.dustMaterial?[e.starMaterial,e.dustMaterial]:[e.starMaterial])]))e.toneMapped=!0,e.fragmentShader=`${e.fragmentShader.replace("void main()","void astraLinearMain()")}
          void main() {
            astraLinearMain();
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `;if("none"!==S.postprocessing){f=new r.h(P,{depthBuffer:!1,frameBufferType:i.HN,multisampling:S.multisampling}),W(B(new r.K(q,E)));let e=[y=B(new l({blendFunction:r.d.ADD,intensity:a.bloomIntensity,levels:S.bloomLevels,luminanceSmoothing:.18,luminanceThreshold:a.bloomThreshold,mipmapBlur:!0,radius:.72}))];if(S.optics){let r=function(e={}){let r=p(e.width,256),o=p(e.height,192),a=void 0!==e.seed&&Number.isFinite(e.seed)?Math.floor(e.seed):0xa57ad175,n=256===r&&192===o&&0xa57ad175===a?t??=x(r,o,a):x(r,o,a),s=new i.U7(n,r,o,i.W1);return s.name="Astra procedural lens dirt",s.colorSpace=i.Ik,s.flipY=!1,s.magFilter=i.VV,s.minFilter=i.VV,s.generateMipmaps=!1,s.wrapS=i.Jr,s.wrapT=i.Jr,s.needsUpdate=!0,s}();R.add(r),m=B(new T(a.lensFlare,r,a.dirtyGlass,S.optics)),e.push(m)}e.push(B(new r.N({mode:r.F.ACES_FILMIC})));let o=B(new r._(E,...e));for(let t of e)k.delete(t);W(o)}function F(e,t,r=M()){if(A)return;let i=D(e),o=D(t),a=C(n,r,i,o);for(let e of(P.setDrawingBufferSize(i,o,a),I?.reset(),E.left=-i/2,E.right=i/2,E.top=o/2,E.bottom=-o/2,E.updateProjectionMatrix(),f?.setSize(i,o,!1),y&&S.bloomResolutionScale<1&&y.setSize(D(i*a*S.bloomResolutionScale),D(o*a*S.bloomResolutionScale)),m?.setViewport(i,o),L.pathLayers))e.starMaterial.uniforms.uPixelRatio.value=a,e.dustMaterial&&(e.dustMaterial.uniforms.uPixelRatio.value=a)}F(e.clientWidth,e.clientHeight);let j=Object.create(P);j.render=(e,t)=>{P.compile(e,t)};let G=P.getRenderTarget();try{if(f)for(let e of f.passes)e.enabled&&e.render(j,f.inputBuffer,f.outputBuffer,0,!1);else j.render(q,E)}finally{P.setRenderTarget(G)}let X=P.extensions.get("KHR_parallel_shader_compile");if(X){let e=P.getContext(),t=(P.info.programs??[]).map(({program:e})=>e),r=0,i=()=>{A||(t.every(t=>e.getProgramParameter(t,X.COMPLETION_STATUS_KHR))?O():r=requestAnimationFrame(i))};B({dispose:()=>cancelAnimationFrame(r)}),r=requestAnimationFrame(i)}else O();return{field:L,camera:E,animationRoot:U,spinRoot:z,quality:S,ready:N,resize:F,render:function(t,r,o=a,n=!S.continuousMotion){var l,u,c,h;if(A)return;let d=Number.isFinite(t)?i.rB.clamp(t,0,.05):0;if(I&&r.particleMotion){s=r.particleMotion;let t=e.ownerDocument.defaultView;if(!_&&!n&&o.interaction.particleRepel&&"none"!==o.interactionMode&&t?.requestIdleCallback&&t.matchMedia?.("(any-hover: hover)")?.matches){_=!0;let r=t.requestIdleCallback(()=>{A||"visible"!==e.ownerDocument.visibilityState||s?.scrollCooldown!==0||I.prepare(P,E)});B({dispose:()=>t.cancelIdleCallback(r)})}I.update(P,E,r.particleMotion),m?.setParticleMotion(I.texture.value,I.age.value,V,H)}if(y&&(v!==o.bloomIntensity||g!==o.bloomThreshold)&&(v=o.bloomIntensity,g=o.bloomThreshold,y.intensity=o.bloomIntensity,y.luminanceMaterial.threshold=o.bloomThreshold),m&&(l=b,u=o.lensFlare,l?.animated!==u.animated||l.enabled!==u.enabled||l.ghosts!==u.ghosts||l.halo!==u.halo||l.intensity!==u.intensity||l.secondary!==u.secondary||l.streakLength!==u.streakLength||l.streaks!==u.streaks||l.verticalStreaks!==u.verticalStreaks)&&(m.setConfig(o.lensFlare),b={...o.lensFlare}),m&&(c=w,h=o.dirtyGlass,c?.distortion!==h.distortion||c.drift!==h.drift||c.driftStrength!==h.driftStrength||c.enabled!==h.enabled||c.grain!==h.grain||c.procedural!==h.procedural||c.texture!==h.texture)&&(m.setDirtyGlass(o.dirtyGlass),w={...o.dirtyGlass}),m){let e=i.rB.clamp(r.scrollProgress,0,1),t=o.scrollEffects?i.rB.smootherstep(e,.5,1):0;m.updateSources(L.coreSource,L.secondarySources,E,n?0:r.elapsed,n,o.showCenterCluster?1-t:0,{config:o.interaction,lensPointer:r.lensPointer,lensStrength:"depth-lens"===o.interactionMode?r.lensStrength:0}),m.updateDirtDrift(z.rotation.x,z.rotation.y,z.rotation.z,o.dirtyGlass,n)}f?f.render(d):P.render(q,E)},dispose:Y}}catch(e){Y();try{u?.forceContextLoss()}catch{}throw e}}],947344)},63295,e=>{var t=e.i(695418);let r=t.nj;class i extends t.cD{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,r,i,o){let a=this,n=new t.qJ(a.manager);n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(t){try{r(a.parse(t))}catch(t){o?o(t):console.error(t),a.manager.itemError(e)}},i,o)}parse(e){let i=this;function o(e,t,r,i,o,n,s,l){if(0==t||0==r)return void e.lineTo(l.x,l.y);i=i*Math.PI/180,t=Math.abs(t),r=Math.abs(r);let u=(s.x-l.x)/2,c=(s.y-l.y)/2,h=Math.cos(i)*u+Math.sin(i)*c,f=-Math.sin(i)*u+Math.cos(i)*c,d=t*t,p=r*r,m=h*h,y=f*f,v=m/d+y/p;if(v>1){let e=Math.sqrt(v);t*=e,r*=e,d=t*t,p=r*r}let g=d*y+p*m,x=Math.sqrt(Math.max(0,(d*p-g)/g));o===n&&(x=-x);let b=x*t*f/r,w=-x*r*h/t,M=Math.cos(i)*b-Math.sin(i)*w+(s.x+l.x)/2,S=Math.sin(i)*b+Math.cos(i)*w+(s.y+l.y)/2,A=a(1,0,(h-b)/t,(f-w)/r),k=a((h-b)/t,(f-w)/r,(-h-b)/t,(-f-w)/r)%(2*Math.PI);e.currentPath.absellipse(M,S,t,r,A,A+k,0===n,i)}function a(e,t,r,i){let o=Math.sqrt(e*e+t*t)*Math.sqrt(r*r+i*i),a=Math.acos(Math.max(-1,Math.min(1,(e*r+t*i)/o)));return e*i-t*r<0&&(a=-a),a}function n(e,t){t=Object.assign({},t);let r={};if(e.hasAttribute("class")){let t=e.getAttribute("class").split(/\s/).filter(Boolean).map(e=>e.trim());for(let e=0;e<t.length;e++)r=Object.assign(r,m["."+t[e]])}function i(i,o,a){void 0===a&&(a=function(e){return e.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),e}),e.hasAttribute(i)&&(t[o]=a(e.getAttribute(i))),r[i]&&(t[o]=a(r[i])),e.style&&""!==e.style[i]&&(t[o]=a(e.style[i]))}function o(e){return Math.max(0,Math.min(1,c(e)))}function a(e){return Math.max(0,c(e))}return e.hasAttribute("id")&&(r=Object.assign(r,m["#"+e.getAttribute("id")])),i("fill","fill"),i("fill-opacity","fillOpacity",o),i("fill-rule","fillRule"),i("opacity","opacity",o),i("stroke","stroke"),i("stroke-opacity","strokeOpacity",o),i("stroke-width","strokeWidth",a),i("stroke-linejoin","strokeLineJoin"),i("stroke-linecap","strokeLineCap"),i("stroke-miterlimit","strokeMiterLimit",a),i("visibility","visibility"),t}function s(e,t,r){let i;if("string"!=typeof e)throw TypeError("Invalid input: "+typeof e);let o=/[ \t\r\n]/,a=/[\d]/,n=/[-+]/,s=/\./,l=/,/,u=/e/i,c=/[01]/,h=0,f=!0,d="",p="",m=[];function y(e,t,r){let i=SyntaxError('Unexpected character "'+e+'" at index '+t+".");throw i.partial=r,i}function v(){""!==d&&(""===p?m.push(Number(d)):m.push(Number(d)*Math.pow(10,Number(p)))),d="",p=""}let g=e.length;for(let x=0;x<g;x++){if(i=e[x],Array.isArray(t)&&t.includes(m.length%r)&&c.test(i)){h=1,d=i,v();continue}if(0===h){if(o.test(i))continue;if(a.test(i)||n.test(i)){h=1,d=i;continue}if(s.test(i)){h=2,d=i;continue}l.test(i)&&(f&&y(i,x,m),f=!0)}if(1===h){if(a.test(i)){d+=i;continue}if(s.test(i)){d+=i,h=2;continue}if(u.test(i)){h=3;continue}n.test(i)&&1===d.length&&n.test(d[0])&&y(i,x,m)}if(2===h){if(a.test(i)){d+=i;continue}if(u.test(i)){h=3;continue}s.test(i)&&"."===d[d.length-1]&&y(i,x,m)}if(3===h){if(a.test(i)){p+=i;continue}if(n.test(i)){if(""===p){p+=i;continue}1===p.length&&n.test(p)&&y(i,x,m)}}o.test(i)?(v(),h=0,f=!1):l.test(i)?(v(),h=0,f=!0):n.test(i)?(v(),h=1,d=i):s.test(i)?(v(),h=2,d=i):y(i,x,m)}return v(),m}let l=["mm","cm","in","pt","pc","px"],u={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:12,pc:1,px:-1},px:{px:1}};function c(e){let t,r="px";if("string"==typeof e||e instanceof String)for(let t=0,i=l.length;t<i;t++){let i=l[t];if(e.endsWith(i)){r=i,e=e.substring(0,e.length-i.length);break}}return"px"===r&&"px"!==i.defaultUnit?t=u.in[i.defaultUnit]/i.defaultDPI:(t=u[r][i.defaultUnit])<0&&(t=u[r].in*i.defaultDPI),t*parseFloat(e)}function h(e){let t=e.elements;return t[0]*t[4]-t[1]*t[3]<0}function f(e){let t=e.elements;return Math.sqrt(t[0]*t[0]+t[1]*t[1])}function d(e){let t=e.elements;return Math.sqrt(t[3]*t[3]+t[4]*t[4])}let p=[],m={},y=[],v=new t.hm,g=new t.hm,x=new t.hm,b=new t.hm,w=new t.wq,M=new t.cE,S=new t.hm,A=new DOMParser().parseFromString(e,"image/svg+xml");return!function e(i,a){var l,u,A,k,T,C;if(1!==i.nodeType)return;let P=function(e){if(!(e.hasAttribute("transform")||"use"===e.nodeName&&(e.hasAttribute("x")||e.hasAttribute("y"))))return null;let r=function(e){let r=new t.hm;if("use"===e.nodeName&&(e.hasAttribute("x")||e.hasAttribute("y"))){let t=c(e.getAttribute("x")),i=c(e.getAttribute("y"));r.translate(t,i)}if(e.hasAttribute("transform")){let t=e.getAttribute("transform").split(")");for(let e=t.length-1;e>=0;e--){let i=t[e].trim();if(""===i)continue;let o=i.indexOf("("),a=i.length;if(o>0&&o<a){let e=i.slice(0,o),t=s(i.slice(o+1));switch(v.identity(),e){case"translate":if(t.length>=1){let e=t[0],r=0;t.length>=2&&(r=t[1]),v.translate(e,r)}break;case"rotate":if(t.length>=1){let e=0,r=0,i=0;e=t[0]*Math.PI/180,t.length>=3&&(r=t[1],i=t[2]),g.makeTranslation(-r,-i),x.makeRotation(e),b.multiplyMatrices(x,g),g.makeTranslation(r,i),v.multiplyMatrices(g,b)}break;case"scale":if(t.length>=1){let e=t[0],r=e;t.length>=2&&(r=t[1]),v.scale(e,r)}break;case"skewX":1===t.length&&v.set(1,Math.tan(t[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":1===t.length&&v.set(1,0,0,Math.tan(t[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":6===t.length&&v.set(t[0],t[2],t[4],t[1],t[3],t[5],0,0,1)}}r.premultiply(v)}}return r}(e);return y.length>0&&r.premultiply(y[y.length-1]),S.copy(r),y.push(r),r}(i),D=!1,R=null;switch(i.nodeName){case"svg":case"g":a=n(i,a);break;case"style":!function(e){if(e.sheet&&e.sheet.cssRules&&e.sheet.cssRules.length)for(let t=0;t<e.sheet.cssRules.length;t++){let r=e.sheet.cssRules[t];if(1!==r.type)continue;let i=r.selectorText.split(/,/gm).filter(Boolean).map(e=>e.trim());for(let e=0;e<i.length;e++){let t=Object.fromEntries(Object.entries(r.style).filter(([,e])=>""!==e));m[i[e]]=Object.assign(m[i[e]]||{},t)}}}(i);break;case"path":a=n(i,a),i.hasAttribute("d")&&(R=function(e){let r=new t.RC,i=new t.wq,a=new t.wq,n=new t.wq,l=!0,u=!1,c=e.getAttribute("d");if(""===c||"none"===c)return null;let h=c.match(/[a-df-z][^a-df-z]*/ig);for(let e=0,t=h.length;e<t;e++){var f,d,p,m,y,v,g,x;let t,c=h[e],b=c.charAt(0),w=c.slice(1).trim();switch(!0===l&&(u=!0,l=!1),b){case"M":t=s(w);for(let e=0,o=t.length;e<o;e+=2)i.x=t[e+0],i.y=t[e+1],a.x=i.x,a.y=i.y,0===e?r.moveTo(i.x,i.y):r.lineTo(i.x,i.y),0===e&&n.copy(i);break;case"H":t=s(w);for(let e=0,o=t.length;e<o;e++)i.x=t[e],a.x=i.x,a.y=i.y,r.lineTo(i.x,i.y),0===e&&!0===u&&n.copy(i);break;case"V":t=s(w);for(let e=0,o=t.length;e<o;e++)i.y=t[e],a.x=i.x,a.y=i.y,r.lineTo(i.x,i.y),0===e&&!0===u&&n.copy(i);break;case"L":t=s(w);for(let e=0,o=t.length;e<o;e+=2)i.x=t[e+0],i.y=t[e+1],a.x=i.x,a.y=i.y,r.lineTo(i.x,i.y),0===e&&!0===u&&n.copy(i);break;case"C":t=s(w);for(let e=0,o=t.length;e<o;e+=6)r.bezierCurveTo(t[e+0],t[e+1],t[e+2],t[e+3],t[e+4],t[e+5]),a.x=t[e+2],a.y=t[e+3],i.x=t[e+4],i.y=t[e+5],0===e&&!0===u&&n.copy(i);break;case"S":t=s(w);for(let e=0,o=t.length;e<o;e+=4){r.bezierCurveTo((f=i.x,f-(a.x-f)),(d=i.y,d-(a.y-d)),t[e+0],t[e+1],t[e+2],t[e+3]),a.x=t[e+0],a.y=t[e+1],i.x=t[e+2],i.y=t[e+3],0===e&&!0===u&&n.copy(i)}break;case"Q":t=s(w);for(let e=0,o=t.length;e<o;e+=4)r.quadraticCurveTo(t[e+0],t[e+1],t[e+2],t[e+3]),a.x=t[e+0],a.y=t[e+1],i.x=t[e+2],i.y=t[e+3],0===e&&!0===u&&n.copy(i);break;case"T":t=s(w);for(let e=0,o=t.length;e<o;e+=2){let o=(p=i.x,p-(a.x-p)),s=(m=i.y,m-(a.y-m));r.quadraticCurveTo(o,s,t[e+0],t[e+1]),a.x=o,a.y=s,i.x=t[e+0],i.y=t[e+1],0===e&&!0===u&&n.copy(i)}break;case"A":t=s(w,[3,4],7);for(let e=0,s=t.length;e<s;e+=7){if(t[e+5]==i.x&&t[e+6]==i.y)continue;let s=i.clone();i.x=t[e+5],i.y=t[e+6],a.x=i.x,a.y=i.y,o(r,t[e],t[e+1],t[e+2],t[e+3],t[e+4],s,i),0===e&&!0===u&&n.copy(i)}break;case"m":t=s(w);for(let e=0,o=t.length;e<o;e+=2)i.x+=t[e+0],i.y+=t[e+1],a.x=i.x,a.y=i.y,0===e?r.moveTo(i.x,i.y):r.lineTo(i.x,i.y),0===e&&n.copy(i);break;case"h":t=s(w);for(let e=0,o=t.length;e<o;e++)i.x+=t[e],a.x=i.x,a.y=i.y,r.lineTo(i.x,i.y),0===e&&!0===u&&n.copy(i);break;case"v":t=s(w);for(let e=0,o=t.length;e<o;e++)i.y+=t[e],a.x=i.x,a.y=i.y,r.lineTo(i.x,i.y),0===e&&!0===u&&n.copy(i);break;case"l":t=s(w);for(let e=0,o=t.length;e<o;e+=2)i.x+=t[e+0],i.y+=t[e+1],a.x=i.x,a.y=i.y,r.lineTo(i.x,i.y),0===e&&!0===u&&n.copy(i);break;case"c":t=s(w);for(let e=0,o=t.length;e<o;e+=6)r.bezierCurveTo(i.x+t[e+0],i.y+t[e+1],i.x+t[e+2],i.y+t[e+3],i.x+t[e+4],i.y+t[e+5]),a.x=i.x+t[e+2],a.y=i.y+t[e+3],i.x+=t[e+4],i.y+=t[e+5],0===e&&!0===u&&n.copy(i);break;case"s":t=s(w);for(let e=0,o=t.length;e<o;e+=4){r.bezierCurveTo((y=i.x,y-(a.x-y)),(v=i.y,v-(a.y-v)),i.x+t[e+0],i.y+t[e+1],i.x+t[e+2],i.y+t[e+3]),a.x=i.x+t[e+0],a.y=i.y+t[e+1],i.x+=t[e+2],i.y+=t[e+3],0===e&&!0===u&&n.copy(i)}break;case"q":t=s(w);for(let e=0,o=t.length;e<o;e+=4)r.quadraticCurveTo(i.x+t[e+0],i.y+t[e+1],i.x+t[e+2],i.y+t[e+3]),a.x=i.x+t[e+0],a.y=i.y+t[e+1],i.x+=t[e+2],i.y+=t[e+3],0===e&&!0===u&&n.copy(i);break;case"t":t=s(w);for(let e=0,o=t.length;e<o;e+=2){let o=(g=i.x,g-(a.x-g)),s=(x=i.y,x-(a.y-x));r.quadraticCurveTo(o,s,i.x+t[e+0],i.y+t[e+1]),a.x=o,a.y=s,i.x=i.x+t[e+0],i.y=i.y+t[e+1],0===e&&!0===u&&n.copy(i)}break;case"a":t=s(w,[3,4],7);for(let e=0,s=t.length;e<s;e+=7){if(0==t[e+5]&&0==t[e+6])continue;let s=i.clone();i.x+=t[e+5],i.y+=t[e+6],a.x=i.x,a.y=i.y,o(r,t[e],t[e+1],t[e+2],t[e+3],t[e+4],s,i),0===e&&!0===u&&n.copy(i)}break;case"Z":case"z":r.currentPath.autoClose=!0,r.currentPath.curves.length>0&&(i.copy(n),r.currentPath.currentPoint.copy(i),l=!0);break;default:console.warn(c)}u=!1}return r}(i));break;case"rect":let L,q,U,z,E,I,N;a=n(i,a),L=c((l=i).getAttribute("x")||0),q=c(l.getAttribute("y")||0),U=c(l.getAttribute("rx")||l.getAttribute("ry")||0),z=c(l.getAttribute("ry")||l.getAttribute("rx")||0),E=c(l.getAttribute("width")),I=c(l.getAttribute("height")),(N=new t.RC).moveTo(L+U,q),N.lineTo(L+E-U,q),(0!==U||0!==z)&&N.bezierCurveTo(L+E-.448084975506*U,q,L+E,q+.448084975506*z,L+E,q+z),N.lineTo(L+E,q+I-z),(0!==U||0!==z)&&N.bezierCurveTo(L+E,q+I-.448084975506*z,L+E-.448084975506*U,q+I,L+E-U,q+I),N.lineTo(L+U,q+I),(0!==U||0!==z)&&N.bezierCurveTo(L+.448084975506*U,q+I,L,q+I-.448084975506*z,L,q+I-z),N.lineTo(L,q+z),(0!==U||0!==z)&&N.bezierCurveTo(L,q+.448084975506*z,L+.448084975506*U,q,L+U,q),R=N;break;case"polygon":let O,Y;a=n(i,a),u=i,O=new t.RC,Y=0,u.getAttribute("points").replace(/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,function(e,t,r){let i=c(t),o=c(r);0===Y?O.moveTo(i,o):O.lineTo(i,o),Y++}),O.currentPath.autoClose=!0,R=O;break;case"polyline":let B,W;a=n(i,a),A=i,B=new t.RC,W=0,A.getAttribute("points").replace(/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,function(e,t,r){let i=c(t),o=c(r);0===W?B.moveTo(i,o):B.lineTo(i,o),W++}),B.currentPath.autoClose=!1,R=B;break;case"circle":let F,V,H,_,j;a=n(i,a),F=c((k=i).getAttribute("cx")||0),V=c(k.getAttribute("cy")||0),H=c(k.getAttribute("r")||0),(_=new t.pB).absarc(F,V,H,0,2*Math.PI),(j=new t.RC).subPaths.push(_),R=j;break;case"ellipse":let G,X,K,J,Z,$;a=n(i,a),G=c((T=i).getAttribute("cx")||0),X=c(T.getAttribute("cy")||0),K=c(T.getAttribute("rx")||0),J=c(T.getAttribute("ry")||0),(Z=new t.pB).absellipse(G,X,K,J,0,2*Math.PI),($=new t.RC).subPaths.push(Z),R=$;break;case"line":let Q,ee,et,er,ei;a=n(i,a),Q=c((C=i).getAttribute("x1")||0),ee=c(C.getAttribute("y1")||0),et=c(C.getAttribute("x2")||0),er=c(C.getAttribute("y2")||0),(ei=new t.RC).moveTo(Q,ee),ei.lineTo(et,er),ei.currentPath.autoClose=!1,R=ei;break;case"defs":D=!0;break;case"use":a=n(i,a);let eo=(i.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),ea=i.viewportElement.getElementById(eo);ea?e(ea,a):console.warn("SVGLoader: 'use node' references non-existent node id: "+eo)}R&&(void 0!==a.fill&&"none"!==a.fill&&R.color.setStyle(a.fill,r),function(e,r){function i(e){M.set(e.x,e.y,1).applyMatrix3(r),e.set(M.x,M.y)}let o=e.subPaths;for(let e=0,a=o.length;e<a;e++){let a=o[e].curves;for(let e=0;e<a.length;e++){let o=a[e];o.isLineCurve?(i(o.v1),i(o.v2)):o.isCubicBezierCurve?(i(o.v0),i(o.v1),i(o.v2),i(o.v3)):o.isQuadraticBezierCurve?(i(o.v0),i(o.v1),i(o.v2)):o.isEllipseCurve&&(w.set(o.aX,o.aY),i(w),o.aX=w.x,o.aY=w.y,function(e){let t=e.elements,r=t[0]*t[3]+t[1]*t[4];return 0!==r&&Math.abs(r/(f(e)*d(e)))>Number.EPSILON}(r)?function(e){let i=e.xRadius,o=e.yRadius,a=Math.cos(e.aRotation),n=Math.sin(e.aRotation),s=new t.cE(i*a,i*n,0),l=new t.cE(-o*n,o*a,0),u=s.applyMatrix3(r),c=l.applyMatrix3(r),f=v.set(u.x,c.x,0,u.y,c.y,0,0,0,1),d=g.copy(f).invert(),p=x.copy(d).transpose().multiply(d).elements,m=function(e,t,r){let i,o,a,n,s,l=e+r,u=e-r,c=Math.sqrt(u*u+4*t*t);return l>0?o=e*(s=1/(i=.5*(l+c)))*r-t*s*t:l<0?o=.5*(l-c):(i=.5*c,o=-.5*c),Math.abs(a=u>0?u+c:u-c)>2*Math.abs(t)?(n=1/Math.sqrt(1+(s=-2*t/a)*s),a=s*n):0===Math.abs(t)?(a=1,n=0):(a=1/Math.sqrt(1+(s=-.5*a/t)*s),n=s*a),u>0&&(s=a,a=-n,n=s),{rt1:i,rt2:o,cs:a,sn:n}}(p[0],p[1],p[4]),y=Math.sqrt(m.rt1),b=Math.sqrt(m.rt2);if(e.xRadius=1/y,e.yRadius=1/b,e.aRotation=Math.atan2(m.sn,m.cs),!((e.aEndAngle-e.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let i=g.set(y,0,0,0,b,0,0,0,1),o=x.set(m.cs,m.sn,0,-m.sn,m.cs,0,0,0,1),a=i.multiply(o).multiply(f),n=e=>{let{x:r,y:i}=new t.cE(Math.cos(e),Math.sin(e),0).applyMatrix3(a);return Math.atan2(i,r)};e.aStartAngle=n(e.aStartAngle),e.aEndAngle=n(e.aEndAngle),h(r)&&(e.aClockwise=!e.aClockwise)}}(o):function(e){let t=f(r),i=d(r);e.xRadius*=t,e.yRadius*=i;let o=t>Number.EPSILON?Math.atan2(r.elements[1],r.elements[0]):Math.atan2(-r.elements[3],r.elements[4]);e.aRotation+=o,h(r)&&(e.aStartAngle*=-1,e.aEndAngle*=-1,e.aClockwise=!e.aClockwise)}(o))}}}(R,S),p.push(R),R.userData={node:i,style:a});let en=i.childNodes;for(let t=0;t<en.length;t++){let r=en[t];D&&"style"!==r.nodeName&&"defs"!==r.nodeName||e(r,a)}P&&(y.pop(),y.length>0?S.copy(y[y.length-1]):S.identity())}(A.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:p,xml:A.documentElement}}static createShapes(e){let r={loc:0,t:0};function i(e,t,i){let o=i.x-t.x,a=i.y-t.y,n=e.x-t.x,s=e.y-t.y,l=o*s-n*a;if(e.x===t.x&&e.y===t.y){r.loc=0,r.t=0;return}if(e.x===i.x&&e.y===i.y){r.loc=1,r.t=1;return}if(l<-Number.EPSILON){r.loc=3;return}if(l>Number.EPSILON){r.loc=4;return}if(o*n<0||a*s<0){r.loc=5;return}if(Math.sqrt(o*o+a*a)<Math.sqrt(n*n+s*s)){r.loc=6;return}r.loc=2,r.t=0!==o?n/o:s/a}let o=0x3b9ac9ff,a=-0x3b9ac9ff,n=e.subPaths.map(e=>{let r=e.getPoints(),i=-0x3b9ac9ff,n=0x3b9ac9ff,s=-0x3b9ac9ff,l=0x3b9ac9ff;for(let e=0;e<r.length;e++){let t=r[e];t.y>i&&(i=t.y),t.y<n&&(n=t.y),t.x>s&&(s=t.x),t.x<l&&(l=t.x)}return a<=s&&(a=s+1),o>=l&&(o=l-1),{curves:e.curves,points:r,isCW:t.DE.isClockWise(r),identifier:-1,boundingBox:new t.Xl(new t.wq(l,n),new t.wq(s,i))}});n=n.filter(e=>e.points.length>1);for(let e=0;e<n.length;e++)n[e].identifier=e;let s=n.map(s=>(function(e,o,a,n,s){var l,u;let c,h;(null==s||""===s)&&(s="nonzero");let f=new t.wq;e.boundingBox.getCenter(f);let d=(l=[new t.wq(a,f.y),new t.wq(n,f.y)],u=e.boundingBox,c=new t.wq,u.getCenter(c),h=[],o.forEach(e=>{e.boundingBox.containsPoint(c)&&(function(e,o){let a=[],n=[];for(let s=1;s<e.length;s++){let l=e[s-1],u=e[s];for(let e=1;e<o.length;e++){let s=function(e,t,o,a){let n=e.x,s=t.x,l=o.x,u=a.x,c=e.y,h=t.y,f=o.y,d=a.y,p=(u-l)*(c-f)-(d-f)*(n-l),m=(d-f)*(s-n)-(u-l)*(h-c),y=p/m,v=((s-n)*(c-f)-(h-c)*(n-l))/m;if(0===m&&0!==p||y<=0||y>=1||v<0||v>1)return null;if(0===p&&0===m){for(let l=0;l<2;l++){if(i(0===l?o:a,e,t),0==r.loc){let e=0===l?o:a;return{x:e.x,y:e.y,t:r.t}}if(2==r.loc)return{x:+(n+r.t*(s-n)).toPrecision(10),y:+(c+r.t*(h-c)).toPrecision(10),t:r.t}}return null}for(let n=0;n<2;n++)if(i(0===n?o:a,e,t),0==r.loc){let e=0===n?o:a;return{x:e.x,y:e.y,t:r.t}}return{x:+(n+y*(s-n)).toPrecision(10),y:+(c+y*(h-c)).toPrecision(10),t:y}}(l,u,o[e-1],o[e]);null!==s&&void 0===a.find(e=>e.t<=s.t+Number.EPSILON&&e.t>=s.t-Number.EPSILON)&&(a.push(s),n.push(new t.wq(s.x,s.y)))}}return n})(l,e.points).forEach(t=>{h.push({identifier:e.identifier,isCW:e.isCW,point:t})})}),h.sort((e,t)=>e.point.x-t.point.x),h);d.sort((e,t)=>e.point.x-t.point.x);let p=[],m=[];d.forEach(t=>{t.identifier===e.identifier?p.push(t):m.push(t)});let y=p[0].point.x,v=[],g=0;for(;g<m.length&&m[g].point.x<y;)v.length>0&&v[v.length-1]===m[g].identifier?v.pop():v.push(m[g].identifier),g++;if(v.push(e.identifier),"evenodd"===s){let t=v.length%2==0,r=v[v.length-2];return{identifier:e.identifier,isHole:t,for:r}}if("nonzero"===s){let t=!0,r=null,i=null;for(let e=0;e<v.length;e++){let a=v[e];t?(i=o[a].isCW,t=!1,r=a):i!==o[a].isCW&&(i=o[a].isCW,t=!0)}return{identifier:e.identifier,isHole:t,for:r}}console.warn('fill-rule: "'+s+'" is currently not implemented.')})(s,n,o,a,e.userData?e.userData.style.fillRule:void 0)),l=[];return n.forEach(e=>{if(!s[e.identifier].isHole){let r=new t.Ow;r.curves=e.curves,s.filter(t=>t.isHole&&t.for===e.identifier).forEach(e=>{let i=n[e.identifier],o=new t.pB;o.curves=i.curves,r.holes.push(o)}),l.push(r)}}),l}static getStrokeStyle(e,t,r,i,o){return{strokeColor:t=void 0!==t?t:"#000",strokeWidth:e=void 0!==e?e:1,strokeLineJoin:r=void 0!==r?r:"miter",strokeLineCap:i=void 0!==i?i:"butt",strokeMiterLimit:o=void 0!==o?o:4}}static pointsToStroke(e,r,o,a){let n=[],s=[],l=[];if(0===i.pointsToStrokeWithBuffers(e,r,o,a,n,s,l))return null;let u=new t.ld;return u.setAttribute("position",new t.ki(n,3)),u.setAttribute("normal",new t.ki(s,3)),u.setAttribute("uv",new t.ki(l,2)),u}static pointsToStrokeWithBuffers(e,r,i,o,a,n,s,l){let u,c,h,f,d,p=new t.wq,m=new t.wq,y=new t.wq,v=new t.wq,g=new t.wq,x=new t.wq,b=new t.wq,w=new t.wq,M=new t.wq,S=new t.wq,A=new t.wq,k=new t.wq,T=new t.wq,C=new t.wq,P=new t.wq,D=new t.wq,R=new t.wq;i=void 0!==i?i:12,o=void 0!==o?o:.001,l=void 0!==l?l:0;let L=(e=function(e){let t=!1;for(let r=1,i=e.length-1;r<i;r++)if(e[r].distanceTo(e[r+1])<o){t=!0;break}if(!t)return e;let r=[];r.push(e[0]);for(let t=1,i=e.length-1;t<i;t++)e[t].distanceTo(e[t+1])>=o&&r.push(e[t]);return r.push(e[e.length-1]),r}(e)).length;if(L<2)return 0;let q=e[0].equals(e[L-1]),U=e[0],z=r.strokeWidth/2,E=1/(L-1),I=0,N,O=!1,Y=0,B=3*l,W=2*l;F(e[0],e[1],p).multiplyScalar(z),w.copy(e[0]).sub(p),M.copy(e[0]).add(p),S.copy(w),A.copy(M);for(let t=1;t<L;t++){if(u=e[t],c=t===L-1?q?e[1]:void 0:e[t+1],F(U,u,p),y.copy(p).multiplyScalar(z),k.copy(u).sub(y),T.copy(u).add(y),N=I+E,h=!1,void 0!==c){F(u,c,m),y.copy(m).multiplyScalar(z),C.copy(u).sub(y),P.copy(u).add(y),f=!0,y.subVectors(c,U),0>p.dot(y)&&(f=!1),1===t&&(O=f),y.subVectors(c,u),y.normalize();let e=Math.abs(p.dot(y));if(e>Number.EPSILON){let t=z/e;y.multiplyScalar(-t),v.subVectors(u,U),g.copy(v).setLength(t).add(y),D.copy(g).negate();let i=g.length(),o=v.length();v.divideScalar(o),x.subVectors(c,u);let a=x.length();switch(x.divideScalar(a),v.dot(D)<o&&x.dot(D)<a&&(h=!0),R.copy(g).add(u),D.add(u),d=!1,h?f?(P.copy(D),T.copy(D)):(C.copy(D),k.copy(D)):_(),r.strokeLineJoin){case"bevel":j(f,h,N);break;case"round":G(f,h),f?H(u,k,C,N,0):H(u,P,T,N,1);break;default:let n=z*r.strokeMiterLimit/i;n<1?"miter-clip"!==r.strokeLineJoin?j(f,h,N):(G(f,h),f?(x.subVectors(R,k).multiplyScalar(n).add(k),b.subVectors(R,C).multiplyScalar(n).add(C),V(k,N,0),V(x,N,0),V(u,N,.5),V(u,N,.5),V(x,N,0),V(b,N,0),V(u,N,.5),V(b,N,0),V(C,N,0)):(x.subVectors(R,T).multiplyScalar(n).add(T),b.subVectors(R,P).multiplyScalar(n).add(P),V(T,N,1),V(x,N,1),V(u,N,.5),V(u,N,.5),V(x,N,1),V(b,N,1),V(u,N,.5),V(b,N,1),V(P,N,1))):(h?(f?(V(M,I,1),V(w,I,0),V(R,N,0),V(M,I,1),V(R,N,0),V(D,N,1)):(V(M,I,1),V(w,I,0),V(R,N,1),V(w,I,0),V(D,N,0),V(R,N,1)),f?C.copy(R):P.copy(R)):f?(V(k,N,0),V(R,N,0),V(u,N,.5),V(u,N,.5),V(R,N,0),V(C,N,0)):(V(T,N,1),V(R,N,1),V(u,N,.5),V(u,N,.5),V(R,N,1),V(P,N,1)),d=!0)}}else _()}else _();q||t!==L-1||X(e[0],S,A,f,!0,I),I=N,U=u,w.copy(C),M.copy(P)}if(q){if(h&&a){let e=R,t=D;O!==f&&(e=D,t=R),f?(d||O)&&(t.toArray(a,0),t.toArray(a,9),d&&e.toArray(a,3)):(d||!O)&&(t.toArray(a,3),t.toArray(a,9),d&&e.toArray(a,0))}}else X(u,k,T,f,!1,N);return Y;function F(e,t,r){return r.subVectors(t,e),r.set(-r.y,r.x).normalize()}function V(e,t,r){a&&(a[B]=e.x,a[B+1]=e.y,a[B+2]=0,n&&(n[B]=0,n[B+1]=0,n[B+2]=1),B+=3,s&&(s[W]=t,s[W+1]=r,W+=2)),Y+=3}function H(e,t,r,o,a){p.copy(t).sub(e).normalize(),m.copy(r).sub(e).normalize();let n=Math.PI,s=p.dot(m);1>Math.abs(s)&&(n=Math.abs(Math.acos(s))),n/=i,y.copy(t);for(let t=0,r=i-1;t<r;t++)v.copy(y).rotateAround(e,n),V(y,o,a),V(v,o,a),V(e,o,.5),y.copy(v);V(v,o,a),V(r,o,a),V(e,o,.5)}function _(){V(M,I,1),V(w,I,0),V(k,N,0),V(M,I,1),V(k,N,0),V(T,N,1)}function j(e,t,r){t?e?(V(M,I,1),V(w,I,0),V(k,N,0),V(M,I,1),V(k,N,0),V(D,N,1),V(k,r,0),V(C,r,0),V(D,r,.5)):(V(M,I,1),V(w,I,0),V(T,N,1),V(w,I,0),V(D,N,0),V(T,N,1),V(T,r,1),V(D,r,0),V(P,r,1)):(e?(V(k,r,0),V(C,r,0)):(V(T,r,1),V(P,r,0)),V(u,r,.5))}function G(e,t){t&&(e?(V(M,I,1),V(w,I,0),V(k,N,0),V(M,I,1),V(k,N,0),V(D,N,1),V(k,I,0),V(u,N,.5),V(D,N,1),V(u,N,.5),V(C,I,0),V(D,N,1)):(V(M,I,1),V(w,I,0),V(T,N,1),V(w,I,0),V(D,N,0),V(T,N,1),V(T,I,1),V(D,N,0),V(u,N,.5),V(u,N,.5),V(D,N,0),V(P,I,1)))}function X(e,t,i,o,n,l){switch(r.strokeLineCap){case"round":n?H(e,i,t,l,.5):H(e,t,i,l,.5);break;case"square":if(n)p.subVectors(t,e),m.set(p.y,-p.x),y.addVectors(p,m).add(e),v.subVectors(m,p).add(e),o?(y.toArray(a,3),v.toArray(a,0),v.toArray(a,9)):(y.toArray(a,3),1===s[7]?v.toArray(a,9):y.toArray(a,9),v.toArray(a,0));else{p.subVectors(i,e),m.set(p.y,-p.x),y.addVectors(p,m).add(e),v.subVectors(m,p).add(e);let t=a.length;o?(y.toArray(a,t-3),v.toArray(a,t-6)):(v.toArray(a,t-6),y.toArray(a,t-3)),v.toArray(a,t-12)}}}}}e.s(["f",0,i])}])})();