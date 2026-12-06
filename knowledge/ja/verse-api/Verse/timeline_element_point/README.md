# timeline_element_point

> 要約: 時間軸上の 1 点を表す要素（Time）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that occupies a single point in time.Guaranteed to only update once when updated with continuous update ranges.
timeline_element_point<native><public> := class<abstract>(timeline_element):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Time` `@editable` | `var<private> Time<native><public>:float` | The time of this point. May be +/-Inf.NaN will never be updated or queried. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetTime](SetTime.md) | Sets this point's time. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_ability_damage_point{} に SetTime(0.75) して Time と Amount の既定値` → `damagePoint time=0.750000 amount=100.000000`
