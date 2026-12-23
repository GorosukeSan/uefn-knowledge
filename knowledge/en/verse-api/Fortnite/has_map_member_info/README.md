# has_map_member_info

> Summary: Per member settings for a `map_layer`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Per member settings for a `map_layer`.
has_map_member_info<native><public> := interface(member_info_interface):
    @available {MinUploadedAtFNVersion := 4400}
    # Appearance for this member instead of the layer appearance. Unset uses the layer appearance. An appearance with a `NaN`, `Inf` or `-Inf` value, or with a zoom factor that is not greater than `0.0`, is ignored, the member gets the layer appearance.
    Appearance<public>:?map_appearance = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Appearance` | `Appearance<public>:?map_appearance = external {}` | Appearance for this member instead of the layer appearance. Unset uses the layer appearance. An appearance with a `NaN`, `Inf` or `-Inf` value, or with a zoom f |

## Behavior in the editor
- v44.00: setting scale 12 and opacity 0.5 in a member's Appearance displayed it with the member's look, not the layer default (visual check only).
