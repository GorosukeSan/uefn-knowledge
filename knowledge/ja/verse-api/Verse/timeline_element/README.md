# timeline_element
> 要約: [timeline](../timeline/README.md)に載せる要素の基底クラスです。点と区間の2種類があります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
このクラスを直接継承することは、ふつうありません。ある瞬間に1回だけ動かすなら[timeline_element_point](../timeline_element_point/README.md)、始まりと終わりがあるなら[timeline_element_span](../timeline_element_span/README.md)を継承します。

`GetElements`で返ってきた要素を見分けるときは、`timeline_element_point[Element]`のようにキャストします。

## 動きと注意点
同じ時刻に重なったとき、`Begin`と`Update`は`Order`の小さい順に、`End`は大きい順に呼ばれます。先に始めたものほど後に終わる、入れ子の順番です。

`Order`の型は`rational`ですが、`Order := 2`のように整数をそのまま書けます。`2/1`は失敗することがある割り算として扱われるので、そのままでは書けません（3512）。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Order` | `rational` | 同じ時刻の中での順番。小さい方が先に始まる。 |

## 関連
- [timeline](../timeline/README.md)
- [timeline_element_point](../timeline_element_point/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
