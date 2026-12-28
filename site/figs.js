// Copyright (C) 2026 WOODWERD LLC. SPDX-License-Identifier: AGPL-3.0-only
// Flat drawings, one per key step. Keys match the "figures" ids in the data.
const N = [
    [57, 14],
    [77, 22],
    [98, 24],
    [125, 28],
    [155, 34],
    [198, 44],
    [250, 58],
    [316, 70],
    [395, 88],
  ], // die centre and width along the jaw, small to large; odd ones are in the upper jaw
  L = (d, o = '') => `<path d="${d}" fill="none" stroke="#161616" stroke-width="1.5" ${o}/>`,
  T = (x, y, s, a = 'middle', o = '') => `<text x="${x}" y="${y}" text-anchor="${a}" ${o}>${s}</text>`,
  A = (d, c = '#785A04') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="3" marker-end="url(#ar)"/>`,
  K = 'stroke="#161616" stroke-width="2" stroke-linejoin="round"',
  ST = '#BDBDB9',
  GO = '#DFA700',
  DK = '#565653',
  PA = '#F4F4F2',
  strands = (cx, cy, r, s) =>
    [[0, 0], ...[0, 1, 2, 3, 4, 5].map((i) => [Math.cos(i * 1.047), Math.sin(i * 1.047)])]
      .map((p) => `<circle cx="${cx + p[0] * s}" cy="${cy + p[1] * s}" r="${r}" fill="#C98B4B" stroke="#161616"/>`)
      .join(''),
  // Jaws of the 08 22 185, traced from a photo of the tool. deg opens each jaw about the joint.
  tooth = [
    [14, 0],
    [63, 0],
    [71, -6],
    [79, 0],
    [108, 0],
    [116, -9],
    [124, -9],
    [128, -17],
    [137, -13],
    [146, -21],
    [156, -15],
    [165, -20],
    [172, -12],
    [186, -12],
    [191, -4],
    [292, -4],
    [296, 0],
  ],
  head = (d) =>
    [1, -1]
      .map(
        (k) =>
          `<path transform="rotate(${k * d} 318 95)" d="M14 ${95 - 7 * k}L240 ${95 - 76 * k}H330V95${tooth
            .slice()
            .reverse()
            .map((p) => `L${p[0]} ${95 + p[1] * k}`)
            .join(
              '',
            )}Z" fill="${ST}" ${K}/><path transform="rotate(${k * d} 318 95)" d="M14 ${95 - 1.5 * k}H63M79 ${95 - 1.5 * k}H108" stroke="#161616" stroke-width="3" stroke-dasharray="2.5 2.5"/>`,
      )
      .join('') + `<circle cx="330" cy="95" r="34" fill="${ST}" ${K}/>`,
  F = {
    'tie-tighten': () =>
      `<circle cx="70" cy="122" r="46" fill="${DK}" ${K}/><circle cx="70" cy="122" r="46" fill="none" stroke="${PA}" stroke-width="7"/><circle cx="70" cy="122" r="50" fill="none" stroke="#161616" stroke-width="1.5"/><path d="M110 82H270" stroke="#161616" stroke-width="9"/><path d="M110 82H270" stroke="${PA}" stroke-width="6"/><rect x="90" y="66" width="28" height="28" fill="${PA}" ${K}/><path d="M160 76L142 26H182Z" fill="${ST}" ${K}/><path d="M160 88L142 138H182Z" fill="${ST}" ${K}/>` +
      A('M196 60H256') +
      T(262, 65, 'Pull', 'start') +
      T(70, 127, 'Cables', 'middle', 'style="fill:#F4F4F2"') +
      L('M164 73L206 32M164 91L206 128') +
      T(210, 32, 'Blades stop', 'start') +
      T(210, 132, 'before they', 'start') +
      T(210, 150, 'cut', 'start'),
    'lead-bend': () =>
      `<rect x="14" y="74" width="92" height="42" rx="10" fill="#D9C7A3" ${K}/><path d="M34 75V115M50 75V115M70 75V115" stroke="#BF1200" stroke-width="6"/><path d="M106 95H196Q206 95 206 105V166" fill="none" stroke="#161616" stroke-width="8"/><path d="M106 95H196Q206 95 206 105V166" fill="none" stroke="${ST}" stroke-width="5"/><circle cx="178" cy="78" r="14" fill="${DK}" ${K}/><circle cx="178" cy="112" r="14" fill="${DK}" ${K}/>` +
      A('M252 98Q250 138 222 150') +
      T(60, 140, 'Body') +
      L('M108 60V54H162V60') +
      T(135, 46, 'Leave a gap') +
      T(178, 160, 'Jaws', 'end') +
      L('M164 146L174 128') +
      T(256, 92, 'Bend here', 'middle'),
    'half-round': () =>
      `<path d="M60 88A52 52 0 0 1 164 88Z" fill="${DK}" ${K}/><path d="M60 102A52 52 0 0 0 164 102Z" fill="${DK}" ${K}/><path d="M60 88H164M60 102H164" stroke="${GO}" stroke-width="4"/><circle cx="112" cy="95" r="5" fill="#C98B4B" ${K}/>` +
      L('M166 88L206 72M154 128L206 140') +
      T(210, 68, 'Flat inside,', 'start') +
      T(210, 86, 'to hold', 'start') +
      T(210, 136, 'Round outside,', 'start') +
      T(210, 154, 'to bend over', 'start') +
      T(112, 182, 'Wire between the jaws'),
    'esd-path': () =>
      [
        ['Part', 42],
        ['Pliers', 118],
        ['You', 194],
        ['Ground', 274],
      ]
        .map(
          (a, i) =>
            `<rect x="${a[1] - 32}" y="66" width="${i > 2 ? 70 : 64}" height="46" fill="${i > 2 ? GO : PA}" ${K}/>` +
            T(a[1] + (i > 2 ? 3 : 0), 94, a[0]),
        )
        .join('') +
      L('M74 89H86M150 89H162M226 89H242', 'stroke-width="4"').replace('stroke-width="1.5" ', '') +
      T(234, 40, 'Wrist strap') +
      L('M234 46V84') +
      T(118, 146, 'ESD handles') +
      L('M118 130V114') +
      A('M40 170H280'),
    'auto-strip': () =>
      `<path d="M160 95H262" stroke="#161616" stroke-width="22"/><path d="M160 95H261" stroke="#C98B4B" stroke-width="18"/><path d="M160 90H261M160 99H261" stroke="#8A5626" stroke-width="1.5"/><rect x="0" y="76" width="162" height="38" fill="#C8241C" ${K}/><rect x="196" y="76" width="62" height="38" fill="#C8241C" ${K}/><rect x="40" y="40" width="70" height="34" fill="${ST}" ${K}/><rect x="40" y="116" width="70" height="34" fill="${ST}" ${K}/><path d="M184 42H204L196 84L184 78Z" fill="${GO}" ${K}/><path d="M184 148H204L196 106L184 112Z" fill="${GO}" ${K}/><rect x="284" y="66" width="12" height="58" fill="${DK}" ${K}/>` +
      T(75, 30, 'Jaws hold') +
      T(194, 30, 'Blades cut and pull') +
      A('M212 56H258') +
      T(290, 146, 'Length', 'middle') +
      T(290, 163, 'stop', 'middle') +
      T(75, 174, 'Insulation stays'),
    'depth-wheel': () =>
      [
        [80, 'Insulation left on', 0],
        [240, 'Copper marked', 1],
      ]
        .map(
          (a) =>
            `<path d="M${a[0] - 60} 50H${a[0] + 60}" stroke="#161616" stroke-width="22"/><path d="M${a[0] - 60} 50H${a[0] + 59}" stroke="#C98B4B" stroke-width="18"/><path d="M${a[0] - 61} 34H${a[0] - 10}V66H${a[0] - 61}Z" fill="#C8241C" ${K}/>` +
            (a[2]
              ? L(`M${a[0] + 12} 40V60M${a[0] + 18} 40V60M${a[0] + 24} 40V60`, '').replace('1.5', '3')
              : `<path d="M${a[0] + 8} 41h30v8h-30zM${a[0] + 20} 53h26v7h-26z" fill="#C8241C"/>`) +
            T(a[0], 92, a[1]) +
            `<circle cx="${a[0]}" cy="130" r="22" fill="${GO}" ${K}/>` +
            T(a[0], 137, a[2] ? '\u2212' : '+', 'middle', 'style="font-size:24px;font-weight:500"') +
            T(a[0], 176, a[2] ? 'Cut shallower' : 'Cut deeper'),
        )
        .join(''),
    'snip-parts': () =>
      `<path d="M136 76L246 34L262 68L140 116Z" fill="${DK}" ${K}/><path d="M136 114L246 156L262 122L140 74Z" fill="${DK}" ${K}/><path d="M236 32L262 22H322V62L262 74Q246 66 236 32Z" fill="#B5342B" ${K}/><path d="M236 158L262 168H322V128L262 116Q246 124 236 158Z" fill="#B5342B" ${K}/><path d="M12 91L78 54Q100 58 118 62L142 68V94H84L76 92Z" fill="${DK}" ${K}/><path d="M12 99L78 136Q100 132 118 128L142 122V96H84L76 98Z" fill="${DK}" ${K}/><path d="M14 92L78 92.5M14 98L78 97.5" stroke="${GO}" stroke-width="2.5"/><circle cx="113" cy="95" r="23" fill="${ST}" ${K}/>` +
      L('M16 40V88M60 26V88M48 160V122') +
      T(8, 34, '1 Tips', 'start') +
      T(48, 18, '2 Cutting edges', 'start') +
      T(8, 176, '3 Flat side (one face)', 'start') +
      T(238, 100, '4 Handles', 'start'),
    'lead-trim': () =>
      `<rect x="0" y="128" width="320" height="20" fill="#2E8B45" ${K}/><rect x="118" y="160" width="84" height="28" rx="9" fill="#D9C7A3" ${K}/><path d="M160 162V44" stroke="#161616" stroke-width="8"/><path d="M160 162V45" stroke="${ST}" stroke-width="5"/><path d="M136 128Q156 124 156 98H164Q164 124 184 128Z" fill="${ST}" ${K}/><path d="M156 92L96 92V62Z" fill="${DK}" ${K}/><path d="M164 92L224 92V62Z" fill="${DK}" ${K}/><path d="M96 93H155M165 93H224" stroke="${GO}" stroke-width="4"/>` +
      T(176, 34, 'Hold this end', 'start') +
      L('M172 40L164 50') +
      T(230, 84, 'Flat side', 'start') +
      T(230, 102, 'faces the board', 'start').replace('faces the board', 'faces down') +
      T(88, 118, 'Solder', 'end') +
      L('M92 114H146') +
      T(12, 143, 'Board', 'start', 'style="fill:#fff"') +
      T(212, 179, 'Part', 'start'),
    'part-out': () =>
      `<rect x="0" y="140" width="320" height="20" fill="#2E8B45" ${K}/><path d="M70 172V84H250V172" fill="none" stroke="#161616" stroke-width="8"/><path d="M70 172V84H250V172" fill="none" stroke="${ST}" stroke-width="5"/><rect x="106" y="64" width="108" height="40" rx="12" fill="#D9C7A3" ${K}/><path d="M128 65V103M146 65V103M168 65V103" stroke="#BF1200" stroke-width="6"/><path d="M84 72V96M236 72V96" stroke="#BF1200" stroke-width="4" stroke-dasharray="5 4"/>` +
      A('M160 56V26') +
      T(172, 34, 'Lift out last', 'start') +
      T(84, 60, 'Cut') +
      T(236, 60, 'Cut') +
      T(160, 130, 'Ends stay for now') +
      T(12, 155, 'Board', 'start', 'style="fill:#fff"'),
    'knife-parts': () =>
      `<path d="M10 112Q14 66 46 62L192 54V104H180A24 22 0 0 0 138 106L132 110H128V106Z" fill="${ST}" ${K}/><path d="M10 112L128 107" stroke="${GO}" stroke-width="4"/><path d="M137 107A24 22 0 0 1 180 104" fill="none" stroke="${GO}" stroke-width="4"/><path d="M34 78l17-9 17 9-17 9z" fill="${PA}" ${K}/><path d="M282 62Q316 62 312 96T286 118" fill="none" stroke="#161616" stroke-width="9"/><path d="M282 62Q316 62 312 96T286 118" fill="none" stroke="${ST}" stroke-width="5"/><path d="M186 46H270Q300 50 298 92Q296 124 270 122Q232 106 206 120Q188 126 184 112Z" fill="#B5342B" ${K}/><path d="M198 56H266Q288 60 287 90Q285 112 270 111Q232 96 200 110Z" fill="#2F4F9E"/>` +
      L('M51 34V70M14 146V116M76 162V112M159 150V94M306 34V64') +
      T(8, 28, '1 Diamond hole', 'start') +
      T(6, 162, '2 Tip', 'start') +
      T(76, 180, '3 Straight edge') +
      T(146, 166, '4 Notch', 'start') +
      T(314, 28, '5 Ring', 'end'),
    'knife-open': () =>
      `<path d="M150 118H286Q312 122 310 146Q308 172 280 170Q230 156 190 170Q152 178 146 150Z" fill="#B5342B" ${K}/><path d="M164 128H280Q298 132 297 146Q296 160 280 159Q230 146 190 158Q164 164 160 146Z" fill="#2F4F9E"/><g transform="rotate(52 152 130)"><path d="M14 142Q18 108 46 104L152 100V138H140A18 17 0 0 0 108 140Z" fill="${ST}" ${K}/><path d="M36 121l15-8 15 8-15 8z" fill="${PA}" ${K}/></g><circle cx="88" cy="48" r="17" fill="#E3C2A6" fill-opacity=".85" ${K}/>` +
      A('M66 74A96 96 0 0 0 52 134') +
      T(150, 30, 'Pinch here', 'start') +
      T(150, 48, 'and swing', 'start') +
      T(36, 158, 'Open') +
      T(228, 104, 'Hold the handle'),
    'tie-lift': () =>
      `<path d="M0 112H320M0 134H320M0 156H320" stroke="#161616" stroke-width="23"/><path d="M0 112H320M0 134H320M0 156H320" stroke="#D97A2B" stroke-width="19"/><path d="M52 96L78 80L262 80V98H60Z" fill="${ST}" ${K}/><path d="M78 80H262" stroke="${GO}" stroke-width="4"/><rect x="262" y="70" width="60" height="36" rx="6" fill="#B5342B" ${K}/><path d="M152 172V74Q152 66 160 66Q168 66 168 74V172" fill="${DK}" ${K}/>` +
      A('M110 72V38') +
      T(122, 40, 'Lift', 'start') +
      T(180, 60, 'Tie', 'start') +
      L('M178 56L168 68') +
      T(246, 40, 'Edge up') +
      L('M236 46V76') +
      T(8, 186, 'Cables', 'start'),
    'pencil-notch': () =>
      `<path d="M0 142L196 92L206 124L10 176Z" fill="#DFA700" ${K}/><path d="M196 92L262 94L206 124Z" fill="#E3C2A6" ${K}/><path d="M246 93.500L264 94L248 102Z" fill="#161616"/><path d="M158 10H222V62A26 26 0 0 1 222 100V124H200L190 100V10Z" fill="none"/><g transform="rotate(14 200 80)"><path d="M150 26H252V64H236A24 22 0 0 0 188 64H150Z" fill="${ST}" ${K}/><path d="M188 65A24 22 0 0 1 236 65" fill="none" stroke="${GO}" stroke-width="4"/></g>` +
      A('M262 122L296 114') +
      T(100, 30, 'Blade', 'end') +
      L('M106 26L150 36') +
      T(120, 172, 'Pencil', 'middle') +
      T(262, 152, 'Push this way') +
      T(300, 78, 'Point', 'end') +
      L('M280 82L264 92'),
    'cable-parts': () =>
      `<path d="M120 76H262M120 96H290M120 116H262" stroke="#161616" stroke-width="15"/><path d="M121 76H261" stroke="#1B1B1B" stroke-width="12"/><path d="M121 116H261" stroke="#fff" stroke-width="12"/><path d="M120 96H290" stroke="${PA}" stroke-width="17"/><path d="M120 96H300M262 76H300M262 116H300" stroke="#C98B4B" stroke-width="6"/><rect x="0" y="60" width="132" height="72" fill="#F2C500" ${K}/>` +
      T(64, 102, '12/2 G') +
      T(64, 34, 'Jacket: yellow') +
      L('M64 40V60M200 40V69M200 123V146M276 99V166') +
      T(200, 34, 'Hot: black') +
      T(212, 164, 'Neutral: white', 'end') +
      T(312, 182, 'Ground: bare', 'end'),
    'crimp-zone': () =>
      `<rect x="0" y="78" width="92" height="34" fill="${DK}"/><path d="M80 70h34l22 14v22l-22 14H80z" fill="${ST}" ${K}/><path d="M280 87h11M280 92h11M280 98h11M280 103h11" stroke="#A8642A" stroke-width="3"/><rect x="136" y="84" width="144" height="22" fill="${GO}" ${K}/>` +
      L('M106 70V50M208 106v26M287 84V50M36 112v20') +
      T(106, 24, 'Plastic collar') +
      T(106, 42, 'never crimp', 'middle', 'class="no"') +
      T(208, 150, 'Metal sleeve') +
      T(208, 168, 'crimp here') +
      T(312, 42, '0.5 mm', 'end') +
      T(36, 150, 'Wire'),
    'die-pick': () => {
      const s = 0.61,
        X = (p) => (p - 15) * s + 8,
        Y = 95;
      let u = `M8 ${Y}`,
        l = `M8 ${Y}`;
      N.forEach(([p, w], i) => {
        const a = X(p - w / 2),
          b = X(p + w / 2),
          h = w * s * 0.72,
          q = `L${a} ${Y}`;
        if (i % 2)
          u += q + `V${Y - h * 0.4}Q${a} ${Y - h} ${(a + b) / 2} ${Y - h}Q${b} ${Y - h} ${b} ${Y - h * 0.4}V${Y}`;
        else l += q + `V${Y + h * 0.4}Q${a} ${Y + h} ${(a + b) / 2} ${Y + h}Q${b} ${Y + h} ${b} ${Y + h * 0.4}V${Y}`;
      });
      const c = X(155);
      return (
        `<path d="${u}H306V28H285L8 80z" fill="${ST}" ${K}/><path d="${l}H306V162H285L8 110z" fill="${ST}" ${K}/><circle cx="${c}" cy="${Y + 5}" r="9" fill="${GO}" ${K}/>` +
        [
          [98, '1'],
          [155, '2.5'],
          [250, '6'],
          [395, '16'],
        ]
          .map((a) => T(X(a[0]), 84, a[1], 'middle', 'class="die"'))
          .join('') +
        [
          [125, '1.5'],
          [198, '4'],
          [316, '10'],
        ]
          .map((a) => T(X(a[0]), 117, a[1], 'middle', 'class="die"'))
          .join('') +
        T(8, 24, 'Tip', 'start') +
        T(8, 182, '2.5 mm² ferrule in the 2.5 die', 'start') +
        L(`M${c} 168V110`, 'stroke-dasharray="3 3"')
      );
    },
    'crimp-section': () =>
      `<circle cx="75" cy="88" r="42" fill="${GO}" ${K}/><circle cx="75" cy="88" r="33" fill="${PA}" ${K}/>${strands(75, 88, 10, 20.5)}` +
      A('M136 88h40') +
      `<path d="M203 78C203 58 232 62 245 76C258 62 287 58 287 78C287 108 270 124 245 124C220 124 203 108 203 78Z" fill="${GO}" ${K}/><path d="M212 80C213 71 233 74 245 86C257 74 277 71 278 80C278 102 264 115 245 115C226 115 212 102 212 80Z" fill="#C98B4B" ${K}/><path d="M245 86V115M228 77L232 113M262 77L258 113M213 90L277 90M218 102H272" stroke="#161616" stroke-width="1"/>` +
      T(75, 160, 'Before: round') +
      T(245, 160, 'After: packed solid'),
    'flat-side': () =>
      `<rect x="0" y="84" width="158" height="22" fill="#C98B4B" ${K}/><path d="M166 95L186 84H320V106H186Z" fill="#C98B4B" ${K}/><path d="M160 94V14H222V46Z" fill="${DK}" ${K}/><path d="M160 96V176H222V144Z" fill="${DK}" ${K}/><path d="M160 14V176" stroke="${GO}" stroke-width="4"/>` +
      T(150, 34, 'Flat side', 'end') +
      T(75, 132, 'Keep this:') +
      T(75, 150, 'flat end') +
      T(270, 132, 'Scrap:') +
      T(270, 150, 'pointed'),
    'jaw-depth': () =>
      `<path d="M20 56L150 22L236 34V95H172Z" fill="${DK}" ${K}/><path d="M20 134L150 168L236 156V95H172Z" fill="${DK}" ${K}/><path d="M22 60L172 95L22 130" fill="none" stroke="${PA}" stroke-width="2"/><circle cx="222" cy="95" r="25" fill="${ST}" ${K}/><circle cx="50" cy="95" r="4" fill="${GO}" ${K}/><circle cx="118" cy="95" r="10" fill="${GO}" ${K}/>` +
      L('M50 100V180M118 24V84', 'stroke-dasharray="3 3"').replace('#161616', GO).replace('1.5', '2') +
      T(60, 186, 'Fine wire: tips', 'start') +
      T(118, 16, 'Thicker wire: deeper'),
    'knife-notch': () =>
      `<path d="M12 112Q16 70 62 62L232 56V106H206A24 25 0 0 0 158 106H152L148 112Z" fill="${ST}" ${K}/><path d="M52 80l16-8 16 8-16 8z" fill="${PA}" ${K}/><path d="M222 44H320V124H238Q218 124 220 100Z" fill="#B5342B" ${K}/><path d="M240 58H320V110H248Z" fill="#2F4F9E"/><circle cx="182" cy="107" r="21" fill="#D97A2B" ${K}/><circle cx="182" cy="107" r="15" fill="${PA}" stroke="#161616"/><circle cx="182" cy="100" r="5" fill="${DK}"/><circle cx="175" cy="111" r="5" fill="${DK}"/><circle cx="189" cy="111" r="5" fill="${DK}"/>` +
      A('M212 126A36 36 0 0 1 150 126') +
      T(182, 174, 'Turn the knife around the cable') +
      T(120, 40, 'Jacket sits in the notch'),
    'jacket-off': () =>
      `<rect x="0" y="66" width="130" height="50" fill="#D97A2B" ${K}/><path d="M130 78H232M130 91H232M130 104H232" stroke="${DK}" stroke-width="8"/><rect x="196" y="66" width="92" height="50" fill="#D97A2B" ${K}/>` +
      A('M210 46H280') +
      L('M131 60V44') +
      T(131, 34, 'Score') +
      T(65, 142, 'Stays on') +
      T(242, 142, 'Slides off') +
      T(160, 174, 'Wires inside stay uncut'),
    'slit-low': () =>
      `<rect x="0" y="100" width="320" height="44" fill="#D97A2B" ${K}/><path d="M112 103L196 76L200 88Z" fill="${ST}" ${K}/><path d="M250 98V70a14 14 0 0 1 28 0V98z" fill="#E3C2A6" ${K}/>` +
      A('M100 82H40') +
      T(12, 62, 'Cut away from you', 'start') +
      T(158, 52, '') +
      T(150, 168, 'Blade nearly flat') +
      L('M150 152V92') +
      T(308, 36, 'Other hand behind', 'end') +
      L('M264 42V54'),
    zones: () =>
      head(0) +
      [
        [20, 78, 90],
        [52, 36, 90],
        [71, 162, 102],
      ]
        .map((a) => L(`M${a[0]} ${a[1]}V${a[2]}`))
        .join('') +
      T(6, 72, '1 Tips', 'start') +
      T(44, 30, '2 Gripping faces', 'start') +
      T(20, 178, '3 Nail groove', 'start') +
      T(170, 66, '4 Pipe grip') +
      T(256, 66, '5 Cutters') +
      L('M152 69V76M246 69V89'),
    'flat-grip': () =>
      head(5.2) +
      `<rect x="42" y="72" width="66" height="46" fill="${GO}" ${K}/>` +
      T(8, 22, 'Flat part, up to 8 mm', 'start') +
      L('M75 28V72'),
    'hex-grip': () =>
      head(2.2) +
      `<path d="M174 95L162 116H138L126 95L138 74H162Z" fill="${GO}" ${K}/>` +
      T(8, 22, 'Hex or round part', 'start') +
      L('M120 26L143 74'),
    'cut-deep': () =>
      head(6) +
      `<circle cx="274" cy="95" r="7" fill="${GO}" ${K}/><path d="M205 87l14 14M219 87l-14 14" stroke="#BF1200" stroke-width="4"/>` +
      T(274, 50, 'Here') +
      L('M274 56V88') +
      T(212, 150, 'Not out here', 'middle', 'class="no"'),
    'tie-trim': () =>
      `<circle cx="92" cy="122" r="46" fill="${DK}" ${K}/><circle cx="92" cy="122" r="46" fill="none" stroke="${PA}" stroke-width="7"/><circle cx="92" cy="122" r="50" fill="none" stroke="#161616" stroke-width="1.5"/><path d="M132 82L250 82" stroke="#161616" stroke-width="9"/><path d="M132 82L250 82" stroke="${PA}" stroke-width="6"/><rect x="112" y="66" width="28" height="28" fill="${PA}" ${K}/><path d="M144 80L150 24H184Z" fill="${ST}" ${K}/><path d="M144 84L150 140H184Z" fill="${ST}" ${K}/>` +
      T(262, 87, 'Tail', 'start') +
      T(92, 127, 'Cables', 'middle', 'style="fill:#F4F4F2"') +
      T(232, 164, 'Cut at the head'),
    'hook-turn': () =>
      `<circle cx="150" cy="98" r="52" fill="${ST}" ${K}/><path d="M98 190V98A52 52 0 0 1 198 80Q204 96 198 114" fill="none" stroke="#161616" stroke-width="15" stroke-linecap="round"/><path d="M98 190V98A52 52 0 0 1 198 80Q204 96 198 114" fill="none" stroke="#C98B4B" stroke-width="11" stroke-linecap="round"/><circle cx="150" cy="98" r="38" fill="${ST}" ${K}/><path d="M128 98H172M150 76V120" stroke="#161616" stroke-width="6"/>` +
      A('M216 52A80 80 0 0 1 226 128') +
      T(238, 84, 'Tighten', 'start') +
      T(238, 102, 'this way', 'start') +
      T(86, 150, 'Wire', 'end'),
    'crimp-shapes': () =>
      `<path d="M33 78C33 58 62 62 75 76C88 62 117 58 117 78C117 108 100 124 75 124C50 124 33 108 33 78Z" fill="${GO}" ${K}/><path d="M42 80C43 71 63 74 75 86C87 74 107 71 108 80C108 102 94 115 75 115C56 115 42 102 42 80Z" fill="#C98B4B" ${K}/><rect x="207" y="56" width="76" height="76" rx="7" fill="${GO}" ${K}/><rect x="217" y="66" width="56" height="56" rx="4" fill="#C98B4B" ${K}/>` +
      A('M75 26V56') +
      A('M245 22V44') +
      A('M245 166V144') +
      A('M172 94H195') +
      A('M318 94H295') +
      T(75, 160, '97 72 180') +
      T(75, 179, 'U-shape') +
      T(180, 160, '97 53 04') +
      T(180, 179, 'Square'),
    'square-jaws': () =>
      `<circle cx="110" cy="95" r="84" fill="#3A3A38" ${K}/><path d="M110 37L126 79L168 95L126 111L110 153L94 111L52 95L94 79Z" fill="${ST}" ${K}/><path d="M110 37L126 79H94ZM168 95L126 111V79ZM110 153L94 111H126ZM52 95L94 79V111Z" fill="${PA}" ${K}/><rect x="96" y="81" width="28" height="28" rx="3" fill="${GO}" ${K}/>` +
      L('M112 95L212 60') +
      T(216, 58, 'Metal', 'start') +
      T(216, 76, 'sleeve', 'start') +
      L('M150 97L212 124') +
      T(216, 124, 'Four jaws', 'start') +
      T(216, 142, 'close in', 'start'),
    dial: () =>
      [
        [85, '10', 'Up to 10 mm²', '28 to 8 AWG'],
        [235, '16', '16 mm² only', '6 AWG'],
      ]
        .map(
          (a) =>
            `<circle cx="${a[0]}" cy="78" r="48" fill="${ST}" ${K}/><circle cx="${a[0]}" cy="78" r="26" fill="${PA}" ${K}/><path d="M${a[0] - 7} 18h14l-7 11z" fill="${GO}" ${K}/>` +
            T(a[0], 48, a[1], 'middle', 'style="font-weight:500"') +
            T(a[0], 154, a[2]) +
            T(a[0], 173, a[3]),
        )
        .join(''),
    'strip-depth': () =>
      `<circle cx="120" cy="104" r="70" fill="#3A3A38" ${K}/><circle cx="120" cy="104" r="52" fill="${PA}" ${K}/>${[
        [120, 80],
        [99, 117],
        [141, 117],
      ]
        .map(
          (p) =>
            `<circle cx="${p[0]}" cy="${p[1]}" r="21" fill="${ST}" ${K}/><circle cx="${p[0]}" cy="${p[1]}" r="11" fill="#C98B4B" ${K}/>`,
        )
        .join('')}<path d="M110 8H130V38L120 49L110 38Z" fill="${GO}" ${K}/>` +
      L('M134 22H190M178 72L214 78M141 117L214 140') +
      T(194, 27, 'Blade', 'start') +
      T(218, 83, 'Jacket', 'start') +
      T(218, 145, 'Wires', 'start'),
    'strip-ring': () =>
      `<path d="M118 44H66V146H118V128" fill="none" stroke="#161616" stroke-width="16" stroke-linejoin="round"/><path d="M118 44V62" stroke="#161616" stroke-width="16"/><circle cx="112" cy="95" r="34" fill="#D97A2B" ${K}/><circle cx="112" cy="95" r="24" fill="${PA}" ${K}/>${strands(112, 95, 7, 14)}<path d="M156 85H140L146 105H156Z" fill="${GO}" ${K}/><rect x="156" y="76" width="22" height="38" fill="${ST}" ${K}/><rect x="178" y="68" width="150" height="54" rx="8" fill="${DK}" ${K}/>` +
      A('M214 136A104 104 0 0 1 150 180') +
      T(250, 54, 'Handle') +
      T(172, 56, 'Blade') +
      L('M160 62L150 82') +
      T(34, 30, 'Hook') +
      T(224, 166, 'Turn around', 'start') +
      T(224, 184, 'the cable', 'start'),
    'strip-slit': () =>
      `<rect x="0" y="86" width="130" height="50" fill="#D97A2B" ${K}/><rect x="130" y="86" width="170" height="50" fill="#D97A2B" ${K}/><path d="M130 86V136" stroke="#161616" stroke-width="5"/><path d="M130 111H214" stroke="#161616" stroke-width="4"/><path d="M212 104h16v14h-16l-6-7z" fill="${GO}" ${K}/><rect x="228" y="42" width="26" height="82" rx="6" fill="${DK}" ${K}/>` +
      A('M264 62H308') +
      L('M130 82V60') +
      T(130, 50, 'Ring') +
      T(170, 164, 'Lengthwise cut') +
      L('M170 116V148') +
      T(222, 30, 'Pull to the end'),
    'nail-roll': () =>
      `<rect x="0" y="128" width="320" height="62" fill="#D9C7A3" ${K}/><path d="M150 172V54M140 54h20" stroke="#161616" stroke-width="5"/><g transform="translate(8 0)" opacity=".35"><g transform="rotate(48 176 128)"><rect x="118" y="90" width="26" height="38" rx="10" fill="${DK}"/><rect x="149" y="90" width="26" height="38" rx="10" fill="${DK}"/></g></g><rect x="121" y="90" width="27" height="38" rx="10" fill="${DK}" ${K}/><rect x="152" y="90" width="27" height="38" rx="10" fill="${DK}" ${K}/>` +
      A('M176 60Q222 62 238 98') +
      T(206, 48, 'Roll it over', 'start') +
      T(110, 84, 'Clamp low', 'end'),
    loop: () =>
      `<path d="M0 118H70" stroke="${DK}" stroke-width="20"/><path d="M70 118H150C196 118 204 58 160 56C126 56 122 96 146 104" fill="none" stroke="#161616" stroke-width="11" stroke-linecap="round"/><path d="M70 118H150C196 118 204 58 160 56C126 56 122 96 146 104" fill="none" stroke="#C98B4B" stroke-width="7" stroke-linecap="round"/><circle cx="158" cy="86" r="17" fill="${ST}" ${K}/>` +
      A('M214 112A62 62 0 0 0 186 34') +
      L('M158 86L236 150') +
      T(200, 168, 'Tip of the jaw') +
      T(226, 64, 'Roll your', 'start') +
      T(226, 82, 'wrist', 'start'),
  },
  fig = (id, alt) => (F[id] ? `<svg viewBox="0 0 320 190" role="img" aria-label="${alt}">${F[id]()}</svg>` : '');
