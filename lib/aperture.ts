// All five plates use the same orthographic projection. Translations are
// fractions of their width along the local shaft, before the camera roll.
const seats = [.181, .097, 0, -.097, -.181];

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
  let last = -1;

  function clear() {
    last = -1;
    for (const item of [group,...parts]) item.style.removeProperty("transform");
    optics.style.removeProperty("--lift");
    type.style.removeProperty("--open");
    type.style.removeProperty("--approach");
    imprint.style.removeProperty("--rule");
  }

  function pose(progress: number, portrait: boolean, enhanced: boolean, force: boolean) {
    // No ongoing interpolation. A restored scroll position gives the same
    // result as scrolling forward or back to this point.
    const p = progress <= .12 ? 0 : Math.min(1,progress);
    if (p === last && (!force || p === 1)) return;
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
    });
    optics.style.setProperty("--lift", String(open + closeUp*.55));
    type.style.setProperty("--open", String(open));
    type.style.setProperty("--approach", String(approach));
    imprint.style.setProperty("--rule", String(ease((p-.74)/.26)));
  }
  return { pose, clear };
}
