// Every picture on the demo board. Each kind returns { html, alt }; draw.mjs photographs the html at 600px wide.
import { INK, goose, put, stroke } from './critters.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const lines = (s) => esc(s).replace(/\n/g, '<br>');
const flat = (s) => s.replace(/\s*\n\s*/g, ' ').replace(/([^.!?:,])$/, '$1.');
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" style="display:block;width:100%">${body}</svg>`;
const face = (name, color) => `<i class="av" style="background:${color}">${esc(name[0].toUpperCase())}</i>`;
const label = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${esc(s)}</text>`;

/** a post from a social network that doesn't exist */
export const post = (name, handle, color, text, { dark = false, stats = '' } = {}) => ({
  html: `<div class="post${dark ? ' dark' : ''}"><div class="who">${face(name, color)}<div><b>${esc(name)}</b><small>@${esc(handle)}</small></div></div><p>${lines(text)}</p>${stats ? `<small>${esc(stats)}</small>` : ''}</div>`,
  alt: `Post by ${name}: ${flat(text)}`,
});
export const thread = (...said) => ({
  html: `<div class="thread">${said.map(([who, color, text], i) => `<div style="border-left:${i ? 4 : 0}px solid #d9dde2;padding-left:${i ? 18 : 0}px"><div class="who sm">${face(who, color)}<b>${esc(who)}</b></div><p>${lines(text)}</p></div>`).join('')}</div>`,
  alt: `A thread. ${said.map(([who, , text]) => `${who}: ${flat(text)}`).join(' ')}`,
});
/** m: from me, t: from them */
export const chat = (name, ...said) => ({
  html: `<div class="chat"><header>${esc(name)}</header>${said.map((s) => `<p class="${s[0]}">${lines(s.slice(2))}</p>`).join('')}</div>`,
  alt: `Text conversation with ${name}. ${said.map((s) => `${s[0] === 'm' ? 'Me' : 'Them'}: ${flat(s.slice(2))}`).join(' ')}`,
});
export const notes = (title, ...rows) => ({
  html: `<div class="memo"><small>&lsaquo; Notes</small><h1>${esc(title)}</h1>${rows.map((r) => {
    const m = r.match(/^\[(.)\] (.*)/);
    return m ? `<p class="tick"><i class="${m[1] === 'x' ? 'on' : ''}">${m[1] === 'x' ? '✓' : ''}</i>${lines(m[2])}</p>` : `<p>${lines(r)}</p>`;
  }).join('')}</div>`,
  alt: `Notes app. ${flat(title)} ${rows.map((r) => flat(r.replace('[x]', 'Done:').replace('[ ]', 'Not done:'))).join(' ')}`,
});
export const review = (stars, product, title, text) => ({
  html: `<div class="review"><small>${esc(product)}</small><div class="stars">${'★'.repeat(stars)}<s>${'★'.repeat(5 - stars)}</s></div><h1>${esc(title)}</h1><p>${lines(text)}</p><small>Verified purchase. 212 people found this helpful.</small></div>`,
  alt: `${stars}-star review of ${product}. ${flat(title)} ${flat(text)}`,
});
export const popup = (title, text, ...buttons) => ({
  html: `<div class="desk"><div class="win"><header>${esc(title)}<i>×</i></header><div class="msg">${svgIcon}<p>${lines(text)}</p></div><footer>${buttons.map((b) => `<button>${esc(b)}</button>`).join('')}</footer></div></div>`,
  alt: `Computer pop-up titled ${title}: ${flat(text)} Buttons: ${buttons.join(', ')}.`,
});
const svgIcon = `<svg width="64" viewBox="0 0 64 64"><path d="M32 6L60 56H4Z" fill="#ffd34d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M32 24V40M32 47V49" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></svg>`;
export const receipt = (shop, rows, total, foot) => ({
  html: `<div class="slab"><div class="receipt"><h1>${esc(shop)}</h1>${rows.map(([a, b]) => `<p><span>${esc(a)}</span><span>${esc(b)}</span></p>`).join('')}<p class="sum"><span>TOTAL</span><span>${esc(total)}</span></p><small>${lines(foot)}</small></div></div>`,
  alt: `Receipt from ${shop}. ${rows.map(([a, b]) => `${a}: ${b}.`).join(' ')} Total: ${total}. ${flat(foot)}`,
});
export const grid = (title, cells) => ({
  html: `<div class="grid"><h1>${esc(title)}</h1><div>${cells.map(([k, v, c]) => `<p style="background:${c}"><small>${esc(k)}</small>${esc(v)}</p>`).join('')}</div></div>`,
  alt: `${title}. ${cells.map(([k, v]) => `${k}: ${v}.`).join(' ')}`,
});
export const pie = (title, parts) => {
  let a = -90;
  const slices = parts.map(([, n, c]) => {
    const from = a * Math.PI / 180, to = (a += n * 3.6) * Math.PI / 180, at = (t) => `${200 + 170 * Math.cos(t)} ${200 + 170 * Math.sin(t)}`;
    return `<path d="M200 200L${at(from)}A170 170 0 ${n > 50 ? 1 : 0} 1 ${at(to)}Z" fill="${c}" stroke="#fff" stroke-width="4"/>`;
  }).join('');
  return {
    html: `<div class="chart"><h1>${esc(title)}</h1><div style="width:350px;margin:auto">${svg(400, 400, slices)}</div>${parts.map(([l, , c]) => `<p class="key"><i style="background:${c}"></i>${esc(l)}</p>`).join('')}</div>`,
    alt: `Pie chart, ${title}. ${parts.map(([l, n]) => `${l}: ${n} percent.`).join(' ')}`,
  };
};
export const bars = (title, rows, color = '#3f7fc4') => {
  const max = Math.max(...rows.map((r) => r[1]));
  return {
    html: `<div class="chart"><h1>${esc(title)}</h1>${rows.map(([l, n, say]) => `<p class="barrow">${esc(l)}<span><i style="width:${n / max * 72}%;background:${color}"></i><b>${esc(say)}</b></span></p>`).join('')}</div>`,
    alt: `Bar chart, ${title}. ${rows.map(([l, , say]) => `${l}: ${say}.`).join(' ')}`,
  };
};
/** points: [x 0-100, y 0-100, label, above?] */
export const line = (title, points, color = '#c92a24') => {
  const at = ([x, y]) => [60 + x * 4.8, 340 - y * 2.7];
  return {
    html: `<div class="chart"><h1>${esc(title)}</h1>${svg(600, 380, `<path d="M40 20V350H580" fill="none" stroke="${INK}" stroke-width="4"/><path d="M${points.map((p) => at(p).join(' ')).join('L')}" fill="none" stroke="${color}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      ${points.filter((p) => p[2]).map((p) => { const [x, y] = at(p); return `<circle cx="${x}" cy="${y}" r="9" fill="${color}"/>${label(x + (p[4] ?? 0), y + (p[3] ? -20 : 34), p[2], `font-size="20" text-anchor="${p[5] ?? 'middle'}"`)}`; }).join('')}`)}</div>`,
    alt: `Line graph, ${title}. In order: ${points.filter((p) => p[2]).map((p) => p[2]).join(', ')}.`,
  };
};
export const venn = (left, right, both, title = '') => ({
  html: `<div class="chart">${title ? `<h1>${esc(title)}</h1>` : ''}${svg(600, 400, `<g fill-opacity=".72" stroke="${INK}" stroke-width="4"><circle cx="215" cy="210" r="172" fill="#ffd34d"/><circle cx="385" cy="210" r="172" fill="#6fb7e8" style="mix-blend-mode:multiply"/></g>
    <g font-weight="700" font-size="23" text-anchor="middle">${left.map((l, i) => label(122, 210 + (i - (left.length - 1) / 2) * 28, l)).join('')}${right.map((l, i) => label(478, 210 + (i - (right.length - 1) / 2) * 28, l)).join('')}</g>
    <g font-size="15" text-anchor="middle">${both.map((l, i) => label(300, 216 + (i - (both.length - 1) / 2) * 27, l)).join('')}</g>`)}</div>`,
  alt: `Venn diagram. ${left.join(' ')} and ${right.join(' ')}. In both: ${both.join(' ')}`,
});
/** a road sign, or a notice on a wall */
export const sign = (big, small, { bg = '#f6c21c', ink = '#1d1a17', back = '#9cc3dd', pic = '' } = {}) => ({
  html: `<div class="signpost" style="background:linear-gradient(${back} 72%,#7f9a62 72%)"><b class="pole"></b><div class="sign" style="background:${bg};color:${ink};border-color:${ink}">${pic}<h1>${lines(big)}</h1><p>${lines(small)}</p></div></div>`,
  alt: `Sign: ${flat(big)} ${flat(small)}`,
});
/** a drawing, with an optional caption above it and below it */
export const scene = (alt, w, h, body, { top = '', bottom = '' } = {}) => ({
  html: `<div class="scene">${top ? `<h1>${lines(top)}</h1>` : ''}${svg(w, h, body)}${bottom ? `<h1>${lines(bottom)}</h1>` : ''}</div>`, alt,
});

// ---- drawings ----
const vest = `<path d="M96 134C124 128 146 134 172 122L176 220C150 226 120 224 100 218Z" fill="#f4ee3a"/><path d="M98 172L175 170" stroke="#c9cfd4" stroke-width="14"/><path d="M110 132L116 222" stroke="#f08a24" stroke-width="7"/>`;
const clipboard = `<g transform="rotate(12 262 150)"><rect x="224" y="108" width="76" height="98" rx="6" fill="#a9713f"/><rect x="232" y="120" width="60" height="78" fill="#fff"/><path d="M240 136H284M240 150H284M240 164H270" stroke-width="4"/><rect x="248" y="100" width="28" height="16" fill="#c9cfd4"/></g><path d="M176 150Q206 176 236 162Q214 196 172 190Z" fill="#fff"/>`;
export const gooseAtDoor = scene('A goose in a hi-vis vest stands on a doorstep with a clipboard. Caption: he says he is here about the bread.', 640, 520, `
  <rect width="640" height="520" fill="#d98c6a"/>${Array.from({ length: 13 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<rect x="${c * 80 - (r % 2) * 40}" y="${r * 34}" width="76" height="30" fill="${(r * 7 + c * 3) % 5 ? '#c97757' : '#b9674a'}"/>`).join('')).join('')}
  <rect y="430" width="640" height="90" fill="#8f8a83"/><rect x="180" y="420" width="450" height="34" fill="#c4beb4" stroke="${INK}" stroke-width="5"/>
  <rect x="350" y="40" width="236" height="382" fill="#f5efe2" stroke="${INK}" stroke-width="6"/><rect x="370" y="60" width="196" height="360" fill="#2f6b5e" stroke="${INK}" stroke-width="5"/>
  <g fill="#3c8274" stroke="${INK}" stroke-width="4"><rect x="392" y="190" width="66" height="96"/><rect x="478" y="190" width="66" height="96"/><rect x="392" y="306" width="66" height="96"/><rect x="478" y="306" width="66" height="96"/></g><path d="M392 170Q392 84 468 84T544 170Z" fill="#ffe9a8" stroke="${INK}" stroke-width="4"/><circle cx="386" cy="296" r="9" fill="#ffd34d" stroke="${INK}" stroke-width="4"/>
  <rect x="284" y="52" width="42" height="60" rx="6" fill="#f5efe2" stroke="${INK}" stroke-width="4"/><text x="305" y="93" text-anchor="middle" font-size="28" font-weight="700">14</text>
  <ellipse cx="190" cy="456" rx="130" ry="14" fill="#0003"/>${goose(170, 456, 1.3, { over: vest + clipboard })}`, { bottom: 'he says he’s here about the bread' });

const stars = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 173) % 640}" cy="${(i * 97) % 380}" r="${1 + i % 3 * .7}" fill="#fff" opacity="${.4 + i % 4 * .15}"/>`).join('');
export const twoMoons = scene('Two panels. The moon when I look at it: a huge, detailed, glowing moon over hills. The moon when I photograph it: a tiny blurry dot in blackness.', 640, 800, `
  <defs><radialGradient id="glow"><stop offset=".5" stop-color="#fff6cf" stop-opacity=".75"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient><filter id="soft"><feGaussianBlur stdDeviation="4"/></filter><filter id="grain"><feTurbulence baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .45 0 0 0 0 .5 0 0 0 .5 -.12"/></filter></defs>
  <rect width="640" height="396" fill="#1b2a5e"/>${stars}<circle cx="320" cy="200" r="230" fill="url(#glow)"/><circle cx="320" cy="200" r="142" fill="#f6efcc"/><g fill="#ddd2a0"><circle cx="262" cy="140" r="28"/><circle cx="374" cy="260" r="38"/><circle cx="392" cy="146" r="17"/><circle cx="256" cy="262" r="20"/><circle cx="322" cy="196" r="13"/><circle cx="318" cy="92" r="12"/></g>
  <path d="M0 340Q120 280 250 344T640 316V396H0Z" fill="#0e1838"/><rect y="404" width="640" height="396" fill="#08080c"/><circle cx="352" cy="560" r="11" fill="#fffbe2" filter="url(#soft)"/><circle cx="352" cy="560" r="5" fill="#fff"/><path d="M0 760H640V800H0Z" fill="#111014"/><circle cx="120" cy="752" r="9" fill="#ff9d3c" filter="url(#soft)"/><rect y="404" width="640" height="396" filter="url(#grain)" opacity=".55"/>
  <g font-family="Anton" font-size="38" fill="#fff" stroke="#000" stroke-width="8" paint-order="stroke" stroke-linejoin="round"><text x="24" y="58">the moon when I look at it</text><text x="24" y="462">the moon when I take a picture of it</text></g>`);

