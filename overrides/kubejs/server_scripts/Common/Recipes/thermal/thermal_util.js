//priority: 10

const thermalCrucible = (event, output, input, energy) => {
    let recipe = {
        type: "thermal:crucible",
        ingredient: input,
        result: [output.toJson()],
        energy: energy
    }

    return event.custom(recipe)
}

/**
 * Induction Smelter helper function
 * output entries with a "chance" field specified are affected by Catalysts in the smelter
 * @returns {RecipeJS} recipe
 */
const thermalSmelter = (event, outputs, inputs, energy) => {
    let recipe = {
        type: "thermal:smelter",
        ingredients: inputs,
        energy: energy
    }

    if(Array.isArray(outputs))
        recipe.result = outputs
    else
        recipe.result = [outputs]

    return event.custom(recipe)
}


const thermalPress = (event, outputs, inputs, energy) => {
    let recipe = {
        type: "thermal:press",
        energy: energy
    }

    if(Array.isArray(outputs))
        recipe.result = outputs
    else
        recipe.result = [outputs]

    if(Array.isArray(inputs))
        recipe.ingredients = inputs
    else
        recipe.ingredients = [inputs]

    return event.custom(recipe)
}