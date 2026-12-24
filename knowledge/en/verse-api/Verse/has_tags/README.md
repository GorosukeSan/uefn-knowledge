# has_tags

> Summary: The interface with the functions that add, remove and check a [tag](../tag/README.md). `entity`, `creative_device`, `player` and others have it, so the code is the same for all of them.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation/Tags`

## When to use it
Use it to attach and detach states at runtime: mark a player as invincible for a while, or let only those with a key mark pass.

A function with a parameter of type `has_tags` accepts entities, devices and players alike.

## How to use it
This device marks whoever touches it as invincible for a few seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

invincible_tag<public> := class(tag){}

invincible_pad_device := class(creative_device):

    @editable
    Pad:trigger_device = trigger_device{}

    @editable
    Seconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        Pad.TriggeredEvent.Subscribe(OnTouched)

    OnTouched(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?]):
            spawn{MarkForSeconds(Player)}

    MarkForSeconds(Player:player)<suspends>:void =
        Key := Player.AddTag(invincible_tag{})
        defer:
            if (Player.RemoveTag[Key]) {}
        Sleep(Seconds)

    # Called by the code that decides damage
    IsInvincible<public>(Player:player)<transacts><decides>:void =
        Player.ContainsTag[invincible_tag]
```

The `tag_key` returned by `AddTag` refers to the one tag you just added. `RemoveTag[Key]` removes only that one, even if other code added the same mark. Touching the trigger twice in the example adds two marks, and the player stays invincible until the last one is removed.

## Choosing how to remove
| Code | What is removed |
| --- | --- |
| `RemoveTag[Key]` | The one tag that `AddTag` returned the key for |
| `RemoveAllTags[door_tag]` | All `door_tag` marks and their child tags |
| `RemoveAllTagsExcept[door_tag]` | Everything except `door_tag` and its child tags |

To clean up what you added, use `RemoveTag`. `RemoveAllTags` also deletes marks added by other code.

All of them fail when there is nothing to remove. If that is fine, write `if (X.RemoveTag[Key]) {}`.

## Behavior and notes
- `ContainsTag[]` with a parent type succeeds when only a child tag is present. The reverse fails.
- With an empty array, `ContainsAllTags[]` succeeds and `ContainsAnyTag[]` fails. Decide what empty should mean if you build the array at runtime.
- `RemoveAllTagsExcept[array{}]` means "keep nothing" and removes everything.
- A `tag_key` works only on the object it came from. Passed to another entity, it fails (v44.00).
- A `player` and the `entity` of the character are separate and hold separate tags. Tags on the character do not survive a respawn ([entities of a player](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)).

## Declaration
```verse
# An interface representing a mutable collection of tags.
has_tags<native><public> := interface<epic_internal>:
    # Adds a `tag` instance to this container. Returns a `tag_key` that is uniquely associated with the added instance.
    AddTag<native_callable><public>(Tag:tag)<transacts>:tag_key

    # Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
    RemoveTag<native_callable><public>(Key:tag_key)<transacts><decides>:void

    # Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTags<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<native_callable><public>(tag_types:[]castable_subtype(tag))<transacts><decides>:void

    # Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
    ContainsTag<native_callable><public>(tag_type:castable_subtype(tag))<decides><reads>:void

    # Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    # Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Functions
| Function | Description |
| --- | --- |
| `AddTag` | Adds a tag and returns the `tag_key` for it. |
| `RemoveTag` | Removes the tag of a `tag_key`. Fails if it is not there. |
| `RemoveAllTags` | Removes all tags of a type. Fails if there are none. |
| `RemoveAllTagsExcept` | Removes all tags except the given type or array of types. Fails if nothing is removed. |
| `ContainsTag` | Succeeds if a tag of the type is present. |
| `ContainsAllTags` | Succeeds if tags of all given types are present. |
| `ContainsAnyTag` | Succeeds if a tag of any given type is present. |

## Related
- [tag (defining and searching)](../tag/README.md)
- [Player states with tags](../../../uefn/02_SceneGraphDesign/PlayerStateTags.md)
