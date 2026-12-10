public with sharing class AssetMapPresentation {
    
    // get map markers for LWC
    @AuraEnabled(cacheable=true)
    public static string getMapMarkers(String assetId){
        try {
            return JSON.serialize(AssetMapService.getLocationWrappers(assetId));
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}