const chips = document.querySelector('.chips');
chips.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.grid li').forEach(li => {
    li.hidden = button.dataset.f !== 'All' && li.dataset.kind !== button.dataset.f;
  });
});
