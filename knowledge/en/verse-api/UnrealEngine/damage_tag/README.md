# damage_tag

> Summary: A tag that marks a health change as damage.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
Subclass it to add kinds of damage. When the sender puts one in `Categories`, the receiver can write rules such as halving fire damage only.

```verse
fire_tag := class(damage_tag){}

Entry := health_adjustment_entry:
    HealthDelta := 20.0
    Categories := array{fire_tag{}}
```

When reading a result, cast with `damage_tag[Category]` to recognize any kind of damage. The tag for healing is [healing_tag](../healing_tag/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Categorizes an adjustment or result entry as damage.
damage_tag<native><public> := class(health_adjustment_tag):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [damage_event](../damage_event/README.md)
- [health_adjustment_entry](../health_adjustment_entry/README.md)
