// Immihub — nav, reveal on scroll, form handling
document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.nav ul');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', menu.classList.contains('open'));
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // Application form -> opens a prefilled email (no backend needed, works anywhere)
  var form = document.getElementById('apply-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var g = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var lines = [
        'Full name: ' + g('name'),
        'Phone / WhatsApp: ' + g('phone'),
        'Email: ' + g('email'),
        'Passport number: ' + g('passport'),
        'Target country: ' + g('country'),
        'Visa type: ' + g('visa'),
        'Highest education: ' + g('education'),
        'Work experience: ' + g('experience'),
        'Notes: ' + g('notes')
      ];
      var subject = 'New assessment request - ' + (g('country') || 'Immigration') + ' - ' + g('name');
      var body = lines.join('\n') + '\n\nSent from immihub-immigration.site';
      var url = 'mailto:visamotion365@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      window.location.href = url;
      var ok = document.getElementById('form-ok');
      if (ok) { ok.hidden = false; ok.textContent = 'Your email app is opening with the details filled in. If nothing opens, message us on WhatsApp and we will take it from there.'; }
    });
  }

  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }
});
