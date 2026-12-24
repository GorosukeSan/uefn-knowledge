# classifiable_subset

> 要約: 型で問い合わせられる要素の集まり（@experimental）。MakeClassifiableSubset で作り、+ で合わせられる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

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
| [CovarianceConstraint](CovarianceConstraint.md) | 変性を正しく制約するための一時的な関数。要素型 `element_type` のオプションを返す。 |
| [Contains](Contains.md)（拡張） | その型（または子クラス）の要素が入っていれば成功する（@experimental）。 |
| [ContainsAll](ContainsAll.md)（拡張） | 配列の型が全部入っていれば成功。 |
| [ContainsAny](ContainsAny.md)（拡張） | 配列の型のどれかが入っていれば成功。 |
| [FilterByType](FilterByType.md)（拡張） | 指定した型（と派生）の要素だけの集合を返す。 |

## 実機での挙動
- v44.00: `空の集合、{a} + {parent} の和集合で Contains` → `empty.tag=f union.a=t union.parent=t union.child=f`
