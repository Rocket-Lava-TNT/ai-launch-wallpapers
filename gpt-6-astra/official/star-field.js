(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,471772,e=>{var t=e.i(695418);let a=2*Math.PI;e.s(["B",0,.12,"K",0,.035,"L",0,.8,"J",0,.4,"U",0,.28,"y",0,.08,"o",0,function(e,r,o,i,s,n,l){let u=t.rB.clamp(s,0,1),c=t.rB.clamp(l,0,1);if(0===c)return e.set(0,0);let p=t.rB.lerp(.4,.8,u),h=t.rB.lerp(.035,.12,u)*c,f=o*a+2.7*i,d=i*a+3.1*s,m=n*t.rB.lerp(.08,.28,u*u)*c;return e.set((Math.sin(f+r*p)-Math.sin(f))*h,(Math.cos(d+r*p*.73)-Math.cos(d))*h+m)}])},861045,e=>{var t=e.i(695418),a=e.i(63295),r=e.i(396522),o=e.i(384051),i=e.i(642671),s=e.i(83007),n=e.i(471772);let l=`
  varying float vParticleDiameter;
  float astraCubicCoverage(float coordinate) {
    float x = abs(coordinate);
    if (x < 1.0) return (4.0 - 6.0 * x * x + 3.0 * x * x * x) / 6.0;
    float tail = max(2.0 - x, 0.0);
    return tail * tail * tail / 6.0;
  }
  float astraFilteredCore(vec2 pixel, float area) {
    return astraCubicCoverage(pixel.x) * astraCubicCoverage(pixel.y)
      * area * vParticleDiameter * vParticleDiameter;
  }
`,u=`
  vec2 astraDispersedMotion(
    float time,
    float scatterX,
    float scatterY,
    float scatterZ,
    float scrollDrift,
    float strength
  ) {
    float depth = clamp(scatterZ, 0.0, 1.0);
    float motion = clamp(strength, 0.0, 1.0);
    float speed = mix(
      ${n.J},
      ${n.L},
      depth
    );
    float amount = mix(
      ${n.K},
      ${n.B},
      depth
    ) * motion;
    float phaseX = scatterX * 6.28318530718 + scatterY * 2.7;
    float phaseY = scatterY * 6.28318530718 + scatterZ * 3.1;
    float parallax = scrollDrift * mix(
      ${n.y},
      ${n.U},
      depth * depth
    ) * motion;

    return vec2(
      (sin(phaseX + time * speed) - sin(phaseX)) * amount,
      (cos(phaseY + time * speed * 0.73) - cos(phaseY)) * amount
        + parallax
    );
  }
`,c=`
  attribute vec3 particleMotionUv;
  uniform sampler2D uParticleMotionTexture;
  uniform float uParticleMotionEnabled;
  uniform float uParticleMotionAge;
  uniform vec2 uParticleMotionPointer;
  uniform vec2 uParticleMotionPrevious;
  uniform vec2 uParticleMotionImpulse;
  varying vec4 vParticleMotionState;

  ${o._}
  void astraParticleMotion(inout vec4 clipPosition) {
    if (uParticleMotionEnabled < 0.5 || uParticleMotionAge >= ${o.u}.0) return;
    float mass = particleMotionUv.z;
    vec4 state = astraCoast(texture2D(uParticleMotionTexture, particleMotionUv.xy), mass, uParticleMotionAge);
    #ifdef ASTRA_PARTICLE_SIMULATION
      float aspect = max(uViewportAspect, 0.0001);
      vec2 scale = vec2(aspect, 1.0);
      vec2 current = (clipPosition.xy / clipPosition.w + state.xy) * scale;
      vec2 start = uParticleMotionPrevious * scale;
      vec2 segment = (uParticleMotionPointer - uParticleMotionPrevious) * scale;
      float t = clamp(dot(current - start, segment) / max(dot(segment, segment), 0.000001), 0.0, 1.0);
      float radius = max(uPointerRepelRadius * 0.5, 0.025);
      float weight = pow(1.0 - smoothstep(0.0, radius, length(current - start - segment * t)), 2.0);
      vec2 impulse = uParticleMotionImpulse * scale;
      impulse *= min(1.0, 0.18 / max(length(impulse), 0.00001));
      // Individual momentum, with no positional spring pulling toward a cursor.
      state.zw += impulse / scale * weight * 5.4 / mass;
      float speed = length(state.zw * scale);
      state.zw *= min(1.0, 0.5 / max(speed, 0.00001));
      vParticleMotionState = state;
      gl_PointSize = 1.0;
      clipPosition = vec4(particleMotionUv.xy * 2.0 - 1.0, 0.0, 1.0);
    #else
      clipPosition.xy += state.xy * clipPosition.w;
    #endif
  }

`,p=`
  float astraParticleRevealProgress(float progress, float seed) {
    float delay = seed * 0.015;
    return smoothstep(delay, 0.14 + delay, progress)
      * mix(0.2, 1.0, smoothstep(0.2, 1.0, progress));
  }
`,h=`
  vec3 astraTiltSpiral(vec3 position, float angle) {
    float cosine = cos(angle);
    float sine = sin(angle);
    return vec3(
      position.x,
      position.y * cosine - position.z * sine,
      position.y * sine + position.z * cosine
    );
  }
`,f=`
  attribute float driftPhase;
  attribute vec3 driftTangent;
  attribute float orbitProgress;
  attribute float particleOpacity;
  attribute float particleScale;

  uniform float uDirection;
  uniform float uDispersedMotion;
  uniform float uDriftDistance;
  uniform float uDriftSpeed;
  uniform float uAccretionRatio;
  uniform float uAmbientPulse;
  uniform float uCoreIntensity;
  uniform float uExhaleStrength;
  uniform float uFormationEnabled;
  uniform float uFormationProgress;
  uniform float uGrowthEnabled;
  uniform float uGrowthProgress;
  uniform float uGrowthRadius;
  uniform float uGrowthSoftness;
  uniform float uHeadProgress;
  uniform float uInwardStrength;
  uniform float uIntensity;
  uniform float uIntroProgress;
  uniform float uLightReach;
  uniform float uPixelRatio;
  uniform float uStarBrightness;
  uniform float uStarVisibility;
  uniform float uTrailEnabled;
  uniform float uTrailLength;
  uniform float uTime;
  uniform float uPropagationSoftness;
  uniform float uSettleRatio;
  uniform float uLensActive;
  uniform float uLensDepth;
  uniform float uLensIllumination;
  uniform float uLensMagnification;
  uniform vec2 uLensPointer;
  uniform float uLensRadius;
  uniform float uPointerRepelRadius;
  uniform vec2 uScatterSize;
  uniform float uScrollDrift;
  uniform float uScrollScatter;
  uniform float uScrollPositionProgress;
  uniform float uSpiralTilt;
  uniform float uViewportAspect;

  varying float vBrightness;
  varying float vLens;
  varying float vOpacity;
  varying float vParticleDiameter;

  ${c}
  ${p}
  ${u}
  ${s.o}
  ${h}

  void main() {
    float distanceToStar = abs(orbitProgress - uHeadProgress);
    float illumination = 1.0 - smoothstep(
      uLightReach * 0.08,
      uLightReach,
      distanceToStar
    );
    illumination *= illumination * uStarVisibility;

    float distanceBehind = uDirection > 0.0
      ? uHeadProgress - orbitProgress
      : orbitProgress - uHeadProgress;
    if (distanceBehind < 0.0) {
      distanceBehind += 1.0;
    }

    float trailIllumination = 1.0 - smoothstep(
      0.0,
      max(uTrailLength, 0.0001),
      distanceBehind
    );
    trailIllumination *= trailIllumination
      * uTrailEnabled
      * uStarVisibility;
    illumination = max(illumination, trailIllumination * 0.68);

    vBrightness = uIntensity * (
      0.16 + illumination * uStarBrightness * 3.6
    );
    vOpacity = particleOpacity * (0.22 + illumination * 0.78);
    float driftActive = step(0.0001, uDriftSpeed);
    float driftCycle = fract(driftPhase + uTime * uDriftSpeed);
    float driftFade = smoothstep(0.0, 0.1, driftCycle)
      * (1.0 - smoothstep(0.9, 1.0, driftCycle));
    vOpacity *= mix(1.0, driftFade, driftActive);
    vec3 basePosition = position + driftTangent
      * (driftCycle - 0.5)
      * uDriftDistance
      * uDirection
      * driftActive;
    float radialDistance = length(basePosition.xy);
    float localProgress = clamp(
      uFormationProgress
        - radialDistance * uPropagationSoftness * 0.018,
      0.0,
      1.0
    );
    float accretionEnd = clamp(uAccretionRatio, 0.12, 0.72);
    float settleStart = max(accretionEnd + 0.08, 1.0 - uSettleRatio);
    float inward = smoothstep(0.0, accretionEnd, localProgress);
    float exhale = smoothstep(accretionEnd, settleStart, localProgress);
    vec2 radialDirection = basePosition.xy / max(radialDistance, 0.0001);
    vec3 farPosition = basePosition;
    farPosition.xy += radialDirection * uInwardStrength * (2.0 + radialDistance * 0.28);
    farPosition.z += uInwardStrength * 0.8;
    vec3 condensedPosition = vec3(
      basePosition.xy * 0.045,
      basePosition.z * 0.12
    );
    vec3 formedPosition = mix(farPosition, condensedPosition, inward);
    formedPosition = mix(formedPosition, basePosition, exhale);
    formedPosition.xy += radialDirection
      * sin(exhale * 3.14159265359)
      * (1.0 - exhale)
      * uExhaleStrength;
    float formationVisibility = mix(0.08, 0.56, inward);
    formationVisibility = mix(formationVisibility, 1.0, exhale);
    float coreBurst = exp(-pow((localProgress - accretionEnd) * 11.0, 2.0));
    vBrightness *= mix(
      1.0,
      uAmbientPulse + coreBurst * (uCoreIntensity - 1.0),
      uFormationEnabled
    );
    vOpacity *= mix(1.0, formationVisibility, uFormationEnabled);
    vec3 animatedPosition = mix(basePosition, formedPosition, uFormationEnabled);
    float scatterX = fract(sin(
      dot(vec2(orbitProgress, driftPhase), vec2(127.1, 311.7))
    ) * 43758.5453);
    float scatterY = fract(sin(
      dot(vec2(driftPhase, particleScale), vec2(269.5, 183.3))
    ) * 43758.5453);
    float scatterZ = fract(sin(
      dot(vec2(orbitProgress, particleOpacity), vec2(419.2, 371.9))
    ) * 43758.5453);
    vec3 scatteredPosition = vec3(
      (scatterX - 0.5) * uScatterSize.x,
      (scatterY - 0.5) * uScatterSize.y,
      (scatterZ - 0.5) * 0.5
    );
    vec3 introScattered = vec3(
      scatteredPosition.x,
      (fract(scatterY) - 0.5) * uScatterSize.y,
      scatteredPosition.z
    );
    vec2 dispersedOffset = astraDispersedMotion(
      uTime,
      scatterX,
      scatterY,
      scatterZ,
      uScrollDrift,
      uDispersedMotion
    );
    scatteredPosition.x += dispersedOffset.x;
    scatteredPosition.y = mod(
      scatteredPosition.y + dispersedOffset.y + uScatterSize.y * 0.5,
      uScatterSize.y
    ) - uScatterSize.y * 0.5;
    scatteredPosition.y -= sin(uScrollPositionProgress * 3.14159265359)
      * (0.7 + scatterZ * 1.4);
    animatedPosition = astraTiltSpiral(animatedPosition, uSpiralTilt);
    animatedPosition = mix(
      animatedPosition,
      scatteredPosition,
      uScrollPositionProgress
    );
    animatedPosition = astraIntroMotion(
      animatedPosition, introScattered, uIntroProgress,
      scatterZ, scatterY
    );
    float growthVisibility = (
      1.0 - smoothstep(
        uGrowthProgress,
        uGrowthProgress + max(uGrowthSoftness, 0.001),
        radialDistance / max(uGrowthRadius, 0.001)
      )
    ) * smoothstep(0.0, 0.025, uGrowthProgress);
    vOpacity *= mix(1.0, growthVisibility, uGrowthEnabled);
    // Reveal the dispersed field before pulling its stars into place.
    float introLocalProgress = astraParticleRevealProgress(
      uIntroProgress,
      scatterZ
    );
    float introParticleScale = sqrt(introLocalProgress);
    vOpacity *= smoothstep(
      0.0,
      ${i.D},
      introLocalProgress
    );
    gl_PointSize = uPixelRatio * (
      1.0 + particleScale * 1.35 + illumination * 1.25
    ) * mix(1.0, 1.0 + coreBurst * 0.35, uFormationEnabled)
      * mix(1.0, 0.3 + growthVisibility * 0.7, uGrowthEnabled)
      * introParticleScale;

    vec4 viewPosition = modelViewMatrix * vec4(animatedPosition, 1.0);
    vec4 clipPosition = projectionMatrix * viewPosition;
    vec2 ndc = clipPosition.xy / max(clipPosition.w, 0.0001);
    vLens = 0.0;
    if (uLensActive > 0.0) {
      float lensDistance = length(ndc - uLensPointer);
      vLens = (1.0 - smoothstep(0.0, uLensRadius, lensDistance))
        * uLensActive;
      viewPosition.z += vLens * uLensDepth;
      clipPosition = projectionMatrix * viewPosition;
      clipPosition.xy = uLensPointer * clipPosition.w
        + (clipPosition.xy - uLensPointer * clipPosition.w)
        * (1.0 + vLens * uLensMagnification);
    }
    vBrightness *= 1.0 + vLens * uLensIllumination;
    gl_PointSize *= 1.0 + vLens * uLensMagnification * 0.7;
    vParticleDiameter = gl_PointSize;
    gl_PointSize = max(gl_PointSize, 4.0);
    astraParticleMotion(clipPosition);
    gl_Position = clipPosition;
  }
`,d=`
  varying float vBrightness;
  varying float vLens;
  varying float vOpacity;
  ${l}

  void main() {
    vec2 pixel = (gl_PointCoord - vec2(0.5)) * max(vParticleDiameter, 4.0);
    float distanceToCenter = length(pixel) * 2.0 / max(vParticleDiameter, 0.0001);
    float disc = 1.0 - smoothstep(0.22, 1.0, distanceToCenter);
    float core = mix(astraFilteredCore(pixel, 0.256408), pow(disc, 1.5),
      smoothstep(2.0, 4.0, vParticleDiameter));
    float alpha = core * vOpacity;

    if (alpha <= 0.0) {
      discard;
    }

    gl_FragColor = vec4(vec3(vBrightness), alpha);
  }
`,m=`
  attribute float orbitProgress;
  attribute float starAcrossOffset;
  attribute float starBrightness;
  attribute vec3 starColor;
  attribute float starDepthOffset;
  attribute float starHero;
  attribute float starBackground;
  attribute float starOpacity;
  attribute float starScale;
  attribute float twinklePhase;
  attribute float twinkleRate;

  uniform float uIntensity;
  uniform float uIntroProgress;
  uniform float uBackgroundStarsEnabled;
  uniform mat4 uBackgroundModelMatrix;
  uniform float uAccretionRatio;
  uniform float uAmbientPulse;
  uniform float uCoreIntensity;
  uniform float uDensityFalloff;
  uniform float uDispersedMotion;
  uniform float uFlowSpeed;
  uniform float uExhaleStrength;
  uniform float uFormationEnabled;
  uniform float uFormationProgress;
  uniform float uGrowthEnabled;
  uniform float uGrowthDirection;
  uniform float uGrowthProgress;
  uniform float uGrowthRadius;
  uniform float uGrowthSoftness;
  uniform float uInwardStrength;
  uniform float uLensActive;
  uniform float uLensDepth;
  uniform float uLensIllumination;
  uniform float uLensMagnification;
  uniform vec2 uLensPointer;
  uniform float uLensRadius;
  uniform float uPointerRepelRadius;
  uniform vec2 uPathShapeCenter;
  uniform float uPathShapeBrightRetention;
  uniform float uPathShapeDepth;
  uniform float uPathShapeDepthPhase;
  uniform float uPathShapeMotion;
  uniform float uPathShapeProgress;
  uniform float uPathShapePositionProgress;
  uniform vec2 uPathShapeRotation;
  uniform float uPathShapeScatter;
  uniform float uPathShapeSampleCount;
  uniform vec2 uPathShapeSize;
  uniform vec2 uPathShapeTrackedScatter;
  uniform float uPathShapeTrackedSeed;
  uniform float uPathShapeTrackingEnabled;
  uniform float uTrackedClearanceSeed;
  uniform vec3 uTrackedScatter;
  uniform sampler2D uPathShapeTexture;
  uniform vec2 uScatterSize;
  uniform float uScrollDrift;
  uniform float uScrollScatter;
  uniform float uScrollPositionProgress;
  uniform float uScrollSizeScale;
  uniform float uSpiralTilt;
  uniform vec2 uTextBounds;
  uniform float uPathMotion;
  uniform float uPathOffset;
  uniform float uPathSampleCount;
  uniform float uPathSpeed;
  uniform float uPixelRatio;
  uniform float uSizeFalloff;
  uniform float uPropagationSoftness;
  uniform float uSettleRatio;
  uniform float uTime;
  uniform float uTwinkleSpeed;
  uniform sampler2D uPathTexture;
  uniform float uViewportAspect;

  varying float vBrightness;
  varying vec3 vColor;
  varying float vLens;
  varying float vOpacity;
  varying float vRayStrength;
  varying float vParticleDiameter;

  ${c}
  ${p}
  ${u}
  ${s.o}
  ${h}

  vec3 samplePath(float progress) {
    float scaledProgress = clamp(progress, 0.0, 1.0)
      * (uPathSampleCount - 1.0);
    float lowerIndex = floor(scaledProgress);
    float upperIndex = min(lowerIndex + 1.0, uPathSampleCount - 1.0);
    float blend = fract(scaledProgress);
    vec3 lowerPoint = texture2D(
      uPathTexture,
      vec2((lowerIndex + 0.5) / uPathSampleCount, 0.5)
    ).xyz;
    vec3 upperPoint = texture2D(
      uPathTexture,
      vec2((upperIndex + 0.5) / uPathSampleCount, 0.5)
    ).xyz;
    return mix(lowerPoint, upperPoint, blend);
  }

  vec4 samplePathShape(float progress) {
    float scaledProgress = clamp(progress, 0.0, 1.0)
      * (uPathShapeSampleCount - 1.0);
    float lowerIndex = floor(scaledProgress);
    float upperIndex = min(lowerIndex + 1.0, uPathShapeSampleCount - 1.0);
    float blend = fract(scaledProgress);
    vec4 lowerPoint = texture2D(
      uPathShapeTexture,
      vec2((lowerIndex + 0.5) / uPathShapeSampleCount, 0.5)
    );
    vec4 upperPoint = texture2D(
      uPathShapeTexture,
      vec2((upperIndex + 0.5) / uPathShapeSampleCount, 0.5)
    );
    return mix(lowerPoint, upperPoint, blend);
  }

  vec2 samplePathShapeRange(float progress) {
    float sampleIndex = min(
      floor(clamp(progress, 0.0, 0.999999) * uPathShapeSampleCount),
      uPathShapeSampleCount - 1.0
    );
    return texture2D(
      uPathShapeTexture,
      vec2((sampleIndex + 0.5) / uPathShapeSampleCount, 0.5)
    ).zw;
  }

  void main() {
    float pathPhase = fract(orbitProgress + uPathOffset);
    float targetProgress = pathPhase + uDensityFalloff
      * sin(pathPhase * 6.28318530718)
      / 6.28318530718;
    float outwardTarget = uGrowthDirection > 0.0
      ? targetProgress
      : 1.0 - targetProgress;
    float growthBirth = outwardTarget * 0.24;
    float growthLocal = clamp(
      (uGrowthProgress - growthBirth) / max(1.0 - growthBirth, 0.0001),
      0.0,
      1.0
    );
    float growthTravel = growthLocal * growthLocal * (3.0 - 2.0 * growthLocal);
    float growthStart = uGrowthDirection > 0.0 ? 0.0 : 1.0;
    float emittedProgress = mix(growthStart, targetProgress, growthTravel);
    float progress = mix(targetProgress, emittedProgress, uGrowthEnabled);
    float growthVisibility = smoothstep(
      growthBirth,
      growthBirth + 0.025,
      uGrowthProgress
    );
    float middleWeight = sin(clamp(progress, 0.0, 1.0) * 3.14159265359);
    float sizeEnvelope = mix(
      1.0,
      0.14 + 0.86 * pow(max(middleWeight, 0.0), 0.68),
      uSizeFalloff
    );
    float endpointVisibility = smoothstep(0.0, 0.055, progress)
      * (1.0 - smoothstep(0.945, 1.0, progress));
    vec3 animatedPosition = position;

    if (uPathMotion > 0.5) {
      // Fully dispersed stars no longer use the spiral position. Preserve its
      // size/opacity envelopes, but avoid six texture reads per star throughout
      // the article. Other authored entrance presets still need radial distance.
      if (uScrollPositionProgress < 1.0 || uFormationEnabled > 0.5 || uGrowthEnabled > 0.5) {
        float tangentStep = 1.0 / max(uPathSampleCount - 1.0, 1.0);
        vec3 pathPosition = samplePath(progress);
        vec3 before = samplePath(max(progress - tangentStep, 0.0));
        vec3 after = samplePath(min(progress + tangentStep, 1.0));
        vec3 tangent = normalize(after - before);
        vec3 across = normalize(vec3(-tangent.y, tangent.x, 0.0));
        animatedPosition = pathPosition
          + across * starAcrossOffset * mix(1.0, growthTravel, uGrowthEnabled)
          + vec3(
            0.0,
            0.0,
            starDepthOffset * mix(1.0, growthTravel, uGrowthEnabled)
          );
      }
    } else {
      sizeEnvelope = 1.0;
      endpointVisibility = 1.0;
    }

    float radialDistance = length(animatedPosition.xy);
    float localProgress = clamp(
      uFormationProgress
        - radialDistance * uPropagationSoftness * 0.018,
      0.0,
      1.0
    );
    float accretionEnd = clamp(uAccretionRatio, 0.12, 0.72);
    float settleStart = max(accretionEnd + 0.08, 1.0 - uSettleRatio);
    float inward = smoothstep(0.0, accretionEnd, localProgress);
    float exhale = smoothstep(accretionEnd, settleStart, localProgress);
    vec2 radialDirection = animatedPosition.xy / max(radialDistance, 0.0001);
    vec3 farPosition = animatedPosition;
    farPosition.xy += radialDirection * uInwardStrength * (2.0 + radialDistance * 0.28);
    farPosition.z += uInwardStrength * 0.8;
    vec3 condensedPosition = vec3(
      animatedPosition.xy * 0.045,
      animatedPosition.z * 0.12
    );
    vec3 formedPosition = mix(farPosition, condensedPosition, inward);
    formedPosition = mix(formedPosition, animatedPosition, exhale);
    formedPosition.xy += radialDirection
      * sin(exhale * 3.14159265359)
      * (1.0 - exhale)
      * uExhaleStrength;
    float formationVisibility = mix(0.06, 0.58, inward);
    formationVisibility = mix(formationVisibility, 1.0, exhale);
    float coreBurst = exp(-pow((localProgress - accretionEnd) * 11.0, 2.0));
    animatedPosition = mix(animatedPosition, formedPosition, uFormationEnabled);
    float scatterX = fract(sin(
      dot(vec2(orbitProgress, twinklePhase), vec2(127.1, 311.7))
    ) * 43758.5453);
    float scatterY = fract(sin(
      dot(vec2(twinklePhase, starScale), vec2(269.5, 183.3))
    ) * 43758.5453);
    float scatterZ = fract(sin(
      dot(vec2(orbitProgress, starBrightness), vec2(419.2, 371.9))
    ) * 43758.5453);
    float clearanceSeed = fract(sin(
      dot(vec2(starOpacity, twinkleRate), vec2(157.3, 283.9))
    ) * 43758.5453);
    float trackedStarWeight = starHero * uPathShapeTrackingEnabled;
    scatterX = mix(scatterX, uTrackedScatter.x, trackedStarWeight);
    scatterY = mix(scatterY, uTrackedScatter.y, trackedStarWeight);
    scatterZ = mix(scatterZ, uTrackedScatter.z, trackedStarWeight);
    clearanceSeed = mix(
      clearanceSeed,
      uTrackedClearanceSeed,
      trackedStarWeight
    );
    float keepInCenter = step(0.72, clearanceSeed);
    float scatterSide = scatterX < 0.5 ? -1.0 : 1.0;
    // Thin the inner edge so the rails read as a loose field rather than a wall.
    float outerProgress = sqrt(fract(scatterX * 2.0));
    float outerX = scatterSide * mix(
      scatterSide < 0.0 ? -uTextBounds.x : uTextBounds.y,
      uScatterSize.x * 0.5,
      outerProgress
    );
    vec3 scatteredPosition = vec3(
      mix(outerX, (scatterX - 0.5) * uScatterSize.x, keepInCenter),
      (scatterY - 0.5) * uScatterSize.y,
      (scatterZ - 0.5) * 0.5
    );
    vec2 dispersedOffset = astraDispersedMotion(
      uTime,
      scatterX,
      scatterY,
      scatterZ,
      uScrollDrift,
      uDispersedMotion
    );
    scatteredPosition.x += dispersedOffset.x;
    scatteredPosition.y = mod(
      scatteredPosition.y + dispersedOffset.y + uScatterSize.y * 0.5,
      uScatterSize.y
    ) - uScatterSize.y * 0.5;
    scatteredPosition.y -= sin(uScrollPositionProgress * 3.14159265359)
      * (0.15 + scatterZ * 0.25);
    // The opening field fills the viewport; text clearance belongs to scrolling.
    vec3 introScattered = vec3(
      (scatterX - 0.5) * uScatterSize.x,
      (fract(scatterY) - 0.5) * uScatterSize.y,
      (scatterZ - 0.5) * 0.5
    );
    // Extra stars stay in the sky while the full authored set forms the galaxy.
    float backgroundStar = starBackground * uBackgroundStarsEnabled;
    animatedPosition = astraTiltSpiral(animatedPosition, uSpiralTilt);
    animatedPosition = mix(
      animatedPosition,
      introScattered,
      backgroundStar
    );
    animatedPosition = mix(
      animatedPosition,
      scatteredPosition,
      uScrollPositionProgress
    );
    float pathShapeProgress = uPathShapeProgress * (1.0 - backgroundStar);
    float pathShapePositionProgress = uPathShapePositionProgress * (1.0 - backgroundStar);
    float pathShapeDepthCue = 1.0;
    float pathShapeOpacityCue = 1.0;
    float pathShapeBrightKeep = 1.0;
    float shapeBaseSeed = fract(
      orbitProgress * 0.754877666
      + twinklePhase * 0.159154943
      + starScale * 0.117
    );
    float pathShapeTrackingWeight = trackedStarWeight;
    shapeBaseSeed = mix(
      shapeBaseSeed,
      uPathShapeTrackedSeed,
      pathShapeTrackingWeight
    );
    if (pathShapeProgress > 0.0 || pathShapePositionProgress > 0.0) {
    vec2 shapeRange = samplePathShapeRange(shapeBaseSeed);
    float shapeRangeSpan = max(
      shapeRange.y - shapeRange.x,
      1.0 / uPathShapeSampleCount
    );
    float shapeLocalSeed = clamp(
      (shapeBaseSeed - shapeRange.x) / shapeRangeSpan,
      0.0,
      1.0
    );
    float shapeLocalPhase = fract(
      shapeLocalSeed + uPathShapeMotion / shapeRangeSpan
    );
    float shapeLocalProgress = shapeLocalPhase + uDensityFalloff
      * sin(shapeLocalPhase * 6.28318530718)
      / 6.28318530718;
    float shapeSeed = mix(
      shapeRange.x,
      shapeRange.y,
      shapeLocalProgress
    );
    float shapeStep = 1.0 / max(uPathShapeSampleCount - 1.0, 1.0);
    vec3 pathShapePosition = samplePathShape(shapeSeed).xyz;
    vec2 pathShapeBefore = samplePathShape(
      max(shapeSeed - shapeStep, shapeRange.x)
    ).xy * uPathShapeSize;
    vec2 pathShapeAfter = samplePathShape(
      min(shapeSeed + shapeStep, shapeRange.y)
    ).xy * uPathShapeSize;
    vec2 pathShapeTangent = normalize(
      pathShapeAfter - pathShapeBefore + vec2(0.0001, 0.0)
    );
    vec2 pathShapeAcross = vec2(
      -pathShapeTangent.y,
      pathShapeTangent.x
    );
    float pathShapeRandomAcrossScatter = mix(
      (scatterX + scatterY - 1.0) * 0.12,
      uPathShapeTrackedScatter.x,
      pathShapeTrackingWeight
    );
    float pathShapeScatter = (
      starAcrossOffset * 1.1
      + pathShapeRandomAcrossScatter
    ) * uPathShapeScatter;
    float pathShapeDepthEnvelope = sin(
      shapeLocalProgress * 3.14159265359
    );
    float pathShapeContourDepth = sin(
      shapeLocalProgress * 3.14159265359 * 1.35
        + uPathShapeDepthPhase
    ) * uPathShapeDepth * pathShapeDepthEnvelope;
    float pathShapeRandomDepthScatter = mix(
      (scatterZ - 0.5) * 0.22,
      uPathShapeTrackedScatter.y,
      pathShapeTrackingWeight
    );
    vec3 pathShapeOffset = vec3(
      pathShapePosition.xy * uPathShapeSize
        + pathShapeAcross * pathShapeScatter,
      pathShapeContourDepth
      + starDepthOffset * 0.75
      + pathShapeRandomDepthScatter
    );
    pathShapeOffset.z *= uPathShapeScatter;
    float pathShapeCosX = cos(uPathShapeRotation.x);
    float pathShapeSinX = sin(uPathShapeRotation.x);
    pathShapeOffset = vec3(
      pathShapeOffset.x,
      pathShapeOffset.y * pathShapeCosX
        - pathShapeOffset.z * pathShapeSinX,
      pathShapeOffset.y * pathShapeSinX
        + pathShapeOffset.z * pathShapeCosX
    );
    float pathShapeCosY = cos(uPathShapeRotation.y);
    float pathShapeSinY = sin(uPathShapeRotation.y);
    pathShapeOffset = vec3(
      pathShapeOffset.x * pathShapeCosY
        + pathShapeOffset.z * pathShapeSinY,
      pathShapeOffset.y,
      -pathShapeOffset.x * pathShapeSinY
        + pathShapeOffset.z * pathShapeCosY
    );
    pathShapePosition = vec3(uPathShapeCenter, 0.0) + pathShapeOffset;
    float pathShapeFrontness = smoothstep(-1.15, 1.15, pathShapeOffset.z);
    pathShapeDepthCue = mix(0.78, 1.18, pathShapeFrontness);
    pathShapeOpacityCue = mix(0.72, 1.0, pathShapeFrontness);
    float pathShapeMiddleWeight = sin(
      clamp(shapeLocalProgress, 0.0, 1.0) * 3.14159265359
    );
    float pathShapeSizeEnvelope = mix(
      1.0,
      0.14 + 0.86 * pow(max(pathShapeMiddleWeight, 0.0), 0.68),
      uSizeFalloff
    );
    float pathShapeEndpointVisibility = smoothstep(
      0.0,
      0.055,
      shapeLocalProgress
    ) * (1.0 - smoothstep(0.945, 1.0, shapeLocalProgress));
    float pathShapeBrightSeed = fract(sin(
      dot(vec2(orbitProgress, twinklePhase), vec2(193.7, 417.2))
    ) * 43758.5453);
    pathShapeBrightKeep = max(
      starHero,
      step(1.0 - uPathShapeBrightRetention, pathShapeBrightSeed)
    );
    animatedPosition = mix(
      animatedPosition,
      pathShapePosition,
      pathShapePositionProgress
    );
    endpointVisibility = mix(endpointVisibility, 1.0, uScrollScatter);
    sizeEnvelope = mix(sizeEnvelope, 1.0, uScrollScatter);
    endpointVisibility = mix(
      endpointVisibility,
      pathShapeEndpointVisibility,
      pathShapeProgress
    );
    sizeEnvelope = mix(
      sizeEnvelope,
      pathShapeSizeEnvelope,
      pathShapeProgress
    );
    }

    // Scroll and cue morphs move the destination without ending the intro pull.
    animatedPosition = astraIntroMotion(
      animatedPosition, introScattered, mix(uIntroProgress, 1.0, backgroundStar),
      scatterZ, scatterY
    );
    float twinkle = 0.86 + 0.14 * sin(
      twinklePhase + uTime * uTwinkleSpeed * twinkleRate
    );
    float brightStarWeight = smoothstep(1.35, 1.65, starBrightness);
    float pathShapeSuppressedBright = pathShapeProgress
      * brightStarWeight
      * (1.0 - pathShapeBrightKeep);
    vBrightness = uIntensity * starBrightness * twinkle
      * mix(
        1.0,
        uAmbientPulse + coreBurst * (uCoreIntensity - 1.0),
        uFormationEnabled
      )
      * mix(1.0, pathShapeDepthCue, pathShapeProgress)
      * mix(1.0, 0.42, pathShapeSuppressedBright);
    vColor = starColor;
    vOpacity = starOpacity
      * endpointVisibility
      * (0.92 + twinkle * 0.08)
      * mix(1.0, formationVisibility, uFormationEnabled);
    vOpacity *= mix(1.0, growthVisibility, uGrowthEnabled);
    vOpacity *= mix(1.0, pathShapeOpacityCue, pathShapeProgress);
    vRayStrength = smoothstep(1.45, 2.8, starBrightness)
      * mix(1.0, pathShapeBrightKeep, pathShapeProgress);
    float scrollSizeScale = mix(
      uScrollSizeScale,
      1.0,
      pathShapeProgress * brightStarWeight * pathShapeBrightKeep
    );
    // Reveal the dispersed field before pulling its stars into place.
    float introLocalProgress = astraParticleRevealProgress(
      uIntroProgress,
      scatterZ
    );
    float backgroundPresence = backgroundStar
      * max(1.0 - uScrollScatter, uPathShapeProgress);
    scrollSizeScale = mix(scrollSizeScale, 1.0, backgroundPresence);
    vOpacity *= mix(1.0, uBackgroundStarsEnabled, starBackground);
    introLocalProgress = mix(
      introLocalProgress, min(introLocalProgress, 0.2), backgroundPresence
    );
    float introParticleScale = sqrt(introLocalProgress);
    vOpacity *= smoothstep(
      0.0,
      ${i.D},
      introLocalProgress
    );
    gl_PointSize = uPixelRatio
      * (0.35 + starScale * sizeEnvelope * endpointVisibility * 3.8)
      * (0.97 + twinkle * 0.03)
      * mix(1.0, 1.0 + coreBurst * 0.42, uFormationEnabled)
      * mix(1.0, 0.3 + growthVisibility * 0.7, uGrowthEnabled)
      * scrollSizeScale
      * mix(1.0, pathShapeDepthCue, pathShapeProgress)
      * introParticleScale;
    vec4 viewPosition = modelViewMatrix * vec4(animatedPosition, 1.0);
    if (backgroundStar > 0.5) {
      viewPosition = viewMatrix * (uBackgroundModelMatrix * vec4(animatedPosition, 1.0));
    }
    vec4 clipPosition = projectionMatrix * viewPosition;
    vec2 ndc = clipPosition.xy / max(clipPosition.w, 0.0001);
    vLens = 0.0;
    if (uLensActive > 0.0) {
      float lensDistance = length(ndc - uLensPointer);
      vLens = (1.0 - smoothstep(0.0, uLensRadius, lensDistance))
        * uLensActive;
      viewPosition.z += vLens * uLensDepth;
      clipPosition = projectionMatrix * viewPosition;
      clipPosition.xy = uLensPointer * clipPosition.w
        + (clipPosition.xy - uLensPointer * clipPosition.w)
        * (1.0 + vLens * uLensMagnification);
    }
    vBrightness *= 1.0 + vLens * uLensIllumination;
    gl_PointSize *= 1.0 + vLens * uLensMagnification * 0.7;
    vParticleDiameter = gl_PointSize;
    gl_PointSize = max(gl_PointSize, 4.0);
    astraParticleMotion(clipPosition);
    gl_Position = clipPosition;
  }
`,S=`
  varying float vBrightness;
  varying vec3 vColor;
  varying float vLens;
  varying float vOpacity;
  varying float vRayStrength;
  ${l}

  void main() {
    vec2 pixel = (gl_PointCoord - vec2(0.5)) * max(vParticleDiameter, 4.0);
    vec2 point = pixel * 2.0 / max(vParticleDiameter, 0.0001);
    float distanceToCenter = length(point);
    float disc = 1.0 - smoothstep(0.08, 1.0, distanceToCenter);
    float core = pow(disc, 2.2);
    float horizontalRay = exp(-abs(point.y) * 28.0)
      * (1.0 - smoothstep(0.18, 1.0, abs(point.x)));
    float verticalRay = exp(-abs(point.x) * 28.0)
      * (1.0 - smoothstep(0.18, 1.0, abs(point.y)));
    float rays = max(horizontalRay, verticalRay) * 0.28 * vRayStrength;
    float resolved = smoothstep(2.0, 4.0, vParticleDiameter);
    float alpha = mix(astraFilteredCore(pixel, 0.150904), max(core, rays), resolved)
      * vOpacity;

    if (alpha <= 0.0) {
      discard;
    }

    float whiteCore = mix(0.59228, core, resolved)
      * smoothstep(0.9, 2.8, vBrightness)
      * 0.82;
    float colorEnergy = 1.0
      - min(vColor.r, min(vColor.g, vColor.b));
    vec3 emission = mix(vColor, vec3(1.0), whiteCore)
      * vBrightness
      * (1.0 + colorEnergy * 0.42);
    gl_FragColor = vec4(emission, alpha);
  }
`,P={blending:t.UM,blendEquation:t.qR,blendSrc:t.tx,blendDst:t.Vt,blendEquationAlpha:t.qR,blendSrcAlpha:t.Vt,blendDstAlpha:t.oL},g=`<svg viewBox="0 0 231 325" xmlns="http://www.w3.org/2000/svg">${["M128.472 2.36011C65.4727 24.3601 10.7725 93.1601 9.97246 162.36C8.97246 248.86 79.4138 262.86 87.9725 262.86C116.973 262.86 135.973 244.36 135.973 221.36C135.973 189.86 102.973 193.86 102.973 209.36","M224.973 31.8602C132.473 3.86011 29.9727 75.8601 29.9727 159.86C29.9727 247.86 98.4726 259.86 126.473 247.86","M126.473 215.359C124.639 222.692 117.073 237.159 101.473 236.359C89.1905 235.729 76.0585 219.995 76.4724 195.859C76.4724 165.859 100.473 142.859 132.473 142.859C171.973 142.859 213.473 171.36 213.473 231.36C213.473 276.36 170.473 328.36 85.9727 316.86","M106.973 237.36C81.9727 240.36 61.4727 222.86 61.4727 184.86C61.4727 153.36 91.9727 123.36 132.473 123.36C172.973 123.36 227.973 149.86 227.973 225.36C227.973 287.36 168.473 322.36 121.473 322.36C53.4727 322.36 10.9727 264.86 2.47266 208.36","M114.973 211.36C114.973 225.86 92.4727 226.86 92.4727 205.36C92.4727 183.86 109.938 175.36 127.973 175.36C146.008 175.36 174.473 195.86 174.473 230.86C174.473 264.36 148.473 281.86 133.973 287.36C119.473 292.86 81.6727 296.56 54.4727 269.36"].map(e=>`<path d="${e}"/>`).join("")}</svg>`,v=[{depth:.62,phase:.16,speed:.025,strong:!0},{depth:-.46,phase:.72,speed:-.018,strong:!1},{depth:.78,phase:.38,speed:.021,strong:!0},{depth:-.7,phase:.58,speed:-.016,strong:!1},{depth:.42,phase:.08,speed:.03,strong:!0}];class x extends t.c_{source;depth;rotationDepth;depthPhase;constructor(e,t,a,r){super(),this.source=e,this.depth=t,this.rotationDepth=a,this.depthPhase=r,this.arcLengthDivisions=640}getPoint(e,a=new t.cE){let r=t.rB.clamp(e,0,1),o=this.source.getPointAt(r),i=Math.sin(r*Math.PI),s=Math.sin(r*Math.PI*1.35+this.depthPhase)*this.depth*this.rotationDepth*i;return a.set((o.x-114.973)*(9.7/325),(211.36-o.y)*(9.7/325),s)}}function w(e){let t=e>>>0;return()=>{let e=t+=0x6d2b79f5;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}}function y(e,t,a,r){let o=43758.5453*Math.sin(e*a+t*r);return o-Math.floor(o)}function b(e,a){return e.magFilter=a?t.VV:t.r8,e.minFilter=a?t.VV:t.r8,e.generateMipmaps=!1,e.wrapS=t.Jr,e.wrapT=t.Jr,e.needsUpdate=!0,e}function B(e,a,r=null,o=0,i=.18,s=0,n=.5,l){let{stars:u,accretionExhale:c,grow:p,interaction:h}=e;return new t.Zg({...P,depthTest:!1,depthWrite:!1,fragmentShader:S,toneMapped:!1,transparent:!0,uniforms:{uAccretionRatio:{value:c.accretionRatio},uAmbientPulse:{value:1},uCoreIntensity:{value:c.coreIntensity},uDensityFalloff:{value:t.rB.clamp(u.densityFalloff,0,.98)},uDispersedMotion:{value:0},uFlowSpeed:{value:t.rB.clamp(u.flowSpeed,0,3)},uExhaleStrength:{value:c.exhaleStrength},uFormationEnabled:{value:0},uFormationProgress:{value:1},uBackgroundStarsEnabled:{value:0},uBackgroundModelMatrix:{value:new t.nd},uIntroProgress:{value:Number(!e.animationPlaying||"converge-tilt"!==e.animationPreset)},uGrowthEnabled:{value:0},uGrowthDirection:{value:1},uGrowthProgress:{value:1},uGrowthRadius:{value:8.2},uGrowthSoftness:{value:p.softness},uInwardStrength:{value:c.inwardStrength},uIntensity:{value:t.rB.clamp(u.intensity,.1,3)},uPathMotion:{value:Number(null!==r)},uPathOffset:{value:0},uPathSampleCount:{value:512},uPathSpeed:{value:o},uPathTexture:{value:r},uPathShapeCenter:{value:new t.wq},uPathShapeBrightRetention:{value:t.rB.clamp(n,0,1)},uPathShapeDepth:{value:t.rB.clamp(i,-1.8,1.8)},uPathShapeDepthPhase:{value:s},uPathShapeMotion:{value:0},uPathShapeProgress:{value:0},uPathShapePositionProgress:{value:0},uPathShapeRotation:{value:new t.wq},uPathShapeScatter:{value:1},uPathShapeSampleCount:{value:1024},uPathShapeSize:{value:new t.wq},uPathShapeTrackedScatter:{value:new t.wq(l?.acrossScatter??0,l?.depthScatter??0)},uTrackedClearanceSeed:{value:l?.clearanceSeed??0},uTrackedScatter:{value:l?.scatter.clone()??new t.cE},uPathShapeTrackedSeed:{value:l?.seed??0},uPathShapeTrackingEnabled:{value:Number(void 0!==l)},uPathShapeTexture:{value:null},uLensActive:{value:0},uLensDepth:{value:h.depthDisplacement},uLensIllumination:{value:h.illumination},uLensMagnification:{value:h.magnification},uLensPointer:{value:new t.wq},uLensRadius:{value:.2},uParticleMotionEnabled:{value:0},uPointerRepelRadius:{value:.2},uPixelRatio:{value:a},uSizeFalloff:{value:t.rB.clamp(u.sizeFalloff,0,1)},uPropagationSoftness:{value:c.propagationSoftness},uScatterSize:{value:new t.wq(12,12)},uScrollDrift:{value:0},uScrollScatter:{value:0},uScrollPositionProgress:{value:0},uScrollSizeScale:{value:1},uSpiralTilt:{value:0},uSettleRatio:{value:.15},uTextBounds:{value:new t.wq(-3,3)},uTime:{value:0},uTwinkleSpeed:{value:t.rB.clamp(u.twinkleSpeed,0,2)},uViewportAspect:{value:1}},vertexShader:m})}function D(e,t){let a=e.reduce((e,t)=>e+t,0);if(t>=a)return e;if(t<=0)return e.map(()=>0);let r=e.map(e=>e/a*t),o=r.map(Math.floor),i=t-o.reduce((e,t)=>e+t,0),s=r.map((e,t)=>({index:t,fraction:e-o[t]}));for(let{index:e}of(s.sort((e,t)=>t.fraction-e.fraction||e.index-t.index),s)){if(i<=0)break;o[e]+=1,i-=1}for(let e=0;e<v.length;e+=1){let t=2*e,a=t+1;0===o[t]&&o[a]>0&&(o[t]=1,o[a]-=1)}return o}function M(e){return Math.sin(t.rB.clamp(e,0,1)*Math.PI)}function A(e){return t.rB.smoothstep(e,0,.055)*(1-t.rB.smoothstep(e,.945,1))}function C(e,a){return t.rB.lerp(1,.14+.86*M(e)**.68,t.rB.clamp(a,0,1))}function z(e,a){let r=k(e,1);return r+t.rB.clamp(a,0,.98)*Math.sin(r*Math.PI*2)/(2*Math.PI)}function F(e,t,a){let r=e.getPointAt(0).lengthSq(),o=e.getPointAt(1).lengthSq()<r;return Math.abs(t)*((a?o:!o)?1:-1)}function k(e,t){return(e%t+t)%t}e.s(["H",0,function(){return b(new t.U7(new Float32Array(4096),1024,1,t.W1,t.h5),!1)},"p",0,z,"N",0,function(e){return e>=1?1:1-2**(-10*e)},"z",0,function(e,o={}){let i=o.tier??3,s=o.trackOpticalSources??!0,n=i<=1?2:4,l=t.rB.clamp(e.stars.density,.25,n),u=t.rB.clamp(e.orbitalDust.density,.1,n),c=v.flatMap(t=>[Math.max(8,Math.round((t.strong?220:170)*l)),e.orbitalDust.enabled?Math.max(1,Math.round((t.strong?150:90)*u)):0]);c.push(e.showCenterCluster?Math.max(18,Math.round(24*l)):0);let p=c.map((t,a)=>"converge-tilt"===e.animationPreset&&a<2*v.length&&a%2==0?Math.ceil(.12*t/.88):0),h=[...c,...p].reduce((e,t)=>e+t,0),m=o.maxParticleCount??h,S=0===i?0:Number.isFinite(m)?Math.max(0,Math.floor(m)):1/0===m?h:0,T=D(c,S),L=T.reduce((e,t)=>e+t,0),R=D(p,Math.max(0,S-L)),E=Number.isFinite(o.pixelRatio)?t.rB.clamp(o.pixelRatio??1,.1,i<=1?1:2===i?1.5:2):1,O=new t.C9,I=new t.t;I.scale.setScalar(0),O.add(I);let V=[],G=[],_=[],X=[],Y=null,$=L+R.reduce((e,t)=>e+t,0);if($>0){new a.f().parse(g).paths.map(e=>e.subPaths[0]).forEach((a,o)=>{let i=v[o],n=T[2*o],l=T[2*o+1];if(!a||!i||0===n)return;let u=new x(a,i.depth,t.rB.clamp(e.rotationDepth,0,2),.82*o),c=F(u,i.speed,e.stars.flowInward),p=F(u,i.speed,!1),h=function(e,a,o,i,s,n,l,u){let{stars:c,colorMode:p,colorPalette:h,colorPaletteColors:f,rotationDepth:d}=s,m=n+l,S=new Float32Array(3*m),P=new Float32Array(m),g=new Float32Array(m),v=new Float32Array(3*m),x=new Float32Array(m),D=new Float32Array(m),A=new Float32Array(m),C=new Float32Array(m),F=new Float32Array(m),T=new Float32Array(m),L=new Float32Array(m),R=w(0x243f6a88^(i+1)*0x9e3779b9),E=w(0xa4093822^(i+1)*0x299f31d0),O=new t.cE,I=new t.cE,V=new t.cE,G=new t.cE,_=t.rB.clamp(c.densityFalloff,0,1),X=t.rB.clamp(c.scatter,0,.45),{samples:Y,texture:$}=function(e){let a=new Float32Array(2048),r=new t.cE;for(let t=0;t<512;t+=1){e.getPointAt(t/511,r);let o=4*t;a[o]=r.x,a[o+1]=r.y,a[o+2]=r.z,a[o+3]=1}return{samples:a,texture:b(new t.U7(a,512,1,t.W1,t.h5),!1)}}(e),W=-1/0,Z=0,q=0,U=.5,H=0;for(let o=0;o<m;o+=1){let i=R(),s=z(i,_),l=M(s);e.getPointAt(s,O),e.getTangentAt(s,I).normalize(),V.set(-I.y,I.x,0).normalize();let u=X*t.rB.lerp(.3,1,l)*(.22+.78*R()),d=(R()+R()-1)*u,m=(R()+R()-1)*u*.65;O.addScaledVector(V,d),O.z+=m;let w=t.rB.lerp((a.strong?.085:.055)*.22,a.strong?.085:.055,l),y=R()<w,b=(y?.85+1.25*R():.12+R()**2.4*.68)*t.rB.clamp(c.size,.25,3),B=(y?2+1.5*R():.56+.78*R())*(a.strong?1:.82),D=3*o;S[D]=O.x,S[D+1]=O.y,S[D+2]=O.z,P[o]=d,g[o]=B,(0,r._)(v,D,p,E(),h,f),x[o]=m,A[o]=.82+.16*R(),C[o]=i,F[o]=b,T[o]=R()*Math.PI*2,L[o]=.65+.7*R(),o<n&&b>W&&(W=b,Z=d,q=m,U=i,H=o,G.copy(O))}U=C[H]??U,Z=P[H]??Z,q=x[H]??q;let N=(a.strong?2.2:2.05)*t.rB.clamp(c.size,.25,3);F[H]=Math.max(F[H],N),g[H]=Math.max(g[H],a.strong?3.35:2.85),D[H]=1;let K=a.depth*t.rB.clamp(d,0,2),j=.82*i,J=Math.fround(k((C[H]??0)*.754877666+(T[H]??0)*.159154943+(F[H]??0)*.117,1)),Q=y(C[H]??0,T[H]??0,127.1,311.7),ee=y(T[H]??0,F[H]??0,269.5,183.3),et=y(C[H]??0,g[H]??0,419.2,371.9),ea=y(A[H]??0,L[H]??0,157.3,283.9),er=new t.cE(Q,ee,et),eo=Math.fround((Q+ee-1)*.12),ei=Math.fround((et-.5)*.22);(0,r._)(v,3*H,p,r.D[i]??.08,h,f);let es=new t.ld;es.setAttribute("position",new t.ki(S,3)),es.setAttribute("orbitProgress",new t.ki(C,1)),es.setAttribute("starAcrossOffset",new t.ki(P,1)),es.setAttribute("starDepthOffset",new t.ki(x,1)),es.setAttribute("starHero",new t.ki(D,1)),es.setAttribute("starBackground",new t.ki(new Float32Array(m).fill(1,n),1)),es.setAttribute("starBrightness",new t.ki(g,1)),es.setAttribute("starColor",new t.ki(v,3)),es.setAttribute("starOpacity",new t.ki(A,1)),es.setAttribute("starScale",new t.ki(F,1)),es.setAttribute("twinklePhase",new t.ki(T,1)),es.setAttribute("twinkleRate",new t.ki(L,1));let en=B(s,u,$,o,K,j,.5,{acrossScatter:eo,clearanceSeed:ea,depthScatter:ei,scatter:er,seed:J}),el=new t.sy(es,en);return el.frustumCulled=!1,el.renderOrder=40+i,{flareAcrossOffset:Z,flareBasePosition:G.clone(),flareClearanceSeed:ea,flareDepthOffset:q,flarePathSamples:Y,flarePosition:G,flareProgress:U,flareScatter:er,flareShapeAcrossScatter:eo,flareShapeDepthScatter:ei,flareShapeSeed:J,geometry:es,material:en,pathShapeDepth:K,pathShapeDepthPhase:j,pathTexture:$,points:el}}(u,i,c,o,e,n,R[2*o],E),m=l>0?function(e,a,r,o,i,s,n){let{orbitalDust:l,stars:u,accretionExhale:c,grow:p,interaction:h}=i,m=new Float32Array(3*s),S=new Float32Array(s),g=new Float32Array(3*s),v=new Float32Array(s),x=new Float32Array(s),y=new Float32Array(s),b=w(0x9e3779b9^(o+1)*0x85ebca6b),B=new t.cE,D=new t.cE,A=new t.cE,C=t.rB.clamp(l.spread,0,.65),z=Math.min(t.rB.clamp(l.tightSpread,0,.3),C),F=t.rB.clamp(u.densityFalloff,0,1),k=t.rB.clamp(u.sizeFalloff,0,1);for(let a=0;a<s;a+=1){var T;let r=(a+.92*b())/s,o=(b()+b()+b())/3,i=b()<F?o:r,n=M(i),l=t.rB.lerp(1,.18+.82*n**.68,k);e.getPointAt(i,B),e.getTangentAt(i,D).normalize(),A.set(-D.y,D.x,0).normalize();let u=.68>b(),c=(u?z:C)*l;B.addScaledVector(A,(b()+b()-1)*c),B.z+=(b()+b()-1)*c*.7;let p=3*a;m[p]=B.x,m[p+1]=B.y,m[p+2]=B.z,v[a]=i,S[a]=b(),g[p]=D.x,g[p+1]=D.y,g[p+2]=D.z,y[a]=b()*(u?1:.72)*l,x[a]=(T=i,t.rB.smoothstep(T,0,.07)*(1-t.rB.smoothstep(T,.84,1))*(u?1:.72)*(.38+.58*b())*t.rB.lerp(1,.3+.7*n,k))}let L=new t.ld;L.setAttribute("position",new t.ki(m,3)),L.setAttribute("driftPhase",new t.ki(S,1)),L.setAttribute("driftTangent",new t.ki(g,3)),L.setAttribute("orbitProgress",new t.ki(v,1)),L.setAttribute("particleOpacity",new t.ki(x,1)),L.setAttribute("particleScale",new t.ki(y,1));let R=new t.Zg({...P,depthTest:!1,depthWrite:!1,fragmentShader:d,toneMapped:!1,transparent:!0,uniforms:{uAccretionRatio:{value:c.accretionRatio},uAmbientPulse:{value:1},uCoreIntensity:{value:c.coreIntensity},uDirection:{value:r<0?-1:1},uDispersedMotion:{value:0},uDriftDistance:{value:.16},uDriftSpeed:{value:t.rB.clamp(l.driftSpeed,0,1.5)},uExhaleStrength:{value:c.exhaleStrength},uFormationEnabled:{value:0},uFormationProgress:{value:1},uIntroProgress:{value:Number(!i.animationPlaying||"converge-tilt"!==i.animationPreset)},uGrowthEnabled:{value:0},uGrowthProgress:{value:1},uGrowthRadius:{value:8.2},uGrowthSoftness:{value:p.softness},uHeadProgress:{value:a.phase},uInwardStrength:{value:c.inwardStrength},uIntensity:{value:t.rB.clamp(l.intensity,0,3)},uLightReach:{value:t.rB.clamp(l.reach,.02,.4)*(a.strong?1.15:1)},uPixelRatio:{value:n},uStarBrightness:{value:a.strong?1:.62},uStarVisibility:{value:1},uLensActive:{value:0},uLensDepth:{value:h.depthDisplacement},uLensIllumination:{value:h.illumination},uLensMagnification:{value:h.magnification},uLensPointer:{value:new t.wq},uLensRadius:{value:.2},uParticleMotionEnabled:{value:0},uPointerRepelRadius:{value:.2},uPropagationSoftness:{value:c.propagationSoftness},uScatterSize:{value:new t.wq(12,12)},uScrollDrift:{value:0},uScrollScatter:{value:0},uScrollPositionProgress:{value:0},uSpiralTilt:{value:0},uSettleRatio:{value:.15},uTrailEnabled:{value:1},uTrailLength:{value:.18},uTime:{value:0},uViewportAspect:{value:1}},vertexShader:f}),E=new t.sy(L,R);return E.frustumCulled=!1,E.renderOrder=70+o,{geometry:L,material:R,points:E}}(u,i,c,o,e,l,E):null,S=new t.C9;S.add(h.points),m&&(S.add(m.points),V.push(m.geometry,m.material));let g=null;if(s){(g=new t.t).position.copy(h.flarePosition),g.userData.astraFlareScatter=h.flareScatter;let a=z(h.flareProgress,e.stars.densityFalloff);g.scale.setScalar(A(a)*C(a,e.stars.sizeFalloff)),S.add(g),X.push(g)}O.add(S),G.push({group:S,lag:.18+.17*o,spin:new t.wq}),_.push({curve:u,dustMaterial:m?.material??null,flareAcrossOffset:h.flareAcrossOffset,flareBasePosition:h.flareBasePosition,flareClearanceSeed:h.flareClearanceSeed,flareDepthOffset:h.flareDepthOffset,flarePathSamples:h.flarePathSamples,flareProgress:h.flareProgress,flareScatter:h.flareScatter,flareShapeAcrossScatter:h.flareShapeAcrossScatter,flareShapeDepthScatter:h.flareShapeDepthScatter,flareShapeSeed:h.flareShapeSeed,flareSource:g,isCore:!1,outwardSpeed:p,phase:i.phase,motionOffset:0,speed:c,starMaterial:h.material,strong:i.strong,pathShapeDepth:h.pathShapeDepth,pathShapeDepthPhase:h.pathShapeDepthPhase,pathShapeTravel:0,travel:i.phase}),V.push(h.geometry,h.material,h.pathTexture)});let o=T[2*v.length];if(o>0){let a=function(e,a,o){let{stars:i,colorMode:s,colorPalette:n,colorPaletteColors:l}=e,u=new Float32Array(3*a),c=new Float32Array(a),p=new Float32Array(3*a),h=new Float32Array(a),f=new Float32Array(a),d=new Float32Array(a),m=new Float32Array(a),S=new Float32Array(a),P=w(0xb7e15162),g=w(0xc0ac29b7),v=0,x=-1/0;for(let e=0;e<a;e+=1){let a=P()**2.4*.42,o=P()*Math.PI*2,h=3*e;u[h]=Math.cos(o)*a,u[h+1]=Math.sin(o)*a*.72,u[h+2]=(P()-.5)*.16;let w=1-a/.42;c[e]=1.2+2.8*w+.6*P(),(0,r._)(p,h,s,w>.74?.99:g(),n,l),f[e]=.62+.38*w,d[e]=(.28+1.45*w+.45*P())*t.rB.clamp(i.size,.25,3)*.8;let y=c[e]*d[e];y>x&&(v=e,x=y),m[e]=P()*Math.PI*2,S[e]=.55+.45*P()}h[v]=1;let b=3*v,D=new t.cE(u[b]??0,u[b+1]??0,u[b+2]??0),M=new t.cE(y(0,m[v]??0,127.1,311.7),y(m[v]??0,d[v]??0,269.5,183.3),y(0,c[v]??0,419.2,371.9)),A=y(f[v]??0,S[v]??0,157.3,283.9),C=Math.fround(k(0+(m[v]??0)*.159154943+(d[v]??0)*.117,1)),z=Math.fround((M.x+M.y-1)*.12),F=Math.fround((M.z-.5)*.22),T=new t.ld;T.setAttribute("position",new t.ki(u,3)),T.setAttribute("orbitProgress",new t.ki(new Float32Array(a),1)),T.setAttribute("starAcrossOffset",new t.ki(new Float32Array(a),1)),T.setAttribute("starDepthOffset",new t.ki(new Float32Array(a),1)),T.setAttribute("starHero",new t.ki(h,1)),T.setAttribute("starBackground",new t.ki(new Float32Array(a),1)),T.setAttribute("starBrightness",new t.ki(c,1)),T.setAttribute("starColor",new t.ki(p,3)),T.setAttribute("starOpacity",new t.ki(f,1)),T.setAttribute("starScale",new t.ki(d,1)),T.setAttribute("twinklePhase",new t.ki(m,1)),T.setAttribute("twinkleRate",new t.ki(S,1));let L=B({...e,stars:{...i,intensity:1.22*i.intensity}},o,null,0,.18,2.4,.5,{acrossScatter:z,clearanceSeed:A,depthScatter:F,scatter:M,seed:C}),R=new t.sy(T,L);return R.frustumCulled=!1,R.renderOrder=100,{flareBasePosition:D,flareClearanceSeed:A,flareProgress:0,flareScatter:M,flareShapeAcrossScatter:z,flareShapeDepthScatter:F,flareShapeSeed:C,geometry:T,material:L,points:R}}(e,o,E);O.add(a.points),s&&(I.position.copy(a.flareBasePosition),I.scale.setScalar(1),I.userData.astraFlareScatter=a.flareScatter,a.points.add(I)),Y=a.points,V.push(a.geometry,a.material),_.push({curve:null,dustMaterial:null,flareAcrossOffset:0,flareBasePosition:a.flareBasePosition,flareClearanceSeed:a.flareClearanceSeed,flareDepthOffset:0,flarePathSamples:null,flareProgress:a.flareProgress,flareScatter:a.flareScatter,flareShapeAcrossScatter:a.flareShapeAcrossScatter,flareShapeDepthScatter:a.flareShapeDepthScatter,flareShapeSeed:a.flareShapeSeed,flareSource:s?I:null,isCore:!0,outwardSpeed:0,phase:0,motionOffset:0,speed:0,starMaterial:a.material,strong:!0,pathShapeDepth:.18,pathShapeDepthPhase:2.4,pathShapeTravel:0,travel:0})}}let W=!1;return{coreCluster:Y,coreSource:I,disposables:V,group:O,orbits:G,pathLayers:_,secondarySources:X,particleCount:$,dispose:()=>{W||(W=!0,V.forEach(e=>e.dispose()),O.clear())}}},"w",0,k,"m",0,function(e,a,r){let o=Math.max(Math.floor(e.length/4),1),i=t.rB.clamp(a,0,1)*(o-1),s=Math.floor(i),n=Math.min(s+1,o-1),l=i-s,u=4*s,c=4*n;return r.set(t.rB.lerp(e[u]??0,e[c]??0,l),t.rB.lerp(e[u+1]??0,e[c+1]??0,l),t.rB.lerp(e[u+2]??0,e[c+2]??0,l))},"o",0,function(e,a,r){let o=Math.max(Math.floor(e.length/4),1),i=4*Math.min(Math.floor(t.rB.clamp(a,0,.999999)*o),o-1);return r.set(e[i+2]??0,e[i+3]??1)},"R",0,C,"M",0,A],861045)},83007,e=>{var t=e.i(695418);let a=`
  vec3 astraIntroMotion(
    vec3 position, vec3 scattered, float progress,
    float seed, float travelSeed
  ) {
    if (progress >= 1.0) return position;
    float start = 0.14 + seed * 0.18;
    float duration = 0.58 + travelSeed * 0.1;
    float local = clamp((progress - start) / duration, 0.0, 1.0);
    float smoothPull = local * local * local * (local * (local * 6.0 - 15.0) + 10.0);
    float pull = mix(smoothPull, sin(smoothPull * 3.14159265359 * 0.5), 0.5);
    float angle = sin(pull * 3.14159265359) * (0.44 + seed * 0.22);
    float c = cos(angle);
    float s = sin(angle);
    vec3 orbiting = vec3(
      scattered.x * c - scattered.y * s,
      scattered.x * s + scattered.y * c,
      scattered.z
    );
    return mix(orbiting, position, pull);
  }
`;e.s(["o",0,a,"g",0,function(e,a,r,o,i){if(r>=1)return;let s=.14+.18*o,n=t.rB.smootherstep(r,s,s+(.58+.1*i)),l=t.rB.lerp(n,Math.sin(n*Math.PI*.5),.5),u=Math.sin(l*Math.PI)*(.44+.22*o),c=Math.cos(u),p=Math.sin(u);e.set(t.rB.lerp(a.x*c-a.y*p,e.x,l),t.rB.lerp(a.x*p+a.y*c,e.y,l),t.rB.lerp(a.z,e.z,l))}])},396522,642671,e=>{var t=e.i(695418);let a=[{id:"astra",label:"Astra",colors:["#6DCBF4","#7AB1FE","#F87915","#FA994C","#F5F6FB"]},{id:"aurora",label:"Aurora",colors:["#47E2C2","#6DCBF4","#B06DFF","#E96AC8","#F5F6FB"]},{id:"ember",label:"Ember",colors:["#F7CB59","#FA994C","#F67576","#B06DFF","#F5F6FB"]}],r="astra",o=new Map(a.map(({id:e,colors:a})=>[e,a.map(e=>new t.Es(e))])),i=new t.Es(1,1,1),s=new Map;e.s(["D",0,[.08,.58,.22,.68,.44],"_",0,function(e,n,l,u,c=r,p){let h=function(e,n,l=r,u){if(!e)return i;let c=function(e,i){let n=o.get(e)??o.get(r);if(!n)throw Error("The default Astra star palette is missing");if(!i)return n;let l=(a.find(t=>t.id===e)?.colors??a[0].colors).map((e,t)=>i[t]||e),u=l.join(","),c=s.get(u);if(c)return s.delete(u),s.set(u,c),c;let p=l.map(e=>new t.Es(e));if(s.size>=32){let e=s.keys().next().value;void 0!==e&&s.delete(e)}return s.set(u,p),p}(l,u);return n<.36?c[0]:n<.52?c[1]:n<.64?c[2]:n<.74?c[3]:c[4]}(l,u,c,p);e[n]=h.r,e[n+1]=h.g,e[n+2]=h.b}],396522),e.s(["D",0,.2,"Q",0,function(e,a){let r=Number.isFinite(e)?t.rB.clamp(e,0,1):0,o=.015*(Number.isFinite(a)?t.rB.clamp(a,0,1):0);return t.rB.smoothstep(r,o,.14+o)*t.rB.lerp(.2,1,t.rB.smoothstep(r,.2,1))}],642671)},384051,e=>{var t=e.i(695418);let a=`
  vec4 astraCoast(vec4 state, float mass, float age) {
    float drag = 2.3 / sqrt(mass);
    float velocityDecay = exp(-drag * age);
    float returnDecay = exp(-age);
    state.xy = state.xy * returnDecay
      + state.zw * (returnDecay - velocityDecay) / (drag - 1.0);
    state.zw *= velocityDecay;
    return state;
  }
`;e.s(["_",0,a,"u",0,6,"p",0,function(e){return t.rB.lerp(.65,2.4,t.rB.smoothstep(e,1,14))}])}])})();