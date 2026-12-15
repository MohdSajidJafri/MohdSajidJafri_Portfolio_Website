import { extent, homeAngle, homeTilt, rotation, sculpture } from "./fold.mjs";

const vertex = `
  attribute vec3 position, normal, color;
  uniform mat3 turn;
  uniform float extent;
  uniform float unfold;
  varying vec3 pigment;
  void main(){
    // Each leaf is 0.022 deep on a pitch of 1.34 / 47. Quantize the
    // displacement so both faces and the bevel move as one rigid plate.
    float leaf = floor((position.z / 1.34 + .5) * 47. + .5) / 47. - .5;
    float a = -.47 * leaf * unfold;
    mat2 unwind = mat2(cos(a), sin(a), -sin(a), cos(a));
    vec3 sheet = vec3(unwind * position.xy, position.z + .82 * leaf * unfold);
    vec3 p = turn * sheet;
    vec3 n = turn * vec3(unwind * normal.xy, normal.z);
    float shine = .60*pow(max(0.,dot(n,vec3(-.32,.48,.817))),24.)
                + .29*pow(max(0.,dot(n,vec3(.68,.7,.218))),18.);
    pigment = color + vec3(.75,.95,1.) * shine;
    gl_Position = vec4(p.xy/extent, -p.z/2., 1.);
  }`;
const fragment = `
  precision mediump float;
  varying vec3 pigment;
  void main(){ gl_FragColor = vec4(pigment,1.); }`;

export function mount(canvas: HTMLCanvasElement, onFailure: () => void) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) throw Error("No 3D context");
  const program = gl.createProgram();
  if (!program) throw Error("No program");
  const buffers: WebGLBuffer[] = [];
  let frame = 0, target = 0, angle = 0, last = 0, visible = true;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const cover = canvas.closest<HTMLElement>(".hero");
  let resize: ResizeObserver | undefined, intersection: IntersectionObserver | undefined;

  function dispose() {
    cancelAnimationFrame(frame);
    resize?.disconnect();
    intersection?.disconnect();
    document.removeEventListener("visibilitychange", schedule);
    cover?.removeEventListener("unfold", schedule);
    canvas.removeEventListener("webglcontextlost", onFailure);
    for (const buffer of buffers) gl?.deleteBuffer(buffer);
    gl?.deleteProgram(program);
  }

  function schedule() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw(time: number) {
    frame = 0;
    if (!visible || document.hidden || !gl || gl.isContextLost()) return;
    const dt = Math.min(48, time-last);
    last = time;
    const distance = target-angle;
    if (reduced.matches || Math.abs(distance)<.001) angle = target;
    else {
      angle += distance * (1-Math.exp(-dt/85));
      schedule();
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    // The scroll pose is absolute. Only manual turns have momentum.
    const amount = reduced.matches ? 0 : Number(cover?.style.getPropertyValue("--fold") || 0);
    gl.uniform1f(unfold,amount);
    gl.uniform1f(bounds,extent+.22*amount);
    gl.uniformMatrix3fv(turn,false,rotation(homeAngle+angle+.86*amount,homeTilt+.09*Math.sin(angle)-.22*amount));
    gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
    if (canvas.style.opacity !== "1") {
      canvas.style.opacity = "1";
      canvas.previousElementSibling?.setAttribute("hidden","");
    }
  }
  let turn: WebGLUniformLocation | null, count: number;
  let unfold: WebGLUniformLocation | null, bounds: WebGLUniformLocation | null;
  try {
    for (const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const) {
      const shader = gl.createShader(kind);
      if (!shader) throw Error("No shader");
      gl.shaderSource(shader,source);
      gl.compileShader(shader);
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("Unavailable graphics");
    gl.useProgram(program);
    const { vertices, indices } = sculpture();
    count = indices.length;
    for (const [kind,data] of [[gl.ARRAY_BUFFER,vertices],[gl.ELEMENT_ARRAY_BUFFER,indices]] as const) {
      const buffer = gl.createBuffer();
      if (!buffer) throw Error("No buffer");
      buffers.push(buffer);
      gl.bindBuffer(kind,buffer);
      gl.bufferData(kind,data,gl.STATIC_DRAW);
    }
    ["position","normal","color"].forEach((name,index) => {
      const loc = gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc,3,gl.FLOAT,false,36,index*12);
    });
    turn = gl.getUniformLocation(program,"turn");
    unfold = gl.getUniformLocation(program,"unfold");
    bounds = gl.getUniformLocation(program,"extent");
    cover?.addEventListener("unfold", schedule);
    gl.enable(gl.DEPTH_TEST);
    canvas.addEventListener("webglcontextlost", onFailure);
    document.addEventListener("visibilitychange", schedule);
    resize = new ResizeObserver(([entry]) => {
      const cap = matchMedia("(pointer: coarse)").matches ? 960 : 1500;
      const size = Math.max(1,Math.min(cap,Math.round(entry.contentRect.width*Math.min(2,devicePixelRatio))));
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = canvas.height = size;
        gl.viewport(0,0,size,size);
      }
      schedule();
    });
    resize.observe(canvas);
    intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    intersection.observe(canvas);
    if (!reduced.matches) angle = -.14;
  } catch (error) {
    dispose();
    throw error;
  }
  return {
    rotate(by: number) { target += by; schedule(); },
    reset() { target = Math.round(target/(2*Math.PI))*2*Math.PI; schedule(); },
    dispose,
  };
}
