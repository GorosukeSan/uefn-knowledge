# classifiable_subset

> 要約: 型で問い合わせられる要素の集まり（@experimental）。MakeClassifiableSubset で作り、+ で合わせられる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@experimental
# A `classifiable_subset` is a container that holds a set of elements. A classifiable_subset can hold multiple elements of the same type.
classifiable_subset<native><public>(element_type:type) := class<final><computes><internal>:
    (/Verse.org/Verse/classifiable_subset:)Verse_classifiable_subset_Variance<private>():tuple(element_type, element_type, element_type) = external {}

    # Temporary function for constraining variance correctly.
    CovarianceConstraint<protected>():?element_type = external {}
```

- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_classifiable_subset_Variance](Verse_classifiable_subset_Variance.md) |  |
| [CovarianceConstraint](CovarianceConstraint.md) | Temporary function for constraining variance correctly. |
| [Contains](Contains.md)（拡張） | Succeeds if `element_type` is present in `InSet`. |
| [ContainsAll](ContainsAll.md)（拡張） | Succeeds if all the `element_types` are present in `InSet`. |
| [ContainsAny](ContainsAny.md)（拡張） | Succeeds if any of the `element_types` are present in `InSet`. |
| [FilterByType](FilterByType.md)（拡張） | Returns a new set that contains all the elements in `InSet` that are of type `element_type`. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空の集合、{a} + {parent} の和集合で Contains` → `empty.tag=f union.a=t union.parent=t union.child=f`
