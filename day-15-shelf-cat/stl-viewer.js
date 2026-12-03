const views = [...document.querySelectorAll('[data-view]')];
for (const button of views) {
  button.onclick = () => {
    for (const view of views) {
      const selected = view === button;
      view.setAttribute('aria-pressed', selected);
      document.getElementById(view.dataset.view).hidden = !selected;
      const controls = document.getElementById(view.dataset.view + '-controls');
      if (controls) controls.hidden = !selected;
    }
  };
}

function showOriginal() {
  const canvas = document.getElementById('original');
  const gl = canvas.getContext('webgl');
  if (!gl) throw new Error('WebGL unavailable');
  const bytes = Uint8Array.from(atob(window.catStl), char => char.charCodeAt(0));
  delete window.catStl;
  const stl = new DataView(bytes.buffer);
  const count = stl.getUint32(80, true);
  if (84 + count * 50 !== bytes.length) throw new Error('Invalid STL length');
  const mesh = new Float32Array(count * 18);
  // Center the original mesh and turn its print axis into the viewer's up axis.
  const center = [90.910015, 94.330559, 20.327795];
  for (let triangle = 0; triangle < count; triangle++) {
    const offset = 84 + triangle * 50;
    const read = index => stl.getFloat32(offset + index * 4, true);
    for (let vertex = 0; vertex < 3; vertex++) {
      const i = 3 + vertex * 3;
      mesh.set([
        (read(i) - center[0]) / 30,
        (read(i + 2) - center[2]) / 30,
        (center[1] - read(i + 1)) / 30,
        read(0), read(2), -read(1)
      ], triangle * 18 + vertex * 6);
    }
  }

  const program = gl.createProgram();
  function attach(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  attach(gl.VERTEX_SHADER, `
    attribute vec3 position, normal;
    uniform vec3 right, up, view;
    uniform vec2 scale;
    varying vec3 n, p;
    void main(){
      n=vec3(dot(normal,right),dot(normal,up),dot(normal,view));
      p=position;
      gl_Position=vec4(vec2(dot(position,right),dot(position,up))*scale,-dot(position,view)*.3,1.);
    }
  `);
  attach(gl.FRAGMENT_SHADER, `
    precision mediump float;
    varying vec3 n,p;
    void main(){
      vec3 surface=normalize(n);
      float light=max(0.,dot(surface,normalize(vec3(-.45,.7,.8))));
      float shine=pow(max(0.,dot(surface,normalize(vec3(-.2,.32,1.)))),21.);
      float layers=sin(p.y*290.)*.018;
      gl_FragColor=vec4(vec3(.72,.54,.31)*(.52+.49*light+layers)+vec3(.32,.25,.14)*shine,1.);
    }
  `);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  for (const [name, offset] of [['position', 0], ['normal', 12]]) {
    const attribute = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 24, offset);
  }
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(1, 1, 1, 1);
  const uniforms = Object.fromEntries(['right','up','view','scale'].map(name => [name, gl.getUniformLocation(program, name)]));
  const initial = {yaw: .9, pitch: .37, zoom: .77};
  let {yaw, pitch, zoom} = initial;
  let drag;
  function draw() {
    if (canvas.hidden) return;
    const ratio = Math.min(devicePixelRatio, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const h = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const x = Math.sin(yaw), z = Math.cos(yaw), y = Math.sin(pitch), horizontal = Math.cos(pitch);
    gl.uniform3f(uniforms.right, z, 0, -x);
    gl.uniform3f(uniforms.up, -x*y, horizontal, -z*y);
    gl.uniform3f(uniforms.view, x*horizontal, y, z*horizontal);
    gl.uniform2f(uniforms.scale, zoom*Math.min(1,h/w), zoom*Math.min(1,w/h));
    gl.drawArrays(gl.TRIANGLES, 0, count * 3);
  }
  function orbit(dx, dy) {
    yaw += dx;
    pitch = Math.max(-1.54, Math.min(1.54, pitch + dy));
    draw();
  }
  canvas.onpointerdown = event => {
    if (!event.isPrimary) return;
    drag = [event.clientX, event.clientY];
    canvas.setPointerCapture(event.pointerId);
  };
  canvas.onpointermove = event => {
    if (!drag || !event.isPrimary) return;
    orbit((drag[0] - event.clientX)*.012, (event.clientY - drag[1])*.012);
    drag = [event.clientX, event.clientY];
  };
  canvas.onlostpointercapture = () => { drag = null; };
  canvas.onkeydown = event => {
    const step = {ArrowLeft:[.18,0], ArrowRight:[-.18,0], ArrowUp:[0,.15], ArrowDown:[0,-.15]}[event.key];
    if (!step) return;
    event.preventDefault();
    orbit(...step);
  };
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    zoom = Math.max(.4, Math.min(1.7, zoom * Math.exp(-event.deltaY*.001)));
    draw();
  }, {passive:false});
  document.getElementById('reset-original').onclick = () => {
    ({yaw, pitch, zoom} = initial);
    draw();
  };
  new ResizeObserver(draw).observe(canvas);
  draw();
}

try {
  showOriginal();
} catch (error) {
  document.getElementById('original-hint').textContent = 'Could not load the 3D model.';
  console.error(error);
}
