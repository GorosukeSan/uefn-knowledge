# creative_prop

> 要約: 島に配置された、またはスポーンされた Fortnite のプロップ。`creative_object` と `invalidatable` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A Fortnite prop that has been placed or spawned in the island.
creative_prop<native><public> := class<concrete><final>(creative_object, invalidatable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanBeDamaged` | `var CanBeDamaged<public>:logic = external {}` | Enable/disable whether this prop can be damaged. If disabled, the creative prop will not take damage from attacks. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Dispose](Dispose.md) | Destroys the `creative_prop` and remove it from the island. |
| [IsDisposed](IsDisposed.md) | Succeeds if this object has been disposed of either via `Dispose()` or through an external system. |
| [IsValid](IsValid.md) | Succeeds if this object has not been disposed of either via `Dispose()` or through an external system. |
| [SetMesh](SetMesh.md) | Changes the Mesh used by this instance. |
| [SetMaterial](SetMaterial.md) | Changes the Material of the Mesh used by this instance. Optionally can specify which Mesh element index to apply the mat |
| [Show](Show.md) | Shows the `creative_prop` in the world and enable collisions. |
| [Hide](Hide.md) | Hides the `creative_prop` in the world and disable collisions. |
| [GetLinearVelocity](GetLinearVelocity.md) | Returns a ‘creative_prop’s linear velocity in meters/second. |
| [SetLinearVelocity](SetLinearVelocity.md) | Set a ‘creative_prop’s linear velocity in meters/second. Will not do anything if physics is disabled. |
| [ApplyLinearImpulse](ApplyLinearImpulse.md) | Apply a linear impulse to a ‘creative_prop’ with units in Newton*seconds. Will not do anything if physics is disabled. |
| [GetAngularVelocity](GetAngularVelocity.md) | Returns a ‘creative_prop’s angular velocity in radians/second. |
| [SetAngularVelocity](SetAngularVelocity.md) | Set a ‘creative_prop’s angular velocity in radians/seconds. Will not do anything if physics is disabled. |
| [ApplyAngularImpulse](ApplyAngularImpulse.md) | Apply an angular impulse to a ‘creative_prop’ with units in Newton*meter*seconds. Will not do anything if physics is dis |
| [GetMass](GetMass.md) | Returns a ‘creative_prop’s mass in kilograms. |
| [ApplyForce](ApplyForce.md) | Apply a force to a ‘creative_prop’ with units in Newtons. Will not do anything if physics is disabled. |
| [ApplyTorque](ApplyTorque.md) | Apply a torque to a ‘creative_prop’ with units in Newton*meters. Will not do anything if physics is disabled. |
| [GetDynamic](GetDynamic.md) | Get whether a ‘creative_prop’ is dynamic (affected by physics functions). |
| [SetDynamic](SetDynamic.md) | Set whether a ‘creative_prop’ is dynamic (affected by physics functions). Will not do anything if physics is disabled OR |
| [GetAnimationController](GetAnimationController.md)（拡張） | Returns an `animation_controller` used to animate `Prop`. Only a subset of `creative_prop` types can be animated, though |
