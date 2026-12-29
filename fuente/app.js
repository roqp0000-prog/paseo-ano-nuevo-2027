/* Movimiento, mapa, lista y juegos */
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const guarda = {
  lee(k, d) { try { return JSON.parse(localStorage.getItem('queuco-' + k)) ?? d; } catch { return d; } },
  pon(k, v) { try { localStorage.setItem('queuco-' + k, JSON.stringify(v)); } catch { /* sin almacenamiento: vale para esta visita */ } }
};

const TRAZOS = {
  auto: '<path d="M3 16v-3.2l2.2-4.6h9.6l3.4 4.2 2.8.8V16h-2M7.8 16h6.4M12 8.2v4.2M4 12.4h14.2"/><circle cx="6" cy="16.6" r="1.9"/><circle cx="16.2" cy="16.6" r="1.9"/>',
  mirador: '<path d="M2 19l6-10 4 6 2.5-3.5L22 19z"/><circle cx="17" cy="6" r="2"/>',
  cabana: '<path d="M3 11.5L12 4l9 7.5M5.5 10v9.5h13V10M10 19.5V14h4v5.5"/>',
  agua: '<path d="M2 8.5q2.5-3 5 0t5 0 5 0 5 0M2 13.5q2.5-3 5 0t5 0 5 0 5 0M2 18.5q2.5-3 5 0t5 0 5 0 5 0"/>',
  fuego: '<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.6 3-5 3.6-8.5 1.6.7 2.5 2 2.7 3.5C13.4 8.3 13.3 5.5 12.3 3c4 2 6.2 6.5 6.2 11.3 0 3.9-2.5 6.7-6.5 6.7z"/><path d="M12 21c-1.7 0-2.9-1.2-2.9-2.9 0-1.9 1.9-2.6 2.7-4.6 1.9 1.2 3.1 2.7 3.1 4.6 0 1.7-1.2 2.9-2.9 2.9z"/>',
  cascada: '<path d="M3 5h5v0M16 5h5M8 5v11M10.7 7v10M13.3 6v10M16 5v11M8 5h8M3 19.5q2.3-2.6 4.5 0t4.5 0 4.5 0 4.5 0"/>',
  estrella: '<path d="M12 3l2.5 5.7 6.2.6-4.7 4.1 1.4 6.1L12 16.3l-5.4 3.2L8 13.4 3.3 9.3l6.2-.6z"/>',
  cafe: '<path d="M5 9.5h11.5V15a4.5 4.5 0 01-4.5 4.5H9.5A4.5 4.5 0 015 15zM16.5 11H18a2.3 2.3 0 010 4.6h-1.6M8.5 3.5q-1.2 1.5 0 3M13 3.5q-1.2 1.5 0 3"/>',
  museo: '<path d="M3 20c.6-8 4-14 9-14s8.4 6 9 14zM9.5 20v-5.5a2.5 2.5 0 015 0V20M9 8.5L12 3l3 5.5"/>',
  mesa: '<path d="M7 3v6.5M4.5 3v4a2.5 2.5 0 005 0V3M7 9.5V21M17 3c-2.2 1.5-3 4.5-3 8.5h3zM17 3v18"/>',
  desvio: '<path d="M12 21V3M12 4.5h6.5L21 7l-2.5 2.5H12M12 11.5H5.5L3 14l2.5 2.5H12"/>',
  sol: '<circle cx="12" cy="12" r="4.3"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/>',
  luna: '<path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z"/>',
  flor: '<circle cx="12" cy="9" r="2"/><path d="M12 7c-2-4 2-4 0 0M14 8.6c3.2-3 5 1.5 0 .8M13.2 10.8c3.8 2.2 0 5-1.2.2M10.8 10.8c-3.8 2.2 0 5 1.2.2M10 8.6c-3.2-3-5 1.5 0 .8M12 13v8M12 18.5c2.5 0 4-1.2 4.5-3M12 20c-2.5 0-4-1.2-4.5-3"/>',
  pewen: '<path d="M12 21V4M12 13.5c-3 1-6 .3-8.5-2M12 13.5c3 1 6 .3 8.5-2M12 10c-2.6.9-5 .3-7-1.7M12 10c2.6.9 5 .3 7-1.7M12 6.5c-2 .6-3.5.2-5-1.3M12 6.5c2 .6 3.5.2 5-1.3M9 21h6"/>',
  pin: '<path d="M12 21.5c-4.5-5-6.8-8.6-6.8-11.8a6.8 6.8 0 0113.6 0c0 3.2-2.3 6.8-6.8 11.8z"/><circle cx="12" cy="9.6" r="2.4"/>',
  izq: '<path d="M15 5l-7 7 7 7"/>', der: '<path d="M9 5l7 7-7 7"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[n]}</svg>`;
const AUTO = '<svg viewBox="0 0 56 36" aria-hidden="true"><path d="M4 27V17q0-3 3-3.400L13 5q1.200-2 3.600-2h17q2.600 0 4 2l6 8.500 6.500 1.300Q53 15.500 53 18.500V25q0 2-2 2z" fill="currentColor"/><path d="M15.500 12.500L19 6.500h7v6zM29 6.500h5.200l4.300 6H29z" fill="#e6f6f8"/><circle cx="15" cy="27.500" r="6" fill="#14262c"/><circle cx="15" cy="27.500" r="2.300" fill="#cfdcdf"/><circle cx="42" cy="27.500" r="6" fill="#14262c"/><circle cx="42" cy="27.500" r="2.300" fill="#cfdcdf"/><path d="M49.500 18.500h3.500" stroke="#ffe08a" stroke-width="3" stroke-linecap="round"/></svg>';

const distancia = l => l === LUGARES.rayen ? 'Nuestra base' : l === LUGARES.barbara ? 'De camino<span class="largo"> a la cabaña</span>' : `A ${l.km} km<span class="largo"> de la cabaña</span>`;
const letrero = k => { const l = LUGARES[k]; return `<a class="letrero" href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="Abrir ${l.nombre} en Google Maps">${ico('pin')}<span><b>${l.nombre}</b><small>${distancia(l)}</small></span></a>`; };

/* ---------- días ---------- */
const ICONOS = { jueves: ['auto', 'mirador', 'cabana', 'agua', 'fuego'], viernes: ['cafe', 'cascada', 'agua', 'estrella'], sabado: ['cafe', 'mirador', 'museo', 'mesa', 'mirador', 'cascada'] };
const HORA_DIA = { jueves: 'manana', viernes: 'mediodia', sabado: 'mediodia' };
const hechos = guarda.lee('pasos', {});
$('#lista').insertAdjacentHTML('beforebegin', DIAS.map((d, n) => `
  <section class="lamina" id="${d.id}" data-titulo="${d.corto}" data-hora="${HORA_DIA[d.id]}">
    <div class="cielo"><h2>${d.titulo}</h2><p class="bajada">${d.fecha}</p></div>
    <div class="hoja"><div class="dentro">
      ${n ? '' : '<p class="dia-nota">Toquen el dibujo de cada parada cuando ya la hayan hecho.</p>'}
      <ol class="sendero" style="--n:${d.pasos.length}">${d.pasos.map((p, i) => `
        <li class="paso" data-paso="${d.id}-${i}"><button class="sello" type="button" aria-pressed="false" aria-label="Marcar como hecho: ${p.t}">${ico(ICONOS[d.id][i])}</button>
          <div><h3>${p.t}</h3><p>${p.d}</p>${!p.l ? '' : `<div class="letreros">${p.l.map(letrero).join('')}</div>`}</div></li>`).join('')}
      </ol></div></div>
  </section>`).join(''));
const pintaPaso = li => { const si = !!hechos[li.dataset.paso]; li.classList.toggle('hecho', si); $('.sello', li).setAttribute('aria-pressed', si); };
$$('.paso').forEach(li => {
  pintaPaso(li);
  $('.sello', li).onclick = e => {
    const k = li.dataset.paso, b = e.currentTarget;
    hechos[k] = !hechos[k]; guarda.pon('pasos', hechos); pintaPaso(li);
    b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta');
    const todos = $$('.paso', li.parentNode);
    if (hechos[k] && todos.every(x => hechos[x.dataset.paso])) { avisa('Día completo'); fiesta(4); }
  };
});

/* ---------- paisaje y láminas ---------- */
const raiz = document.documentElement, mundo = $('#mundo'), marco = $('#laminas'), laminas = $$('.lamina');
mundo.innerHTML = `<svg class="firmamento" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMin slice">${Escena.estrellas()}</svg><div class="astro" id="astro"></div>` +
  Escena.CAPAS.map(([n, f]) => `<div class="capa" data-capa="${n}">${Escena.svg(f())}</div>`).join('');
const capas = Escena.CAPAS.map(([n, , f]) => ({ el: $(`[data-capa=${n}]`), f }));
let avance = 0, actual = -1, medidas;
const lerp = (a, b, t) => a + (b - a) * t;
function mide() {
  const w = marco.clientWidth, h = innerHeight, barra = innerHeight - marco.clientHeight;
  const alto = Math.max(h * 0.6, w * 1.3 / 4), bajo = Math.max(270, w * 1.22 / 4);
  const c = laminas[1].querySelector('.cielo').offsetHeight;
  medidas = { w, h, alto, bajo, sobre: h - barra - alto, sobreHoja: c - bajo * (w < 860 ? 0.62 : 0.55) };
  capas.forEach(k => { k.el.style.width = alto * 4 + 'px'; k.el.style.height = alto + 'px'; });
}
let ultimo = '';
function dibuja() {
  const n = laminas.length, p = Math.max(0, Math.min(n - 1, avance)), i = Math.min(n - 2, Math.floor(p)), t = p - i;
  const a = laminas[i], b = laminas[i + 1], ea = +!!a.dataset.escena, eb = +!!b.dataset.escena, e = lerp(ea, eb, t);
  const m = medidas, esc_ = lerp(m.bajo, m.alto, e) / m.alto, y = lerp(m.sobreHoja, m.sobre, e), ancho = m.alto * 4 * esc_;
  capas.forEach(k => { k.el.style.transform = `translate3d(${-(ancho - m.w) * (0.12 + 0.88 * k.f * p / (n - 1))}px,${y}px,0) scale(${esc_})`; });
  const noche = raiz.dataset.luz === 'noche', ha = noche ? 'noche' : a.dataset.hora, hb = noche ? 'noche' : b.dataset.hora;
  const clave = ha + hb + Math.round(t * 60);
  if (clave !== ultimo) {
    ultimo = clave; Escena.pintar(mundo, ha, hb, t);
    const os = h => ({ noche: 1, ocaso: 0.25 }[h] || 0);
    mundo.style.setProperty('--estrellas', lerp(os(ha), os(hb), t));
    const v = h => ({ noche: '#ffd98a', ocaso: '#ffd98a', amanecer: '#ffd98a' }[h] || '#cfe9ee');
    mundo.style.setProperty('--ventana', t < 0.5 ? v(ha) : v(hb));
  }
  /* el sol cruza el cielo; de noche no hay luna, que sale tarde esos días */
  const s = p / (n - 2), arco = Math.sin(Math.PI * Math.min(1, s));
  const astro = $('#astro'), piso = lerp(laminas[1].querySelector('.cielo').offsetHeight, m.sobre + m.alto * 0.42, e);
  const hondo = Math.max(0, p - (n - 3)); /* se esconde al llegar a los juegos */
  astro.style.transform = `translate(${m.w * lerp(0.86, m.w < 860 ? 0.24 : 0.46, Math.min(1.1, s))}px,${piso - lerp(64, 150, e) - 8 * arco + hondo * 52 + Math.max(0, hondo - 1) * 400}px)`;
  astro.style.setProperty('--astro', hondo > 0 ? '#ffc071' : '#fff1c4');
  astro.style.opacity = noche ? 0 : 1;
}
function alCambiar(i) {
  if (i === actual) return;
  actual = i;
  const l = laminas[i];
  laminas.forEach((x, k) => { x.inert = k !== i; });
  $('#donde').innerHTML = `<span>${l.dataset.titulo}</span><span class="puntos" aria-hidden="true">${laminas.map((_, k) => `<i class="${k <= i ? 'ya' : ''}"></i>`).join('')}</span>`;
  $('#atras').disabled = i === 0; $('#adelante').disabled = i === laminas.length - 1;
  $$('#indice-lista button').forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  try { history.replaceState(null, '', '#' + l.id); } catch { /* marco sin historial */ }
  if (l.id === 'camino') mapaListo();
  if (l.id === 'medianoche') setTimeout(() => actual === i && fiesta(4, 0.4, 0.18), 500);
}
let pedido;
marco.addEventListener('scroll', () => {
  avance = marco.scrollLeft / marco.clientWidth;
  if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; dibuja(); alCambiar(Math.round(avance)); });
}, { passive: true });
function ir(i, brusco) {
  i = Math.max(0, Math.min(laminas.length - 1, i));
  laminas[i].scrollTop = 0;
  marco.scrollTo({ left: i * marco.clientWidth, behavior: brusco || quieto ? 'instant' : 'smooth' });
  if (brusco) { avance = i; dibuja(); alCambiar(i); }
}
const irA = id => ir(laminas.findIndex(l => l.id === id));
$('#atras').innerHTML = ico('izq'); $('#adelante').innerHTML = ico('der');
$('#atras').onclick = () => ir(actual - 1); $('#adelante').onclick = () => ir(actual + 1);
addEventListener('keydown', e => {
  if (e.target.matches('input') || $('#indice').open || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 'arrowright' || k === 'pagedown') { e.preventDefault(); ir(actual + 1); }
  else if (k === 'arrowleft' || k === 'pageup') { e.preventDefault(); ir(actual - 1); }
  else if (k === 'home') ir(0); else if (k === 'end') ir(laminas.length - 1);
  else if (k === 'o') $('#indice').showModal(); else if (k === 'n') cambiaLuz();
});
addEventListener('resize', () => { const i = actual; mide(); marco.scrollTo({ left: i * marco.clientWidth, behavior: 'instant' }); avance = i; dibuja(); vistaMapa(); });

