// Reading theme: Daylight, Dusk or Mist. Remembered on this device when storage is available.
(function () {
  var KEY = 'willow-theme';
  var root = document.documentElement;
  var select = document.getElementById('theme-select');
  var bands = document.querySelectorAll('[data-band]');
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    // Daylight keeps the Dusk arrival bands. Dusk and Mist apply to the whole page.
    bands.forEach(function (band) {
      band.setAttribute('data-theme', theme === 'daylight' ? 'dusk' : theme);
    });
  }
  var current = root.getAttribute('data-theme') || 'daylight';
  if (select) {
    select.value = current;
    select.addEventListener('change', function () {
      apply(select.value);
      try { localStorage.setItem(KEY, select.value); } catch (e) {}
    });
  }
  apply(current);
})();
