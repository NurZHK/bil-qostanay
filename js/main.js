(function () {
  'use strict';

  window.addEventListener('load', function () {
    var p = document.getElementById('preloader');
    if (p) {
      setTimeout(function () {
        p.classList.add('hidden');
        setTimeout(function () { p.remove(); }, 500);
      }, 600);
    }
  });

  var header = document.getElementById('header');
  var progress = document.getElementById('scroll-progress');
  window.addEventListener('scroll', function () {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 40);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }, { passive: true });

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      burger.classList.toggle('active');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('.nav-link').forEach(function (a) {
      a.addEventListener('click', function () {
        burger.classList.remove('active');
        nav.classList.remove('open');
      });
    });
  }

  function applyLang(lang) {
    if (window.BIL_I18N && window.BIL_I18N.setLanguage) {
      window.BIL_I18N.setLanguage(lang);
    }
  }
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });
  try {
    var saved = localStorage.getItem('bil-lang');
    if (saved) applyLang(saved);
  } catch (e) {}

  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var start = 0;
    var dur = 1400;
    var t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(start + (target - start) * ease);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  var counted = false;
  function checkCounters() {
    if (counted) return;
    var stats = document.querySelector('.hero-stats');
    if (!stats) return;
    var rect = stats.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      counted = true;
      stats.querySelectorAll('[data-count]').forEach(animateCount);
    }
  }
  window.addEventListener('scroll', checkCounters, { passive: true });
  checkCounters();

  var layer = document.getElementById('particles');
  if (layer) {
    for (var i = 0; i < 18; i++) {
      var d = document.createElement('div');
      d.className = 'particle';
      d.style.left = Math.random() * 100 + '%';
      d.style.animationDuration = 12 + Math.random() * 18 + 's';
      d.style.animationDelay = Math.random() * 10 + 's';
      d.style.width = d.style.height = 2 + Math.random() * 2 + 'px';
      layer.appendChild(d);
    }
  }

  var logoImgs = document.querySelectorAll('.logo-img');
  var logoInput = document.getElementById('logo-upload');
  var logoBtn = document.getElementById('logo-upload-btn');

  function setLogoSrc(src) {
    logoImgs.forEach(function (img) { img.src = src; });
  }

  try {
    var customLogo = localStorage.getItem('bil-custom-logo');
    if (customLogo) setLogoSrc(customLogo);
  } catch (e) {}

  if (logoBtn && logoInput) {
    logoBtn.addEventListener('click', function () { logoInput.click(); });
    logoInput.addEventListener('change', function () {
      var file = logoInput.files && logoInput.files[0];
      if (!file || !file.type.match(/^image\//)) return;
      var reader = new FileReader();
      reader.onload = function (e) {
        var data = e.target.result;
        setLogoSrc(data);
        try { localStorage.setItem('bil-custom-logo', data); } catch (err) {}
        var toast = document.getElementById('toast');
        if (toast) {
          toast.textContent = 'Logo updated';
          toast.classList.add('show');
          setTimeout(function () { toast.classList.remove('show'); }, 2200);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  var logoReset = document.getElementById('logo-reset');
  if (logoReset) {
    logoReset.addEventListener('click', function () {
      try { localStorage.removeItem('bil-custom-logo'); } catch (e) {}
      setLogoSrc('images/logo.svg');
      var toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = 'Logo reset';
        toast.classList.add('show');
        setTimeout(function () { toast.classList.remove('show'); }, 2000);
      }
    });
  }

  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbClose = document.getElementById('lightbox-close');
  document.querySelectorAll('.gallery-item img, .hero-photo-strip img').forEach(function (img) {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function () {
      if (!lb || !lbImg) return;
      lbImg.src = img.src.replace('w=400', 'w=1400').replace('w=500', 'w=1400').replace('w=800', 'w=1400').replace('w=900', 'w=1400');
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeLb() {
    if (!lb) return;
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', function (e) {
    if (e.target === lb) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLb();
  });

  var reveals = document.querySelectorAll('.about-card, .program-card, .timeline-item, .step, .ach-stat, .gallery-item, .teacher-card, .life-card');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  document.querySelectorAll('.btn-primary').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var r = btn.getBoundingClientRect();
      var x = e.clientX - r.left - r.width / 2;
      var y = e.clientY - r.top - r.height / 2;
      btn.style.transform = 'translate(' + (x * 0.08) + 'px,' + (y * 0.08) + 'px)';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.transform = '';
    });
  });
})();