/* índice */
$('#indice-lista').innerHTML = laminas.map(l => { const c = Escena.HORAS[l.dataset.hora]; return `<li><button type="button"><i style="background:linear-gradient(${c[0]},${c[1]} 45%,${c[6]} 46%,${c[8]} 80%)"></i>${l.dataset.titulo}</button></li>`; }).join('');
$$('#indice-lista button').forEach((b, i) => { b.onclick = () => { $('#indice').close(); ir(i); }; });
$('#abrir-indice').onclick = () => $('#indice').showModal();
$('#cerrar-indice').onclick = () => $('#indice').close();
$('#indice').onclick = e => { if (e.target.id === 'indice') e.target.close(); };

/* día o noche */
function ponLuz(l) { raiz.dataset.luz = l; $('#luz').innerHTML = ico(l === 'noche' ? 'sol' : 'luna'); ultimo = ''; if (medidas) dibuja(); }
function cambiaLuz() { const l = raiz.dataset.luz === 'noche' ? 'dia' : 'noche'; guarda.pon('luz', l); ponLuz(l); }
$('#luz').onclick = cambiaLuz;
ponLuz(guarda.lee('luz', null) || raiz.dataset.theme && (raiz.dataset.theme === 'dark' ? 'noche' : 'dia') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'noche' : 'dia'));

