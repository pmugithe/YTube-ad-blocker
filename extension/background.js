async function restoreNetworkFilter() {
    try {
        const { enabled } = await chrome.storage.local.get({ enabled: true });
        const ruleset = 'youtube_ads';
        await chrome.declarativeNetRequest.updateEnabledRulesets(
            enabled ? { enableRulesetIds: [ruleset] } : { disableRulesetIds: [ruleset] }
        );
    } catch (error) {
        console.error('Could not restore the YouTube filter', error);
    }
}

chrome.runtime.onInstalled.addListener(restoreNetworkFilter);
chrome.runtime.onStartup.addListener(restoreNetworkFilter);
