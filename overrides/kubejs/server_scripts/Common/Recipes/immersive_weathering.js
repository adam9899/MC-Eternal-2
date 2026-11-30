
const ironWeatheringStages = [
    "",
    "exposed_",
    "weathered_",
    "rusted_"
]


ServerEvents.recipes(event => {

    //Melting for unwaxed IW Iron block variants
    const ironBlockTypes = {
        "plate_iron": 90 * 4.5,
        "plate_iron_stairs": 90 * 4.5,
        "plate_iron_slab": 90 * 2,
        "cut_iron": 90 * 4.5,
        "cut_iron_stairs": 90 * 4.5,
        "cut_iron_slab": 90 * 2
    }

    for (let [blockName, moltenAmount] of Object.entries(ironBlockTypes)) {
        let inputs = []
        ironWeatheringStages.forEach((stage) => {
            inputs.push(Item.of(`immersive_weathering:${stage}${blockName}`))
        })
        tinkersMelting(event, Fluid.of(global.preferredOreProducts.iron.molten, moltenAmount), inputs, 800, 60)
            .id(`mce2:immersive_weathering/melting/${blockName}`)
    }


    //creating Frost
    createSplashing(event, [Item.of("minecraft:ice"), {item: "immersive_weathering:frost", chance: 0.125}], Item.of("minecraft:ice"))
        .id("mce2:immersive_weathering/washing/frost_layering_on_ice")

    //Permafrost
    event.shapeless(Item.of("immersive_weathering:permafrost"), [
        "immersive_weathering:silt", "immersive_weathering:frost", "immersive_weathering:frost", "immersive_weathering:frost", "immersive_weathering:frost"
    ]).id("mce2:immersive_weathering/crafting/permafrost")

    //wetting dirt to make Silt
    createSplashing(event, [Item.of("immersive_weathering:silt")], Item.of("minecraft:dirt"))
        .id("mce2:immersive_weathering/washing/silt_from_dirt")


    //Tinted Glass Panes
    event.shaped(Item.of("immersive_weathering:tinted_glass_pane", 16), [
        "GGG",
        "GGG"
    ],
    {
        "G": "minecraft:tinted_glass"
    }).id("mce2:immersive_weathering/crafting/tinted_glass_pane")
})