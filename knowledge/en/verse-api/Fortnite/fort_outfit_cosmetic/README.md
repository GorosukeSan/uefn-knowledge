# fort_outfit_cosmetic

> Summary: A Fortnite outfit. A fort_cosmetic_loadout_component dresses the Fortnite character linked to its entity in it. To make one, subclass it and map DefaultCosmeticStyle in Styles to a prefab made in the editor based on a body type template such as masculine_medium_outfit_template. The template the prefab is based on sets the body type.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# A Fortnite outfit. A fort_cosmetic_loadout_component dresses the Fortnite character linked to its entity in it. To make one, subclass it and map DefaultCosmeticStyle in Styles to a prefab made in the editor based on a body type template such as masculine_medium_outfit_template. The template the prefab is based on sets the body type.
fort_outfit_cosmetic<native><public> := class<abstract>((/UnrealEngine.com:)Characters.Cosmetics.cosmetic):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
(Unverified)
