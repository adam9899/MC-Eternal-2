ServerEvents.tags("block_entity_type", event => {

    event.add("tconstruct:side_inventories", [
        "quark:variant_chest",
        "sophisticatedstorage:chest",
        "sophisticatedstorage:barrel",
        "sophisticatedstorage:shulker_box"
    ])
})

ServerEvents.tags("item", event => {

    event.add("mce2:gold_bars", [
        "tconstruct:gold_bars",
        "quark:gold_bars"
    ])

    event.add("tconstruct:casts/empty/table", "#mce2:gold_bars")


    event.add("mce2:iron_bars", [
        "minecraft:iron_bars",
        "#chipped:iron_bars",
        "immersive_weathering:exposed_iron_bars",
        "immersive_weathering:weathered_iron_bars",
        "immersive_weathering:rusted_iron_bars"
    ])

    event.add("mce2:iron_doors", [
        "minecraft:iron_door",
        "immersive_weathering:exposed_iron_door",
        "immersive_weathering:weathered_iron_door",
        "immersive_weathering:rusted_iron_door"
    ])

    event.add("mce2:iron_trapdoors", [
        "minecraft:iron_trapdoor",
        "immersive_weathering:exposed_iron_trapdoor",
        "immersive_weathering:weathered_iron_trapdoor",
        "immersive_weathering:rusted_iron_trapdoor"
    ])
})