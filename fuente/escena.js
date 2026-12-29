/* El paisaje: cordillera, bosque, río y la cabaña. Todo son dibujos vectoriales;
   los colores salen de variables CSS para que el día avance de lámina en lámina. */
const Escena = (() => {
  const ANCHO = 2400, ALTO = 600;
  const azar = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const r1 = n => Math.round(n * 10) / 10;

  /* Las horas del día. Orden: cielo alto, medio y bajo, cordillera, su sombra, nieve, cerro, bosque, río, orilla */
  const CLAVES = ['c1', 'c2', 'c3', 'cord', 'cords', 'nieve', 'cerro', 'bosque', 'rio', 'orilla'];
  const HORAS = {
    amanecer: ['#a3c9de', '#f7c6aa', '#ffe8c2', '#8a90b5', '#6f7aa3', '#fff0e2', '#5a7b98', '#2c5b63', '#9fd8d2', '#15383d'],
    manana:   ['#79bfe0', '#b9e1ec', '#eaf6f1', '#93b7ca', '#7aa3ba', '#ffffff', '#63a294', '#2f7763', '#2cb8b4', '#1b4d41'],
    mediodia: ['#55acdf', '#9ed8ef', '#e4f5f3', '#86aec8', '#6c98b6', '#ffffff', '#559c86', '#27705a', '#14b3b4', '#17493b'],
    tarde:    ['#86bcd4', '#f7dba6', '#fdeccb', '#b3a6b8', '#998ca5', '#fff7ea', '#8a9a78', '#4d7150', '#63bfae', '#24462f'],
    ocaso:    ['#4a4478', '#d86f7c', '#ffc583', '#7d5d8b', '#664a7a', '#ffd6c2', '#4f4577', '#2f335c', '#ee9d80', '#1c2243'],
    noche:    ['#0a1836', '#17305a', '#37648a', '#2a4872', '#213c63', '#b4cbe4', '#1a3459', '#112544', '#2d7492', '#091529']
  };

  function cumbre(x, y, a, semilla) {
    const r = azar(semilla), base = 610, n = 7, izq = [], der = [];
    for (let i = 1; i < n; i++) {
      const t = i / n, j = () => (r() - 0.5) * a * 0.09;
      izq.push([x - a * Math.pow(t, 0.94) + j(), y + (base - y) * t + j()]);
      der.push([x + a * Math.pow(t, 0.94) + j(), y + (base - y) * t + j()]);
    }
    const p = l => l.map(q => r1(q[0]) + ',' + r1(q[1])).join(' ');
    const cara = `<polygon points="${x},${y} ${p(der)} ${x + a},${base} ${x - a},${base} ${p([...izq].reverse())}" fill="var(--cord)"/>`;
    const quiebre = [[x + a * 0.05, y + (base - y) * 0.16], [x - a * 0.04, y + (base - y) * 0.3], [x + a * 0.1, y + (base - y) * 0.5], [x + a * 0.02, base]];
    const sombra = `<polygon points="${x},${y} ${p(der)} ${x + a},${base} ${p([...quiebre].reverse())}" fill="var(--cords)"/>`;
    /* nieve: sigue la cumbre y baja en lenguas */
    const h = 0.34, k = 9, borde = [];
    for (let i = 0; i <= k; i++) {
      const s = -1 + 2 * i / k, largo = (i % 2 ? 0.62 : 1) * (0.86 + r() * 0.28);
      const yy = y + (base - y) * h * largo * (1 - 0.12 * Math.abs(s));
      const media = a * Math.pow((yy - y) / (base - y), 0.94);
      borde.push([x + media * s * 0.97, yy]);
    }
    const nieve = `<polygon points="${x},${y - 1} ${p([...borde].reverse())}" fill="var(--nieve)"/>`;
    return cara + sombra + nieve;
  }

  function cordillera() {
    const c = [[120, 250, 300, 11], [420, 200, 330, 23], [760, 268, 300, 5], [1010, 218, 310, 71], [1690, 236, 300, 37],
      [2010, 190, 340, 43], [2320, 250, 320, 59], [260, 330, 260, 17], [900, 345, 260, 29], [1800, 338, 260, 83], [2180, 340, 240, 91]];
    let s = c.slice(0, 7).map(q => cumbre(...q)).join('');
    /* el volcán Callaqui, con su fumarola */
    s += '<g class="fumarola" fill="var(--nieve)"><circle cx="1356" cy="88" r="13"/><circle cx="1374" cy="68" r="19"/><circle cx="1400" cy="52" r="24"/></g>';
    s += cumbre(1350, 104, 470, 7);
    s += c.slice(7).map(q => cumbre(...q)).join('');
    return s;
  }

  function loma(semilla, base, amp) {
    const r = azar(semilla), f = [r() * 6, r() * 6, r() * 6];
    return x => base - amp * (0.5 * Math.sin(x / 210 + f[0]) + 0.32 * Math.sin(x / 97 + f[1]) + 0.16 * Math.sin(x / 41 + f[2]));
  }
  function relleno(y, color) {
    let d = `M0,${ALTO + 20}`;
    for (let x = 0; x <= ANCHO; x += 20) d += ` L${x},${r1(y(x))}`;
    return `<path d="${d} L${ANCHO},${ALTO + 20} Z" fill="${color}"/>`;
  }

  function cerros() { return relleno(loma(31, 395, 46), 'var(--cerro)'); }

  function bosque() {
    const y = loma(77, 462, 26), r = azar(5);
    let d = '';
    for (let x = -10; x < ANCHO; x += 13 + r() * 12) {
      const h = 26 + r() * 34, a = 7 + r() * 6, b = y(x) + 10;
      d += `M${r1(x - a)},${r1(b)}L${r1(x)},${r1(b - h)}L${r1(x + a)},${r1(b)}Z`;
    }
    return relleno(y, 'var(--bosque)') + `<path d="${d}" fill="var(--bosque)"/>`;
  }

  function rio() {
    const orilla = x => 512 + 5 * Math.sin(x / 130) + 3 * Math.sin(x / 47);
    const r = azar(9);
    let s = relleno(orilla, 'var(--rio)');
    for (let i = 0; i < 70; i++) {
      const x = r() * ANCHO, y = 524 + r() * 44, w = 24 + r() * 60;
      s += `<path d="M${r1(x)},${r1(y)}q${r1(w / 4)},-4 ${r1(w / 2)},0t${r1(w / 2)},0" class="onda" stroke="var(--nieve)" stroke-opacity="${r1(0.25 + r() * 0.4)}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    }
    return s;
  }

  function araucaria(x, y, h, semilla) {
    const r = azar(semilla), c = 'var(--orilla)';
    const trazo = (d, w) => `<path d="${d}" stroke="${c}" stroke-width="${r1(w)}" fill="none" stroke-linecap="round"/>`;
    let s = `<path d="M${x - h * 0.028},${y}L${x - h * 0.011},${r1(y - h * 0.93)}h${r1(h * 0.022)}L${x + h * 0.028},${y}Z" fill="${c}"/>`;
    const pisos = 6;
    for (let i = 0; i < pisos; i++) {
      const t = i / (pisos - 1), yy = y - h * (0.6 + 0.35 * t), w = h * (0.31 - 0.19 * t * t);
      for (const lado of [-1, 1]) {
        const lw = w * (0.88 + r() * 0.24), cae = h * 0.035, sube = h * (0.045 + 0.03 * t);
        s += trazo(`M${x},${r1(yy)}Q${r1(x + lado * lw * 0.55)},${r1(yy + cae)} ${r1(x + lado * lw)},${r1(yy - sube)}`, h * 0.026);
        for (const q of [0.45, 0.68, 0.88]) {
          const px = x + lado * lw * q, py = yy + cae * (1 - q) - sube * q * q + 2;
          s += trazo(`M${r1(px)},${r1(py)}q${r1(lado * h * 0.012)},${r1(-h * 0.03)} ${r1(lado * h * 0.03)},${r1(-h * 0.052)}`, h * 0.02);
        }
      }
    }
    s += trazo(`M${x},${r1(y - h * 0.93)}q${r1(-h * 0.02)},${r1(-h * 0.03)} ${r1(-h * 0.05)},${r1(-h * 0.06)}M${x},${r1(y - h * 0.93)}q${r1(h * 0.02)},${r1(-h * 0.03)} ${r1(h * 0.05)},${r1(-h * 0.06)}M${x},${r1(y - h * 0.93)}v${r1(-h * 0.07)}`, h * 0.024);
    return s;
  }

  function cabana(x, y) {
    return `<g class="cabana" transform="translate(${x} ${y})">
      <g class="humo" fill="var(--nieve)"><circle cx="100" cy="-118" r="7"/><circle cx="108" cy="-138" r="10"/><circle cx="121" cy="-161" r="13"/></g>
      <rect x="92" y="-104" width="15" height="34" fill="#5b3a24"/>
      <rect x="8" y="-58" width="124" height="60" fill="#8a5631"/>
      <path d="M8,-46h124M8,-34h124M8,-22h124M8,-10h124" stroke="#6b4125" stroke-width="2.4"/>
      <polygon points="-10,-54 70,-108 150,-54 132,-54 70,-95 8,-54" fill="#4a2d1b"/>
      <polygon points="8,-54 70,-95 132,-54 132,-50 8,-50" fill="#9a6238"/>
      <rect x="26" y="-42" width="27" height="24" rx="2" fill="var(--ventana,#ffd98a)"/><path d="M39.5,-42v24M26,-30h27" stroke="#4a2d1b" stroke-width="2.4"/>
      <rect x="84" y="-42" width="25" height="44" rx="2" fill="#4a2d1b"/><circle cx="103" cy="-18" r="2" fill="#ffd98a"/>
    </g>`;
  }

  function orilla() {
    const y = x => 566 + 7 * Math.sin(x / 170 + 1) + 4 * Math.sin(x / 61);
    const r = azar(21);
    let s = '';
    s += araucaria(96, 580, 330, 3) + araucaria(196, 582, 236, 8) + araucaria(742, 582, 268, 13)
       + araucaria(1010, 580, 214, 19) + araucaria(1290, 582, 300, 27) + araucaria(1620, 582, 240, 33)
       + araucaria(1730, 582, 318, 41) + araucaria(2070, 582, 262, 47) + araucaria(2290, 582, 330, 53);
    s += cabana(356, 574) + cabana(1880, 574);
    s += relleno(y, 'var(--orilla)');
    let pasto = '';
    for (let x = 0; x < ANCHO; x += 9 + r() * 14) pasto += `M${r1(x)},${r1(y(x) + 4)}q${r1((r() - 0.5) * 8)},-8 ${r1((r() - 0.5) * 12)},${r1(-10 - r() * 12)}`;
    s += `<path d="${pasto}" stroke="var(--orilla)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return s;
  }

  function estrellas(n = 130) {
    const r = azar(101);
    let s = '';
    for (let i = 0; i < n; i++) s += `<circle cx="${r1(r() * 1000)}" cy="${r1(r() * 620)}" r="${r1(0.7 + r() * r() * 2)}" class="${i % 6 ? '' : 'titila'}" style="--d:${r1(r() * 5)}s"/>`;
    return s;
  }

  const svg = (dentro, extra = '') => `<svg viewBox="0 0 ${ANCHO} ${ALTO}" preserveAspectRatio="none" aria-hidden="true" ${extra}>${dentro}</svg>`;
  const CAPAS = [['cordillera', cordillera, 0.35], ['cerros', cerros, 0.55], ['bosque', bosque, 0.75], ['rio', rio, 0.88], ['orilla', orilla, 1]];

  const aRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mezcla = (a, b, t) => { const x = aRgb(a), y = aRgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(' ')})`; };
  function pintar(el, desde, hasta, t) {
    CLAVES.forEach((k, i) => el.style.setProperty('--' + k, mezcla(HORAS[desde][i], HORAS[hasta][i], t)));
  }
  return { ANCHO, ALTO, CAPAS, svg, estrellas, pintar, HORAS };
})();
