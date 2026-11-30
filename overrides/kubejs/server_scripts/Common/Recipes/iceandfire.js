ServerEvents.recipes(event => {
    //blocks afflicted by dragon breath
    let dragonSingedBlocks = {
        "dirt": Ingredient.of("#chipped:dirt"),
        "grass": Item.of("minecraft:grass_block"),
        "stone": Ingredient.of("#forge:stone"),
        "cobblestone": Ingredient.of("#forge:cobblestone"),
        "gravel": Ingredient.of("#forge:gravel"),
        "dirt_path": Item.of("minecraft:dirt_path")
    }
    
    for (let [block, unsingedVariant] of Object.entries(dragonSingedBlocks)) {

        //console.log(block, unsingedVariant)

        //Charred (yeah they typoed it apparently)
        event.shapeless(Item.of(`iceandfire:chared_${block}`), [
            unsingedVariant, "immersive_weathering:soot", "immersive_weathering:soot", "immersive_weathering:soot", "immersive_weathering:soot"
        ]).id(`mce2:iceandfire/crafting/charred_${block}`)

        //Frozen
        event.shapeless(Item.of(`iceandfire:frozen_${block}`), [
            unsingedVariant, "immersive_weathering:frost", "immersive_weathering:frost", "immersive_weathering:frost", "immersive_weathering:frost"
        ]).id(`mce2:iceandfire/crafting/frozen_${block}`)

        //Crackled
        event.custom({
            type: "lychee:lightning_channeling",
            post: [
                {
                    type: "drop_item",
                    item: `iceandfire:crackled_${block}`
                }
            ],
            item_in: [
                unsingedVariant
            ]
        }).id(`mce2:iceandfire/crafting/crackled_${block}`)
    }
})