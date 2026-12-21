import {matches} from './model.mjs';

const form = document.querySelector('[data-filter]');
if (form) {
  const cards = [...document.querySelectorAll('[data-case]')];
  const status = document.querySelector('[data-status]');
  const {query, kind, region, scope} = form.elements;
  const scopes = {sources: 'document', events: 'event'};

  function display() {
    const filters = {query: query.value, kind: kind.value, region: region.value};
    let count = 0;
    let hits = 0;
    for (const card of cards) {
      card.hidden = !matches(card.dataset, filters);
      if (card.hidden) continue;
      const evidence = card.querySelector('.evidence');
      let found = 0;
      for (const link of evidence.querySelectorAll('a')) {
        const type = link.hash.startsWith('#src-') ? 'sources' : 'events';
        const search = link.textContent + ' ' + link.dataset.evidence;
        link.hidden = scope.value
          ? type !== scope.value || !matches({search}, {query: query.value})
          : !query.value.trim() || !matches({search}, {query: query.value});
        if (!link.hidden) found++;
      }
      evidence.hidden = !found;
      card.hidden = !!scope.value && !found;
      if (!card.hidden) {
        hits += found;
        count++;
      }
    }
    const unit = scopes[scope.value];
    const label = count === 1 ? 'casefile' : 'casefiles';
    status.textContent = !count ? 'No matching records. Change the search or clear the filters.'
      : unit ? `${hits} ${unit}${hits === 1 ? '' : 's'} in ${count} ${label}. Choose a match to see it in context.`
      : `${count} ${label} shown`;
    const filtering = !!(query.value || kind.value || region.value || scope.value);
    form.querySelector('button').hidden = !filtering;
    const featured = document.querySelector('.feature');
    if (featured) featured.hidden = filtering;
  }
  function restore() {
    const params = new URLSearchParams(location.hash.slice(1));
    query.value = params.get('q') || '';
    kind.value = params.get('type') || '';
    region.value = params.get('place') || '';
    scope.value = params.has('within') && Object.hasOwn(scopes,params.get('within')) ? params.get('within') : '';
    display();
  }
  function update() {
    const params = new URLSearchParams();
    for (const [key, value] of [['q',query.value],['type',kind.value],['place',region.value],['within',scope.value]]) {
      if (value) params.set(key, value);
    }
    history.replaceState(null, '', location.pathname + location.search + (params.size ? '#' + params : ''));
    display();
  }
  form.hidden = false;
  form.addEventListener('input', update);
  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
    status.focus({preventScroll:true});
    status.scrollIntoView({block:'start'});
  });
  form.addEventListener('reset', event => {
    event.preventDefault();
    query.value = kind.value = region.value = scope.value = '';
    update();
    query.focus();
  });
  window.addEventListener('hashchange', restore);
  restore();
}
