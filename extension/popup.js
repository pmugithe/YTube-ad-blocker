const toggle = document.querySelector('#enabled');
const statusText = document.querySelector('#status');
const ruleset = 'youtube_ads';

async function refresh() {
    const [rules, settings] = await Promise.all([
        chrome.declarativeNetRequest.getEnabledRulesets(),
        chrome.storage.local.get({ enabled: true })
    ]);
    toggle.checked = settings.enabled;
    if (rules.includes(ruleset) !== settings.enabled) {
        await setNetworkFilter(settings.enabled);
    }
}

function setNetworkFilter(enabled) {
    return chrome.declarativeNetRequest.updateEnabledRulesets(
        enabled ? { enableRulesetIds: [ruleset] } : { disableRulesetIds: [ruleset] }
    );
}

toggle.addEventListener('change', async () => {
    const enabled = toggle.checked;
    toggle.disabled = true;
    try {
        await setNetworkFilter(enabled);
        await chrome.storage.local.set({ enabled });
        statusText.textContent = enabled ? 'Filtering is on.' : 'Filtering is paused. Refresh to reload blocked items.';
    } catch {
        try {
            await refresh();
        } catch {
            statusText.textContent = 'Settings are unavailable. Reopen this panel to retry.';
            return;
        }
        statusText.textContent = 'Could not save the setting. Try again.';
    } finally {
        toggle.disabled = false;
    }
});

refresh().then(() => {
    toggle.disabled = false;
    statusText.textContent = toggle.checked ? 'Filtering is on.' : 'Filtering is paused.';
}).catch(() => {
    statusText.textContent = 'Settings are unavailable. Reopen this panel to retry.';
});
