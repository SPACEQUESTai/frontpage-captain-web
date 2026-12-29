// scene-iris-transition v1 — Kreisrunder Szenenwechsel zwischen zwei Three.js-Szenen in EINEM Renderer.
// Szene B wird in ein Render-Target gerendert und per Vollbild-Quad mit runder Maske (+ Licht-Ring) über Szene A gelegt.
// THREE wird übergeben (keine eigene Import-Abhängigkeit → funktioniert mit jeder gebündelten three-Version ≥ r152).
export function createIrisTransition(THREE, renderer, opts = {}) {
  const o = Object.assign({ ring: 0xf0a55a, ringWidth: 0.014, soft: 0.004, ringStrength: 1.0 }, opts);
  const size = new THREE.Vector2();
  renderer.getDrawingBufferSize(size);
  const rt = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), { type: THREE.HalfFloatType, depthBuffer: true });
  const uniforms = {
    tB: { value: rt.texture }, uR: { value: 0 }, uC: { value: new THREE.Vector2(0.5, 0.5) },
    uAspect: { value: size.x / Math.max(1, size.y) }, uRing: { value: new THREE.Color(o.ring) },
    uRW: { value: o.ringWidth }, uSoft: { value: o.soft }, uRS: { value: o.ringStrength },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D tB; uniform float uR, uAspect, uRW, uSoft, uRS; uniform vec2 uC; uniform vec3 uRing; varying vec2 vUv;
      void main(){
        vec2 d = vUv - uC; d.x *= uAspect; float dist = length(d);
        float m = 1.0 - smoothstep(uR - uSoft, uR + uSoft, dist);
        float ring = exp(-pow((dist - uR) / uRW, 2.0)) * uRS * step(0.0005, uR);
        vec3 col = texture2D(tB, vUv).rgb * m + uRing * ring;
        gl_FragColor = vec4(col, clamp(m + ring, 0.0, 1.0));
        #include <colorspace_fragment>
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  const qScene = new THREE.Scene(); qScene.add(quad);
  const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const cover = () => Math.hypot(0.5 * uniforms.uAspect.value, 0.5) + o.ringWidth * 3;
  return {
    get cover() { return cover(); },
    // r: Radius in Bildhöhen-Einheiten (0 … cover), center: Vector2/obj in 0..1 (UV, y nach oben)
    render(sceneA, camA, sceneB, camB, r, center) {
      if (center) uniforms.uC.value.set(center.x, center.y);
      renderer.setRenderTarget(null);
      if (r <= 0.0005) { renderer.render(sceneA, camA); return 'A'; }
      if (r >= cover()) { renderer.render(sceneB, camB); return 'B'; }
      uniforms.uR.value = r;
      renderer.setRenderTarget(rt); renderer.render(sceneB, camB);
      renderer.setRenderTarget(null); renderer.render(sceneA, camA);
      const ac = renderer.autoClear; renderer.autoClear = false;
      renderer.render(qScene, qCam);
      renderer.autoClear = ac;
      return 'AB';
    },
    resize() { renderer.getDrawingBufferSize(size); rt.setSize(Math.max(1, size.x), Math.max(1, size.y)); uniforms.uAspect.value = size.x / Math.max(1, size.y); },
    dispose() { rt.dispose(); mat.dispose(); quad.geometry.dispose(); },
  };
}
