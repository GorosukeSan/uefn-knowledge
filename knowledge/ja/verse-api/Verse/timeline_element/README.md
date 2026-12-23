# timeline_element

> 要約: タイムラインに追加できる要素の抽象クラス（`cancelable` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# Abstract definition of any element that can be added to a timeline.See timeline_element_point and timeline_element_span.
timeline_element<native><public> := class<abstract>(cancelable):
    @editable
    # Defines how this element's behavior should be ordered along with other elements on the same timeline.Element Begin/Update functions are sorted in ascending order using `Order`, while End functions are sorted in descending order.
    Order<native><public>:rational = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Order` `@editable` | `Order<native><public>:rational = external {}` | Defines how this element's behavior should be ordered along with other elements on the same timeline.Element Begin/Update functions are sorted in ascending orde |

## 仕様
- モジュールは `/Verse.org/Timeline`。Fortnite 側の具体クラス（`fort_ability_timeline_element_point` など）が、これを継承して `concrete` にしている（digest）。UEFN 実機の記録はそれらで確認している。

## 例
```verse
using { /Verse.org/Timeline }

Describe(E:timeline_element):string =
    if (timeline_element_span[E]) then "span"
    else if (timeline_element_point[E]) then "point"
    else "other"
```
