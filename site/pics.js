// Copyright (C) 2026 WOODWERD LLC. SPDX-License-Identifier: AGPL-3.0-only
// Two pictures per tool, comparison and reference: the tool, and the work it does. Keys match their ids in the data.
// Gold marks the part that does the work. Shapes are simplified and not to scale.
const PIC = (() => {
  const RED = '#C9372C',
    BLUE = '#2F4A94',
    STEEL = '#C4C5C2',
    DARK = '#3F4042',
    GOLD = '#DFA700',
    COPPER = '#C98B4B',
    INK = '#161616',
    PAPER = '#F4F4F2',
    K = `stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"`,
    p = (d, fill = 'none') => `<path d="${d}" fill="${fill}" ${K}/>`,
    c = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${K}/>`,
    // A thick line with an outline, for wire, cable ties and springs
    w = (d, width, color) =>
      `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 3}"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`,
    // Tools drawn standing up, turned so the jaws point left
    turn = (s, x, y, body) => `<g transform="matrix(0 ${-s} ${s} 0 ${x} ${y})">${body}</g>`,
    // A wire with a ferrule on its end
    end = (x, y) => w(`M${x} ${y}h9`, 7, BLUE) + p(`M${x + 9} ${y - 6}h4l3 2.5h10v7h-10l-3 2.5h-4z`, '#DADBDB'),
    ferrule = (x, y, color) =>
      p(`M${x} ${y - 4}h20v8h-20z`, '#DADBDB') + p(`M${x} ${y - 5}l-6 -4h-10v18h10l6 -4z`, color);

  return {
    'knipex-97-72-180': () =>
      end(0, 51) +
      turn(
        0.225,
        2,
        88,
        p(
          'M165 395L160 470Q150 540 135 600Q118 700 118 800Q116 880 124 925L126 990L84 1032Q66 1030 60 985Q40 860 46 760Q54 660 80 560Q82 500 66 440Q78 395 108 380Z',
          RED,
        ) +
          p('M160 450Q150 540 135 600L132 625L66 612Q82 560 88 520L104 445Z', BLUE) +
          p(
            'M165 395L172 470Q185 540 212 620Q240 720 246 800Q246 870 240 930L240 975L290 1022Q306 1010 308 960Q318 850 306 750Q292 660 262 575Q254 500 270 440Q252 395 220 376Z',
            RED,
          ) +
          p('M172 450Q185 540 212 620L282 612Q262 560 252 520L234 445Z', BLUE) +
          p('M145 122H172L212 270Q222 320 216 378L165 400L110 378Q102 330 110 270Z', STEEL) +
          p('M145 122H172L200 226L160 278L124 226ZM158 122V278', GOLD) +
          [
            [160, 150, 7],
            [156, 176, 9],
            [161, 205, 12],
            [156, 244, 16],
          ]
            .map(([x, y, r]) => c(x, y, r, DARK))
            .join('') +
          c(163, 335, 20, '#E4E4E1'),
      ),
    'knipex-97-53-04': () =>
      end(-2, 50) +
      turn(
        0.225,
        2,
        180,
        w('M555 372H650', 12, STEEL) +
          p(
            'M600 440Q606 400 640 385L700 380Q764 396 768 440Q752 480 728 506Q716 700 718 800Q716 910 690 965Q672 994 648 994Q618 990 612 950Q602 700 600 440Z',
            RED,
          ) +
          p('M728 506Q716 600 722 640L660 612L664 510Z', BLUE) +
          p(
            'M410 392Q440 440 456 480Q452 700 470 860Q474 950 494 978Q520 990 538 965Q560 800 572 440Q566 390 530 360Z',
            RED,
          ) +
          p('M456 480H524L520 610L468 640Q456 560 456 480Z', BLUE) +
          p(
            'M470 310Q450 200 500 150Q560 100 625 125Q690 160 686 250L706 380L650 384L640 330L590 320L540 335L580 400L560 420L500 350Z',
            DARK,
          ) +
          p('M536 184L574 196L612 184L602 222L612 258L574 246L536 258L546 222Z', GOLD) +
          c(574, 221, 15, COPPER) +
          c(470, 358, 50, STEEL) +
          c(470, 356, 27, '#EDEDEA'),
      ),
    'knipex-08-22-185-s01': () =>
      turn(
        1.16,
        12,
        78,
        p(
          'M24 63L15 61Q10 66 8 72Q12 80 11 90Q4 112 1 134Q-1 158 4 178Q7 186 11 184Q17 178 16 170Q12 156 13 143Q15 118 23 95L26 80Z',
          DARK,
        ) +
          p(
            'M28 63L38 61Q43 66 45 72Q41 80 42 90Q49 112 52 134Q54 158 49 178Q46 186 42 184Q36 178 37 170Q41 156 40 143Q38 118 30 95L27 80Z',
            DARK,
          ) +
          p('M11 90Q6 108 4 122L10 128Q15 108 21 92ZM42 90Q47 108 49 122L43 128Q38 108 32 92Z', '#9A9B99') +
          p('M24.5 0H28L37 34L36 48Q39 58 38 64L26 72L15 64Q14 58 17 48L16 34Z', STEEL) +
          p('M24.5 0H28L33 19L26.3 21L20 19Z', GOLD) +
          p('M26.3 0V40') +
          p('M21 25Q26.3 20 31.6 25Q31.6 34 26.3 38Q21 34 21 25Z', PAPER) +
          p('M21 42H31.6', GOLD) +
          c(26.3, 53, 6.4, '#E4E4E1'),
      ),
    'knipex-34-22-130-esd': () =>
      w('M112 40Q92 44 82 47M112 56Q92 52 82 49', 2, STEEL) +
      p('M70 34Q74 30 82 32Q130 4 176 6Q214 10 232 26Q236 36 226 38Q190 26 160 28Q124 32 92 46L76 44Z', '#B9BABA') +
      p('M70 62Q74 66 82 64Q130 92 176 90Q214 86 232 70Q236 60 226 58Q190 70 160 68Q124 64 92 50L76 52Z', '#B9BABA') +
      p('M82 32Q130 4 176 6Q200 8 216 15Q170 12 140 20Q110 30 88 42L76 40Z', DARK) +
      p('M82 64Q130 92 176 90Q200 88 216 81Q170 84 140 76Q110 66 88 54L76 56Z', DARK) +
      p('M10 46L44 36L76 38L80 48L76 58L44 60L10 50Z', STEEL) +
      p('M10 46L44 36L48 48L44 60L10 50ZM10 48H48', GOLD) +
      c(62, 48, 6, '#EDEDEA') +
      w('M6 30V66', 2, COPPER),
    'knipex-78-61-125': () =>
      turn(
        0.235,
        4,
        114,
        p('M262 330L300 215L325 330L285 400Z', DARK) +
          p('M210 130L300 130Q300 200 246 392L198 336Q214 260 205 160Z', DARK) +
          p(
            'M176 340Q200 320 232 356Q246 372 244 410Q236 560 204 700Q194 820 198 900Q190 950 156 946Q122 936 116 880Q112 720 140 580Q172 440 176 340Z',
            RED,
          ) +
          p('M176 350L212 400Q206 460 178 500Q160 560 132 700Q112 840 118 890Q112 720 140 580Q170 450 176 350Z', BLUE) +
          p(
            'M288 390Q294 330 340 322Q354 340 352 380Q370 500 400 590Q440 720 446 860Q446 930 410 942Q376 940 368 890Q360 740 326 580Q286 480 288 390Z',
            RED,
          ) +
          p(
            'M352 350L312 396Q320 460 356 500Q390 570 410 700Q420 800 404 942Q444 930 446 860Q440 720 400 590Q366 480 352 350Z',
            BLUE,
          ) +
          p('M250 64L304 132L282 158H222L204 138Z', GOLD) +
          p('M252 64V158') +
          c(255, 188, 26, '#D9D9D6'),
      ) + w('M14 34V76', 2.5, COPPER),
    'knipex-78-61-150': () =>
      w('M10 4V34M10 62V92', 6, '#EDEDEA') +
      p('M40 40Q62 30 78 26L88 42L58 52ZM40 56Q62 66 78 72L88 56L58 46Z', DARK) +
      p('M76 24Q110 18 160 26L228 42Q236 46 234 56L228 64Q224 68 164 70L156 54L150 48H84Z', RED) +
      p('M76 74Q72 60 84 58H140Q158 58 154 74Q114 82 76 74Z', RED) +
      p('M214 46h8q5 2 4 8t-8 4h-6z', PAPER) +
      p('M92 34H136Q142 40 136 46H92Q86 40 92 34Z', BLUE) +
      p('M98 34V46M105 34V46M112 34V46M119 34V46M126 34V46') +
      p('M8 47L26 34L42 40L48 48L42 56L26 62L8 49Z', GOLD) +
      p('M8 48H34') +
      c(42, 48, 9, '#D9D9D6'),
    'knipex-12-52-195': () =>
      '<g transform="translate(22 1) scale(.78)">' +
      w('M-26 48H22', 3, COPPER) +
      w('M22 48H46', 8, RED) +
      p('M96 58L128 52Q180 72 226 104L232 114Q230 124 218 120Q160 98 100 78L88 76Z', DARK) +
      p(
        'M28 24L88 14L92 6L104 4L104 14Q130 16 148 24L226 22Q236 26 232 36Q170 42 134 46L112 72L30 78Q22 72 24 60H60L74 48L60 38H26Z',
        DARK,
      ) +
      p('M148 24L226 22Q236 26 232 36Q190 38 150 42Z', RED) +
      p('M88 14L92 6L104 4L104 16Z', GOLD) +
      p('M26 38H48V44H28ZM26 60H48V53H28Z', GOLD) +
      p('M56 42h9v12h-9z', '#E2574C') +
      c(110, 40, 14, '#E4E4E1') +
      p('M110 28V52') +
      '</g>',
    'knipex-16-30-135-sb': () =>
      c(34, 48, 25, DARK) +
      c(34, 48, 17, '#EDEDEA') +
      [
        [27, 43, BLUE],
        [41, 43, '#6B4A2B'],
        [34, 55, '#3E8E4E'],
      ]
        .map(([x, y, f]) => c(x, y, 6.5, f))
        .join('') +
      p('M84 26H42Q26 6 6 24Q0 30 4 40L12 38Q16 22 32 20L44 38H84Z', STEEL) +
      p('M80 34H98V62H80Z', STEEL) +
      p('M54 44H82V54H62Z', GOLD) +
      p('M96 26H218Q232 26 232 38V58Q232 70 218 70H96Q90 70 90 64V32Q90 26 96 26Z', DARK) +
      p('M206 27V69M212 27V69M218 27V69M224 29V67') +
      p('M118 38H188V58H118Z', '#55575A'),
    'knipex-16-20-50-sb': () =>
      p('M4 58Q12 40 30 38H118V60H18Z', STEEL) +
      p('M4 58L18 60H84V54H18Z', GOLD) +
      p('M88 60Q95 46 102 60Z', GOLD) +
      `<path d="M210 42Q238 40 234 56Q230 68 206 64" fill="none" stroke="${INK}" stroke-width="6"/><path d="M210 42Q238 40 234 56Q230 68 206 64" fill="none" stroke="${STEEL}" stroke-width="3"/>` +
      p('M112 30Q150 24 206 32Q222 40 220 58Q218 72 200 72Q160 60 116 70Q104 50 112 30Z', RED) +
      p('M120 37Q160 32 200 39Q212 46 210 58Q206 66 198 64Q160 53 122 62Q114 50 120 37Z', BLUE),
    'knipextend-clips': () =>
      p('M4 14H58Q76 14 76 28T58 42H4Z', RED) +
      p('M4 21H42V35H4Z', BLUE) +
      p('M60 20H84Q92 28 84 36H60Z', '#3E8E4E') +
      p('M4 56H58Q76 56 76 70T58 84H4Z', RED) +
      p('M4 63H42V77H4Z', BLUE) +
      p('M60 62H80V78H60Z', DARK) +
      `<circle cx="96" cy="70" r="14" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="96" cy="70" r="14" fill="none" stroke="${GOLD}" stroke-width="4"/>` +
      w('M112 70C140 40 150 96 172 64S214 40 236 52', 4, '#3E7CC0') +
      ['#C9372C', '#F2C12E', '#3E7CC0', '#EDEDEA'].map((f, i) => p(`M${116 + i * 30} 18h18q6 9 0 18h-18z`, f)).join(''),
    'compare-ferrule-crimpers': () =>
      p('M20 48V28H48A17 17 0 0 0 82 28H110V48Z', STEEL) +
      p('M20 50V84H110V50H82V62Q65 74 48 62V50Z', STEEL) +
      p('M48 28A17 17 0 0 0 82 28V60Q65 74 48 60Z', GOLD) +
      p('M154 12L176 34H154ZM220 12V34H198ZM154 84V62H176ZM220 84L198 62H220Z', STEEL) +
      p('M168 29H206V67H168Z', GOLD) +
      [
        [58, 52],
        [72, 52],
        [65, 60],
        [65, 48],
        [180, 41],
        [194, 41],
        [180, 55],
        [194, 55],
      ]
        .map(([x, y]) => c(x, y, 5, COPPER))
        .join(''),
    'ref-ferrule-colors': () =>
      ['#E8E8E6', '#3E7CC0', '#C9372C', '#F2C12E', '#3E8E4E', '#2B2B2B']
        .map(
          (f, i) =>
            `<g transform="translate(${18 + (i % 3) * 76} ${i < 3 ? 26 : 70}) scale(1.5)">${ferrule(12, 0, f)}</g>`,
        )
        .join(''),
    'ref-wire-gauge': () =>
      [5, 8, 12, 17, 24].map((r, i) => c([18, 46, 82, 128, 188][i], 74 - r, r, COPPER)).join('') + p('M6 75H226'),
    'ref-house-circuits': () =>
      p('M24 46L70 12L116 46V86H24Z', '#EDEDEA') +
      p('M12 54L70 10L128 54') +
      p('M58 50H82V74H58Z', DARK) +
      p('M65 55H75V63H65Z', GOLD) +
      w('M82 66H150', 12, '#F2C12E') +
      w('M150 61H214', 3, '#2B2B2B') +
      w('M150 66H226', 2, COPPER) +
      w('M150 72H214', 3, '#EDEDEA'),
    'ref-wire-colors': () =>
      [
        ['#2B2B2B', 18],
        ['#C9372C', 38],
        ['#EDEDEA', 58],
        ['#3E8E4E', 78],
      ]
        .map(([f, y]) => w(`M176 ${y}H222`, 4, COPPER) + w(`M14 ${y}H178`, 11, f))
        .join(''),
    'ref-voltage-drop': () =>
      p('M10 30H46V66H10Z', DARK) +
      p('M29 36L20 50H27L24 60L36 45H29Z', GOLD) +
      w('M47 48H192', 4, COPPER) +
      [
        [78, 1],
        [138, 0.5],
        [204, 0.15],
      ]
        .map(
          ([x, o]) =>
            `<circle cx="${x}" cy="48" r="21" fill="${GOLD}" opacity="${o * 0.45}"/><circle cx="${x}" cy="48" r="13" fill="${PAPER}"/><circle cx="${x}" cy="48" r="13" fill="${GOLD}" fill-opacity="${o}" ${K}/>`,
        )
        .join(''),
  };
})();
// Decorative: the words beside each picture say the same thing
const pic = (id) => (PIC[id] ? `<svg class="pic" viewBox="0 0 240 96" aria-hidden="true">${PIC[id]()}</svg>` : '');

