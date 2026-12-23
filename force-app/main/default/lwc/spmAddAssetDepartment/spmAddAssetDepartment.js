import { LightningElement, api } from 'lwc';
import returnDepartmentsWrapper from '@salesforce/apex/AddAssetController.returnDepartmentsWrapper';
import Utilities from 'c/spmNotifUtils';
let utility;

export default class SpmAddAssetDepartment extends LightningElement {
    @api departmentId;
    departmentsLoaded = false;
    options = [];

    get resetDisabled() {
        return this.departmentId === undefined;
    }

    connectedCallback() {
        utility = new Utilities(this);
        this.loadDepartments();
    }

    async loadDepartments() {
        try {
            const data = await returnDepartmentsWrapper();

            if (data) {
                let temp = JSON.parse(data);
                let departments = [];
    
                temp.departments.forEach((tmp) => {
                    let tmpClone = {...tmp, label:tmp.displayName, value:tmp.departmentId};
                    departments.push(tmpClone);
                });
    
                departments.sort((a, b) => {
                        return (a.label > b.label) ? 1 : -1;
                    }
                );
    
                this.options = departments;
            }
            
            this.departmentsLoaded = true;
        }
        catch(error) {
            this.options = undefined;
            utility.showNotif('There has been an error loading departments!', error.message, 'error');
        }
    }

    handleDeptSelect(event) {
        this.departmentId = +event.detail.value;
    }

    handleReset() {
        this.departmentId = undefined;
    }

}