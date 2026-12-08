package adblock

class FilterPolicy {
    static final String ENABLED_ATTRIBUTE = 'data-local-yt-ad-filter'
    static final List<String> PLACEMENTS = [
        'ytd-ad-slot-renderer', 'ytd-display-ad-renderer',
        'ytd-promoted-sparkles-web-renderer', 'ytd-in-feed-ad-layout-renderer',
        'ytd-banner-promo-renderer', '.ytp-ad-overlay-container'
    ].asImmutable()

    static List<Map> networkRules() {
        def filters = ['||doubleclick.net^', '||googlesyndication.com^',
                       '||youtube.com/pagead/', '||youtube.com/api/stats/ads']
        filters.withIndex().collect { filter, index ->
            [
                id: index + 1, priority: 1, action: [type: 'block'],
                condition: [
                    urlFilter: filter, initiatorDomains: ['youtube.com'],
                    resourceTypes: ['script', 'image', 'xmlhttprequest', 'ping', 'sub_frame', 'media', 'other']
                ]
            ]
        }
    }

    static String cosmeticCss() {
        PLACEMENTS.collect { "html[${ENABLED_ATTRIBUTE}] ${it}" }.join(',\n') +
            ' { display: none !important; }\n'
    }

    static Map manifest() {
        [
            manifest_version: 3,
            minimum_chrome_version: '122',
            name: 'YouTube Ad Filter',
            description: 'Block selected ad requests, hide sponsored placements, and click available Skip buttons.',
            version: '0.1.0',
            permissions: ['declarativeNetRequest', 'storage'],
            action: [default_popup: 'popup.html'],
            background: [service_worker: 'background.js'],
            declarative_net_request: [rule_resources: [[id: 'youtube_ads', enabled: true, path: 'rules.json']]],
            content_scripts: [[matches: ['https://www.youtube.com/*'], js: ['content.js'],
                               css: ['cosmetic.css'], run_at: 'document_start']]
        ]
    }
}
