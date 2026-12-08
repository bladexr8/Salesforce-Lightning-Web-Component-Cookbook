public with sharing class TransferAssetPresentation {
    
    // get list of countries
    @AuraEnabled(cacheable=true)
    public static String returnCountries(){
        return JSON.serialize(TransferAssetService.getComboboxCountries());
    }

    // get list of cities for a country
    @AuraEnabled
    public static String returnCities(String countryName){
        return JSON.serialize(TransferAssetService.getComboboxCities(countryName));
    }

    // get list of accounts for a City
    @AuraEnabled
    public static String returnAccounts(String cityName){
        return JSON.serialize(TransferAssetService.getAccountWrappers(cityName));
    }

    // transfer the asset
    @AuraEnabled
    public static void setAssetWrapper(String assetId, String accountId){
        TransferAssetService.transferAssetWrapper(new TransferAssetService.AssetWrapper(assetId, accountId));
    }
}