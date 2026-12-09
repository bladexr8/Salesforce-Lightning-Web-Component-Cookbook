import { LightningElement, api, wire } from 'lwc';

// import Apex Classes
import returnCountries from '@salesforce/apex/TransferAssetPresentation.returnCountries';
import returnCities from '@salesforce/apex/TransferAssetPresentation.returnCities';
import returnAccountWrappers from '@salesforce/apex/TransferAssetPresentation.returnAccounts';
import setAssetWrapper from '@salesforce/apex/TransferAssetPresentation.setAssetWrapper';

import { RefreshEvent } from 'lightning/refresh';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

// DataTable Columns
const columns = [
    { label: 'Account', fieldName: 'accountName'},
    { label: 'City', fieldName: 'accountCity'},
    { label: 'State', fieldName: 'accountState'}
];


export default class SpmTransferAsset extends LightningElement {

    // class variables
    countryOptions;
    countryValue;
    cityOptions;
    cityValue;
    accountData;
    accountValue;
    columns = columns;
    transferDisabled = true;

    // current record
    @api recordId;

    // track errors
    error;

    // call Apex method through the wire service
    @wire(returnCountries)
    wiredCountries({error, data}) {
        if (data) {
            // process results
            // console.log('Processing Country Data...');
            // console.log(data);
            this.countryOptions = JSON.parse(data);
            this.error = undefined;
        } else if (error) {
            // handle error
            this.error = error;
            this.countryOptions = undefined;
            console.error(error.message);
        }  
    }

    // handle country change
    handleCountryChange(event) {
        this.countryValue = event.target.value;
        // console.log(`Country Value = ${this.countryValue}`);
        this.cityOptions = undefined;
        this.accountData = undefined;
        this.getCities(this.countryValue);
    }

    // get list of cities for a country
    async getCities(countryValue) {
        try {
            // console.log(`Getting Cities for ${countryValue}`);
            const cities = await returnCities({countryName : countryValue});
            // console.log(cities);
            this.cityOptions = JSON.parse(cities);
            this.error = undefined;
        } catch (error) {
            this.error = error;
            this.cityOptions = undefined;
            console.error(error.message);
        }
    }

}