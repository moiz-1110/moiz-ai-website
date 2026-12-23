/* moiz.js: kleine eigen scripts van moiz-ai.nl.
   Wijzig je dit bestand, verhoog dan ?v= in elke pagina (assets staan een jaar in de cache). */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     ACTIE: 30% korting voor de eerste drie klanten.
     Dit is de enige plek waar de actie aan of uit staat, voor Nederlands en Engels.
     Zijn er drie klanten? Zet dit op false. Elk blok met data-actie blijft dan verborgen.
     --------------------------------------------------------------------- */
  var ACTIE_EERSTE_DRIE_KLANTEN = true;

  document.querySelectorAll('[data-actie]').forEach(function (el) {
    if (ACTIE_EERSTE_DRIE_KLANTEN) el.hidden = false;
    else el.remove();
  });

  /* Schakelaars: "Zet aan wat je nodig hebt". De prijs verandert niet. */
  document.querySelectorAll('[data-switches]').forEach(function (root) {
    var switches = [].slice.call(root.querySelectorAll('.sw'));
    var count = root.querySelector('[data-switch-count]');
    function update() {
      var on = 0;
      switches.forEach(function (sw) {
        var checked = sw.getAttribute('aria-checked') === 'true';
        if (checked) on += 1;
        var desc = document.getElementById(sw.getAttribute('aria-describedby'));
        if (desc) desc.hidden = !checked;
        var state = sw.querySelector('.sw__state');
        if (state) state.textContent = checked ? root.dataset.on : root.dataset.off;
      });
      if (count) count.textContent = (root.dataset.count || '').replace('{n}', on).replace('{t}', switches.length);
    }
    switches.forEach(function (sw) {
      sw.addEventListener('click', function () {
        sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
        update();
      });
    });
    update();
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
