/* Progressive enhancement only. The page is fully usable without this file. */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    /* ---- 1. Section-aware nav highlight ---- */
    var nav = document.querySelector('.nav');
    var links = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute('href').slice(1));
    }).filter(Boolean);

    function setCurrent(id) {
      links.forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    if ('IntersectionObserver' in window && sections.length) {
      var visible = {};
      var navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        var active = sections.filter(function (s) { return visible[s.id]; })[0];
        if (active) setCurrent(active.id);
      }, { rootMargin: '-64px 0px -55% 0px', threshold: 0 });
      sections.forEach(function (s) { navObserver.observe(s); });
    }

    if (nav) {
      nav.addEventListener('click', function (event) {
        var a = event.target && event.target.closest ? event.target.closest('a[href^="#"]') : null;
        if (!a) return;
        var target = document.getElementById(a.getAttribute('href').slice(1));
        if (!target) return;
        setTimeout(function () { target.focus({ preventScroll: true }); }, 0);
      });
    }

    /* ---- 2. Reveal: arm only when motion is allowed ---- */
    if (!reduce && 'IntersectionObserver' in window) {
      var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
      if (items.length) {
        var revealObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.style.setProperty('--rv-op', '1');
            entry.target.style.setProperty('--rv-y', '0px');
            revealObserver.unobserve(entry.target);
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        items.forEach(function (el, index) {
          el.style.setProperty('--rv-d', (index % 3) * 60 + 'ms');
          el.style.setProperty('--rv-op', '0');
          el.style.setProperty('--rv-y', '8px');
          el.classList.add('armed');
          revealObserver.observe(el);
          requestAnimationFrame(function () {
            requestAnimationFrame(function () { el.classList.remove('armed'); });
          });
        });
      }
    }

    /* ---- 3. Reduced motion: native details start expanded ---- */
    if (reduce) {
      Array.prototype.forEach.call(document.querySelectorAll('details'), function (d) { d.open = true; });
    }

    /* ---- 4. Email copy with manual-copy fallback ---- */
    var EMAIL = '507838970@qq.com';
    var slot = document.querySelector('[data-copy-slot]');
    if (slot) {
      var status = document.createElement('span');
      status.className = 'sr-only';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-btn';
      button.hidden = true;
      button.textContent = '复制';
      button.setAttribute('aria-label', '复制邮箱地址 ' + EMAIL);

      slot.appendChild(button);
      slot.appendChild(status);
      button.hidden = false;

      function announce(message) {
        status.textContent = '';
        setTimeout(function () { status.textContent = message; }, 30);
      }

      function fallback() {
        var input = document.createElement('input');
        input.type = 'text';
        input.readOnly = true;
        input.value = EMAIL;
        input.className = 'copy-input';
        input.setAttribute('aria-label', '邮箱地址，可手动复制');
        slot.appendChild(input);
        if (button.parentNode) button.parentNode.removeChild(button);
        input.focus();
        input.select();
        announce('请手动复制邮箱地址');
      }

      button.addEventListener('click', function () {
        if (!navigator.clipboard || !navigator.clipboard.writeText) { fallback(); return; }
        navigator.clipboard.writeText(EMAIL).then(function () {
          button.textContent = '已复制';
          announce('邮箱地址已复制');
          setTimeout(function () { button.textContent = '复制'; }, 2000);
        }).catch(fallback);
      });
    }

    /* ---- 5. Back to top ---- */
    var toTop = document.createElement('button');
    toTop.type = 'button';
    toTop.className = 'to-top';
    toTop.id = 'to-top';
    toTop.hidden = true;
    toTop.textContent = '\u2191';
    toTop.setAttribute('aria-label', '回到顶部');
    document.body.appendChild(toTop);

    function syncTop() { toTop.hidden = window.scrollY <= window.innerHeight; }
    window.addEventListener('scroll', syncTop, { passive: true });
    syncTop();

    toTop.addEventListener('click', function () {
      var heading = document.querySelector('h1');
      var finished = false;
      function done() {
        if (finished || !heading) return;
        finished = true;
        heading.focus({ preventScroll: true });
      }
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      if ('onscrollend' in window) {
        window.addEventListener('scrollend', done, { once: true });
        setTimeout(done, 900);
      } else {
        setTimeout(done, reduce ? 0 : 500);
      }
    });
  });
})();
