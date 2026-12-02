/* Hofkasten – Landingpage (Entwurf). Vanilla JS, keine Abhängigkeiten. */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const eur = (n) => n.toLocaleString('de-AT', { maximumFractionDigits: 2 }) + ' €';

  /* ---------- Modell-Slider ---------- */
  const track = $('#slider-track');
  const tabs = $$('.tab');
  const dots = $$('.dot');
  const slides = $$('.slide');

  function showSlide(i) {
    track.style.transform = 'translateX(-' + i * 100 + '%)';
    tabs.forEach((t, n) => { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; });
    dots.forEach((d, n) => d.setAttribute('aria-current', String(n === i)));
    slides.forEach((s, n) => {
      s.setAttribute('aria-hidden', String(n !== i));
      $$('a, button', s).forEach((el) => { el.tabIndex = n === i ? 0 : -1; });
    });
  }
  [...tabs, ...dots].forEach((el) => el.addEventListener('click', () => showSlide(Number(el.dataset.slide))));
  // Pfeiltasten in der Tab-Leiste (WAI-ARIA Tabs-Muster)
  tabs.forEach((t, i) => t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    showSlide(next); tabs[next].focus();
  }));
  // Wischen auf Touch-Geräten
  let startX = null;
  track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    const cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    if (Math.abs(dx) > 50) showSlide(Math.min(tabs.length - 1, Math.max(0, cur + (dx < 0 ? 1 : -1))));
    startX = null;
  });

  /* ---------- Rentabilitätsrechner ---------- */
  const rSales = $('#r-sales'), rProfit = $('#r-profit'), rCost = $('#r-cost');

  function paintFill(input) {
    const p = ((input.value - input.min) / (input.max - input.min)) * 100;
    input.style.setProperty('--fill', 'linear-gradient(to right, #E3A72F 0%, #E3A72F ' + p + '%, rgba(255,255,255,0.28) ' + p + '%, rgba(255,255,255,0.28) 100%)');
  }
  function calc() {
    const sales = Number(rSales.value), profit = Number(rProfit.value), cost = Number(rCost.value);
    $('#o-sales').textContent = sales;
    $('#o-profit').textContent = eur(profit);
    $('#o-cost').textContent = eur(cost);
    $('#out-needed').textContent = Math.ceil(cost / profit / 30);
    const surplus = Math.round(sales * profit * 30 - cost);
    $('#out-result').textContent = surplus >= 0
      ? 'Mit ' + sales + ' Verkäufen pro Tag bleiben rund ' + eur(surplus) + ' im Monat übrig.'
      : 'Mit ' + sales + ' Verkäufen pro Tag fehlen noch rund ' + eur(-surplus) + ' im Monat.';
    [rSales, rProfit, rCost].forEach(paintFill);
  }
  [rSales, rProfit, rCost].forEach((r) => r.addEventListener('input', calc));
  calc();

  /* ---------- FAQ: nur eine Antwort offen (Fallback für Browser ohne details[name]) ---------- */
  $$('.faq details').forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) $$('.faq details').forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- Formular in 3 Schritten ---------- */
  const form = $('#lead-form');
  const steps = $$('fieldset[data-step]', form);
  const errorBox = $('#form-error');
  const btnBack = $('#form-back'), btnNext = $('#form-next');
  let step = 1;

  // Auswahl-Kacheln: product = Mehrfachauswahl, place = Einfachauswahl
  $$('[data-group]', form).forEach((group) => {
    const multi = group.dataset.multi === 'true';
    $$('.tile', group).forEach((tile) => tile.addEventListener('click', () => {
      const on = tile.getAttribute('aria-pressed') === 'true';
      if (!multi) $$('.tile', group).forEach((t) => t.setAttribute('aria-pressed', 'false'));
      tile.setAttribute('aria-pressed', String(multi ? !on : true));
      hideError();
    }));
  });
  const picked = (name) => $$('[data-group="' + name + '"] .tile[aria-pressed="true"]', form).map((t) => t.textContent.trim());

  function showError(msg) { errorBox.textContent = msg; errorBox.hidden = false; }
  function hideError() { errorBox.hidden = true; }

  function render() {
    steps.forEach((s) => { s.hidden = Number(s.dataset.step) !== step; });
    $('#step-now').textContent = step;
    $('#progress-bar').style.width = Math.round((step / 3) * 100) + '%';
    $('.progress', form).setAttribute('aria-valuenow', String(step));
    btnBack.hidden = step === 1;
    btnNext.textContent = step === 3 ? 'Termin anfragen' : 'Weiter';
    hideError();
  }

  btnBack.addEventListener('click', () => { step -= 1; render(); });

  form.addEventListener('submit', (e) => {
    if (step === 1) {
      e.preventDefault();
      if (!picked('product').length) return showError('Bitte wählen Sie mindestens ein Produkt.');
      step = 2; return render();
    }
    if (step === 2) {
      e.preventDefault();
      if (!picked('place').length) return showError('Bitte wählen Sie einen Standort.');
      step = 3; render(); return $('#f-name').focus();
    }
    const filled = ['#f-name', '#f-biz', '#f-contact'].every((id) => $(id).value.trim());
    if (!filled || !/^\d{4}$/.test($('#f-plz').value.trim())) { e.preventDefault(); return showError('Bitte füllen Sie alle Felder aus (Postleitzahl mit 4 Ziffern).'); }
    if (!$('#f-consent').checked) { e.preventDefault(); return showError('Bitte bestätigen Sie den Datenschutzhinweis.'); }
    e.preventDefault();
    $('#h-products').value = picked('product').join(', ');
    $('#h-place').value = picked('place').join(', ');
    // TODO Session 5/6: Daten per POST an einen Formular-Dienst senden (z. B. Formspree, Netlify Forms).
    // Personenbezogene Daten NIE in die URL schreiben (DSGVO). Danach auf die Danke-Seite weiterleiten,
    // damit GA4 den Seitenaufruf /danke.html als Conversion zählt.
    window.location.href = 'danke.html';
  });

  render();
})();
