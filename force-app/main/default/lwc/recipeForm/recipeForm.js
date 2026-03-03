import { LightningElement } from 'lwc';

export default class RecipeForm extends LightningElement {

    formData = {
        dietaryRestrictions: "none", // initialized none as default
        servings: 4, // default set it to 4
    };

    dietaryOpts = [
        { label: 'None', value: 'none' },
        { label: 'Vegetarian', value: 'vegetarian' },
        { label: 'Vegan', value: 'vegan' },
        { label: 'Gluten-Free', value: 'gluten-free' }
    ];

    mealTypeOpts = [
        { label: 'Breakfast', value: 'breakfast' },
        { label: 'Lunch', value: 'lunch' },
        { label: 'Dinner', value: 'dinner' },
        { label: 'Snack', value: 'snack' },
        { label: 'Dessert', value: 'dessert' },
        { label: 'Appetizer', value: 'appetizer' },
        { label: 'Main Course', value: 'main course' },
        { label: 'Side Dish', value: 'side dish' },
        { label: 'Beverage', value: 'beverage' },
        { label: 'Salad', value: 'salad' },
        { label: 'Soup', value: 'soup' },
        { label: 'Bread', value: 'bread' },
        { label: 'Sauce', value: 'sauce' },
        { label: 'Marinade', value: 'marinade' },
        { label: 'Dressing', value: 'dressing' },
        { label: 'Other', value: 'other' }
    ];

    formChangeHandler (event) {
        const { name, value } = event.target;
        this.formData[name] = value;
    }

    recipeGenerateHandler () {
        // dispatch the form data to the parent element
        const formDataEvent = new CustomEvent('generate', {
            detail: {
                formData: this.formData,
            }
        });

        this.dispatchEvent(formDataEvent);
    }
}