let avisoT;
function avisa(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('si'); clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove('si'), 2400); }

/* ---------- portada ---------- */
const INICIO = new Date('2026-12-31T00:00:00-03:00'), FIN = new Date('2027-01-03T00:00:00-03:00'), CAMPANA = new Date('2027-01-01T00:00:00-03:00');
const DIA_MS = 864e5;
(function portada() {
  const ahora = Date.now(), f = $('#falta'), b = $('#partir');
  if (ahora < INICIO) {
    const d = Math.ceil((INICIO - ahora) / DIA_MS);
    f.textContent = d === 1 ? 'Salimos mañana.' : `Faltan ${d} días para salir.`; b.onclick = () => ir(1);
  } else if (ahora < FIN) {
    const d = DIAS[Math.floor((ahora - INICIO) / DIA_MS)];
    f.textContent = `Hoy toca: ${d.titulo.toLowerCase().replace('salto azul', 'Salto Azul')}.`; b.textContent = 'Ver el plan de hoy'; b.onclick = () => irA(d.id);
  } else { f.textContent = 'Gracias por la compañía.'; b.onclick = () => ir(1); }
})();

/* ---------- mapa ---------- */
const X = lon => (lon + 74) * 793.4, Y = lat => (-lat - 36) * 1000;
const linea = l => 'M' + l.map(q => X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('L');
const mapa = $('#mapa'), svgMapa = $('#mapa-svg');
svgMapa.innerHTML = `<path class="m-tierra" d="${linea(TIERRA)}Z"/><path class="m-frontera" d="${linea(FRONTERA)}"/><path class="m-rio" id="m-rio" d="${linea(BIOBIO)}"/>
  ${RAMALES.map(r => `<path class="m-via" d="${linea(r)}"/>`).join('')}<path class="m-via" d="${linea(RUTA)}"/>${RAMALES.map(r => `<path class="m-via2" d="${linea(r)}"/>`).join('')}<path class="m-via2" d="${linea(RUTA)}"/><path class="m-hecha" id="m-hecha"/>`;
const pts = RUTA.map(q => [X(q[0]), Y(q[1])]), acum = [0];
for (let i = 1; i < pts.length; i++) acum.push(acum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
const total = acum[acum.length - 1], KM = 241;
function enRuta(t) {
  const d = t * total; let i = acum.findIndex(a => a >= d); if (i < 1) i = 1;
  const u = (d - acum[i - 1]) / (acum[i] - acum[i - 1] || 1), a = pts[i - 1], b = pts[i];
  return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u), i, atras: b[0] < a[0] };
}
const LADO = { barbara: 'arriba', trawun: 'izq', rayen: 'abajo', azul: 'izq', museo: 'izq', nicolas: 'abajo', newenko: 'abajo', playa: 'der', huequecura: 'der', concepcion: 'der' };
const EXTRA = { concepcion: { nombre: 'Partida', lat: -36.8402, lon: -73.105, fijo: 1 } };
const PINES = { ...LUGARES, ...EXTRA }, EN_TODO = ['concepcion', 'barbara', 'rayen'];
$('#pines').innerHTML = Object.entries(PINES).filter(([, l]) => !l.sinPin).map(([k, l]) => `<button type="button" class="pin ${LADO[k]} ${l.fijo ? 'fijo' : ''}" data-pin="${k}" ${l.fijo ? 'tabindex="-1"' : ''} aria-pressed="false"><i></i><span>${l.nombre}</span></button>`).join('') + `<div class="autito" id="autito">${AUTO}</div>`;
const VISTAS = { todo: [-73.32, -36.66, -71.02, -38.06], cerca: [-71.858, -37.692, -71.462, -37.905] };
let caja = null, meta = 'cerca', posAuto = 1, animMapa;
function encuadre(v) {
  const [a, b, c, d] = VISTAS[v], w = mapa.clientWidth || 340, h = mapa.clientHeight || 340;
  let x = X(a), y = Y(b), an = X(c) - x, al = Y(d) - y;
  const util = v === 'cerca' ? 58 : 58; /* deja libre la franja de los botones */
  const r = w / (h - util);
  if (an / al < r) { const n = al * r; x -= (n - an) / 2; an = n; } else { const n = an / r; y -= (n - al) / 2; al = n; }
  return [x, y, an, al * h / (h - util)];
}
function pintaMapa() {
  svgMapa.setAttribute('viewBox', caja.join(' ')); svgMapa.setAttribute('preserveAspectRatio', 'none');
  const w = mapa.clientWidth, h = mapa.clientHeight, px = (x, y) => [(x - caja[0]) / caja[2] * w, (y - caja[1]) / caja[3] * h];
  const cerca = caja[2] < 700;
  $('#m-rio').style.strokeWidth = cerca ? 12 : 5;
  $$('.pin', mapa).forEach(b => {
    const l = PINES[b.dataset.pin], [x, y] = px(X(l.lon), Y(l.lat));
    b.style.transform = `translate(${x + (l.corre || 0)}px,${y}px)`; /* corre: separa dos pines muy juntos */
    b.hidden = cerca ? x < 0 || x > w || y < 0 || y > h : !EN_TODO.includes(b.dataset.pin);
  });
  const q = enRuta(posAuto), [x, y] = px(q.x, q.y);
  $('#autito').style.transform = `translate(${x}px,${y}px)${q.atras ? ' scaleX(-1)' : ''}`;
  $('#m-hecha').setAttribute('d', posAuto > 0.001 ? 'M' + [...pts.slice(0, q.i), [q.x, q.y]].map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') : 'M0 0');
}
function vistaMapa(v = meta, suave) {
  meta = v; $$('.vista button').forEach(b => b.setAttribute('aria-pressed', b.dataset.vista === v));
  const fin = encuadre(v); cancelAnimationFrame(animMapa);
  if (!suave || quieto || !caja) { caja = fin; pintaMapa(); return; }
  const ini = caja, t0 = performance.now();
  (function paso(t) { let u = Math.min(1, (t - t0) / 900); u = u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; caja = ini.map((a, i) => lerp(a, fin[i], u)); pintaMapa(); if (u < 1) animMapa = requestAnimationFrame(paso); })(t0);
}
function elige(k) {
  $$('.pin', mapa).forEach(b => b.setAttribute('aria-pressed', b.dataset.pin === k));
  const l = LUGARES[k];
  if ($('#lugar').dataset.k !== k) { $('#lugar').dataset.k = k; $('#lugar').innerHTML = `<h3>${l.nombre}</h3><p>${l.texto}</p>${letrero(k)}`; }
}
$$('.pin:not(.fijo)', mapa).forEach(b => { b.onclick = () => elige(b.dataset.pin); });
$$('.vista button').forEach(b => { b.onclick = () => vistaMapa(b.dataset.vista, true); });
const HITOS = ['barbara', 'trawun', 'museo', 'rayen'].map(k => {
  const x = X(LUGARES[k].lon), y = Y(LUGARES[k].lat); let mejor = 0, dm = 1e9;
  pts.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < dm) { dm = d; mejor = acum[i] / total; } });
  return [k, mejor];
});
function ponAuto(t) {
  posAuto = t; $('#avance').value = Math.round(t * 1000);
  $('#km').textContent = `Kilómetro ${Math.round(t * KM)}`;
  const h = HITOS.find(q => Math.abs(q[1] - t) < 0.012); if (h) elige(h[0]);
  if (caja) pintaMapa();
}
let viaje = 0;
function para() { cancelAnimationFrame(viaje); viaje = 0; $('#viajar').textContent = posAuto >= 1 ? 'Partir' : 'Seguir'; }
$('#avance').oninput = e => { if (viaje) para(); const t = e.target.value / 1000; const v = t > 0.76 ? 'cerca' : 'todo'; if (v !== meta) vistaMapa(v, true); ponAuto(t); $('#viajar').textContent = t >= 1 ? 'Partir' : 'Seguir'; };
$('#viajar').onclick = () => {
  if (viaje) return para();
  if (posAuto >= 1) { ponAuto(0); }
  vistaMapa(posAuto > 0.76 ? 'cerca' : 'todo', true);
  $('#viajar').textContent = 'Parar';
  let antes = performance.now();
  (function anda(ahora) {
    const dt = Math.min(60, ahora - antes) / 1000; antes = ahora;
    const t = Math.min(1, posAuto + dt * (posAuto > 0.76 ? 0.034 : 0.12));
    if (t > 0.76 && meta === 'todo') vistaMapa('cerca', true);
    ponAuto(t);
    if (t >= 1) { para(); avisa('Llegamos a la cabaña'); fiesta(3); } else viaje = requestAnimationFrame(anda);
  })(antes);
};
let mapaYa = false;
function mapaListo() { if (!mapaYa) { mapaYa = true; elige('rayen'); ponAuto(1); vistaMapa('cerca'); } else vistaMapa(); }

