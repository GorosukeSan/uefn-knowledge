# fort_strafeable

> 要約: Implemented by movement components whose ground speed depends on the angle between the movement direction and the character's facing. Applies while jogging or running; walking keeps full speed.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Implemented by movement components whose ground speed depends on the angle between the movement direction and the character's facing. Applies while jogging or running; walking keeps full speed.
fort_strafeable<native><public> := interface<epic_internal>:
    var<private> SidewaysSpeedModifier<public>:float

    SetSidewaysSpeedModifier<public>(NewSidewaysSpeedModifier:float)<transacts>:void

    var<private> BackwardSpeedModifier<public>:float

    SetBackwardSpeedModifier<public>(NewBackwardSpeedModifier:float)<transacts>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SidewaysSpeedModifier` | `var<private> SidewaysSpeedModifier<public>:float` |  |
| `BackwardSpeedModifier` | `var<private> BackwardSpeedModifier<public>:float` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md) |  |
| [SetBackwardSpeedModifier](SetBackwardSpeedModifier.md) |  |

## 実機での挙動
（未検証）
