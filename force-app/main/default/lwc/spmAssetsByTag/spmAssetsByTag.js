import { LightningElement, api } from 'lwc';

export default class SpmAssetsByTag extends LightningElement {

    @api accountId;
    _tagsWithAssetsResult;
   _tagsWithAssetsPromiseResult;
   _tagsWithAssetsWrappersResult;
}