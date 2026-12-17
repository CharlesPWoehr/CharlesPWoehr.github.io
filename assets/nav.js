document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('main-nav');
  if (!burger || !nav) return;

  var submenuItem = nav.querySelector('.has-sub');
  var submenuLink = submenuItem ? submenuItem.querySelector(':scope > a') : null;
  var submenu = submenuItem ? submenuItem.querySelector(':scope > .sub') : null;
  var submenuToggle = null;

  function closeSubmenu() {
    if (!submenuItem || !submenuToggle) return;
    submenuItem.classList.remove('sub-open');
    submenuToggle.setAttribute('aria-expanded', 'false');
    submenuToggle.setAttribute('aria-label', 'Show Sample Work pages');
  }

  function closeNav() {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open navigation menu');
    closeSubmenu();
  }

  if (submenuItem && submenuLink && submenu) {
    submenu.id = submenu.id || 'sample-work-submenu';
    submenuLink.textContent = submenuLink.textContent.replace(/\s*▾\s*$/, '');

    submenuToggle = document.createElement('button');
    submenuToggle.type = 'button';
    submenuToggle.className = 'sub-toggle';
    submenuToggle.textContent = '▾';
    submenuToggle.setAttribute('aria-expanded', 'false');
    submenuToggle.setAttribute('aria-controls', submenu.id);
    submenuToggle.setAttribute('aria-label', 'Show Sample Work pages');
    submenuItem.insertBefore(submenuToggle, submenu);

    submenuToggle.addEventListener('click', function () {
      var open = submenuItem.classList.toggle('sub-open');
      submenuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      submenuToggle.setAttribute(
        'aria-label',
        open ? 'Hide Sample Work pages' : 'Show Sample Work pages'
      );
    });

    document.addEventListener('click', function (event) {
      if (!submenuItem.contains(event.target)) closeSubmenu();
    });
  }

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
    if (!open) closeSubmenu();
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeNav();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (submenuItem && submenuItem.classList.contains('sub-open')) {
      closeSubmenu();
      if (submenuToggle) submenuToggle.focus();
    } else if (nav.classList.contains('open')) {
      closeNav();
      burger.focus();
    }
  });
});