/* ---------- lista ---------- */
let marcas = guarda.lee('lista', {}), grupo = guarda.lee('grupo', 'todos'), soloFalta = false;
if (!LISTAS.some(l => l.id === grupo)) grupo = 'todos';
$('#viajecito').innerHTML = `<div class="via"><i></i></div><div class="meta"><svg viewBox="0 0 62 46"><path d="M2 22L31 3l29 19-3 4-4-2.6V45H9V23.4L5 26z" fill="currentColor"/><rect x="16" y="26" width="11" height="10" fill="#ffd98a"/><rect x="35" y="26" width="11" height="19" fill="#3f2715"/></svg></div><div class="carro">${AUTO}</div>`;
$('#lista-fichas').innerHTML = LISTAS.map(l => `<button type="button" role="tab" data-grupo="${l.id}">${l.nombre}<em></em></button>`).join('');
const laLista = () => LISTAS.find(x => x.id === grupo);
const sigla = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const clave = (l, t) => l.id + '|' + t;

/* Quién lleva cada cosa. Se guarda en una base común y se escucha en vivo, sin librerías. */
let yo = guarda.lee('yo', ''), llevan = guarda.lee('llevan', {}), enlace = BASE ? 'conectando' : 'local';
const mismo = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
function llego(ruta, dato) {
  if (ruta === '/') llevan = dato || {};
  else { const k = ruta.slice(1); if (dato === null) delete llevan[k]; else llevan[k] = dato; }
  for (const k in llevan) if (typeof llevan[k] !== 'string') delete llevan[k];
  guarda.pon('llevan', llevan); pintaLista();
}
function ponEnlace(e) { if (enlace !== e) { enlace = e; pintaNota(); } }
let canal;
function escucha() {
  if (!BASE) return;
  if (canal) canal.close();
  canal = new EventSource(BASE + '/casa.json');
  const recibe = e => { const m = JSON.parse(e.data); if (e.type === 'patch') Object.entries(m.data || {}).forEach(([k, v]) => llego('/' + k, v)); else llego(m.path, m.data); ponEnlace('vivo'); };
  canal.addEventListener('put', recibe); canal.addEventListener('patch', recibe);
  canal.onerror = () => ponEnlace('corte');
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && enlace !== 'vivo') escucha(); });
addEventListener('online', escucha);
async function anota(id, nombre) {
  const antes = llevan[id];
  llego('/' + id, nombre);
  if (!BASE) return;
  try {
    const r = await fetch(`${BASE}/casa/${id}.json`, nombre === null ? { method: 'DELETE' } : { method: 'PUT', body: JSON.stringify(nombre) });
    if (r.ok) return;
    const actual = await (await fetch(`${BASE}/casa/${id}.json`)).json();
    llego('/' + id, actual);
    avisa(actual ? `Esa ya la tomó ${actual}` : 'No se pudo guardar. Prueben de nuevo');
  } catch { llego('/' + id, antes ?? null); ponEnlace('corte'); avisa('Sin señal: no se guardó'); }
}
const COLORES_GENTE = ['#8a4b9c', '#b4541a', '#2f6b3a', '#3a5bb0', '#a8324f', '#6b5a12'];
function colorDe(n) { const g = [...new Set(Object.values(llevan).map(x => x.trim().toLowerCase()))].filter(x => !mismo(x, yo)).sort(); return COLORES_GENTE[g.indexOf(n.trim().toLowerCase()) % COLORES_GENTE.length]; }