export const raccoonAtBins = scene('A blurry flash photo of a raccoon standing in a bin at night, eyes glowing, holding a slice of pizza. Caption: finally got a photo of my landlord.', 640, 520, `
  <defs><radialGradient id="fl" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".82"/></radialGradient><filter id="g2"><feTurbulence baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 .6 0 0 0 0 .6 0 0 0 0 .6 0 0 0 .5 -.14"/></filter><filter id="bl"><feGaussianBlur stdDeviation="1.3"/></filter></defs>
  <g filter="url(#bl)"><rect width="640" height="520" fill="#3b4034"/><path d="M0 0H640V330H0Z" fill="#4c4a42"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${i * 60 + 3}" y="0" width="54" height="340" fill="${i % 2 ? '#5a5142' : '#544b3d'}"/>`).join('')}
  <path d="M400 268L424 510H590L612 268Z" fill="#46614a" stroke="${INK}" stroke-width="6"/><rect x="386" y="236" width="240" height="36" rx="8" fill="#55755a" stroke="${INK}" stroke-width="6"/>
  ${put('trash-hands', 260, 200, 1.35)}<g fill="#dfffd8"><circle cx="215" cy="203" r="15"/><circle cx="306" cy="203" r="15"/></g>
  <path d="M130 300L158 512H362L390 300Z" fill="#7b8086" stroke="${INK}" stroke-width="6"/><path d="M184 312L200 506M236 312L240 506M286 312L280 506M338 312L322 506" stroke="#5d6167" stroke-width="7"/><rect x="118" y="280" width="284" height="30" rx="8" fill="#8f959b" stroke="${INK}" stroke-width="6"/>
  <g transform="rotate(-14 400 230)"><path d="M352 176L456 190L390 296Z" fill="#ffd061" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M348 176Q404 158 460 188" stroke="#c98a4b" stroke-width="18" stroke-linecap="round"/><circle cx="392" cy="208" r="11" fill="#c92a24"/><circle cx="414" cy="226" r="9" fill="#c92a24"/></g>
  <ellipse cx="358" cy="284" rx="24" ry="17" fill="#33323a"/><ellipse cx="166" cy="284" rx="24" ry="17" fill="#33323a"/><path d="M90 520Q60 440 104 430Q140 440 128 520Z" fill="#23252a" stroke="${INK}" stroke-width="5"/></g>
  <rect width="640" height="520" fill="url(#fl)"/><rect width="640" height="520" filter="url(#g2)" opacity=".5"/><text x="616" y="498" text-anchor="end" font-family="'DejaVu Sans Mono',monospace" font-size="21" fill="#ff9d3c">02:47 AM</text>`, { bottom: 'finally got a photo of my landlord' });

const panel = (y, n, text, art) => `<rect x="14" y="${y}" width="612" height="236" fill="#fffaf0" stroke="${INK}" stroke-width="5"/><circle cx="52" cy="${y + 38}" r="24" fill="#c92a24"/><text x="52" y="${y + 48}" text-anchor="middle" font-size="28" font-weight="700" fill="#fff">${n}</text><foreignObject x="90" y="${y + 18}" width="260" height="210"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 25px/1.25 Inter">${text}</div></foreignObject>${art}`;
const pot = (y) => stroke(`<path d="M400 ${y + 120}H580V${y + 200}Q580 ${y + 214} 564 ${y + 214}H416Q400 ${y + 214} 400 ${y + 200}Z" fill="#8a939b"/><path d="M400 ${y + 136}H376M580 ${y + 136}H604" stroke-width="12"/><ellipse cx="490" cy="${y + 120}" rx="90" ry="16" fill="#bfe0f2"/>`);
export const crabRecipe = scene('Recipe card in three steps. One: bring a large pot of water to the boil. Two: introduce the crab to the knife. Three: a crab holding the knife. You were meant to introduce them the other way round.', 640, 770, `
  <rect width="640" height="770" fill="#f0913a"/>${panel(14, 1, 'Bring a large pot of water to the boil.', pot(14) + stroke(`<path d="M450 110Q436 90 450 72Q464 54 450 36M490 110Q476 90 490 72Q504 54 490 36M530 110Q516 90 530 72Q544 54 530 36" stroke="#8c8f98"/>`))}
  ${panel(264, 2, 'Introduce the crab to the knife.', stroke(`<path d="M390 440L540 330Q560 350 536 366L412 456Z" fill="#dfe6ea"/><path d="M540 330L588 296L604 318L556 356Z" fill="#7b4a2b"/>`))}
  ${panel(514, 3, 'You were meant to introduce them the other way round.', put('knife-crab', 494, 632, 1.08))}`);

