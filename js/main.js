/* ═══════════════════════════════════════════════════════
   DELTA DIGITAL  ·  V3  JS
   ═══════════════════════════════════════════════════════ */

(() => {
    'use strict';

    /* ─── Custom cursor ─── */
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (dot && ring) {
        let mx = -200, my = -200;
        let rx = -200, ry = -200;

        window.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            dot.style.left = mx + 'px';
            dot.style.top = my + 'px';
        });

        // Ring lags behind
        const animRing = () => {
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            requestAnimationFrame(animRing);
        };
        animRing();

        // Hover effect
        document.querySelectorAll('a, button, [data-hover]').forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    /* ─── Nav scroll ─── */
    const nav = document.querySelector('.nav');
    if (nav) {
        const tick = () => nav.classList.toggle('scrolled', window.scrollY > 60);
        window.addEventListener('scroll', tick, { passive: true });
        tick();
    }

    /* ─── Mobile nav ─── */
    const burger = document.querySelector('.nav-burger');
    const mobileN = document.querySelector('.mobile-nav');
    if (burger && mobileN) {
        burger.addEventListener('click', () => {
            const open = burger.classList.toggle('open');
            mobileN.classList.toggle('open', open);
            document.body.style.overflow = open ? 'hidden' : '';
        });
        mobileN.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                burger.classList.remove('open');
                mobileN.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    /* ─── Scroll reveal ─── */
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    if (revealEls.length) {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('on');
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.03, rootMargin: '0px 0px 60px 0px' });
        revealEls.forEach(el => obs.observe(el));

        // Immediately reveal anything already in viewport on load
        setTimeout(() => {
            revealEls.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight + 80) {
                    el.classList.add('on');
                    obs.unobserve(el);
                }
            });
        }, 100);
    }

    /* ─── Counter animation (NO double suffix) ─── */
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length) {
        const cObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                const el = e.target;
                const end = parseInt(el.dataset.count, 10);
                const suffix = el.dataset.suffix || '';
                const prefix = el.dataset.prefix || '';
                const dur = 1800;
                const t0 = performance.now();
                const run = now => {
                    const p = Math.min((now - t0) / dur, 1);
                    const ep = 1 - Math.pow(1 - p, 3);
                    el.textContent = prefix + Math.floor(ep * end) + suffix;
                    if (p < 1) requestAnimationFrame(run);
                    else el.textContent = prefix + end + suffix;
                };
                requestAnimationFrame(run);
                cObs.unobserve(el);
            });
        }, { threshold: 0.5 });
        counters.forEach(c => cObs.observe(c));
    }

    /* ─── FAQ accordion ─── */
    document.querySelectorAll('.faq-q').forEach(q => {
        q.addEventListener('click', () => {
            const item = q.closest('.faq-item');
            const wasOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
            if (!wasOpen) item.classList.add('open');
        });
    });

    /* ─── Active nav ─── */
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a, .mobile-nav a:not(.mob-cta)').forEach(a => {
        if ((a.getAttribute('href') || '') === page) a.classList.add('active');
    });

    /* ─── Contact form → WhatsApp ─── */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', ev => {
            ev.preventDefault();
            const fd = new FormData(form);
            const get = k => fd.get(k) || '';
            const msg = encodeURIComponent(
                `Hi Delta Digital! 👋\n\n` +
                `Name: ${get('name')}\n` +
                `Phone: ${get('phone')}\n` +
                (get('email') ? `Email: ${get('email')}\n` : '') +
                (get('business') ? `Business: ${get('business')}\n` : '') +
                `Service: ${get('service')}\n\n` +
                `Message:\n${get('message')}`
            );
            window.open(`https://wa.me/26778456298?text=${msg}`, '_blank');
            const btn = form.querySelector('button[type="submit"]');
            const orig = btn.innerHTML;
            btn.innerHTML = '✓ Opening WhatsApp...';
            btn.style.background = 'var(--c-wa)';
            btn.style.color = '#fff';
            setTimeout(() => {
                btn.innerHTML = orig;
                btn.style.background = '';
                btn.style.color = '';
                form.reset();
            }, 3000);
        });
    }

    /* ─── Marquee clone ─── */
    document.querySelectorAll('.strip-track').forEach(t => {
        if (!t.dataset.cloned) {
            t.innerHTML += t.innerHTML;
            t.dataset.cloned = '1';
        }
    });

    /* ─── Smooth anchor scroll ─── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (id === '#') return;
            const el = document.querySelector(id);
            if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

})();
