// Energy One – gemeinsame Skripte
document.documentElement.classList.add('js');

// Scroll-Reveal
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  items.forEach(function (el) { io.observe(el); });
})();

var CREATURES = {
  drache: {
    name: 'Bergdrache', caps: 'BERGDRACHE', home: 'Wohnt unter dem Gletscher',
    can: '#1E4D3A', stage: '#245C45', dose: 'Grüne Dose', traits: ['Stark', 'Geduldig'],
    story: 'Er schläft tief unter dem Eis und erwacht, wenn du Kraft brauchst. Wer ihn auf der Dose sieht, weiss: Jetzt geht es los.'
  },
  greif: {
    name: 'Greif', caps: 'GREIF', home: 'Kreist über den Gipfeln',
    can: '#2C5D8F', stage: '#2F5F8C', dose: 'Blaue Dose', traits: ['Wachsam', 'Klar'],
    story: 'Halb Adler, halb Löwe. Er behält von oben den Überblick und sieht jede Wolke kommen, bevor sie da ist.'
  },
  fuchs: {
    name: 'Nebelfuchs', caps: 'NEBELFUCHS', home: 'Huscht durch den Morgennebel',
    can: '#D9562B', stage: '#A8401B', dose: 'Orange Dose', traits: ['Flink', 'Schlau'],
    story: 'Er taucht im Nebel auf und ist im nächsten Moment verschwunden. Schneller als jeder Blick, wach vor allen anderen.'
  }
};

function showIcon(container, key) {
  if (!container) return;
  container.querySelectorAll('[data-icon]').forEach(function (svg) {
    var on = svg.getAttribute('data-icon') === key;
    svg.hidden = !on;
    if (on) { svg.classList.remove('pop'); svg.getBoundingClientRect(); svg.classList.add('pop'); }
  });
}

// Fabelwesen-Seite
(function () {
  var tabs = document.querySelectorAll('[data-creature-tab]');
  if (!tabs.length) return;
  var stage = document.getElementById('stage');
  var can = document.getElementById('stage-can');
  function select(key) {
    var c = CREATURES[key];
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.creatureTab === key ? 'true' : 'false'); });
    stage.style.background = c.stage;
    can.style.background = c.can;
    showIcon(can, key);
    document.getElementById('stage-caps').textContent = c.caps;
    document.getElementById('stage-home').textContent = c.home;
    document.getElementById('stage-name').textContent = c.name;
    document.getElementById('stage-story').textContent = c.story;
    document.getElementById('stage-t1').textContent = c.traits[0];
    document.getElementById('stage-t2').textContent = c.traits[1];
    document.getElementById('stage-dose').textContent = c.dose;
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { select(t.dataset.creatureTab); }); });
  select('drache');
})();

// Grössen-Seite
(function () {
  var sizeBtns = document.querySelectorAll('[data-size]');
  if (!sizeBtns.length) return;
  var dotBtns = document.querySelectorAll('[data-dot]');
  var can = document.getElementById('size-can');
  var state = { size: '33', w: 'drache' };
  var SIZES = {
    '33': { label: '33 cl', w: '132px', h: '290px', blurb: 'Die Handliche für unterwegs. Passt in jede Jackentasche und jeden Rucksack.' },
    '50': { label: '0,5 l', w: '150px', h: '420px', blurb: 'Die Grosse für lange Tage, Lernsessions und Touren in die Berge.' }
  };
  function render() {
    var s = SIZES[state.size], c = CREATURES[state.w];
    sizeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.size === state.size ? 'true' : 'false'); });
    dotBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.dot === state.w ? 'true' : 'false'); });
    can.style.width = s.w; can.style.height = s.h; can.style.background = c.can;
    document.getElementById('size-volume').textContent = s.label;
    document.getElementById('size-can-volume').textContent = s.label;
    document.getElementById('size-blurb').textContent = s.blurb;
    document.getElementById('size-creature').textContent = c.name;
  }
  sizeBtns.forEach(function (b) { b.addEventListener('click', function () { state.size = b.dataset.size; render(); }); });
  dotBtns.forEach(function (b) { b.addEventListener('click', function () { state.w = b.dataset.dot; showIcon(can, state.w); render(); }); });
  showIcon(can, state.w);
  render();
})();
