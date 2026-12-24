# classifiable_subset

> 要約: いろいろな型の物をまとめて入れておき、「この型の物は入っているか」と型で聞ける集合です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
持ち物やバフのように、種類をクラスで分けている物に向いています。配列でも`for`でキャストしながら探せますが、これなら`Contains[sword]`の1行で済みます。

`@experimental`なので、公開する島では使えません。公開する物では、配列と`for`で同じことをします。

## 使い方
`MakeClassifiableSubset`に配列を渡して作ります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

weapon := class<castable>{}
sword := class(weapon){}
bow := class(weapon){}

ShowWeapons():void =
    Owned := MakeClassifiableSubset(array{sword{}, sword{}})
    Found := MakeClassifiableSubset(array{bow{}})
    # 2 つの集合を合わせる
    All := Owned + Found
    if (All.ContainsAll[array{sword, bow}]):
        Print("剣と弓がそろった")
```

派生クラスも数に入ります。`sword`が`weapon`を継承していれば、`Contains[weapon]`でも見つかります。

## 動きと注意点
- 中身は変えられません。増やすときは`+`で合わせた新しい集合を作ります。
- 空の配列を渡すと、`ContainsAll[]`は成功し、`ContainsAny[]`は失敗します（v44.00）。

## 宣言
```verse
@experimental
# A `classifiable_subset` is a container that holds a set of elements. A classifiable_subset can hold multiple elements of the same type.
classifiable_subset<native><public>(element_type:type) := class<final><computes><internal>:
    (/Verse.org/Verse/classifiable_subset:)Verse_classifiable_subset_Variance<private>():tuple(element_type, element_type, element_type) = external {}

    # Temporary function for constraining variance correctly.
    CovarianceConstraint<protected>():?element_type = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Contains`（拡張） | その型か、派生した型の物が入っていれば成功する |
| `ContainsAll`（拡張） | 渡した型が全部入っていれば成功する |
| `ContainsAny`（拡張） | 渡した型のどれかが入っていれば成功する |
| `FilterByType`（拡張） | その型の物だけを集めた、新しい集合を返す |

## 関連
- [tag_view](../tag_view/README.md)
