import { api, LightningElement } from 'lwc';

export default class RecipeStatisticBox extends LightningElement {

    @api iconName;
    @api title;
    @api value;
}