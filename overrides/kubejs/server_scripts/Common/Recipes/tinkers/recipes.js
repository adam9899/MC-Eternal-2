ServerEvents.recipes(event => {


    //Foundry Controller needs Cobalt
    // because you can otherwise just get everything Before The Nether thanks to mods being not balanced for our situation. and then get cobalt by melting gold.
    event.custom({
        "type": "tconstruct:retextured_casting_basin",
        "cast": {
            "tag": "tconstruct:foundry_bricks"
        },
        "cast_consumed": true,
        "cooling_time": 221,
        "fluid": {
            "amount": 360,
            "tag": "tconstruct:molten_cobalt"
        },
        "result": "tconstruct:foundry_controller"
    }).id("tconstruct:smeltery/casting/scorched/foundry_controller")

    //melting for parity with the cast recipe
    tinkersMelting(event, Fluid.of("tconstruct:molten_cobalt", 360), Item.of("tconstruct:foundry_controller"), 1000, 232, 
        [Fluid.of("tconstruct:scorched_stone", 1000).toJson()])
        .id("tconstruct:smeltery/melting/obsidian/foundry_controller")


    //Tag-based replacements for some melting recipes to allow variants

    //Quark Gold Bars melting for parity
    tinkersMelting(event, Fluid.of(global.preferredOreProducts.gold.molten, 30), Ingredient.of("#mce2:gold_bars"), 700, 33)
        .id("tconstruct:smeltery/melting/metal/gold/nugget_3")

    
    chippedBenchConversion(event, benches.tinkering, ["mce2:gold_bars"])
        .id("mce2:chipped/gold_bars_variant_conversion")


    //IW and Chipped Iron Bars variant melting
    tinkersMelting(event, Fluid.of(global.preferredOreProducts.iron.molten, 30), [Ingredient.of("#mce2:iron_bars"), Item.of("minecraft:rail")], 800, 35)
        .id("tconstruct:smeltery/melting/metal/iron/nugget_3")

        
    //IW Iron Door and Trapdoor variant melting
    tinkersMelting(event, Fluid.of(global.preferredOreProducts.iron.molten, 180), [Item.of("minecraft:heavy_weighted_pressure_plate"), Ingredient.of("#mce2:iron_doors"), Item.of("minecraft:smithing_table")], 800, 85)
        .id("tconstruct:smeltery/melting/metal/iron/ingot_2")

    tinkersMelting(event, Fluid.of(global.preferredOreProducts.iron.molten, 360), [Item.of("minecraft:compass"), Ingredient.of("#mce2:iron_trapdoors")], 800, 120)
        .id("tconstruct:smeltery/melting/metal/iron/ingot_4")


    //Alloying alterations/updates
    // thermal's recipes are not up to date with the some changes in tcon, aswell as our own changes to alloy recipes (Manylluyn, etc.)

    //Hepatizon was changed to use quartz in base TCon
    thermalSmelter(event, Item.of("tconstruct:hepatizon_ingot", 2), [Item.of(global.preferredOreProducts.copper.ingot, 2), Item.of(global.preferredOreProducts.cobalt.ingot), Item.of(global.preferredOreProducts.quartz.gem)], 4000)
        .id("thermal:compat/tconstruct/smelter_alloy_tconstruct_hepatizon_ingot")

    //the fuck do i do about alloying with Meat Soup. i mean maybe i just throw in bowls but it feels Wrong.
    event.remove({id: "thermal:compat/tconstruct/smelter_alloy_tconstruct_pigiron_ingot"})

    //pack changes Manyullyn recipe, so this is parity.
    thermalSmelter(event, Item.of("tconstruct:manyullyn_ingot", 4), [Item.of(global.preferredOreProducts.copper.ingot, 4), Item.of(global.preferredOreProducts.netherite_scrap.ingot, 4), Ingredient.of("#forge:ingots/mithril")], 4000)
        .id("thermal:compat/tconstruct/smelter_alloy_tconstruct_manyullyn_ingot")

    //Cinderslime didn't exist when the compat was added
    thermalSmelter(event, Item.of("tconstruct:cinderslime_ingot", 2), [Ingredient.of("#forge:ingots/gold"), Ingredient.of("#forge:slimeball/ichor"), Ingredient.of("tconstruct:scorched_brick")], 4000)
        .id("mce2:tconstruct/induction_smelter/cinderslime_ingot")

    let cinderslimeForms = {
        "tconstruct:cinderslime_nugget" : "tconstruct:cinderslime_ingot",
        "tconstruct:cinderslime_ingot" : "tconstruct:cinderslime_block"
    }

    for (let [lower, higher] of Object.entries(cinderslimeForms)) {
        thermalPress(event, Item.of(higher), [Item.of(lower, 9), Item.of("thermal:press_packing_3x3_die")], 400)
            .id(`mce2:tconstruct/pressing/${lower.replace(":", "_")}_from_${higher.replace(":", "_")}`)

        thermalPress(event, Item.of(lower, 9), [Item.of(higher), Item.of("thermal:press_unpacking_die")], 400)
            .id(`mce2:tconstruct/pressing/${higher.replace(":", "_")}_from_${lower.replace(":", "_")}`)
    }

})