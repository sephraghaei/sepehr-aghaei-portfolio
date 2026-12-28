(function () {
  'use strict';

  /* the page fades in on the first visit of a session, then stays still */
  try {
    if (sessionStorage.getItem('seen')) {
      document.documentElement.classList.add('seen');
    } else {
      window.setTimeout(function () {
        document.documentElement.classList.add('seen');
        try { sessionStorage.setItem('seen', '1'); } catch (e) {}
      }, 1500);
    }
  } catch (e) {}

  /* the date in the header */
  var todayEl = document.getElementById('today');

  if (todayEl) {
    try {
      todayEl.textContent = new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'long'
      }).format(new Date());
    } catch (e) {
      var months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
      var d = new Date();
      todayEl.textContent = d.getDate() + ' ' + months[d.getMonth()];
    }
    todayEl.setAttribute('data-on', '');
  }
})();
