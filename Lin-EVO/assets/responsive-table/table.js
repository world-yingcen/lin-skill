document.querySelectorAll('.rwd-table').forEach(function (group) {
  const scroller = group.querySelector(':scope > .comparison-scroll');
  const table = scroller && scroller.querySelector('table');
  const hint = group.querySelector(':scope > .table-swipe-hint');
  if (!table || !hint || group.dataset.tableHintReady) return;
  group.dataset.tableHintReady = 'true';
  let dismissed = false;

  function measure() {
    const overflows = scroller.clientWidth > 0 && scroller.scrollWidth > scroller.clientWidth + 1;
    const isTall = overflows && table.getBoundingClientRect().height > window.innerHeight * 0.9;
    hint.classList.toggle('is-tall', isTall);
    scroller.tabIndex = overflows ? 0 : -1;
    hint.hidden = dismissed || !overflows;
  }
  function dismiss() {
    if (hint.hidden) return;
    dismissed = true;
    hint.hidden = true;
  }

  group.addEventListener('mouseenter', dismiss);
  group.addEventListener('touchstart', dismiss, { passive: true });
  scroller.addEventListener('scroll', dismiss, { passive: true });
  scroller.addEventListener('focus', dismiss);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    observer.observe(table);
  }
  window.addEventListener('resize', measure);
  group.addEventListener('load', measure, true);
  if (document.fonts) document.fonts.ready.then(measure);
  measure();
});