const frogOnLog = (x, y, s) => put('frog-approves', x, y, s);
export const frogPoster = scene('Motivational poster of three damp frogs on a log. TEAMWORK. None of us is as damp as all of us.', 640, 600, `
  <rect width="640" height="600" fill="#0d0d0f"/><rect x="50" y="42" width="540" height="372" fill="#86bfa6" stroke="#fff" stroke-width="3"/><path d="M52 250Q180 200 320 246T588 232V412H52Z" fill="#4f8f7d"/><path d="M52 330H588V412H52Z" fill="#3f7fa0"/><path d="M80 372H200M300 390H420M460 366H560" stroke="#8ec3dc" stroke-width="5" stroke-linecap="round"/>
  <g stroke="#3c5b2c" stroke-width="7" stroke-linecap="round"><path d="M96 350V160M124 350V200M540 350V150M516 350V206"/></g><g fill="#7a4a2a"><rect x="87" y="120" width="18" height="60" rx="9"/><rect x="531" y="112" width="18" height="60" rx="9"/></g>
  ${frogOnLog(196, 258, .72)}${frogOnLog(324, 240, .92)}${frogOnLog(452, 262, .68)}<rect x="110" y="312" width="430" height="46" rx="23" fill="#8a5a36" stroke="${INK}" stroke-width="6"/><circle cx="518" cy="335" r="13" fill="#d9a874" stroke="${INK}" stroke-width="4"/>
  ${[150, 240, 292, 372, 420, 498].map((x, i) => `<path d="M${x} ${150 + i % 3 * 30}q-7 14 0 18q7 -4 0 -18" fill="#cfe9f7"/>`).join('')}
  <g fill="#fff" text-anchor="middle"><text x="320" y="488" font-family="Playfair Display" font-size="58" letter-spacing="10">TEAMWORK</text><text x="320" y="540" font-size="25">None of us is as damp as all of us.</text></g>`);

