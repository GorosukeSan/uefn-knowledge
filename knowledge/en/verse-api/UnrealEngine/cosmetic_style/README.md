# cosmetic_style

> Summary: Lets one outfit look different depending on the kind of experience. For your own outfits, the only one you use is `DefaultCosmeticStyle`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Characters/Cosmetics`

## How to use it
It is the key that a prefab is stored under in `Styles` on a `cosmetic`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }

# Stands in for the prefab class you make in the editor
ranger_prefab := class(feminine_medium_outfit_template){}

ranger_outfit := class<concrete>(fort_outfit_cosmetic):
    Styles<override>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) =
        map{DefaultCosmeticStyle => ranger_prefab}
```

The prefab under `DefaultCosmeticStyle` also supplies the name and icon, so always include it.

## Behavior and notes
You cannot create a style of your own.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# A style a cosmetic can be presented in, such as Fortnite or LEGO. Styles are unique, named, module-level instances compared by identity.
cosmetic_style<native><public> := class<unique><final><allocates><epic_internal>:
    # The display name of this style.
    Name<public>:message

    # The full description of this style.
    Description<public>:message
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Name` | `message` | Display name |
| `Description` | `message` | Description |

## Related
- [cosmetic](../cosmetic/README.md)
- [cosmetic_prefab](../cosmetic_prefab/README.md)
