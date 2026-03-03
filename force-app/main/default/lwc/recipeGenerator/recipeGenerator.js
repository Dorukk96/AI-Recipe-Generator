import { LightningElement } from 'lwc';
import generateAIRecipes from '@salesforce/apex/AIRecipeController.generateAIRecipes';

export default class RecipeGenerator extends LightningElement {

    formData = {};
    recipes = [];
    isLoading = false;
    error = ''; // initialized with an empty string

    generateRecipe (event) {
        this.recipes = [];
        this.error = ''; // reset the error message
        this.formData = event.detail.formData;

        if (!this.formData?.ingredients) {
            this.error = 'Please enter ingredients';
            return; // stops further executions
        }
        if (!this.formData?.mealType) {
            this.error = 'Please select a meal type';
            return; // stops further executions
        }

        this.isLoading = true; // spinner wouldn't be displayed if validations fail.

        // call the apex for prompt builder response generation
        generateAIRecipes({
            ingredients: this.formData.ingredients,
            dietaryRestrictions: this.formData.dietaryRestrictions,
            mealType: this.formData.mealType,
            servings: this.formData.servings
        })
            .then((response) => { 
                console.log(response); 
                this.formatResponse(response);
            })
            .catch((error) => { 
                console.error('err >>', JSON.stringify(error));
                this.error = error.body?.message || error.message || 'An unexpected error occurred!';
            
            })
            .finally(() => { this.isLoading = false; })
    }

    formatResponse (res) {
        const formattedJSON = res.replaceAll(/[\n\u00A0]/g, '').trim();
        const parsedResponse = JSON.parse(formattedJSON);

        if (parsedResponse?.recipes?.length > 0 /* not empty array */) {
            this.recipes = parsedResponse.recipes.map(recipe => {
                if (!recipe.tags) { /* in case of the tag is missing */
                    recipe.tags = []; // set the tags to empty array
                }

                if (!recipe.total_time) { // in case of the total time is missing
                    const prepTime = parseInt(recipe.prep_time) || 0;
                    const cookTime = parseInt(recipe.cook_time) || 0;
                    recipe.total_time = `${prepTime + cookTime} mins`; 
                } else {
                    recipe.total_time = `${recipe.total_time} mins`; // add the minutes suffix
                }

                return recipe;
            });
        } else {
            this.error = 'No recipes were generated. Please try again with different inputs'
        }
    }
}