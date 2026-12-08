package adblock

import groovy.json.JsonOutput

class ExportExtension {
    static void main(String[] args) {
        File destination = new File(args ? args[0] : 'extension')
        destination.mkdirs()
        new File(destination, 'manifest.json').text = json(FilterPolicy.manifest())
        new File(destination, 'rules.json').text = json(FilterPolicy.networkRules())
        new File(destination, 'cosmetic.css').text = FilterPolicy.cosmeticCss()
    }

    private static String json(Object data) {
        JsonOutput.prettyPrint(JsonOutput.toJson(data)) + '\n'
    }
}
