// Shared footer ad. All pages load this file with defer so the slot exists first.
(function () {
    const scriptUrl = 'https://pl28786591.profitableratecpmnetwork.com/84716852d515f5cfef76a443625c8161/invoke.js';
    const containerId = 'container-84716852d515f5cfef76a443625c8161';
    const slot = document.querySelector('[data-site-ad]');

    if (!slot || document.getElementById(containerId) || document.querySelector('script[data-site-ad-script]')) {
        return;
    }

    const container = document.createElement('div');
    container.id = containerId;
    container.className = 'site-ad-content';
    slot.appendChild(container);

    // Show the slot before invoking the vendor so it can measure its width.
    slot.hidden = false;

    const script = document.createElement('script');
    script.src = scriptUrl;
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-site-ad-script', '');
    script.addEventListener('error', function () {
        slot.hidden = true;
    });
    slot.appendChild(script);
})();