const lista_ = l => l.marca === 'yo' ? t => marcas[clave(l, t)] : l.marca === 'nombre' ? t => llevan[sigla(t)] : () => false;
const van = l => l.items.filter(lista_(l)).length;
function pintaCuenta() {
  const l = laLista(), n = van(l), tot = l.items.length;
  $$('#lista-fichas button').forEach(b => { const x = LISTAS.find(q => q.id === b.dataset.grupo); b.setAttribute('aria-selected', x.id === grupo); $('em', b).textContent = x.marca ? `${van(x)}/${x.items.length}` : ''; });
  if (!l.marca) return;
  $('#cuenta').textContent = n === tot ? 'Todo listo.' : l.marca === 'nombre' ? `${n} de ${tot}` : `${n} de ${tot}.`;
  $('#cuenta-nota').textContent = l.marca === 'nombre' && n === tot ? '' : l.nota;
  const v = $('#viajecito'), ancho = Math.max(0, v.clientWidth - 62 - 56);
  $('.carro', v).style.transform = `translateX(${ancho * n / tot}px)`; $('.via i', v).style.width = `calc((100% - 118px) * ${n / tot} + ${n ? 10 : 0}px)`;
}
function pintaNota() {
  const l = laLista(), n = $('#lista-nota');
  if (l.marca === 'yo') n.textContent = 'Las marcas quedan guardadas en este teléfono. Cada persona lleva las suyas.';
  if (l.marca !== 'nombre') return;
  n.textContent = { vivo: 'Todos ven los nombres al momento.', conectando: 'Buscando los nombres del grupo…', local: 'Esta copia guarda los nombres solo en este teléfono.', corte: 'Sin señal: se ve lo último que llegó. Para anotarse hace falta internet.' }[enlace];
  if (PAGINA && enlace !== 'vivo' && !PAGINA.includes(location.host || '?')) n.innerHTML = `Para anotarse con el grupo, abran <a href="${PAGINA}#lista" target="_blank" rel="noopener">la página compartida</a>.`;
}
function pintaQuien(editar) {
  const casa = laLista().marca === 'nombre', pide = !yo || editar;
  $('#quien').hidden = !casa || !pide; $('#soy').hidden = !casa || pide;
  $('#soy b').textContent = yo;
  if (editar) { $('#mi-nombre').value = yo; $('#mi-nombre').focus(); }
}
function pintaLista() {
  const l = laLista(), hay = lista_(l);
  $('#lista-bajada').textContent = { yo: 'Toquen cada cosa cuando ya esté en el bolso.', nombre: 'Anótense en lo que va a llevar cada uno.' }[l.marca] || 'Lo común del paseo, para tenerlo a la vista.';
  ['#viajecito', '.cuenta', '#lista .acciones', '#lista-nota'].forEach(s => { $(s).hidden = !l.marca; });
  $('#borrar').hidden = l.marca !== 'yo';
  $('#copiar').textContent = l.marca === 'nombre' ? 'Copiar con los nombres' : 'Copiar lo que falta';
  $('#cosas').className = 'cosas ' + (l.marca === 'nombre' ? 'anotan' : l.marca ? '' : 'leer');
  const items = l.items.filter(t => !(soloFalta && hay(t)));
  $('#cosas').innerHTML = !l.marca ? l.items.map(t => `<li>${esc(t)}</li>`).join('') : !items.length ? '<li class="vacio">No falta nada de esta parte.</li>' : items.map(t => {
    if (l.marca === 'yo') return `<li><label><input type="checkbox" data-t="${esc(t)}" ${hay(t) ? 'checked' : ''}><span class="caja" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"/></svg></span><span>${esc(t)}</span></label></li>`;
    const q = hay(t), mia = q && yo && mismo(q, yo);
    return `<li><span>${esc(t)}</span><button type="button" class="${mia ? 'mia' : q ? 'suya' : ''}" data-id="${sigla(t)}" ${q && !mia ? `style="--quien:${colorDe(q)}"` : ''} aria-label="${esc(t)}: ${q ? (mia ? 'lo llevas tú. Tocar para soltarlo' : 'lo lleva ' + esc(q)) : 'anotarme'}">${mia ? 'Lo llevo yo' : q ? esc(q) : 'Lo llevo yo'}</button></li>`;
  }).join('');
  pintaCuenta(); pintaNota(); pintaQuien();
}
$('#lista-fichas').onclick = e => { const b = e.target.closest('button'); if (b) { grupo = b.dataset.grupo; guarda.pon('grupo', grupo); pintaLista(); } };
$('#cosas').onchange = e => {
  const l = laLista(), k = clave(l, e.target.dataset.t);
  if (e.target.checked) marcas[k] = 1; else delete marcas[k];
  guarda.pon('lista', marcas); pintaCuenta();
  if (e.target.checked && van(l) === l.items.length) { avisa(l.nombre + ': todo listo'); fiesta(5); }
  if (soloFalta) setTimeout(pintaLista, 380);
};
let quita;
$('#cosas').onclick = e => {
  const b = e.target.closest('button[data-id]'); if (!b) return;
  if (!yo) { avisa('Primero escribe tu nombre'); return $('#mi-nombre').focus(); }
  const id = b.dataset.id, q = llevan[id], l = laLista();
  if (q && !mismo(q, yo) && quita !== id) {
    quita = id; b.textContent = `¿Quitar a ${q}?`;
    return setTimeout(() => { if (quita === id) { quita = null; pintaLista(); } }, 3000);
  }
  quita = null; anota(id, q ? null : yo);
  if (!q && van(l) === l.items.length) { avisa('Todo tiene quien lo lleve'); fiesta(6); }
};
$('#quien').onsubmit = e => { e.preventDefault(); const n = $('#mi-nombre').value.trim().replace(/\s+/g, ' ').slice(0, 18); if (!n) return $('#mi-nombre').focus(); yo = n; guarda.pon('yo', yo); $('#mi-nombre').blur(); pintaLista(); };
$('#soy button').onclick = () => pintaQuien(true);
$('#solo-falta').onclick = e => { soloFalta = !soloFalta; e.currentTarget.setAttribute('aria-pressed', soloFalta); pintaLista(); };
$('#copiar').onclick = async () => {
  const l = laLista(), hay = lista_(l), f = l.items.filter(t => !hay(t)), partes = [];
  if (l.marca === 'nombre') {
    const por = {}; l.items.forEach(t => { const q = hay(t); if (q) (por[q] = por[q] || []).push(t); });
    Object.keys(por).sort().forEach(q => partes.push(`${q} lleva:\n` + por[q].map(x => '- ' + x).join('\n')));
  }
  if (f.length) partes.push((l.marca === 'nombre' ? 'Sin nombre todavía:\n' : `${l.nombre}, falta:\n`) + f.map(x => '- ' + x).join('\n'));
  if (!partes.length) return avisa('No falta nada de esta parte');
  const texto = partes.join('\n\n');
  try { await navigator.clipboard.writeText(texto); avisa('Copiado. Ya se puede pegar en WhatsApp'); }
  catch {
    const a = document.createElement('textarea'); a.value = texto; document.body.append(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* no se pudo */ } a.remove();
    avisa(ok ? 'Copiado. Ya se puede pegar en WhatsApp' : 'Este navegador no deja copiar desde aquí');
  }
};
let seguro;
$('#borrar').onclick = e => {
  const b = e.currentTarget, l = laLista();
  if (!seguro) { b.textContent = '¿Borrar todas las marcas?'; seguro = setTimeout(() => { seguro = 0; b.textContent = 'Borrar marcas'; }, 3500); return; }
  clearTimeout(seguro); seguro = 0; b.textContent = 'Borrar marcas';
  l.items.forEach(t => delete marcas[clave(l, t)]); guarda.pon('lista', marcas); pintaLista();
};

