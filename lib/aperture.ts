// All five plates use the same orthographic projection. Translations are
// fractions of their width along the local shaft, before the camera roll.
const seats = [.181, .097, 0, -.097, -.181];

// Pick actual points on the machined surfaces in scripts/aperture.mjs.
// Convert world coordinates to fractions of the square assembly width,
// relative to each plate's centre, before applying its CSS transform.
function surface(part: number, radius: number, angle: number, height: number) {
  const tilt = .62;
  return {
    part,
    x: radius*Math.cos(angle)/2.08,
    y: -(tilt*radius*Math.sin(angle) + Math.sqrt(1-tilt*tilt)*height)/2.08,
  };
}

// The rotor has two independently legible details. Sample blade 24 at
// 90% of its sweep and the drive hub on its viewer-facing wall.
const blade = Math.PI + .33*2*Math.PI/48 + .52*.9*(1.35-.35*.9);
const points = [
  surface(4,.92,Math.PI,.1225),                 // shell
  surface(3,.918,Math.PI+.63,.039),            // iris
  surface(2,.448+.511*.9,blade,.159),          // rotor vane
  surface(2,.459,4.6,.026),                    // hub
  surface(1,.887,4.19,.0335),                  // bridge
  surface(0,.977,4.57,-.019),                  // rear housing
];
const spreadAt = [.148,.231,.333,.407,.449,.489];
const compactAt = [.125,.232,.338,.439,.539,.641,.91];
// The central hub is occluded first as the front planes come together.
const retireAt = [.666,.655,.65,.637,.679,.705];

export function ease(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function aperture(hero: HTMLElement) {
  const optics = hero.querySelector<HTMLElement>(".optics")!;
  const group = hero.querySelector<HTMLElement>(".assembly")!;
  const parts = Array.from(group.querySelectorAll("img"));
  const type = hero.querySelector<HTMLElement>(".identity")!;
  const imprint = hero.querySelector<HTMLElement>(".imprint")!;
  const list = optics.querySelector<HTMLOListElement>(".principles")!;
  const drawing = optics.querySelector<HTMLElement>(".mechanism")!;
  const overlay = drawing.querySelector<SVGSVGElement>(".leaders")!;
  const pins = Array.from(overlay.querySelectorAll("g"), (node,i) => ({
    node, index:i, label:list.children[i] as HTMLElement, point:points[i],
    line:node.querySelector("path")!, dot:node.querySelector("circle")!,
    startX:0, startY:0, visible:false,
  }));
  const byPart = parts.map((_,i) => pins.filter(pin => pin.point.part === i));
  let diameter = 0, diagram = false;
  let last = -1;

  // Called only during ScrollStory's layout read phase. The list items
  // stay fixed in screen space. Only their inner copy is animated.
  function measure() {
    const layout = getComputedStyle(list);
    diagram = layout.getPropertyValue("--diagram").trim() === "1";
    if (layout.position !== "absolute") { diameter = 0; return; }
    const box = drawing.getBoundingClientRect();
    diameter = box.width;
    if (!diagram) return;
    for (const pin of pins) {
      const row = pin.label.getBoundingClientRect();
      pin.startX = row.right - box.left + 10;
      pin.startY = row.top - box.top + row.height/2;
    }
  }

  function hide(pin: typeof pins[number]) {
    if (!pin.visible) return;
    pin.visible = false;
    pin.label.style.removeProperty("--reveal");
    pin.node.style.removeProperty("--trace");
  }

  function clear() {
    last = -1;
    for (const item of [group,...parts]) item.style.removeProperty("transform");
    optics.style.removeProperty("--lift");
    type.style.removeProperty("--open");
    type.style.removeProperty("--approach");
    imprint.style.removeProperty("--rule");
    type.style.removeProperty("--annotate");
    pins.forEach(hide);
  }

  function pose(progress: number, portrait: boolean, enhanced: boolean, force: boolean) {
    // No ongoing interpolation. A restored scroll position gives the same
    // result as scrolling forward or back to this point.
    const p = progress <= (diagram ? .075 : .12) ? 0 : Math.min(1,progress);
    if (p === last && !force) return;
    last = p;
    const outer = ease((p-.12)/.37);
    const inner = ease((p-.235)/.32);
    const approach = ease((p-.55)/.26);
    const align = ease((p-.535)/.255);
    const exit = ease((p-.8)/.2);
    const open = outer*(1-align);
    const closeUp = approach*(1-exit);
    const depth = portrait ? .54 : enhanced ? 1 : .74;
    const roll = (portrait ? 17 : 32) + (portrait ? -8 : 8)*open - 15*depth*approach;
    const distance = 1 - .262*open + .065*depth*closeUp - .21*exit;
    const angle = roll*Math.PI/180;
    const cos = Math.cos(angle)*distance, sin = Math.sin(angle)*distance;

    // At the macro position the camera looks into the opening. The near
    // rim expands past the iris while the rear bearing falls away.
    group.style.transform = `rotate(${roll}deg) scale(${distance})`;
    parts.forEach((part, i) => {
      const z = (i-2)/2;
      const spread = Math.abs(z) === 1 ? outer : inner;
      const space = (portrait ? .335 : .39)*spread*(1-align);
      const seat = seats[i]*(1-.89*align) - z*space;
      const magnify = 1 + z*depth*(.074*open + .186*closeUp + .035*exit);
      const pitch = 1 - .085*open + .195*depth*approach;
      part.style.transform = `translateY(${seat*100/.75}%) scale(${magnify},${magnify*pitch})`;

      // Use precisely the same local scale, axial displacement and parent
      // rotation as the plate, never the bounding box of a rotated image.
      byPart[i].forEach(pin => {
        const j = pin.index;
        const from = diagram ? spreadAt[j] : compactAt[j];
        const until = diagram ? .67 + .008*j : compactAt[j+1];
        if (!diameter || p <= from || p >= until) { hide(pin); return; }
        const enter = ease((p-from)/(diagram ? .055 : .022));
        const leave = ease((until-p)/(diagram ? .054 : .018));
        const reveal = Math.min(enter,leave);
        // During the close-up, the front rim occludes the inner details
        // before the final caption has finished. Retire the pins first.
        const trace = Math.min(1,1.6*reveal,ease((retireAt[j]-p)/.028));
        const text = diagram && j === 0 ? Math.min(reveal,ease((p-.19)/.04)) : reveal;
        pin.visible = true;
        pin.label.style.setProperty("--reveal", text.toFixed(3));
        pin.node.style.setProperty("--trace", trace.toFixed(3));
        if (!trace) return;
        const x = pin.point.x*magnify, y = seat + pin.point.y*magnify*pitch;
        const cx = ((.5 + x*cos - y*sin)*diameter).toFixed(2);
        const cy = ((.5 + x*sin + y*cos)*diameter).toFixed(2);
        pin.dot.setAttribute("cx",cx);
        pin.dot.setAttribute("cy",cy);
        if (diagram) {
          // All leaders take the same short horizontal step. Their ends
          // follow the top-to-bottom order of the separated components.
          pin.line.setAttribute("d",`M${cx} ${cy} L${pin.startX+14} ${pin.startY} h-14`);
        }
      });
    });
    optics.style.setProperty("--lift", String(open + closeUp*.55));
    type.style.setProperty("--open", String(open));
    type.style.setProperty("--approach", String(approach));
    type.style.setProperty("--annotate", String(diagram ? ease((p-.075)/.14)*ease((.82-p)/.11) : 0));
    imprint.style.setProperty("--rule", String(ease((p-.74)/.26)));
  }
  return { pose, measure, clear };
}
