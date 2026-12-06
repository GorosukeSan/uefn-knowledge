# InterpolationTypes（モジュール直下の関数・値）

> 要約: `InterpolationTypes` モジュール。`Linear`（一定速度）や `Ease`（ゆっくり始まり加速してゆっくり終わる）など、アニメーションの補間方法を値として持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `Linear` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)Linear<public>:cubic_bezier_parameters = external {}` | `Linear` animations move at a constant speed. |
| `Ease` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)Ease<public>:cubic_bezier_parameters = external {}` | `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is slightly slower at the end than the start. |
| `EaseIn` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)EaseIn<public>:cubic_bezier_parameters = external {}` | `EaseIn` animations start slow, then speed up towards the end. |
| `EaseOut` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)EaseOut<public>:cubic_bezier_parameters = external {}` | `EaseOut` animations start fast, then slow down towards the end. |
| `EaseInOut` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)EaseInOut<public>:cubic_bezier_parameters = external {}` | `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric. |

## 関数
