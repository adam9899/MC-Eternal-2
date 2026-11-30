
const chimneyScraping = (event, outputs, dirtyChimney, tool) => {
    let recipe = {
        type: "sootychimneys:soot_scraping",
        chimney: dirtyChimney,
        tool: tool
    }
    if(Array.isArray(outputs))
        recipe.results = outputs
    else
        recipe.results = [outputs]
    return event.custom(recipe)
}

ServerEvents.recipes(event => {

    let dirtyChimneys = [
        "brick_chimney",
        "cobblestone_chimney",
        "stone_brick_chimney",
        "mud_brick_chimney",
        "iron_chimney",
        "copper_chimney",
        "terracotta_chimney"
    ]

    dirtyChimneys.forEach(chimney => {
        let chimneyItem = Item.of(`sootychimneys:dirty_${chimney}`)
        chimneyScraping(event, Item.of("immersive_weathering:soot"), chimneyItem, Ingredient.of("#create:sandpaper"))
            .id(`sootychimneys:soot_scraping/dirty_${chimney}`)
    })
})