const plinth = (x, w, h, art, card) => `<rect x="${x}" y="${430 - h}" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="5"/>${art}${card}`;
const chair = (x, y) => stroke(`<path d="M${x} ${y}V${y - 170}H${x + 90}V${y}M${x} ${y - 84}H${x + 90}M${x} ${y - 140}H${x + 90}M${x} ${y - 112}H${x + 90}" stroke="#8a5a36" stroke-width="13"/><path d="M${x - 12} ${y - 84}H${x + 104}L${x + 112} ${y - 62}H${x - 20}Z" fill="#c98a4b"/>`);
const card = (x, y, w, h, t) => `<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="background:#fffdf4;border:2px solid ${INK};padding:8px 10px;font:21px/1.25 Playfair Display;height:100%">${t}</div></foreignObject>`;
export const museumChair = scene('A chair on a museum plinth. Placard: Chair, 1962. Taped note: This is art. Do not sit. Beside it, a second identical chair with a note: This one is just a chair. Bottom note: We have swapped them twice.', 640, 520, `
  <rect width="640" height="430" fill="#dcd6ca"/><rect y="430" width="640" height="90" fill="#a58a6b"/><ellipse cx="190" cy="60" rx="150" ry="40" fill="#fff8" />
  ${plinth(80, 220, 70, chair(146, 358), '')}${chair(420, 470)}
  ${card(262, 34, 210, 98, '<b>Chair</b>, 1962<br><i>Wood, varnish, and regret</i>')}${card(36, 40, 204, 72, '<b>This is art.</b><br>Please do not sit.')}${card(486, 176, 142, 98, 'This one is just a chair.')}${card(150, 436, 236, 72, '<b>Update:</b> we may have mixed them up.')}`);