/* ---------- datos ---------- */
$('#clima').innerHTML = CLIMA.map(c => `<div class="dia-clima"><span>${c[0]}</span><span>${c[3]}</span><div><b>${c[1]}°</b> <span>${c[2]}° mínima</span></div></div>`).join('');
$('#consejos').innerHTML = CONSEJOS.map(c => `<dt>${c[0]}</dt><dd>${c[1]}</dd>`).join('');
$('#fonos').innerHTML = EMERGENCIAS.map(c => `<li><a href="tel:${c[0]}"><b>${c[0]}</b><span>${c[1]}</span></a></li>`).join('');

/* ---------- juegos ---------- */
function juego(k) { $$('#juegos-fichas button').forEach(b => b.setAttribute('aria-selected', b.dataset.juego === k)); $$('.juego').forEach(j => { j.hidden = j.id !== 'j-' + k; }); }
$$('#juegos-fichas button').forEach(b => { b.onclick = () => juego(b.dataset.juego); }); juego('memorice');
const baraja = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let abiertas = [], pares = 0, jugadas = 0;
function reparte() {
  abiertas = []; pares = 0; jugadas = 0;
  $('#mem-estado').textContent = 'Den vuelta dos cartas.';
  $('#tablero').innerHTML = baraja(PALABRAS.flatMap(([m, e, i], k) => [[k, m, `<span>${m}</span>`], [k, e, `${ico(i)}<span>${e}</span>`]]))
    .map(([k, n, h]) => `<button class="carta" type="button" data-k="${k}" data-n="${n}" aria-label="Carta tapada"><span class="dorso">${ico('pewen')}</span><span class="frente" aria-hidden="true">${h}</span></button>`).join('');
}
$('#tablero').onclick = e => {
  const c = e.target.closest('.carta'); if (!c || c.classList.contains('vista-si') || abiertas.length === 2) return;
  c.classList.add('vista-si'); c.setAttribute('aria-label', c.dataset.n); abiertas.push(c);
  if (abiertas.length < 2) return;
  jugadas++; const [a, b] = abiertas, [m, es] = PALABRAS[a.dataset.k];
  if (a.dataset.k === b.dataset.k) {
    pares++; abiertas = []; setTimeout(() => [a, b].forEach(x => x.classList.add('lista-si')), 350);
    $('#mem-estado').textContent = pares === PALABRAS.length ? `Completo en ${jugadas} jugadas.` : `${m} es ${es.toLowerCase()}. Van ${pares} de ${PALABRAS.length}.`;
    if (pares === PALABRAS.length) setTimeout(() => fiesta(6), 500);
  } else {
    $('#mem-estado').textContent = 'No son pareja.';
    setTimeout(() => { [a, b].forEach(x => { x.classList.remove('vista-si'); x.setAttribute('aria-label', 'Carta tapada'); }); abiertas = []; }, 1050);
  }
};
$('#mem-otra').onclick = reparte; reparte();
$('#preguntas').innerHTML = PREGUNTAS.map(([p, r]) => `<button type="button" aria-expanded="false"><b>${p}</b><span class="tapa" data-r="${esc(r)}">Ver la respuesta</span></button>`).join('');
$$('#preguntas button').forEach(b => { b.onclick = () => { const si = b.classList.toggle('abierta'), t = $('.tapa', b); b.setAttribute('aria-expanded', si); t.textContent = si ? t.dataset.r : 'Ver la respuesta'; }; });
let gente = guarda.lee('gente', []);
function pintaGente() { $('#gente').innerHTML = gente.map((g, i) => `<li><button type="button" data-i="${i}" aria-label="Quitar a ${esc(g)}">${esc(g)}</button></li>`).join(''); }
$('#nombres-form').onsubmit = e => { e.preventDefault(); const c = $('#nombre'), n = c.value.trim(); if (n && gente.length < 12) { gente.push(n); guarda.pon('gente', gente); pintaGente(); } c.value = ''; c.focus(); };
$('#gente').onclick = e => { const b = e.target.closest('button'); if (b) { gente.splice(+b.dataset.i, 1); guarda.pon('gente', gente); pintaGente(); $('#tocan').innerHTML = ''; } };
$('#sortear').onclick = () => {
  if (gente.length < 2) { avisa('Agreguen al menos dos nombres'); return $('#nombre').focus(); }
  const g = baraja(gente); $('#tocan').innerHTML = baraja(TAREAS).map((t, i) => `<li style="--i:${i}"><b>${esc(g[i % g.length])}</b><span>${t}</span></li>`).join('');
};
pintaGente();

