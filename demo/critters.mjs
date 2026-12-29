// The demo's cast, drawn from scratch. Every critter fits a 200x200 box, so it works as an emoji and inside a picture.
const K = '#2b2522';
const g = (s, w = 6) => `<g stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g>`;
const eye = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}" stroke="none"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .32}" fill="#fff" stroke="none"/>`;

export const critters = {
  honk: g(`<path d="M48 194C62 154 46 124 52 86C58 44 96 24 128 40C152 54 152 88 132 102C116 114 112 142 128 194Z" fill="#fff"/>
    <path d="M136 82L190 108C172 122 146 116 128 104Z" fill="#f08a24"/><path d="M138 78L172 84L156 96L134 98Z" fill="#c92a24"/>
    <path d="M138 50L194 38C194 60 172 78 140 80Z" fill="#f08a24"/>${eye(110, 66, 9)}<path d="M92 46L122 56"/>`),
  wheeze: g(`<circle cx="100" cy="100" r="84" fill="#ffd34d"/><path d="M44 78Q60 58 78 78M122 78Q140 58 156 78"/>
    <path d="M48 100Q100 92 152 100C152 152 128 172 100 172C72 172 48 152 48 100Z" fill="#7a1420"/><path d="M68 154Q100 124 132 154Q118 170 100 170Q82 170 68 154Z" fill="#ff7d86" stroke="none"/>
    <path d="M56 104Q100 98 144 104L141 118Q100 112 59 118Z" fill="#fff" stroke="none"/>
    <path d="M30 88C8 112 8 134 24 136C40 136 40 112 30 88Z" fill="#62b8ee"/><path d="M170 88C192 112 192 134 176 136C160 136 160 112 170 88Z" fill="#62b8ee"/>`),
  'dead-of-this': g(`<path d="M100 18C46 18 22 56 26 98C28 122 42 130 50 138L52 172Q52 182 62 182H138Q148 182 148 172L150 138C158 130 172 122 174 98C178 56 154 18 100 18Z" fill="#f4f1e6"/>
    <path d="M56 76L84 104M84 76L56 104M116 76L144 104M144 76L116 104" stroke-width="9"/><path d="M100 114L90 132H110Z" fill="${K}"/>
    <path d="M80 152V180M100 152V180M120 152V180"/>`),
  'frog-approves': g(`<path d="M28 116C28 76 58 62 100 62C142 62 172 76 172 116C172 158 140 178 100 178C60 178 28 158 28 116Z" fill="#7cc254"/>
    <circle cx="62" cy="56" r="28" fill="#7cc254"/><circle cx="138" cy="56" r="28" fill="#7cc254"/><circle cx="62" cy="54" r="17" fill="#fff"/><circle cx="138" cy="54" r="17" fill="#fff"/>
    <path d="M46 52H78M122 52H154" stroke-width="7"/>${eye(62, 60, 7)}${eye(138, 60, 7)}<path d="M44 118Q100 156 156 118"/><circle cx="50" cy="136" r="7" fill="#f59a9a" stroke="none"/><circle cx="150" cy="136" r="7" fill="#f59a9a" stroke="none"/>`),
  'trash-hands': g(`<path d="M38 70L34 22L76 44M162 70L166 22L124 44" fill="#7d7f86"/><path d="M100 36C48 36 26 76 26 108C26 138 62 158 100 176C138 158 174 138 174 108C174 76 152 36 100 36Z" fill="#a3a5ac"/>
    <path d="M100 44L88 92Q36 78 32 110Q46 138 84 126Q96 120 100 104Q104 120 116 126Q154 138 168 110Q164 78 112 92Z" fill="#33323a" stroke="none"/>
    <path d="M100 104C80 124 74 150 100 172C126 150 120 124 100 104Z" fill="#f1efe8" stroke="none"/>
    <circle cx="66" cy="102" r="12" fill="#fff"/><circle cx="134" cy="102" r="12" fill="#fff"/>${eye(67, 103, 7)}${eye(133, 103, 7)}<ellipse cx="100" cy="142" rx="12" ry="9" fill="${K}"/><path d="M84 160Q100 170 116 160"/>`),
  'knife-crab': g(`<path d="M50 150L30 178M70 160L60 188M150 150L170 178M130 160L140 188"/><path d="M48 118L24 84M152 118L170 92"/>
    <path d="M150 60L160 6Q186 20 176 66Z" fill="#dfe6ea"/><path d="M146 62L180 68L176 98L148 92Z" fill="#7b4a2b"/>
    <path d="M24 90C4 78 6 46 26 40L30 60L46 46C58 66 44 92 24 90Z" fill="#e8503a"/><path d="M182 74C196 88 188 108 168 108C150 106 146 88 154 78Z" fill="#e8503a"/>
    <path d="M100 86C52 86 34 112 36 134C38 160 70 170 100 170C130 170 162 160 164 134C166 112 148 86 100 86Z" fill="#f2664c"/><path d="M82 88V66M118 88V66"/>
    <circle cx="82" cy="60" r="12" fill="#fff"/><circle cx="118" cy="60" r="12" fill="#fff"/>${eye(84, 61, 6)}${eye(116, 61, 6)}<path d="M66 44L92 52M134 44L108 52M82 138Q100 126 118 138"/>`),
  'burnt-toast': g(`<path d="M44 178V96C14 84 20 34 62 30H138C180 34 186 84 156 96V178Q156 184 150 184H50Q44 184 44 178Z" fill="#c98a4b"/>
    <path d="M60 168V88C38 78 42 50 66 46H134C158 50 162 78 140 88V168Z" fill="#46302a" stroke="none"/><path d="M72 88L90 96M128 88L110 96" stroke="#f4e3c8"/><circle cx="80" cy="108" r="6" fill="#f4e3c8" stroke="none"/><circle cx="120" cy="108" r="6" fill="#f4e3c8" stroke="none"/><path d="M82 142Q100 126 118 142" stroke="#f4e3c8"/>`),
  'soup-time': g(`<path d="M66 60Q54 44 66 30Q78 16 66 4M104 60Q92 44 104 30Q116 16 104 4M140 60Q128 44 140 30Q152 16 140 4" stroke="#8c8f98"/>
    <path d="M16 92H184C184 146 152 174 100 174C48 174 16 146 16 92Z" fill="#3f7fc4"/><ellipse cx="100" cy="92" rx="84" ry="22" fill="#f0913a"/>
    <circle cx="76" cy="90" r="9" fill="#ffd98a"/><circle cx="118" cy="96" r="9" fill="#7cc254"/><circle cx="142" cy="86" r="6" fill="#ffd98a"/><path d="M62 176H138V188H62Z" fill="#2f649f"/>${eye(76, 128, 7)}${eye(124, 128, 7)}<path d="M88 138Q100 150 112 138"/>`),
  'ghost-yes': g(`<path d="M34 186V96C34 46 62 18 100 18C138 18 166 46 166 96V186L144 168L122 186L100 168L78 186L56 168Z" fill="#eaf0ff"/>${eye(78, 84, 10)}${eye(122, 84, 10)}<ellipse cx="100" cy="116" rx="13" ry="17" fill="${K}"/><path d="M34 120Q10 116 12 92M166 120Q190 116 188 92"/>`),
  loaf: g(`<path d="M22 150C22 92 52 84 100 84C160 84 182 104 180 150Q178 176 150 176H52Q22 176 22 150Z" fill="#eb9b3f"/>
    <path d="M34 98L30 40L62 62H92L122 40L118 98C116 124 100 134 76 134C52 134 36 124 34 98Z" fill="#f2aa52"/><path d="M68 64V80M80 64V80M140 92V112M156 98V116" stroke="#b5651d"/>
    <path d="M46 94Q56 102 66 94M88 94Q98 102 108 94M70 108L77 114L84 108M77 114V120" />`),
  'pigeon-boss': g(`<path d="M150 118L194 150L152 158Z" fill="#6d7480"/><path d="M62 74C52 112 44 170 96 176C146 180 172 146 156 116C140 92 112 104 106 70Z" fill="#a5adba"/>
    <path d="M60 78C54 100 52 118 58 130Q92 134 116 108C108 96 106 84 106 70Z" fill="#4f9c86"/><circle cx="82" cy="54" r="32" fill="#8d95a5"/><path d="M54 54L22 64L56 72Z" fill="#d8c9a8"/>
    <circle cx="78" cy="48" r="10" fill="#f0913a"/>${eye(77, 48, 5)}<path d="M88 176V192H74M116 176V192H102" stroke="#d2604f"/><path d="M104 138Q132 154 154 134M62 34L92 38"/>`),
  'moon-side-eye': g(`<circle cx="100" cy="100" r="82" fill="#e9e4c8"/><circle cx="60" cy="52" r="13" fill="#d0c99f"/><circle cx="142" cy="146" r="17" fill="#d0c99f"/><circle cx="150" cy="60" r="8" fill="#d0c99f"/><circle cx="58" cy="148" r="8" fill="#d0c99f"/>
    <ellipse cx="72" cy="94" rx="20" ry="15" fill="#fff"/><ellipse cx="128" cy="94" rx="20" ry="15" fill="#fff"/>${eye(83, 95, 8)}${eye(139, 95, 8)}<path d="M52 80H92M108 80H148M82 134L118 130"/>`),
  'egg-panic': g(`<path d="M100 14C60 14 32 76 32 118C32 160 62 186 100 186C138 186 168 160 168 118C168 76 140 14 100 14Z" fill="#fff6e4"/><path d="M60 40L80 58L92 38L108 60L122 42L138 56"/><circle cx="76" cy="98" r="16" fill="#fff"/><circle cx="124" cy="98" r="16" fill="#fff"/>${eye(76, 98, 6)}${eye(124, 98, 6)}
    <path d="M70 146Q78 132 86 146T102 146T118 146T132 144"/><path d="M160 60C150 74 150 84 160 86C170 84 170 74 160 60Z" fill="#62b8ee"/>`),
  'wizard-says-no': g(`<path d="M46 118Q40 190 100 194Q160 190 154 118Z" fill="#f2f0ea"/><circle cx="100" cy="104" r="38" fill="#f0c49c"/><path d="M62 118Q80 132 100 120Q120 132 138 118Q142 170 100 184Q58 170 62 118Z" fill="#f2f0ea"/>${eye(86, 102, 6)}${eye(114, 102, 6)}
    <path d="M100 106Q112 116 100 120" fill="#e69c78"/><path d="M52 84L112 4L150 84Z" fill="#6a4bb8"/><path d="M22 90Q100 66 178 90Q100 104 22 90Z" fill="#7d5cd0"/><path d="M104 44L109 54L120 55L112 63L114 74L104 68L94 74L96 63L88 55L99 54Z" fill="#ffd34d" stroke-width="3"/>`),
  snail: (f = 0, shell = '#c9728f') => g(`<path d="M22 172C26 158 42 150 56 150C60 112 ${40 + f * 3} 98 ${44 + f * 3} 78C54 66 78 70 80 92C82 118 84 146 110 150H182Q192 172 160 174H30Q20 176 22 172Z" fill="#f0d59a"/><circle cx="126" cy="102" r="56" fill="${shell}"/>
    <g transform="rotate(${f * 90} 126 102)"><path d="M126 102C126 92 142 94 142 106C142 124 114 124 112 104C110 78 146 72 158 98C166 126 140 142 118 138" /></g>
    <path d="M52 74L${40 + f * 4} 38M70 74L${76 + f * 4} 36"/><circle cx="${40 + f * 4}" cy="34" r="9" fill="#fff"/><circle cx="${76 + f * 4}" cy="32" r="9" fill="#fff"/>${eye(38 + f * 4, 34, 4)}${eye(74 + f * 4, 32, 4)}<path d="M44 98Q52 106 62 100"/>`),
  letter: (c, hue) => `<rect x="14" y="14" width="172" height="172" rx="30" fill="${hue}" stroke="${K}" stroke-width="7"/><path d="M34 30H166" stroke="#fff" stroke-opacity=".5" stroke-width="9" stroke-linecap="round"/>
    <text x="100" y="156" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="142" fill="#fff" stroke="${K}" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${c}</text>`,
};
/** a critter placed in a bigger drawing */
export const put = (name, x, y, s = 1, { flip = false, r = 0, args = [] } = {}) => {
  const c = critters[name], art = typeof c === 'function' ? c(...args) : c;
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s}) translate(-100 -100)">${art}</g>`;
};
/** the whole goose, standing, with room to dress him */
export const goose = (x, y, s = 1, { flip = false, over = '' } = {}) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(-150 -290)">${g(`
  <path d="M128 216V276L104 286H146M168 216V276L146 288H188" stroke="#e07b1c" stroke-width="9"/>
  <path d="M40 150C70 176 86 128 140 134C186 136 170 96 172 64C174 34 200 20 224 30C246 42 246 70 228 80C214 90 218 116 220 146C222 196 184 226 134 224C82 222 52 196 40 150Z" fill="#fff"/>
  <path d="M236 42L284 48C278 64 254 70 232 68Z" fill="#f08a24"/>${eye(214, 50, 7)}<path d="M200 38L222 42"/>${over}`)}</g>`;
export const INK = K, stroke = g;
