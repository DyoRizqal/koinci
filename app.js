'use strict';

const menuButton = document.querySelector('.nav-toggle');
const menu = document.querySelector('#nav-links');
if (menuButton && menu) {
    const closeMenu = () => {
        menu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Buka menu');
    };
    menuButton.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.classList.contains('open')) {
            closeMenu();
            menuButton.focus();
        }
    });
}

// Direct APK download from a public GitHub release, including Public Beta.
async function loadRelease() {
    const buttons = [...document.querySelectorAll('[data-apk-link]')];
    const status = document.querySelector('#release-status');
    const hint = document.querySelector('#download-hint');
    if (!buttons.length || !status) return;
    const official = 'https://github.com/DyoRizqal/koinci/releases/';
    const validUrl = (value, prefix) => {
        try {
            const url = new URL(value);
            return url.origin === 'https://github.com' && url.href.startsWith(prefix);
        } catch { return false; }
    };
    const setStatus = (message, help) => {
        status.textContent = message;
        if (hint && help) hint.textContent = help;
    };
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
        const response = await fetch('https://api.github.com/repos/DyoRizqal/koinci/releases?per_page=100', {
            headers: { Accept: 'application/vnd.github+json' },
            credentials: 'omit',
            signal: controller.signal
        });
        if (!response.ok) throw new Error('Release unavailable');
        const releases = await response.json();
        if (!Array.isArray(releases)) throw new Error('Invalid release data');
        const candidates = releases.filter(release => !release.draft && release.published_at && Array.isArray(release.assets))
            .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
        let selected = null;
        for (const release of candidates) {
            const apks = release.assets.filter(asset => typeof asset.name === 'string' && /\.apk$/i.test(asset.name)
                && validUrl(asset.browser_download_url, official + 'download/') && asset.state === 'uploaded' && asset.size > 0);
            if (!apks.length) continue;
            const universal = apks.find(asset => /(?:^|[-_.])universal(?:[-_.]|$)/i.test(asset.name));
            const apk = universal || (apks.length === 1 ? apks[0] : null);
            if (validUrl(release.html_url, official + 'tag/')) {
                document.querySelectorAll('[data-release-link]').forEach(link => { link.href = release.html_url; });
            }
            if (!apk) {
                setStatus('Rilis tersedia · beberapa varian APK', 'Pilih APK yang sesuai perangkat melalui View on GitHub.');
                return;
            }
            selected = { release, apk };
            break;
        }
        if (!selected) {
            setStatus('APK resmi belum tersedia untuk diunduh.', 'Tombol unduhan aktif otomatis setelah APK dipublikasikan.');
            return;
        }
        const { release, apk } = selected;
        buttons.forEach(button => {
            button.href = apk.browser_download_url;
            button.removeAttribute('aria-disabled');
        });
        const size = Number.isFinite(apk.size) ? ` · ${(apk.size / 1048576).toFixed(2).replace('.', ',')} MB` : '';
        setStatus(`${release.tag_name} · ${release.prerelease ? 'Public Beta' : 'Rilis publik'}${size} · Android APK`);
    } catch (error) {
        setStatus('Status unduhan belum dapat diperiksa.', 'Coba muat ulang halaman atau gunakan View on GitHub untuk memeriksa rilis resmi.');
    } finally {
        clearTimeout(timeout);
    }
}
loadRelease();

const mascot = document.querySelector('.mascot-button');
const message = document.querySelector('#mascot-message');
const greetings = ['Halo! Yuk, mulai kebiasaan baik.', 'Satu transaksi kecil, satu langkah maju!', 'Jangan lupa sisihkan untuk tabungan.', 'Terima kasih sudah menyapa KOINCI!'];
let greetingIndex = 0;
if (mascot && message) {
    mascot.addEventListener('click', () => {
        greetingIndex = (greetingIndex + 1) % greetings.length;
        message.textContent = greetings[greetingIndex];
        mascot.classList.remove('hop');
        void mascot.offsetWidth;
        mascot.classList.add('hop');
    });
    mascot.addEventListener('animationend', event => {
        if (event.animationName === 'hop') mascot.classList.remove('hop');
    });
}
for (const button of document.querySelectorAll('[data-copy]')) {
    button.addEventListener('click', async () => {
        const target = document.getElementById(button.dataset.copy);
        if (!target) return;
        try {
            await navigator.clipboard.writeText(target.textContent.trim());
            button.textContent = 'Tersalin';
        } catch {
            button.textContent = 'Salin teks secara manual';
        }
    });
}

// Native swipe gallery; center the selected image when space permits.
const gallery = document.querySelector('.gallery-panel');
if (gallery) {
    const track = gallery.querySelector('.gallery-track');
    const slides = [...gallery.querySelectorAll('.gallery-slide')];
    const dots = [...gallery.querySelectorAll('[data-dot]')];
    const count = gallery.querySelector('.gallery-count');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = 0, requested = null, timer, frame = 0;
    function sync(index) {
        active = index;
        dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === index)));
        count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }
    function go(index) {
        index = (index + slides.length) % slides.length;
        requested = index;
        sync(index);
        track.scrollTo({left: slides[index].offsetLeft - slides[0].offsetLeft, behavior: reduced.matches ? 'instant' : 'smooth'});
        clearTimeout(timer);
        timer = setTimeout(() => { requested = null; }, 700);
    }
    dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
    gallery.querySelector('[data-prev]').addEventListener('click', () => go(active - 1));
    gallery.querySelector('[data-next]').addEventListener('click', () => go(active + 1));
    track.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault(); go(active + (event.key === 'ArrowRight' ? 1 : -1));
        }
    });
    const manual = () => { requested = null; clearTimeout(timer); };
    track.addEventListener('pointerdown', manual);
    track.addEventListener('wheel', manual, {passive:true});
    track.addEventListener('scroll', () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            if (requested !== null) return;
            const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 3;
            const nearest = slides.reduce((best, el, i) => Math.abs(el.offsetLeft - slides[0].offsetLeft - track.scrollLeft) < Math.abs(slides[best].offsetLeft - slides[0].offsetLeft - track.scrollLeft) ? i : best, 0);
            sync(atEnd ? slides.length - 1 : nearest);
        });
    }, {passive:true});
    sync(0);
}
// Native details stays usable without JavaScript; single-open behavior also works on older browsers.
const faqItems = [...document.querySelectorAll('#faq-list details')];
faqItems.forEach(item => item.addEventListener('toggle', () => {
    if (item.open) faqItems.forEach(other => { if (other !== item) other.open = false; });
}));
const printButton = document.querySelector('.print-button');
if (printButton) printButton.addEventListener('click', () => window.print());
const legalLinks = [...document.querySelectorAll('.legal-toc a')];
if (legalLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) legalLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
        });
    }, {rootMargin:'-100px 0px -55% 0px'});
    document.querySelectorAll('.legal-section').forEach(section => observer.observe(section));
}
