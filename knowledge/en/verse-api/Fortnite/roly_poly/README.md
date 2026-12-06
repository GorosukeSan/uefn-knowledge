# roly_poly

> Summary: Roly Poly spawned from the 'roly_poly_spawner_device'
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Roly Poly spawned from the 'roly_poly_spawner_device'
roly_poly<public> := class<concrete><final>(positional, healthful, healable, damageable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Energy` | `var Energy<public>:float = external {}` | Set/Get the Energy level of the spawned Roly Poly. Energy will be clamped to 0 - 100. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetTransform](GetTransform.md) | Returns the transform of the Roly Poly |
| [GetHealth](GetHealth.md) | Returns the health state of the Roly Poly. This value will be between 0.0 and 'GetMaxHealth' |
| [SetHealth](SetHealth.md) | Sets the health state of the Roly Poly to 'Health'. * Health state will be clamped between 1.0 and 'GetMaxHealth'. * Hea |
| [GetMaxHealth](GetMaxHealth.md) | Returns the maximum health of the Roly Poly. This value will be between 1.0 and 9999.0. |
| [SetMaxHealth](SetMaxHealth.md) | Sets the maximum health state of the Roly Poly. * MaxHealth will be clamped between 1.0 and 9999.0. * Current health sta |
| [Heal](Heal.md) | Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing. Use 'Heal(:healing_ar |
| [HealedEvent](HealedEvent.md) | Signaled when healing is applied to the Roly Poly. |
| [Damage](Damage.md) | Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage. Use 'Damage(:damage_ |
| [DamagedEvent](DamagedEvent.md) | Signaled when damage is applied to the Roly Poly. |
| [SetFrightened](SetFrightened.md) | Set the Frightened status of the Roly Poly. * Setting to true will frighten the Roly Poly. * Setting to false will sooth |
