# particle_system_component

> 要約: エンティティの位置に `particle_system` をスポーンするコンポーネント（`enableable` を実装）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to spawn a `particle_system` at the location of this entity. The `particle_system` will simulate while the `particle_system_component` is in the scene.
# 
# Dependencies:
# * `transform_component` on the entity positions the `particle_system`.
particle_system_component<native><public> := class<final_super><epic_internal>(component, enableable):
    # Enables the simulation and rendering of this `particle_system`.
    Enable<override><native>():void

    # Disables the simulation and rendering of this `particle_system`.
    Disable<override><native>():void

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @editable
    # Controls if the `particle_system_component` should start enabled.
    var<private> Enabled<native><public>:logic = external {}

    Play<native><public>()<predicts>:void

    Stop<native><public>()<predicts>:void

    @editable
    # Controls if the `particle_system_component` should play the simulation automatically when added to the scene, or when enabled from a disabled state.
    var<private> AutoPlay<native><public>:logic = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Enabled` `@editable` | `var<private> Enabled<native><public>:logic = external {}` | Controls if the `particle_system_component` should start enabled. |
| `AutoPlay` `@editable` | `var<private> AutoPlay<native><public>:logic = external {}` | Controls if the `particle_system_component` should play the simulation automatically when added to the scene, or when enabled from a disabled state. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables the simulation and rendering of this `particle_system`. |
| [Disable](Disable.md) | Disables the simulation and rendering of this `particle_system`. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it’s disabled. |
| [Play](Play.md) |  |
| [Stop](Stop.md) |  |

## 仕様
- UEFN 実機の記録: 再生中かどうかを返す API は無く、`Stop → Play` の後に読めるのは `IsEnabled` と `AutoPlay` だけ（レベルにパーティクルを置いたときは未確認）。

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }

Describe(P:particle_system_component):string =
    if (P.Enabled?, P.AutoPlay?) then "enabled + autoplay" else "other"
```
