import { LightningElement } from 'lwc';
import {countryCodeList} from 'c/countryCodeList';
import CurrencyIcon from '@salesforce/resourceUrl/CurrencyIcon';

export default class ProjectCurrencyConverterApp extends LightningElement {

    currencyIcon = CurrencyIcon;
    countryList = countryCodeList;
    accessKey = '74e5cfebfff7ced0cabac891f0f164ac';
    countryFrom = 'USD';
    countryTo = 'AUD';
    amount = '';
    result; error;

    currencyChangeHandler (event) {
        const { name, value } = event.target;
        this[name] = value;
        this.result = '';
        this.error = '';
    }

    amountChangeHandler (event) {
        this.amount = event.target.value;
    }

    submitHandler (event) {
        event.preventDefault();
        this.convert();
    }

    // conversion will be made asynchronously here...
    async convert () {
        const API_URL = `
            https://api.exchangerate.host/convert?access_key=${this.accessKey}&
            from=${this.countryFrom}&
            to=${this.countryTo}&
            amount=${this.amount}
        `;

        try {
            const data = await fetch(API_URL);
            const jsonData = await data.json();

            this.result = (Number(this.amount) * jsonData.info.quote).toFixed(2);
            console.log(jsonData);
        } catch (error) {
            this.error = 'An error has occured. Please try Again ' + error; 
            console.error(this.error);
        }
    }
}