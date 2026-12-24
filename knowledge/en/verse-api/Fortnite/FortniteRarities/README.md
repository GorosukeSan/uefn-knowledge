# FortniteRarities (module-level values)

> Summary: Fortnite's rarity values: common to legendary, plus mythic and exotic.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization/FortniteRarities`

## When to use it
Set them in `Rarity` of a [rarity_component](../../Verse/rarity_component/README.md). To match Fortnite's look, use these rather than `epic_rarity{}` and the like from `/Verse.org/SceneGraph`.

```verse
MakeLegendary(Item:entity):void =
    if (Rank := Item.GetComponent[rarity_component]):
        set Rank.Rarity = FortniteRarities.Legendary
```

There are seven: `Common`, `Uncommon`, `Rare`, `Epic`, `Legendary`, `Mythic` and `Exotic`. Changing the rarity does not change a weapon's damage; to make it stronger, change the values on [fort_trace_weapon_component](../fort_trace_weapon_component/README.md) too.
