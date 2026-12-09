public without sharing class TransferAssetPersistence {
    
    // get list of countries with accounts in them
    public static List<AggregateResult> getCountries() {
        return [SELECT Count(Id), BillingCountry
                FROM Account
                GROUP BY BillingCountry
                ORDER BY BillingCountry NULLS FIRST];
    }

    // get list of cities with accounts in them for a given country
    public static List<AggregateResult> getCities(String selectedCountry) {
        return [SELECT Count(Id), BillingCity
                FROM Account
                WHERE BillingCountry = :selectedCountry
                GROUP BY BillingCity
                ORDER BY BillingCity NULLS FIRST];
    }

    // get accounts for a given city
    public static List<Account> getAccountsByCity(String selectedCity) {
        return [SELECT Name, BillingCity, BillingState
                FROM Account
                WHERE BillingCity = :selectedCity];
    }
    
    // update Asset
    public static void updateAsset(Asset ast) {
        update ast;
    }
}