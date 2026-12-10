public with sharing class TransferAssetPresentation {
    
    // get list of countries
    @AuraEnabled(cacheable=true)
    public static String returnCountries(){
        try {
            return JSON.serialize(TransferAssetService.getComboboxCountries());
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
        
    }

    // get list of cities for a country
    @AuraEnabled
    public static String returnCities(String countryName){
        try {
            return JSON.serialize(TransferAssetService.getComboboxCities(countryName));
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    // get list of accounts for a City
    @AuraEnabled
    public static String returnAccounts(String cityName){
        try {
            return JSON.serialize(TransferAssetService.getAccountWrappers(cityName));
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        } 
    }

    // transfer the asset
    @AuraEnabled
    public static void setAssetWrapper(String assetId, String accountId){
        try {
            TransferAssetService.transferAssetWrapper(new TransferAssetService.AssetWrapper(assetId, accountId));
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }   
    }
}