const loafBread = stroke(`<path d="M50 330V240C14 220 26 160 80 160H226C282 160 292 220 256 240V330Q256 340 246 340H60Q50 340 50 330Z" fill="#d99a55"/><path d="M96 164L118 206M142 162L164 204M188 162L210 204" stroke="#f4dcae" stroke-width="9"/>`);
export const twoLoaves = scene('A loaf of bread and a cat sitting like a loaf of bread. Bread: proofing time 45 minutes. Cat: proofing time 19 hours.', 640, 420, `
  <rect width="640" height="420" fill="#bfe0d6"/><rect y="336" width="640" height="84" fill="#e8d3b0"/>${loafBread}${put('loaf', 480, 236, 1.24)}<g text-anchor="middle" font-size="24" font-weight="700"><text x="153" y="386">proofing: 45 minutes</text><text x="480" y="386">proofing: 19 hours</text></g><path d="M320 40V400" stroke="${INK}" stroke-width="4" stroke-dasharray="10 10"/>`);

export const pigeonCommute = scene('A pigeon with a tie and a briefcase stands on a train between two empty seats. Caption: he got off at the financial district.', 640, 480, `
  <rect width="640" height="480" fill="#d7dde0"/><rect x="60" y="50" width="230" height="150" rx="16" fill="#23303c" stroke="${INK}" stroke-width="6"/><rect x="350" y="50" width="230" height="150" rx="16" fill="#23303c" stroke="${INK}" stroke-width="6"/><path d="M60 110H290M350 134H580" stroke="#ffd34d55" stroke-width="10"/>
  <path d="M0 28H640" stroke="#9aa3ab" stroke-width="12"/><g stroke="${INK}" stroke-width="5" fill="#e2694c"><rect x="-20" y="230" width="190" height="96" rx="14"/><rect x="-20" y="314" width="190" height="40" rx="10"/><rect x="470" y="230" width="190" height="96" rx="14"/><rect x="470" y="314" width="190" height="40" rx="10"/></g><rect y="400" width="640" height="80" fill="#7c858c"/>
  ${put('pigeon-boss', 320, 300, 1.2)}<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M284 268L306 262L302 282L312 332L296 352L282 330L290 284Z" fill="#c92a24"/><path d="M206 372V362H238V372" fill="none" stroke-width="6"/><rect x="182" y="372" width="82" height="54" rx="6" fill="#7b4a2b"/><path d="M182 396H264"/></g>`, { bottom: 'he got off at the financial district' });

