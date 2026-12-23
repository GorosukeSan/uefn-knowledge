# timeline_element_point

> 要約: 時間軸上の 1 点を表す要素（Time）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that occupies a single point in time.Guaranteed to only update once when updated with continuous update ranges.
timeline_element_point<native><public> := class<abstract>(timeline_element):
    @available {MinUploadedAtFNVersion := 4410}
    @editable
    # Indicates whether this point should be updated when thetimeline is being updated in a forwards direction
    CanUpdateForwards<native><public>:logic = external {}

    @available {MinUploadedAtFNVersion := 4410}
    @editable
    # Indicates whether this point should be updated when thetimeline is being updated in a backwards direction
    CanUpdateBackwards<native><public>:logic = external {}

    @editable
    @editable {}
    # The time of this point. May be +/-Inf.NaN will never be updated or queried.
    var<private> Time<native><public>:float

    # Sets this point's time.
    SetTime<native><public>(NewTime:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4410}
    # Called when the timeline is updated with a range that overlaps this point.Returns an optional interrupt reason that prematurely terminates the current update loop when set.
    Update<native><native_callable><public>():?timeline_update_interrupt
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanUpdateForwards` `@editable` | `CanUpdateForwards<native><public>:logic = external {}` | Indicates whether this point should be updated when thetimeline is being updated in a forwards direction |
| `CanUpdateBackwards` `@editable` | `CanUpdateBackwards<native><public>:logic = external {}` | Indicates whether this point should be updated when thetimeline is being updated in a backwards direction |
| `Time` `@editable` | `var<private> Time<native><public>:float` | The time of this point. May be +/-Inf.NaN will never be updated or queried. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetTime](SetTime.md) | Sets this point's time. |
| [Update](Update.md) | Called when the timeline is updated with a range that overlaps this point.Returns an optional interrupt reason that prem |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_ability_damage_point{} に SetTime(0.75) して Time と Amount の既定値` → `damagePoint time=0.750000 amount=100.000000`

## 仕様
- UEFN 実機の記録: `SetTime(2.5)` → 2.5、`SetTime(-1.0)` → -1（負の値も入る）。
- UEFN 実機の記録: ダメージ点（`fort_ability_damage_point`）に `SetTime(0.75)` すると `Time` = 0.75。`Amount` の既定値は 100。
- UEFN 実機の記録: 初期化で `Time := -2`（別の派生で -4）、`SetTime` に -1 / -Inf / NaN を入れても、そのまま `Time` に入る。

## 例
```verse
using { /Verse.org/Timeline }

Peek(P:timeline_element_point):float =
    P.Time
```