// The list on the left shows the work instead: what the wire, tie or part looks like when the job is done.
// Drawn in the page's own ink, so they read in light and dark. Gold marks what the tool did.
const JOB = (() => {
  const l = (d, o = '') => `<path d="${d}" ${o}/>`,
    g = (d) => l(d, 'class="g"'),
    fill = (d, c = 'var(--accent)') => l(d, `style="fill:${c}"`),
    dot = (x, y, r, c = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c}"/>`,
    core = '#C98B4B';
  return {
    // Three die sizes to choose from
    'knipex-97-72-180': () =>
      l('M4 32H9A4 4 0 0 0 17 32H20A5.5 5.5 0 0 0 31 32H34') +
      fill('M34 32A6 6 0 0 0 46 32Z') +
      l('M4 32V42H46V32') +
      g('M40 8V22M35 17L40 22L45 17'),
    // A square crimp, pressed from four sides
    'knipex-97-53-04': () =>
      fill('M16 16H32V32H16Z') +
      l('M24 3V11M20 8L24 12L28 8M24 45V37M20 40L24 36L28 40M3 24H11M8 20L12 24L8 28M45 24H37M40 20L36 24L40 28'),
    'compare-ferrule-crimpers': () => l('M4 18H20V25A8 8 0 0 1 4 25Z') + l('M28 17H44V33H28Z') + g('M24 6V42'),
    // Jaws holding a nut
    'knipex-08-22-185-s01': () =>
      l('M4 6H44V13L40 10L36 13L32 10L28 13L24 10L20 13L16 10L12 13L8 10L4 13Z') +
      l('M4 42H44V35L40 38L36 35L32 38L28 35L24 38L20 35L16 38L12 35L8 38L4 35Z') +
      fill('M17 16H31L37 24L31 32H17L11 24Z') +
      dot(24, 24, 4, 'var(--ground)'),
    // A part with its legs bent
    'knipex-34-22-130-esd': () => l('M14 13H34V25H14Z') + l('M20 13V25M27 13V25') + g('M14 19H7V42M34 19H41V42'),
    // A wire cut off flat
    'knipex-78-61-125': () => l('M4 19H21V29H4Z') + l('M31 19H44V29H31Z', 'stroke-dasharray="3 3"') + g('M26 5V43'),
    // A tie around a bundle, its tail trimmed
    'knipex-78-61-150': () =>
      dot(21, 29, 14) +
      dot(16, 25, 4, core) +
      dot(26, 25, 4, core) +
      dot(21, 34, 4, core) +
      l('M28 8H38V18H28Z', 'style="fill:var(--ground)"') +
      g('M42 5V21'),
    // Insulation off, copper showing
    'knipex-12-52-195': () =>
      l('M3 17H26V31H3Z') + l('M26 20H45M26 24H45M26 28H45', `style="stroke:${core}"`) + g('M27 9H42M37 5L42 9L37 13'),
    // Jacket off a thick cable, three wires showing
    'knipex-16-30-135-sb': () =>
      l('M3 10H24V38H3Z') +
      l('M24 16H45', 'style="stroke:#4C7FCB;stroke-width:5"') +
      l('M24 24H45', 'style="stroke:#A8713C;stroke-width:5"') +
      l('M24 32H45', 'style="stroke:#3E9E58;stroke-width:5"') +
      g('M24 5V43'),
    // A blade scoring a jacket
    'knipex-16-20-50-sb': () => l('M4 32H44V43H4Z') + fill('M10 28L30 5H40V12L20 30Z') + g('M10 32H24'),
    // A ring and a lanyard
    'knipextend-clips': () =>
      l('M4 18H18V30H4Z') + `<circle cx="27" cy="24" r="8" class="g"/>` + l('M35 24C40 24 38 10 45 8'),
    'ref-ferrule-colors': () =>
      ['#4C7FCB', '#D0453A', '#E3B02B']
        .map(
          (c, i) =>
            fill(`M6 ${5 + i * 14}H16L20 ${8 + i * 14}V${12 + i * 14}L16 ${15 + i * 14}H6Z`, c) +
            l(`M20 ${10 + i * 14}H42`),
        )
        .join(''),
    'ref-wire-gauge': () => dot(7, 35, 3, core) + dot(18, 32, 6, core) + dot(36, 28, 10, core) + l('M3 40H46'),
    'ref-house-circuits': () => l('M5 22L24 6L43 22M10 19V42H38V19') + fill('M26 17L18 29H24L22 38L31 26H25Z'),
    'ref-wire-colors': () =>
      [
        ['#D0453A', 11],
        ['#4C7FCB', 24],
        ['#3E9E58', 37],
      ]
        .map(
          ([c, y]) =>
            l(`M4 ${y}H34`, `style="stroke:${c};stroke-width:7"`) + l(`M34 ${y}H45`, `style="stroke:${core}"`),
        )
        .join(''),
    'ref-voltage-drop': () =>
      l('M4 38V46M44 38V46M4 42H44') +
      [
        [11, 1],
        [24, 0.45],
        [37, 0.12],
      ]
        .map(([x, o]) => `<circle cx="${x}" cy="19" r="6" style="fill:var(--accent);fill-opacity:${o}"/>`)
        .join('') +
      l('M4 29H44'),
  };
})();
const job = (id) => (JOB[id] ? `<svg class="jobicon" viewBox="0 0 48 48" aria-hidden="true">${JOB[id]()}</svg>` : '');
