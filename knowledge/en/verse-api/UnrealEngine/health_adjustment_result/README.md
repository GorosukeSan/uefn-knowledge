# health_adjustment_result
> Summary: What damage or healing actually did. You get it from `Event.Result` after sending, and from `OnDamaged` and `OnHealed`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## How to use it
Add up `Results` for the total damage dealt.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }

# Total amount lost, from the result delivered by OnDamaged
TotalDamage(Result:health_adjustment_result)<transacts>:float =
    var Total:float = 0.0
    for (Part : Result.Results):
        set Total += Part.HealthDelta
    Total
```

Results are split per pool, so losing both shield and health gives two entries. The amounts are what remained after every [modifier](../health_adjustment_modifier/README.md).

Damage that a modifier reduced to 0 is still recorded, as an entry of 0.

What did not fit is in `Excess`, with the multipliers divided back out, so it is on the scale of the amount you sent. You could use it for effects such as "break apart dramatically if 50 or more is left over".

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The outcome of a processed health adjustment event.
health_adjustment_result<native><public> := class<final><concrete>:
    var Results<native><public>:[]health_adjustment_result_entry = external {}

    var Excess<native><public>:[]health_adjustment_entry = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Results` | `[]health_adjustment_result_entry` | What each pool took ([health_adjustment_result_entry](../health_adjustment_result_entry/README.md)). |
| `Excess` | `[]health_adjustment_entry` | What fit into no pool. |
