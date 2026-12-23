# cosmetic.GetShortDescription

> Summary: Short description, read from the default style's prefab.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
# Short description, read from the default style's prefab.
GetShortDescription<native><public>()<reads>:message
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetName, GetDescription, GetShortDescription and GetIcon of creative_mannequin_outfit and a custom cosmetic with empty Styles` → `mannequin styles=1 name=[UEFN Mannequin] desc=[The default mannequin outfit.] short=[The default mannequin outfit.] icon=some | noStyle styles=0 name=[] desc=[] short=[] icon=none | template name=[Masculine Medium Outfit Template]`

## Example
```verse
using { /UnrealEngine.com/Characters/Cosmetics }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Label(Item:cosmetic)<reads>:message =
    Item.GetShortDescription()
```
