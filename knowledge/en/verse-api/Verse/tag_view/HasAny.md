# tag_view.HasAny

> Summary: Checks if this container contains ANY of the tags in the specified container, also checks against parent tags {"A.1"}.HasAny({"A","B"}) will return True, {"A"}.HasAny({"A.1","B"}) will return False If InTags is empty/invalid it will always return False.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Checks if this container contains ANY of the tags in the specified container, also checks against parent tags {"A.1"}.HasAny({"A","B"}) will return True, {"A"}.HasAny({"A.1","B"}) will return False If InTags is empty/invalid it will always return False.
HasAny<public>(InTags:[]tag)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTags().HasAny[empty] / [a,b] on a device with no tags` → `emptyArray=fail none=fail`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

fire_tag := class(tag){}
ice_tag := class(tag){}

HasEither(View:tag_view, Fire:fire_tag, Ice:ice_tag)<reads><decides>:void =
    View.HasAny[array{Fire, Ice}]
```
