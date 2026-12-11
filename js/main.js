(function () {
  document.documentElement.classList.add('js');

  var year = document.querySelector('[data-year]');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  var waitlist = document.querySelector('.waitlist');
  if (waitlist) {
    waitlist.addEventListener('submit', function (event) {
      event.preventDefault();
      var note = document.getElementById('form-note');
      if (note) {
        note.textContent = 'Registration is not open yet. Check back once the date and venue are confirmed.';
      }
    });
  }
})();
