# tag_key
> Summary: The key to one tag added with `AddTag`. Use it to remove just that one.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation/Tags`

## When to use it
The same tag can be added to an entity several times. If a poison swamp and a poison arrow both add the poison tag, leaving the swamp must not remove the arrow's. Keep the `tag_key` returned when adding, and you remove only your own.

## How to use it
Adds a status on entering, and removes only its own on leaving.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

poisoned_tag := class(tag){}

poison_swamp := class:
    var Keys:[entity]tag_key = map{}

    OnEnter(Target:entity):void =
        if (not Keys[Target]):
            NewKey := Target.AddTag(poisoned_tag{})
            if (set Keys[Target] = NewKey) {}

    OnLeave(Target:entity):void =
        if (Key := Keys[Target]):
            # Forget the key even if something else already removed the tag
            if (Target.RemoveTag[Key]) {}

            var Rest:[entity]tag_key = map{}
            for (Other -> OtherKey : Keys, Other <> Target):
                if (set Rest[Other] = OtherKey) {}
            set Keys = Rest

    # Call this when the swamp is removed, for those still inside
    Clear():void =
        for (Target -> Key : Keys):
            if (Target.RemoveTag[Key]) {}
        set Keys = map{}
```

## Behavior and notes
Adding the same tag twice to one entity gives different keys, which you can compare with `=`. Keep them in a `map` keyed by the target, as above, to remove the tag from each target separately.

A key works only on the entity it came from, and `RemoveTag` fails for a key already removed. To remove all tags of a kind, use the other functions of [has_tags](../has_tags/README.md).

## Declaration
```verse
@import_as("/*.FVerseTagKey")
# A `tag_key` is the return value from adding a `tag` to a container implementing the `has_tags` interface, and is used to selectively remove such an instance from the same container.
tag_key<native><public> := struct<uht_comparable><internal>:
```

## Related
- [has_tags](../has_tags/README.md)
- [tag](../tag/README.md)
