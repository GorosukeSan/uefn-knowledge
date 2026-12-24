# has_icon

> Summary: The interface for things that have an icon. It lets one function show the picture of an item, an ability, a reward and so on.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Assets`

## When to use it
Give this type to the argument of a function that shows a picture, and you can pass any of these.

- [icon_component](../icon_component/README.md) on an `entity`
- [ability](../../UnrealEngine/ability/README.md)
- [entitlement](../../UnrealEngine/entitlement/README.md) and [offer](../../UnrealEngine/offer/README.md) for purchases
- [quest_reward](../../UnrealEngine/quest_reward/README.md), [quest_category](../../UnrealEngine/quest_category/README.md) and [has_quest_presentation](../../UnrealEngine/has_quest_presentation/README.md) for quests

To give an `entity` a picture, use `icon_component`.

## How to use it
(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }

# Builds a square icon for a list. Size is the length of one side
MakeListIcon<public>(Source:has_icon, Size:float):texture_block =
    texture_block:
        DefaultImage := Source.Icon
        DefaultDesiredSize := vector2{X := Size, Y := Size}
```

Call it as `MakeListIcon(Reward, 64.0)`. To show the name as well, combine it with `MakeCaption` from [has_description](../has_description/README.md).

Changing `Icon` later leaves the picture on screen as it is. Swap it with `SetImage` on the `texture_block`.

## Declaration
```verse
# Interface that provides an icon.
has_icon<native><public> := interface:
    @editable
    # A texture used as the 2D visual representation of this entity (e.g. an icon or portrait).
    var Icon<public>:texture
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Icon` `@editable` | `texture` | The picture. |

## Related
- [has_description](../has_description/README.md)
