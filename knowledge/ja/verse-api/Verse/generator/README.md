# generator

> 要約: エンジンの検索が返す、`for`で1つずつ取り出すための並びです。数を数えたりインデックスで取ったりするときは、先に配列へ移します。
> 対象: UEFN v44.10 ／ モジュール: 組み込み（`using`は不要）

## 使いどころ
`FindDescendantEntities`や`FindOverlapHits`などの検索関数の戻り値として受け取ります。自分のコードで作ることはできません。自作の関数で一覧を返すときは、普通の配列（`[]entity`など）を使います。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SpatialMath }

coin_tag<public> := class(tag){}

# コインを子に持つ entity に付ける
coin_finder_component<public> := class<final_super>(component):

    # 1 つずつ見れば済むので、generator をそのまま回す
    FindNearest<public>(From:vector3)<transacts><decides>:entity =
        var Nearest:?entity = false
        var NearestDistance:float = Inf
        for:
            Coin : Entity.FindDescendantEntitiesWithTag(coin_tag)
            CoinDistance := Distance(From, Coin.GetGlobalTransform().Translation)
            CoinDistance < NearestDistance
        do:
            set Nearest = option{Coin}
            set NearestDistance = CoinDistance
        Nearest?

    # 数が要るので、先に配列へ移す
    CountCoins<public>()<transacts>:int =
        Coins := for (Coin : Entity.FindDescendantEntitiesWithTag(coin_tag)):
            Coin
        Coins.Length
```

受け取った後にすることで選びます。最後まで見て1つに絞る、全部に同じことをする、というだけなら、そのまま`for`で回します。数、最初の1つ、インデックスのどれかが要るなら配列に移します。

配列にしておけば、同じ結果を何度でも使えます。検索の関数を呼び直すと、そのたびに探し直しになります。

## できることとできないこと
| 書き方 | 結果 |
| --- | --- |
| `for (Item : Found)` | 使える。条件での絞り込み、`Mesh := mesh_component[Item]`のようなキャスト、`for`の入れ子も書ける |
| `for (Item : Found) { Item }` | 同じ要素の配列になる |
| 引数や戻り値の型に`generator(entity)`と書く | 使える。`generator(mesh_component)`は`generator(component)`の引数に渡せる |
| `Found.Length` | エラー3506 |
| `Found[0]` | エラー3509 |
| 配列を`generator(t)`の引数に渡す | エラー3509 |
| `generator(t)`を`[]t`の変数に入れる | エラー3510 |
| `sync`・`race`・`rush`で回す | エラー3552（配列でも同じ） |

## 動きと注意点
**`I -> X`の`I`は番号になりません。** 配列では`I`がインデックスですが、`generator`では`I`も`X`も要素です。書いただけではエラーにならず、`I`を数として使った所で初めてエラー3509になります。番号が要るときは、配列に移してから回します。

**順番は、関数の説明に書いてある物だけを頼りにします。** `FindSweepHits`は近い順と決まっていますが、子を探す関数の説明に順番の決まりはありません。並べたいときは、配列に移してから自分で並べ替えます。

## 宣言
組み込みの型なので、`using`は要りません。要素の型を丸かっこで書きます。

```verse
generator(t)
```

## generatorを返す関数（v44.10）
| 関数 | 要素の型 |
| --- | --- |
| `FindDescendantEntities(entity_type)`、`FindAncestorEntities(entity_type)` | 渡した`entity`の型 |
| `FindDescendantEntitiesWithComponent(…)`、`FindAncestorEntitiesWithComponent(…)` | `entity` |
| `FindDescendantComponents(component_type)`、`FindAncestorComponents(component_type)` | 渡した`component`の型 |
| `FindDescendantEntitiesWithTag(…)`、`FindAncestorEntitiesWithTag(…)` | `entity` |
| `FindOverlapHits(…)` | `overlap_hit` |
| `FindSweepHits(…)` | `sweep_hit` |
| `FindCreativeObjectsWithTag(…)` | `creative_object_interface` |
| インベントリの`FindItems()` | `entity` |
| インベントリの`FindInventories()` | `inventory_component` |

## 関連
- [文法の側から見たgenerator](../../../verse-language/generator.md)
- [entity](../entity/README.md)
