package adblock

import groovy.json.JsonOutput

class PolicyController {
    static allowedMethods = [index: 'GET']

    def index() {
        render contentType: 'application/json', text: JsonOutput.toJson([
            version: FilterPolicy.manifest().version,
            networkRules: FilterPolicy.networkRules(),
            cosmeticSelectors: FilterPolicy.PLACEMENTS
        ])
    }
}
