import { LightningElement, api, wire } from 'lwc';

// import Apex Classes
import returnCountries from '@salesforce/apex/TransferAssetPresentation.returnCountries';
import returnCities from '@salesforce/apex/TransferAssetPresentation.returnCities';
import returnAccounts from '@salesforce/apex/TransferAssetPresentation.returnAccounts';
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
            this.showNotif('Success!', `${this.countryOptions.length} Countries successfully loaded`, 'success');
            this.error = undefined;
        } else if (error) {
            // handle error
            this.error = error;
            this.countryOptions = undefined;
            // console.error(error.message);
            this.showNotif('There has been an error!', error.message, 'error');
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
            this.showNotif('Success!', `${this.cityOptions.length} Cities from ${countryValue} successfully loaded`, 'success');
            this.error = undefined;
        } catch (error) {
            this.error = error;
            this.cityOptions = undefined;
            // console.error(error.message);
            this.showNotif('There has been an error!', error.message, 'error');
        }
    }

    // handle city change
    handleCityChange(event) {
        this.cityValue = event.target.value;
        this.getAccounts(this.cityValue);
    }

    // get list of accounts for a city
    async getAccounts(cityValue) {
        try {
            const accounts = await returnAccounts({cityName : cityValue});
            this.accountData = JSON.parse(accounts);
            this.error = undefined;
        } catch (error) {
            this.accountData = undefined;
            this.error = error;
            // console.error(error.message);
            this.showNotif('There has been an error!', error.message, 'error');
        }
    }

    // set account Id for transfer
    setAccountId(event) {
        this.accountValue = event.detail.selectedRows[0].accountId;
        this.transferDisabled = false;
    }

    // reset the lwc
    handleRefresh() {
        this.countryValue = undefined;
        this.cityOptions = undefined;
        this.accountData = undefined;
        this.transferDisabled = true;
        this.dispatchEvent(new RefreshEvent());
    }

    // transfer the asset
    async handleTransfer() {
        try {
            await setAssetWrapper({assetId : this.recordId, accountId : this.accountValue});
            this.handleRefresh();
        } catch (error) {
            this.error = error;
            // console.error(error.message);
            this.showNotif('There has been an error!', error.message, 'error');
        }
    }

    // show a notification
    showNotif(title, msg, variant) {
        const evt = new ShowToastEvent({
            title: title,
            message: msg,
            variant: variant
        });
        this.dispatchEvent(evt);
    }

}