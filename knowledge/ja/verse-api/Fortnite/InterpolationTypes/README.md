# InterpolationTypes（モジュール直下の関数・値）

> 要約: `InterpolationTypes` モジュール。`Linear`（一定速度）や `Ease`（ゆっくり始まり加速してゆっくり終わる）など、アニメーションの補間方法を値として持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `Linear` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)Linear<public>:cubic_bezier_parameters = external {}` | `Linear`のアニメーションは一定の速さで動く。 |
| `Ease` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)Ease<public>:cubic_bezier_parameters = external {}` | `Ease`のアニメーションは、ゆっくり始まり、速くなり、ゆっくり終わる。終わりの速さは始まりより少し遅い。 |
| `EaseIn` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)EaseIn<public>:cubic_bezier_parameters = external {}` | `EaseIn`のアニメーションは、ゆっくり始まり、終わりに向かって速くなる。 |
| `EaseOut` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)EaseOut<public>:cubic_bezier_parameters = external {}` | `EaseOut`のアニメーションは、速く始まり、終わりに向かって遅くなる。 |
| `EaseInOut` | `(/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes:)EaseInOut<public>:cubic_bezier_parameters = external {}` | `EaseInOut`のアニメーションは`Ease`に似ているが、始まりと終わりの速さが対称になる。 |

## 関数
