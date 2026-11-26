// This breakpoint must match styles/home-ads.css. Hidden sidebars never load ads.
(function () {
    const sidebar = document.querySelector('[data-home-sidebar]');
    const slot = document.querySelector('[data-home-banner]');

    if (!sidebar || !slot || sidebar.hasAttribute('data-home-ad-initialized')) {
        return;
    }
    sidebar.setAttribute('data-home-ad-initialized', '');

    const wideScreen = window.matchMedia('screen and (min-width: 1440px)');
    let frame = null;

    function updateSidebar() {
        if (!wideScreen.matches) {
            sidebar.hidden = true;
            if (frame) {
                frame.remove();
                frame = null;
            }
            return;
        }

        if (frame) return;

        // Keep the vendor's atOptions and parser-time script inside its own document.
        frame = document.createElement('iframe');
        frame.className = 'home-banner-frame';
        frame.setAttribute('aria-label', '侧栏广告');
        frame.width = '160';
        frame.height = '600';
        frame.src = '/ads/home-banner.html';
        frame.addEventListener('error', function () {
            sidebar.hidden = true;
        });
        sidebar.hidden = false;
        slot.appendChild(frame);
    }

    wideScreen.addEventListener('change', updateSidebar);
    updateSidebar();
})();
