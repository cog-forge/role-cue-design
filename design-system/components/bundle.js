/* @ds-bundle: {"format":4,"namespace":"RoleCue","components":[{"name":"Button"},{"name":"HeroCard"},{"name":"StatCard"},{"name":"ScoreCard"},{"name":"IconTile"},{"name":"StatusBadge"},{"name":"SegmentedTabs"},{"name":"Field"},{"name":"DataTable"},{"name":"EmptyState"}]} */
(function () {
  function R() { return window.React; }
  function h() { var r = R(); return r.createElement.apply(r, arguments); }
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  /* Lucide outlines (ISC licence), the icon set the app already uses. */
  var ICONS = {
    plus: ['M5 12h14', 'M12 5v14'],
    check: ['M20 6 9 17l-5-5'],
    clock: ['M12 6v6l4 2', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'],
    x: ['M18 6 6 18', 'm6 6 12 12'],
    alert: ['M12 8v4', 'M12 16h.01', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'],
    arrow: ['M5 12h14', 'm12 5 7 7-7 7'],
    up: ['M7 7h10v10', 'M7 17 17 7'],
    down: ['m7 7 10 10', 'M17 7v10H7'],
    minus: ['M5 12h14'],
    mic: ['M12 19v3', 'M19 10v2a7 7 0 0 1-14 0v-2', 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z'],
    briefcase: ['M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16', 'M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z'],
    file: ['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', 'M14 2v4a2 2 0 0 0 2 2h4', 'M16 13H8', 'M16 17H8'],
    users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
    gauge: ['m12 14 4-4', 'M3.34 19a10 10 0 1 1 17.32 0'],
    coins: ['M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2z', 'M18.09 10.37A6 6 0 1 1 10.34 18', 'M7 6h1v4', 'm16.71 13.88.7.71-2.82 2.82'],
    calendar: ['M8 2v4', 'M16 2v4', 'M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5', 'M3 10h5', 'M17.5 17.5 16 16.3V14', 'M16 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12z'],
    target: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z', 'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'],
    user: ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2', 'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
    history: ['M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8', 'M3 3v5h5', 'M12 7v5l4 2'],
    trash: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2', 'M10 11v6', 'M14 11v6']
  };
  function Icon(props) {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
      (ICONS[props.name] || []).map(function (d, i) { return h('path', { key: i, d: d }); }));
  }
  function icon(i) { return typeof i === 'string' ? h(Icon, { name: i }) : i || null; }

  function Button(p) {
    return h('button', { type: p.type || 'button', disabled: p.disabled, onClick: p.onClick, 'aria-label': p['aria-label'],
      className: cx('rc-btn', 'rc-btn--' + (p.variant || 'primary'), p.size && p.size !== 'md' && 'rc-btn--' + p.size, p.block && 'rc-btn--block', p.className) },
      icon(p.icon), p.children, icon(p.iconEnd));
  }
  function IconTile(p) { return h('span', { 'aria-hidden': true, className: cx('rc-tile', p.tone && p.tone !== 'brand' && 'rc-tile--' + p.tone, p.size && p.size !== 'md' && 'rc-tile--' + p.size) }, icon(p.icon)); }

  var STATUS_ICON = { positive: 'check', waiting: 'clock', action: 'calendar', negative: 'x', neutral: 'minus', info: 'clock' };
  function StatusBadge(p) { var k = p.kind || 'info'; return h('span', { className: cx('rc-badge', k !== 'info' && 'rc-badge--' + k, p.className) }, icon(p.icon || STATUS_ICON[k]), p.children); }

  function Delta(p) { var d = p.direction || 'same'; return h('span', { className: 'rc-delta rc-delta--' + d }, h(Icon, { name: d === 'up' ? 'up' : d === 'down' ? 'down' : 'minus' }), p.children); }
  function StatCard(p) {
    return h('section', { className: 'rc-card rc-stat', 'aria-label': p.label },
      h('p', { className: 'rc-stat__label' }, h(IconTile, { icon: p.icon, tone: p.tone }), h('span', null, p.label)),
      h('p', { className: 'rc-stat__value' }, p.value === null || p.value === undefined ? '–' : p.value),
      (p.change || p.comparison) && h('p', { className: 'rc-stat__foot' }, p.change && h(Delta, { direction: p.direction }, p.change), p.comparison && h('span', null, p.comparison)));
  }
  function HeroCard(p) {
    return h('section', { className: 'rc-hero' },
      h('div', { className: 'rc-card__head' }, h(IconTile, { icon: p.icon || 'calendar', tone: 'hero' }), h('h2', { className: 'rc-card__title' }, p.heading)),
      p.chip && h('span', { className: 'rc-badge rc-hero__chip' }, p.chip),
      h('h3', { className: 'rc-hero__title' }, p.title),
      p.description && h('p', null, p.description),
      p.deadline && h('div', { className: 'rc-hero__due' }, h(Icon, { name: 'calendar' }), p.deadline),
      p.action && h(Button, { variant: 'outline', size: 'lg', block: true, onClick: p.action.onClick }, p.action.label));
  }
  function ScoreCard(p) {
    var f = p.format || function (n) { return n.toLocaleString(p.locale || 'vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    return h('section', { className: 'rc-card rc-score' },
      h('div', { className: 'rc-score__tile' },
        h('div', { className: 'rc-score__top' }, h('span', null, p.label || 'Điểm tổng thể'), p.outcome && h(StatusBadge, { kind: p.outcomeKind || 'positive' }, p.outcome)),
        typeof p.score === 'number' ? h('p', { className: 'rc-score__value' }, f(p.score), h('small', null, '/ 100')) : h('p', { className: 'rc-score__value' }, '–'),
        p.note && h('p', { className: 'rc-score__note' }, p.note)),
      h('ul', null, (p.metrics || []).map(function (m) {
        return h('li', { key: m.name },
          h('div', null, h('span', null, m.name), h('span', null, f(m.score), h('small', null, ' / 100'))),
          h('div', { className: 'rc-progress', role: 'progressbar', 'aria-label': m.name, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': m.score }, h('span', { style: { width: Math.max(0, Math.min(100, m.score)) + '%' } })));
      })));
  }
  function SegmentedTabs(p) {
    var st = R().useState(p.defaultValue || (p.tabs[0] && p.tabs[0].value)), v = p.value !== undefined ? p.value : st[0], refs = R().useRef({});
    function pick(x) { st[1](x); if (p.onChange) p.onChange(x); }
    function key(e) {
      var i = p.tabs.findIndex(function (t) { return t.value === v; }), n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n === null) return; e.preventDefault(); var t = p.tabs[(n + p.tabs.length) % p.tabs.length]; pick(t.value); if (refs.current[t.value]) refs.current[t.value].focus();
    }
    return h('div', { className: 'rc-tabs', role: 'tablist', 'aria-label': p.label, onKeyDown: key }, p.tabs.map(function (t) {
      return h('button', { key: t.value, ref: function (el) { refs.current[t.value] = el; }, type: 'button', role: 'tab', 'aria-selected': t.value === v ? 'true' : 'false', tabIndex: t.value === v ? 0 : -1, onClick: function () { pick(t.value); } }, t.label);
    }));
  }
  function Field(p) {
    var d = p.error ? p.id + '-error' : p.hint ? p.id + '-hint' : undefined;
    return h('div', { className: 'rc-field' }, h('label', { htmlFor: p.id }, p.label),
      h('input', { id: p.id, type: p.type || 'text', placeholder: p.placeholder, defaultValue: p.defaultValue, disabled: p.disabled, onChange: p.onChange, 'aria-invalid': p.error ? 'true' : undefined, 'aria-describedby': d }),
      p.error ? h('p', { id: d, className: 'rc-field__error' }, h(Icon, { name: 'alert' }), p.error) : p.hint ? h('p', { id: d, className: 'rc-field__hint' }, p.hint) : null);
  }
  function DataTable(p) {
    return h('div', { className: 'rc-table' }, h('table', { 'aria-label': p.label },
      h('thead', null, h('tr', null, p.columns.map(function (c) { return h('th', { key: c.id, scope: 'col', className: c.numeric ? 'is-num' : undefined }, c.header); }))),
      h('tbody', null, p.rows.map(function (r, i) { return h('tr', { key: r.id || i }, p.columns.map(function (c) { return h('td', { key: c.id, className: c.numeric ? 'is-num' : undefined }, c.cell ? c.cell(r) : r[c.id]); })); }))));
  }
  function EmptyState(p) {
    return h('div', { className: 'rc-empty', role: 'status' }, h(IconTile, { icon: p.icon || 'file', size: 'xl' }), h('h3', null, p.title), p.description && h('p', null, p.description),
      p.action && h(Button, { variant: p.action.variant || 'outline', onClick: p.action.onClick }, p.action.label));
  }
  window.RoleCue = { Button: Button, HeroCard: HeroCard, StatCard: StatCard, ScoreCard: ScoreCard, IconTile: IconTile, StatusBadge: StatusBadge, SegmentedTabs: SegmentedTabs, Field: Field, DataTable: DataTable, EmptyState: EmptyState, Icon: Icon };
})();
