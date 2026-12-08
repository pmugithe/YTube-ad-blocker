(() => {
    const attribute = 'data-local-yt-ad-filter';
    const playerSelector = '#movie_player.ad-showing, #movie_player.ad-interrupting';
    const skipSelector = 'button.ytp-skip-ad-button, button.ytp-ad-skip-button, button.ytp-ad-skip-button-modern';
    let clickedButton;
    let tick;

    function skipVisibleAd() {
        const button = document.querySelector(playerSelector)?.querySelector(skipSelector);
        if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true' ||
            !button.checkVisibility({ visibilityProperty: true, opacityProperty: true })) {
            clickedButton = undefined;
            return;
        }
        if (button === clickedButton) return;
        clickedButton = button;
        button.click();
    }

    function apply(enabled) {
        document.documentElement.toggleAttribute(attribute, enabled);
        if (enabled && tick === undefined) {
            skipVisibleAd();
            tick = setInterval(skipVisibleAd, 400);
        } else if (!enabled) {
            clearInterval(tick);
            tick = undefined;
            clickedButton = undefined;
        }
    }

    function start() {
        let revision = 0;
        chrome.storage.onChanged.addListener((changes, area) => {
            if (area === 'local' && changes.enabled) {
                revision++;
                apply(changes.enabled.newValue !== false);
            }
        });
        chrome.storage.local.get({ enabled: true }).then(({ enabled }) => {
            if (revision === 0) apply(enabled);
        });
    }

    if (document.documentElement) start();
    else document.addEventListener('DOMContentLoaded', start, { once: true });
})();
