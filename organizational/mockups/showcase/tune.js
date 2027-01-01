// Colour picker for these static pages. It shifts hue in OKLCH and leaves the
// lightness alone by default, so text keeps roughly its contrast in any hue.
(() => {
  const NAMES = (
    '--ink --bg --accent --accent-2 --on-accent --soft --soft-2 --edge --field --focus --sun --track --under --plum ' +
    '--evening --night --floor --wall --c-accent --surface --surface-2 --text --muted --line'
  ).split(' ');
  const PRESETS = [['As designed', 0], ['Hue +60°', 60], ['Hue +120°', 120], ['Hue +180°', 180], ['Hue +240°', 240], ['Hue +300°', 300]];
  const START = { hue: 0, sat: 100, lit: 0, accent: '' };
  const KEY = 'mockup-tune-' + (location.pathname.split('/').pop().split('-')[0] || 'index');

  // Nested parts redefine some variables (a painted wall, a dark band), so
  // every element whose value differs from its parent's gets its own shift.
  const targets = [];
  for (const el of [document.documentElement, ...document.body.querySelectorAll('*')]) {
    const own = getComputedStyle(el);
    const parent = el.parentElement && getComputedStyle(el.parentElement);
    for (const name of NAMES) {
      const value = own.getPropertyValue(name).trim();
      if (!value || !CSS.supports('color', value)) continue;
      if (!parent || parent.getPropertyValue(name).trim() !== value) targets.push([el, name, value, el.style.getPropertyValue(name)]);
    }
  }

  // The painter's roller layer has a fixed colour and would hide the change.
  for (const el of document.querySelectorAll('.pa-paint')) el.style.background = 'var(--wall)';

  let state = { ...START };
  try { state = { ...START, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage can be blocked */ }

  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host { font: 500 14px/1.4 system-ui, sans-serif; color: #1c2430 }
    button, input { font: inherit; color: inherit }
    button { min-height: 40px; padding: 0 14px; border: 1px solid #8490a0; border-radius: 8px; background: #fff; cursor: pointer }
    button:hover { background: #eaf0f7 } button[aria-pressed=true] { background: #1c2430; color: #fff }
    :focus-visible { outline: 3px solid #2c62b8; outline-offset: 2px }
    #open { display: block; margin-left: auto }
    #panel { width: min(300px, calc(100vw - 32px)); box-sizing: border-box; margin-bottom: 8px; padding: 16px; border: 1px solid #8490a0; border-radius: 12px; background: #fff;
      transition: opacity 180ms ease-out, transform 180ms ease-out, visibility 180ms; transform-origin: bottom right }
    #panel[inert] { opacity: 0; transform: scale(.97); visibility: hidden }
    .presets { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 16px }
    label { display: grid; grid-template-columns: 1fr auto; margin-bottom: 12px } label input { grid-column: 1 / -1; width: 100%; accent-color: #1c2430 }
    input[type=color] { height: 40px; padding: 2px } #reset { width: 100% }
    @media (prefers-reduced-motion: reduce) { #panel { transition: none } }
  </style>
  <div id="panel" role="group" aria-label="Colours" inert>
    <div class="presets">${PRESETS.map(([n, h]) => `<button data-hue="${h}">${n}</button>`).join('')}</div>
    <label>Hue <output></output><input type="range" data-k="hue" min="0" max="359"></label>
    <label>Strength <output></output><input type="range" data-k="sat" min="0" max="160"></label>
    <label>Lightness <output></output><input type="range" data-k="lit" min="-6" max="6"></label>
    <label>Accent <output></output><input type="color" data-k="accent"></label>
    <button id="reset">Reset</button>
  </div>
  <button id="open" aria-expanded="false" aria-controls="panel">Colours</button>`;
  const panel = root.getElementById('panel');
  const open = root.getElementById('open');

  const apply = () => {
    const touched = state.hue || state.sat !== 100 || state.lit;
    for (const [el, name, value, inline] of targets) {
      const isAccent = state.accent && (name === '--accent' || name === '--c-accent');
      const next = isAccent ? state.accent
        : touched ? `oklch(from ${value} calc(l + ${state.lit / 100}) calc(c * ${state.sat / 100}) calc(h + ${state.hue}))` : inline;
      if (next) el.style.setProperty(name, next); else el.style.removeProperty(name);
    }
    for (const input of root.querySelectorAll('[data-k]')) {
      const k = input.dataset.k;
      input.value = state[k] || (k === 'accent' ? '#3d6245' : 0);
      input.parentElement.querySelector('output').textContent = k === 'accent' ? state.accent || 'as designed' : state[k] + { hue: '°', sat: '%', lit: '' }[k];
    }
    for (const b of root.querySelectorAll('[data-hue]')) b.setAttribute('aria-pressed', String(+b.dataset.hue === state.hue));
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage can be blocked */ }
  };
  const toggle = (show) => { panel.inert = !show; open.setAttribute('aria-expanded', String(show)); if (!show) open.focus(); };

  open.addEventListener('click', () => toggle(panel.inert));
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.inert) toggle(false); });
  panel.addEventListener('input', (e) => { const k = e.target.dataset.k; state[k] = k === 'accent' ? e.target.value : +e.target.value; apply(); });
  panel.addEventListener('click', (e) => {
    if (e.target.id === 'reset') state = { ...START };
    else if (e.target.dataset.hue) state.hue = +e.target.dataset.hue;
    else return;
    apply();
  });
  document.body.append(host);
  apply();
})();
