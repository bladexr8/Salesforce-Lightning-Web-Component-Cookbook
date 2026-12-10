import { LightningElement, api, wire } from 'lwc';
import getMapMarkers from '@salesforce/apex/AssetMapPresentation.getMapMarkers';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class SpmAssetMap extends LightningElement {

    @api recordId;
    _wiredMarkers;
    mapMarkers;

    @wire(getMapMarkers, { assetId : '$recordId'})
    wiredMapMarkers(result) {
        console.log(result);
        this._wiredMarkers = result;
        if (result.data) {
            this.mapMarkers = JSON.parse(result.data);
            console.log('*** Map Markers ***');
            console.log(this.mapMarkers);
            this.error = undefined;
        } else if(result.error) {
            this.error = result.error;
            this.mapMarkers = undefined;
            this.showNotif('There has been an error!', this.error, 'error');
        }
    }

    // refresh the map
    refreshMap() {
        return refreshApex(this._wiredMarkers);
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