export const hauntedListing = {
  html: `<div class="listing">${svg(600, 330, `<rect width="600" height="330" fill="#4a4374"/><circle cx="500" cy="70" r="38" fill="#f6efcc"/><path d="M0 290H600V330H0Z" fill="#2c3b2f"/>${stroke(`<path d="M150 300V150L300 50L450 150V300Z" fill="#8b86a3"/><path d="M126 164L300 40L474 164" stroke-width="12"/><rect x="266" y="210" width="68" height="90" fill="#3a2c2c"/><rect x="184" y="180" width="52" height="56" fill="#ffd34d"/><rect x="364" y="180" width="52" height="56" fill="#ffd34d"/><path d="M364 180L416 236" stroke-width="4"/><path d="M60 300V220M60 250L30 220M60 240L92 206" stroke-width="8"/>`)}${put('ghost-yes', 300, 128, .36)}`)}
    <div><h1>$412,000</h1><b>3 bed, 1 bath, 1 ghost</b><p>Characterful period home. Original floors, original windows, original screams. Seller is motivated. Seller is in the walls.</p></div></div>`,
  alt: 'House listing for a crooked old house with a ghost at the attic window. $412,000. 3 bed, 1 bath, 1 ghost. Original floors, original windows, original screams. Seller is motivated. Seller is in the walls.',
};
export const snailRace = scene('Sports broadcast of a snail race on a running track. Snail 4 leads snail 7. Caption: LIVE, final lap, hour 6. Commentator: he is really moving now, Brenda.', 640, 460, `
  <rect width="640" height="460" fill="#8ccf77"/><rect width="640" height="110" fill="#6c7a9c"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 67) % 640}" cy="${20 + (i * 29) % 80}" r="9" fill="${['#f2c49b', '#8a5a36', '#e2694c', '#ffd34d', '#dfe6ea'][i % 5]}"/>`).join('')}
  <path d="M0 130H640V390H0Z" fill="#cf6b4a"/><path d="M0 215H640M0 302H640" stroke="#fff" stroke-width="5"/><g fill="#fff">${Array.from({ length: 26 }, (_, i) => `<rect x="${36 + (i % 2) * 11}" y="${130 + i * 10}" width="11" height="10" fill="${INK}"/><rect x="${47 - (i % 2) * 11}" y="${130 + i * 10}" width="11" height="10"/>`).join('')}</g>
  ${put('snail', 168, 178, .72, { args: [1, '#4b8fd6'] })}${put('snail', 330, 264, .72, { args: [0, '#c9728f'] })}${put('snail', 520, 348, .72, { args: [2, '#7cc254'] })}<g font-size="24" font-weight="700" text-anchor="middle" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke"><text x="187" y="188">4</text><text x="349" y="274">7</text><text x="539" y="358">2</text></g>
  <rect x="0" y="396" width="640" height="64" fill="#14213d"/><rect x="18" y="410" width="78" height="36" fill="#c92a24"/><g fill="#fff" font-weight="700"><text x="57" y="436" font-size="22" text-anchor="middle">LIVE</text><text x="114" y="436" font-size="20">Final lap, hour 6. “He’s really moving now, Brenda.”</text></g>`);

export const lighthouseProfile = {
  html: `<div class="listing">${svg(600, 380, `<rect width="600" height="380" fill="#f4a873"/><circle cx="450" cy="190" r="60" fill="#ffe08a"/><path d="M0 250H600V380H0Z" fill="#2f6f8f"/><path d="M60 290H180M380 310H520M260 340H360" stroke="#7fb6cc" stroke-width="6" stroke-linecap="round"/>${stroke(`<path d="M120 380Q140 300 220 296Q310 300 330 380Z" fill="#6b5b4e"/><path d="M186 300L200 120H252L266 300Z" fill="#fff"/><path d="M197 160L255 160L258 196L194 196ZM191 232L261 232L264 268L189 268Z" fill="#c92a24"/><rect x="192" y="84" width="68" height="38" fill="#ffd34d"/><path d="M184 86L226 48L268 86Z" fill="#c92a24"/><path d="M182 122H270"/>`)}<path d="M262 90L600 30V150L262 112Z" fill="#fff3b0" opacity=".55"/><circle cx="214" cy="103" r="4"/><circle cx="238" cy="103" r="4"/><path d="M216 112Q226 118 236 112" fill="none" stroke="${INK}" stroke-width="3"/>`)}
    <div><h1>Lighthouse, 143</h1><b>148 ft (it matters apparently)</b><p>Homebody. Night person. Looking for ships. Not looking for ships that come too close.</p></div></div>`,
  alt: 'Dating profile of a smiling lighthouse at sunset. Lighthouse, 143. 148 ft, it matters apparently. Homebody. Night person. Looking for ships. Not looking for ships that come too close.',
};
const duck = (x, s) => put('honk', x, 86, s);
export const ducks = `<svg viewBox="0 0 300 150" width="280">${duck(70, .8)}${duck(165, .55)}${duck(235, .45)}</svg>`;

export const CSS = (fonts) => `${fonts}
*{box-sizing:border-box}body{margin:0;width:600px;font:25px/1.42 Inter,sans-serif;color:#17181c;background:#fff}h1,p{margin:0}small{color:#6b7280;font-size:19px}svg{font-family:Inter,sans-serif}
svg [font-family=Anton]{font-family:Anton}svg [font-family="Playfair Display"]{font-family:"Playfair Display"}
.av{flex:none;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;color:#fff;font:700 27px Inter}
.who{display:flex;gap:14px;align-items:center;line-height:1.25}.who small{display:block}.who.sm{font-size:20px;gap:10px}.who.sm .av{width:34px;height:34px;font-size:17px}
.post{padding:34px 36px;display:grid;gap:18px}.post p{font-size:29px}.dark{background:#15181f;color:#eef0f4}.dark small{color:#8d96a5}
.thread{padding:30px 34px;display:grid;gap:22px}.thread p{margin-top:8px}
.chat{padding:0 24px 30px;display:flex;flex-direction:column;gap:10px;align-items:flex-start}.chat header{align-self:stretch;margin:0 -24px 12px;padding:18px;text-align:center;font-weight:700;font-size:22px;background:#f2f3f5;border-bottom:1px solid #d9dde2}
.chat p{max-width:78%;padding:12px 20px;border-radius:26px;background:#dcdfe7}.chat .m{align-self:flex-end;background:#2f7d5b;color:#fff}
.memo{padding:26px 36px 40px;background:#fffdf3}.memo>small{color:#c98a1b}.memo h1{font-size:35px;line-height:1.2;margin:12px 0 16px}.memo p{margin-bottom:12px}.tick{display:flex;gap:14px;align-items:flex-start}.tick i{flex:none;width:30px;height:30px;margin-top:3px;border:2.5px solid #c9b98a;border-radius:50%;font:700 19px/25px Inter;text-align:center}.tick .on{background:#e5a71f;border-color:#e5a71f;color:#fff}
.review{padding:34px 36px;display:grid;gap:10px}.review h1{font-size:30px;line-height:1.2}.stars{font:40px/1 "DejaVu Sans","Apple Symbols",sans-serif;color:#f0a11a;letter-spacing:3px}.stars s{text-decoration:none;color:#dcdfe4}
.desk{padding:64px 34px;background:linear-gradient(135deg,#2c8c8c,#1f5f77)}.win{background:#ecebe6;border:3px solid #17181c;box-shadow:10px 10px 0 #0005}.win header{display:flex;justify-content:space-between;background:#28407a;color:#fff;font-weight:700;font-size:21px;padding:9px 14px}.win header i{font-style:normal}.msg{display:flex;gap:20px;padding:28px 24px;align-items:center}.msg svg{flex:none}.win footer{display:flex;flex-wrap:wrap;gap:12px;justify-content:flex-end;padding:0 20px 20px}button{font:20px Inter;padding:9px 18px;background:#fff;border:2.5px solid #17181c;color:#17181c}
.slab{background:#6d5a4b;padding:36px 80px}.receipt{background:#fdfcf8;padding:30px 28px;font:20px/1.4 "Liberation Mono",Menlo,monospace;box-shadow:0 10px 26px #0007;transform:rotate(-1.2deg)}.receipt h1{font-size:25px;text-align:center;margin-bottom:18px}.receipt p{display:flex;justify-content:space-between;gap:20px;margin-bottom:9px}.receipt p span:last-child{white-space:nowrap}.sum{border-top:3px dashed #17181c;padding-top:12px;font-weight:700}.receipt small{display:block;text-align:center;font-size:17px;margin-top:16px}
.grid{padding:26px}.grid h1{font:40px/1.2 Anton;text-align:center;margin-bottom:18px}.grid div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.grid p{aspect-ratio:1.1;padding:12px;display:flex;flex-direction:column;justify-content:center;text-align:center;font-weight:700;font-size:23px;line-height:1.2;gap:8px}.grid small{font-size:15px;color:#17181c;font-weight:400}
.chart{padding:30px 32px 32px}.chart h1{font-size:31px;line-height:1.2;margin-bottom:22px;text-align:center}.key{display:flex;gap:14px;align-items:center;margin-top:12px;font-size:23px;line-height:1.25}.key i{flex:none;width:26px;height:26px}.barrow{margin-bottom:16px;font-size:23px}.barrow span{display:flex;align-items:center;gap:12px}.barrow i{height:38px;flex:none}.barrow b{white-space:nowrap;font-size:21px}
.signpost{padding:56px 60px 96px;position:relative}.pole{position:absolute;left:50%;top:80px;bottom:0;width:22px;margin-left:-11px;background:#7d848a}.sign{position:relative;border:7px solid;border-radius:20px;padding:28px 24px;text-align:center;box-shadow:0 0 0 7px var(--b,#fff0)}.sign h1{font:58px/1.12 Anton}.sign p{font-weight:700;font-size:25px;margin-top:12px}.sign svg{margin:0 auto -4px;display:block}
.scene h1{font:38px/1.2 Anton;text-align:center;padding:16px 20px 20px}
.listing>div{padding:26px 32px 32px;display:grid;gap:8px}.listing h1{font-size:38px;line-height:1.15}`;
