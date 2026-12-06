# fort_projectile_component

> 要約: 発射物の挙動を定義する基底の `component`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# The base projectile component defining its behavior.
fort_projectile_component<native><public> := class<final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Speed` `@editable` | `var<private> Speed<native><public>:float = external {}` | Speed the projectile travels (cm/s). |
| `Range` `@editable` | `var<private> Range<native><public>:float = external {}` | Distance before the projectile is cleared from the scene (cm). |
| `Gravity` `@editable` | `var<private> Gravity<native><public>:float = external {}` | Fall rate (cm/s^2). 0 = no gravity. |
| `LifetimeAfterStop` `@editable` | `var<private> LifetimeAfterStop<native><public>:float = external {}` | How long (seconds) the projectile stays in the world after it stops before it despawns. |
| `OnImpactEvent` | `OnImpactEvent<native><final><public>:listenable(projectile_impact_result) = external {}` | Event that is signaled upon impact |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetInstigator](GetInstigator.md) | The entity that fired this projectile. |
| [GetSource](GetSource.md) | The entity this projectile originated from (e.g. the weapon/launcher or ability effect). |
| [SetSpeed](SetSpeed.md) |  |
| [SetRange](SetRange.md) |  |
| [SetGravity](SetGravity.md) |  |
| [SetLifetimeAfterStop](SetLifetimeAfterStop.md) |  |
| [HandleCollision](HandleCollision.md) | Method to tell the component a collision happened |
