// Draws one guest's invitation. The page says who and which design; the design lives in themes/.
const { name, face, theme } = document.body.dataset;
const { css, html, make } = await import(`./themes/${theme}.js`);

const style = document.createElement('style');
style.textContent = css;
document.head.append(style);
const template = document.createElement('template');
template.innerHTML = html;
const stage = document.getElementById('stage');

class Screen {
  constructor(props) { this.props = props; }
  setState(next) { Object.assign(this.state, next); draw(); }
}

const look = (scope, path) => path.trim().split('.').reduce((o, k) => (o == null ? o : o[k]), scope);
const hole = (text) => text.slice(2, -2);
const fill = (scope, text) => text.replace(/{{(.*?)}}/g, (_, path) => look(scope, path));

// Template to a plain list of what should be on screen
let count = 0;
const number = new WeakMap();
const keyOf = (node, row) => { if (!number.has(node)) number.set(node, ++count); return number.get(node) + row; };
function plan(node, scope, row, out) {
  if (node.nodeType === 3) { if (node.textContent.trim() || out.length) out.push({ key: keyOf(node, row), text: fill(scope, node.textContent) }); return out; }
  if (node.nodeType !== 1) return out;
  const inside = (s, r, list) => { node.childNodes.forEach((c) => plan(c, s, r, list)); return list; };
  if (node.localName === 'sc-if') return look(scope, hole(node.getAttribute('value'))) ? inside(scope, row, out) : out;
  if (node.localName === 'sc-for') {
    look(scope, hole(node.getAttribute('list'))).forEach((item, i) => inside({ ...scope, [node.getAttribute('as')]: item }, `${row}.${i}`, out));
    return out;
  }
  const item = { key: keyOf(node, row), tag: node.localName, attrs: {}, click: null };
  for (const { name: a, value } of node.attributes) {
    if (a === 'onclick') item.click = look(scope, hole(value)); else item.attrs[a] = fill(scope, value);
  }
  if (item.attrs.href?.startsWith('https://calendar.google.com/')) {
    const { href, target, rel, ...rest } = item.attrs;
    item.attrs = { ...rest, ...calendar(href) };
  }
  item.kids = inside(scope, row, []);
  out.push(item);
  return out;
}

// Change only what differs, so an animation that has played does not play again
function patch(parent, items) {
  const wanted = new Set(items.map((item) => item.key));
  [...parent.childNodes].forEach((n) => { if (!wanted.has(n.key)) n.remove(); });
  const old = new Map([...parent.childNodes].map((n) => [n.key, n]));
  items.forEach((item, i) => {
    let node = old.get(item.key);
    if (!node) { node = item.tag ? document.createElement(item.tag) : document.createTextNode(''); node.key = item.key; }
    if (item.tag) {
      for (const [a, v] of Object.entries(item.attrs)) if (node.getAttribute(a) !== v) node.setAttribute(a, v);
      node.onclick = item.click;
      patch(node, item.kids);
    } else if (node.data !== item.text) node.data = item.text;
    if (parent.childNodes[i] !== node) parent.insertBefore(node, parent.childNodes[i] ?? null);
  });
}

// "I'm coming!" opens the phone's own calendar where a web page is allowed to, and Google Calendar's page elsewhere
function calendar(web) {
  const ua = navigator.userAgent;
  const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const safari = /Version\/[\d.]+.*Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA|FBAN|FBAV|Instagram/.test(ua);
  if (apple && safari) return { href: '../assets/fathom.ics' };
  if (/Android/.test(ua) && !/; wv\)/.test(ua)) {
    return { href: `intent://${web.replace('https://', '')}#Intent;scheme=https;package=com.google.android.calendar;S.browser_fallback_url=${encodeURIComponent(web)};end` };
  }
  return { href: web, target: '_blank', rel: 'noopener' };
}

const screen = new (make(Screen))({ guest: name, face: `../assets/faces/${face}.png` });
function draw() {
  const scope = screen.renderVals(), items = [];
  template.content.childNodes.forEach((n) => plan(n, scope, '', items));
  patch(stage, items);
}

// Fit the 390x844 screen inside the phone. Measure the frame, never window.innerWidth:
// phones report that one too large while something is wider than the page.
const frame = document.getElementById('frame');
function fit() {
  const w = frame.clientWidth, h = frame.clientHeight, scale = Math.min(w / 390, h / 844);
  stage.style.transform = `translate(${(w - 390 * scale) / 2}px, ${(h - 844 * scale) / 2}px) scale(${scale})`;
}
new ResizeObserver(fit).observe(frame);
fit();

// Have every picture ready before the first tap
const pictures = [...new Set((css + html).match(/\.\.\/assets\/[\w/-]+\.png/g)), `../assets/faces/${face}.png`];
await Promise.race([
  Promise.all([document.fonts.load('700 40px "Pixelify Sans"'), document.fonts.load('400 17px "Atkinson Hyperlegible"'), document.fonts.load('700 17px "Atkinson Hyperlegible"'),
    ...pictures.map((src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); })]),
  new Promise((done) => setTimeout(done, 4000)),
]);
draw();
stage.classList.add('on');
