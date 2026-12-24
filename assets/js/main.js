/* AlignCore Solutions — small enhancements, no dependencies */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  // Mobile navigation
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) { setNav(false); toggle.focus(); }
    });
  }

  // Header shadow once the page scrolls
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section in view
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]:not(.btn)'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  // Gentle reveal on scroll (skipped when the visitor prefers reduced motion)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var items = document.querySelectorAll('.reveal');
  if (!reduce.matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }
  reduce.addEventListener && reduce.addEventListener('change', function (e) {
    if (e.matches) items.forEach(function (el) { el.classList.add('is-visible'); });
  });


  // ---------- Shared helpers ----------
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // ---------- Blog post cards (from assets/js/posts.js) ----------
  var posts = window.ALIGNCORE_POSTS || [];
  document.querySelectorAll('.post-list').forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-posts'), 10) || posts.length;
    var base = list.getAttribute('data-base') || '';
    var exclude = list.getAttribute('data-exclude');
    list.innerHTML = posts.filter(function (p) { return p.slug !== exclude; }).slice(0, limit).map(function (p) {
      var meta = [p.date ? fmtDate(p.date) : '', p.minutes ? p.minutes + ' min read' : ''].filter(Boolean).join(' · ');
      return '<article class="card post-card">' +
        '<p class="post-card__cat">' + esc(p.category) + '</p>' +
        '<h3><a href="' + esc(base + p.slug) + '.html">' + esc(p.title) + '</a></h3>' +
        '<p>' + esc(p.excerpt) + '</p>' +
        '<p class="post-card__meta">' + esc(meta) + '<span aria-hidden="true">Read →</span></p>' +
        '</article>';
    }).join('');
  });

  // ---------- Testimonials carousel (from assets/js/testimonials.js) ----------
  var track = document.getElementById('testimonial-track');
  var dotsWrap = document.getElementById('testimonial-dots');
  var quotes = window.ALIGNCORE_TESTIMONIALS || [];
  if (track && quotes.length) {
    track.innerHTML = quotes.map(function (t, i) {
      var who = [t.name, [t.role, t.company].filter(Boolean).join(', ')].filter(Boolean);
      return '<figure class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + quotes.length + '">' +
        '<svg class="slide__mark" viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M20 10C11 13 6 20 6 29v9h14V24h-7c0-6 3-9 9-11zm22 0c-9 3-14 10-14 19v9h14V24h-7c0-6 3-9 9-11z"/></svg>' +
        '<blockquote><p>' + esc(t.quote) + '</p></blockquote>' +
        (who.length ? '<figcaption><strong>' + esc(who[0]) + '</strong>' + (who[1] ? '<span>' + esc(who[1]) + '</span>' : '') + '</figcaption>' : '') +
        '</figure>';
    }).join('');
    var slides = track.querySelectorAll('.slide');
    dotsWrap.innerHTML = quotes.map(function (_, i) {
      return '<button type="button" class="carousel__dot" aria-label="Testimonial ' + (i + 1) + '"></button>';
    }).join('');
    var dots = dotsWrap.querySelectorAll('.carousel__dot');
    var current = 0;
    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    function mark(i) {
      current = i;
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      document.querySelectorAll('.carousel__btn').forEach(function (b) {
        var dir = +b.getAttribute('data-dir');
        b.disabled = (dir < 0 && i === 0) || (dir > 0 && i === slides.length - 1);
      });
    }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { goTo(i); }); });
    document.querySelectorAll('.carousel__btn').forEach(function (b) {
      b.addEventListener('click', function () { goTo(current + (+b.getAttribute('data-dir'))); });
    });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
    });
    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        mark(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
      });
    }, { passive: true });
    mark(0);
    if (slides.length < 2) document.querySelector('.testimonials').classList.add('is-single');
  }

  // Current year in footer
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
