// Copyright (C) 2026 WOODWERD LLC. SPDX-License-Identifier: AGPL-3.0-only
// Draws the whole page from knipex-tools.json. Needs pics.js, figs.js and anim.js first.
/* global N, fig, pic, job, startCrimp */
const D = await (await fetch('knipex-tools.json')).json(),
  e = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';'),
  name = (k) =>
    ({ manufacturer: 'KNIPEX', retailer: 'retailer', unofficial: 'unofficial' })[D.sources[k].type] ||
    (k === 'general-practice' ? 'practice' : D.sources[k].title.split(/[ ,]/)[0]),
  src = (a) =>
    '<span class="src">' +
    a
      .map((k) => {
        const s = D.sources[k];
        return s.url ? `<a href="${e(s.url)}" title="${e(s.title)}">${e(name(k))}</a>` : e(name(k));
      })
      .join(', ') +
    '</span>',
  items = (a) => a.map((i) => `<li>${typeof i === 'string' ? e(i) : e(i.text) + src(i.sources)}</li>`).join(''),
  figs = (t) =>
    t.figures
      ? `<h3>See the key steps</h3><div class="figs">${t.figures.map((f) => `<figure>${fig(f.id, e(f.caption))}<figcaption><b>${e(f.title)}</b>${e(f.caption)}</figcaption></figure>`).join('')}</div><span class="note">Simplified drawings, not to scale.</span>`
      : '',
  one = (f) =>
    `<figure>${fig(f.id, e(f.title + '. ' + f.caption))}<figcaption><b>${e(f.title)}</b>${e(f.caption)}</figcaption></figure>`,
  jobs = (t) =>
    t.jobs
      ? `<h3>Jobs, one by one</h3>${t.jobs.map((j) => `<details class="job"><summary><h4>${e(j.title)}</h4>${j.part ? `<span class="small">Use part ${e(j.part)}</span>` : ''}</summary><div class="${j.figures.length ? 'jb' : ''}"><div><ol>${items(j.steps)}</ol><p class="av"><b>Avoid:</b> ${e(j.avoid.text)}${src(j.avoid.sources)}</p></div>${j.figures.length ? `<div class="jf">${j.figures.map(one).join('')}</div>` : ''}</div></details>`).join('')}`
      : '',
  // One closed row: the picture, what it is, what it does and its number
  row = (id, title, line, number = '') =>
    `<summary>${pic(id)}<span class="rt"><h3 class="tn">${e(title)}</h3>${line ? `<span class="does">${e(line)}</span>` : ''}${number ? `<span class="pn">${e(number)}</span>` : ''}</span></summary>`,
  // The list on the left goes by the job: a drawing of the work, what it does, then the number
  link = (id, line, small = '') =>
    `<a href="#${id}">${job(id)}<span><b>${e(line)}</b>${small ? `<span class="pn">${e(small)}</span>` : ''}</span></a>`,
  cmp = (c) =>
    `<details class="tool" id="${c.id}">${row(c.id, c.title, 'Which ferrule crimper to pick')}<article><p class="sum">${e(c.answer.text)}</p><h3>Side by side</h3><table class="cmp"><thead><tr>${c.table.columns.map((x) => `<th scope="col">${e(x)}</th>`).join('')}</tr></thead><tbody>${c.table.rows.map((r) => `<tr><th scope="row">${e(r[0])}</th><td>${e(r[1])}</td><td>${e(r[2])}</td></tr>`).join('')}</tbody></table><span class="note">${e(c.table.note)}${src(c.table.sources)}</span><h3>See the difference</h3><div class="figs">${c.figures.map(one).join('')}</div><div class="two">${c.choose.map((o) => `<section><h3>Reach for the ${e(D.tools.find((t) => t.id === o.tool).part_number)} when</h3><ul>${items(o.when)}</ul></section>`).join('')}</div><span class="note">These picks are our judgment from the specs above, not a KNIPEX recommendation.</span></article></details>`,
  threeD = `<h3>The crimp in 3D</h3><div id="crimp3d"><canvas role="img" aria-label="Animation: a stripped wire slides into a ferrule, the ferrule sits in the matching die, the jaws close, and the finished crimp comes out."></canvas><p class="cap3" aria-live="polite">Loading the animation.</p><div class="ctl"><button type="button" class="play">Play</button>${['Insert', 'Seat', 'Crimp', 'Check'].map((s, i) => `<button type="button" data-s="${i}">${s}</button>`).join('')}</div><span class="note">Drag sideways to turn it. Simplified, not to scale.</span></div>`,
  // Color swatches: every color word in a "visual" column gets a small drawing in that color
  cn = Object.keys(D.colors).sort((a, b) => b.length - a.length),
  cre = new RegExp(cn.join('|'), 'gi'),
  sw = (kind, c) => {
    const [x, y] = D.colors[cn.find((n) => n.toLowerCase() === c.toLowerCase())].split('/'),
      k = 'stroke="#161616" stroke-width="1.2" stroke-linejoin="round"',
      w = kind === 'ferrule' ? 30 : 36;
    return `<svg class="sw" viewBox="0 0 ${w} 16" width="${w}" height="16" aria-hidden="true">${kind === 'ferrule' ? `<path d="M14 5h15v6H14z" fill="#D5D6D6" ${k}/><path d="M1 1h9l5 3v8l-5 3H1z" fill="${x}" ${k}/>` : kind === 'cable' ? `<path d="M24 4.5h11M24 11.5h11" stroke="#565653" stroke-width="2"/><path d="M24 8h11" stroke="#C98B4B" stroke-width="2"/><rect x="1" y="1" width="24" height="14" fill="${x}" ${k}/>` : `<path d="M26 8h9" stroke="#C98B4B" stroke-width="4"/>${c.toLowerCase() === 'bare copper' ? '<path d="M1 8h26" stroke="#C98B4B" stroke-width="4"/>' : `<rect x="1" y="3" width="26" height="10" fill="${x}" ${k}/>${y ? `<path d="M1.6 8h24.8" stroke="${y}" stroke-width="3.6"/>` : ''}`}`}</svg>`;
  },
  vis = (kind, c) =>
    kind === 'dot'
      ? `<svg class="sw" viewBox="0 0 48 ${Math.max(6, c * 4 + 2)}" width="48" height="${Math.max(6, c * 4 + 2)}" aria-hidden="true"><circle cx="${c * 2 + 1}" cy="50%" r="${c * 2}" fill="#C98B4B" stroke="#161616" stroke-width="${c > 1 ? 1 : 0}"/></svg>`
      : `<span class="sws">${(c.match(cre) || []).map((m) => sw(kind, m)).join('')}</span>${e(c)}`,
  tab = (t) =>
    t
      ? `<h3>${e(t.title)}</h3><table><thead><tr>${t.columns.map((c) => `<th scope="col">${e(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => `<td>${t.visual && t.visual[i] ? vis(t.visual[i], c) : e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table><span class="note">${e(t.note)}${src(t.sources)}</span>`
      : '',
  ref = (r) =>
    `<details class="tool" id="${r.id}">${row(r.id, r.title)}<article><p class="sum">${e(r.summary)}</p>${r.figures ? `<h3>See it</h3><div class="figs">${r.figures.map(one).join('')}</div>` : ''}${r.tables.map(tab).join('')}${sec('Good to know', r.points)}</article></details>`,
  refs = (g) => (g.references || []).map((i) => D.references.find((r) => r.id === i)),
  sec = (h, a, t = 'ul') => (a.length ? `<section><h3>${h}</h3><${t}>${items(a)}</${t}></section>` : '');
const T_ = (id) => D.tools.find((t) => t.id === id),
  cmps = (g) => D.comparisons.filter((c) => g.tools.includes(c.tools[0]));
document.getElementById('nav').innerHTML = D.groups
  .map(
    (g) =>
      `<a class="ng" href="#${g.id}">${e(g.title)}</a>` +
      g.tools
        .map(T_)
        .map((t) => link(t.id, t.does, t.part_number))
        .join('') +
      cmps(g)
        .map((c) => link(c.id, 'Which ferrule crimper to pick', c.title.replace('?', '')))
        .join('') +
      refs(g)
        .map((r) => link(r.id, r.title))
        .join(''),
  )
  .join('');
const tool = (
  t,
) => `<details class="tool" id="${t.id}">${row(t.id, t.name, t.does, t.part_number)}<article><p class="sum">${e(t.summary)}</p>
<div class="two">${sec('Use it for', t.use_for)}${sec('Not for', t.not_for)}</div>${t.id === 'knipex-97-72-180' ? threeD : ''}${figs(t)}${tab(t.size_table)}${sec(t.jobs ? 'Every time' : 'How to use it', t.steps, 'ol')}${jobs(t)}${t.videos ? `<h3>Watch it done</h3><ul>${t.videos.map((v) => `<li><a href="${e(v.url)}">${e(v.title)}</a><span class="note">${e(v.note)}</span></li>`).join('')}</ul>` : ''}
<div class="two">${sec('Check your work', t.checks)}${sec('Common mistakes', t.mistakes)}</div>
<h3>Specs</h3><dl>${t.facts.map((f) => `<div><dt>${e(f.label)}</dt><dd>${e(f.value)}${src(f.sources)}${f.note ? `<span class="note">${e(f.note)}</span>` : ''}</dd></div>`).join('')}</dl>${sec('Still unknown', t.unknowns)}</article></details>`;
document.getElementById('main').innerHTML =
  '<div class="fold"><button type="button" id="all"></button></div>' +
  D.groups
    .map((g) => {
      const c = cmps(g),
        n = g.tools.length;
      return `<details class="group" id="${g.id}" open><summary><h2>${e(g.title)}</h2><span class="small">${e(g.description)}. ${n ? `${n} tool${n > 1 ? 's' : ''}` : `${refs(g).length} pages`}${c.length ? `, ${c.length} comparison` : ''}</span></summary>${g.tools.map(T_).map(tool).join('')}${c.map(cmp).join('')}${refs(g).map(ref).join('')}</details>`;
    })
    .join('');
// Folding: one button for every tool, and links open whatever they point to
const tl = [...document.querySelectorAll('.tool')],
  all = document.getElementById('all'),
  lab = () => {
    all.textContent = tl.some((d) => d.open) ? 'Close all' : 'Open all';
  };
all.addEventListener('click', () => {
  const o = !tl.some((d) => d.open);
  tl.forEach((d) => (d.open = o));
  document.querySelectorAll('.job').forEach((d) => (d.open = o));
  if (o) document.querySelectorAll('.group').forEach((d) => (d.open = true));
  lab();
});
tl.forEach((d) => d.addEventListener('toggle', lab));
lab();
const show = (h) => {
  const d = document.getElementById(h.slice(1));
  if (!d || d.tagName !== 'DETAILS') return;
  d.open = true;
  const p = d.parentElement.closest('details');
  if (p) p.open = true;
  d.scrollIntoView();
};
document.getElementById('nav').addEventListener('click', (v) => {
  const a = v.target.closest('a');
  if (a) show(a.hash);
});
addEventListener('hashchange', () => show(location.hash));
if (location.hash) show(location.hash);

document.getElementById('copy').addEventListener('click', async () => {
  const m = document.getElementById('msg');
  try {
    await navigator.clipboard.writeText(
      'Follow rules_for_agents when answering from this data.\n\n' + JSON.stringify(D, null, 1),
    );
    m.textContent = 'Copied.';
  } catch {
    m.textContent = 'Your browser blocked the copy. Download the data file instead.';
  }
});

// The 3D crimp loads three.js only when it is about to be seen.
const root = document.getElementById('crimp3d');
if (root) {
  const io = new IntersectionObserver(
    async (a) => {
      if (!a[0].isIntersecting) return;
      io.disconnect();
      try {
        await new Promise((ok, no) => {
          const s = document.createElement('script');
          s.src = 'vendor/three-r128.min.js';
          s.onload = ok;
          s.onerror = no;
          document.head.append(s);
        });
        startCrimp(root, N);
      } catch (x) {
        console.error(x);
        root.textContent = 'The 3D view can\u2019t run in this browser. The drawings below show the same steps.';
      }
    },
    { rootMargin: '300px' },
  );
  io.observe(root);
}
