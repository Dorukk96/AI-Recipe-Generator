public with sharing class AIRecipeController {
    
    @AuraEnabled
    public static String generateAIRecipes (String ingredients, String dietaryRestrictions, String mealType, String servings) {

        try {
            //  create a map to hold the input values
            Map<String, ConnectApi.WrappedValue> inputParams = new Map<String, ConnectApi.WrappedValue>();

            ConnectApi.WrappedValue ingredientsValue = new ConnectApi.WrappedValue();
            ingredientsValue.value = ingredients;

            ConnectApi.WrappedValue dietaryRestrictionsValue = new ConnectApi.WrappedValue();
            dietaryRestrictionsValue.value = dietaryRestrictions;

            ConnectApi.WrappedValue mealTypeValue = new ConnectApi.WrappedValue();
            mealTypeValue.value = mealType;

            ConnectApi.WrappedValue servingsValue = new ConnectApi.WrappedValue();
            servingsValue.value = servings;

            inputParams.put('Input:Ingredients', ingredientsValue);
            inputParams.put('Input:Dietary_Restrictions', dietaryRestrictionsValue);
            inputParams.put('Input:Meal_Type', mealTypeValue);
            inputParams.put('Input:Serving_Size', servingsValue);

            // STAGE 1 >> Create the configuration which is required for invoking the prompt template.
            ConnectApi.EinsteinPromptTemplateGenerationsInput executeTemplateInput = new ConnectApi.EinsteinPromptTemplateGenerationsInput();
            executeTemplateInput.additionalConfig = new ConnectApi.EinsteinLlmAdditionalConfigInput();
            executeTemplateInput.additionalConfig.applicationName = 'PromptTemplateGenerationsInvocable';
            executeTemplateInput.isPreview = false;
            executeTemplateInput.inputParams = inputParams; 

            // STAGE 2 >> Invoke the EinsteinLLM API and Execute the prompt template
            ConnectApi.EinsteinPromptTemplateGenerationsRepresentation generationOutput = ConnectApi.EinsteinLLM.generateMessagesForPromptTemplate(
                'AIRecipeGenerator',
                executeTemplateInput
            );
            
            // STAGE 3 >> return the response
            ConnectApi.EinsteinLLMGenerationItemOutput response = generationOutput.generations[0];
            System.debug('Response >> ' + response);
            return response.text;
            // return generationOutput.prompt;
        } catch (Exception exc) {
            throw new AuraHandledException('Error while generating recipes: ' + exc.getMessage());
        }
    }
}