/* ---------- medianoche y fuegos artificiales ---------- */
function reloj() {
  const f = CAMPANA - Date.now();
  if (f <= 0) {
    if ($('#reloj').dataset.fin) return;
    $('#reloj').dataset.fin = 1; $('#mn-titulo').textContent = 'Feliz 2027'; $('#reloj').innerHTML = '';
    if (f > -5000 && actual === laminas.length - 1) fiesta(14);
    return;
  }
  const s = Math.floor(f / 1000), d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
  const u = (n, a, b) => `<span><b>${String(n).padStart(2, '0')}</b>${n === 1 ? a : b}</span>`;
  $('#reloj').innerHTML = (d ? u(d, 'día', 'días') : '') + u(h, 'hora', 'horas') + u(m, 'minuto', 'minutos') + (d ? '' : u(s % 60, 'segundo', 'segundos'));
}
reloj(); setInterval(reloj, 1000);
const lienzo = $('#pirotecnia'), g2 = lienzo.getContext('2d'), COLORES = ['#ffd166', '#ff7b54', '#6fe3e1', '#f7f3e3', '#ff9ec4', '#9be27d'];
let chispas = [], corre = 0;
function estalla(x, y) {
  const c = COLORES[Math.floor(Math.random() * COLORES.length)], c2 = COLORES[Math.floor(Math.random() * COLORES.length)], n = 54, f = 2.3 + Math.random() * 2;
  for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n, v = f * (i % 3 ? 1 : 0.55) * (0.88 + Math.random() * 0.24); chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, v: 1, c: i % 3 ? c : c2 }); }
  if (!corre) corre = requestAnimationFrame(chispea);
}
function chispea() {
  const r = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight;
  if (lienzo.width !== Math.round(w * r)) { lienzo.width = Math.round(w * r); lienzo.height = Math.round(h * r); }
  g2.setTransform(r, 0, 0, r, 0, 0); g2.clearRect(0, 0, w, h); g2.lineCap = 'round';
  chispas = chispas.filter(p => p.v > 0);
  for (const p of chispas) {
    g2.globalAlpha = Math.min(1, p.v * 1.4); g2.strokeStyle = p.c; g2.lineWidth = 1.4 + p.v * 1.8;
    g2.beginPath(); g2.moveTo(p.x, p.y); g2.lineTo(p.x - p.vx * 4, p.y - p.vy * 4); g2.stroke();
    p.x += p.vx; p.y += p.vy; p.vx *= 0.978; p.vy = p.vy * 0.978 + 0.032; p.v -= 0.0125;
  }
  corre = chispas.length ? requestAnimationFrame(chispea) : 0;
  if (!corre) g2.clearRect(0, 0, w, h);
}
function fiesta(n, desde = 0.1, tramo = 0.3) { if (quieto) return; for (let i = 0; i < n; i++) setTimeout(() => estalla(innerWidth * (0.14 + Math.random() * 0.72), innerHeight * (desde + Math.random() * tramo)), i * 230); }
$('#medianoche').addEventListener('click', e => estalla(e.clientX, e.clientY));

/* ---------- partida ---------- */
mide(); pintaLista(); escucha();
const pedida = laminas.findIndex(l => '#' + l.id === location.hash);
requestAnimationFrame(() => { ir(Math.max(0, pedida), true); });
document.fonts && document.fonts.ready.then(() => { mide(); dibuja(); pintaCuenta(); });
