public with sharing class TransferAssetService {
    
    // inner class for return values to LWC
    public class LocaleWrapper {
        @AuraEnabled public String label;
        @AuraEnabled public String value;
        public LocaleWrapper(String locale) {
            this.label = locale == null ? 'No Locale Specified' : locale;
            this.value = locale;
        }
    }

    // wrapper Account class
    public class AccountWrapper {
        @AuraEnabled public String accountId;
        @AuraEnabled public String accountName;
        @AuraEnabled public String accountCity;
        @AuraEnabled public String accountState;
        public AccountWrapper(Account acc) {
            this.accountId = acc.Id;
            this.accountName = acc.Name;
            this.accountCity = acc.BillingCity;
            this.accountState = acc.BillingState;
        }
    }

    // wrapper Asset class
    public class AssetWrapper {
        public String assetId;
        public String accountId;
        public AssetWrapper(String assetId, String accountId) {
            this.assetId = assetId;
            this.accountId = accountId;
        }
    }

    // get list of countries for combobox
    public static List<LocaleWrapper> getComboboxCountries() {
        List<LocaleWrapper> countries = new List<LocaleWrapper>();
        for (AggregateResult ar : TransferAssetPersistence.getCountries()) {
            String country = (String) ar.get('BillingCountry');
            countries.add(new LocaleWrapper(country));
        }
        return countries;
    }

    // get list of cities for combobox
    public static List<LocaleWrapper> getComboboxCities(String selectedCountry) {
        List<LocaleWrapper> cities = new List<LocaleWrapper>();
        for (AggregateResult ar : TransferAssetPersistence.getCities(selectedCountry)) {
            String city = (String) ar.get('BillingCity');
            cities.add(new LocaleWrapper(city));
        }
        return cities;
    }

    // get list of accounts for datatable
    public static List<AccountWrapper> getAccountsByCity(String selectedCity) {
        List<AccountWrapper> accWrappers = new List<AccountWrapper>();
        for (Account acc : TransferAssetPersistence.getAccountsByCity(selectedCity)) {
            accWrappers.add(new AccountWrapper(acc)); 
        }
        return accWrappers;
    }

    public static List<AccountWrapper> getAccountWrappers(String selectedCity) {
        List<AccountWrapper> accounts = new List<AccountWrapper>();
        for(Account acc : TransferAssetPersistence.getAccountsByCity(selectedCity)) {
            accounts.add(new AccountWrapper(acc));
        }
        return accounts;
    }

    // construct Asset object from Wrapper
    public static void transferAssetWrapper(AssetWrapper wrap) {
        Asset ast = new Asset(Id = wrap.assetId, AccountId = wrap.accountId);
        TransferAssetPersistence.updateAsset(ast);
    }

}