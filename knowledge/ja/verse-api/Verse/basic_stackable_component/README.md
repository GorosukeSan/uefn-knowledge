# basic_stackable_component

> 要約: アイテムをスタックして「ポーション 3個」のように持てるようにする、標準のcomponentです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
ポーション、弾、素材など、同じ物をいくつも持つアイテムに付けます。数を読む・減らす操作は、継承元の[stackable_component](../stackable_component/README.md)で説明しています。

## 使い方
最初の数と上限を決めて、アイテムに足します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

potion := class<concrete>(held_item_template){}

MakePotions(Count:int):entity =
    Potion := potion{}
    Potion.AddComponents(array:
        basic_stackable_component:
            Entity := Potion
            StackSize := Count
            MaxStackSize := option{10}
    )
    Potion
```

後から分けるアイテムなら、エディタでこのcomponentを付けたプレハブを作り、`split_prefab_type`にそのプレハブ自身を選びます。

## 動きと注意点
`split_prefab_type`を決めないと、`Split[2]`は失敗して数も減りません。デフォルトの`entity`にはstackableが付いていないためで、必ずstackableの付いたプレハブを指定します（v44.00）。

`Split`に今の全部の数を渡すと、新しい物は作られず、自分のentityがそのまま返ります。0、負の数、持っている以上の数では失敗します（v44.00）。

上限のデフォルトは1です。`MaxStackSize`を決めないと、スタックできません。

`CanMergeInto`は、プレハブの型が違うと失敗します。相手が満杯でも成功するので、空きがあるかは別に調べてください（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
basic_stackable_component<native><public> := class(stackable_component):
    @editable
    # The prefab used when this entity merges with another or when it is split into a new instance.
    split_prefab_type<native><public>:castable_concrete_subtype(entity) = external {}

    Split<override>(Amount:int)<transacts><decides>:entity = external {}

    # Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail.
    CanMergeInto<override>(TargetEntity:entity)<decides><reads>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `split_prefab_type` | `castable_concrete_subtype(entity)` | 分けたときに作るプレハブの型。`stackable_component`が付いた物を選びます。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Split` | 指定した数を分けて、新しいentityを返します。 |
| `CanMergeInto` | 相手とまとめられる種類なら成功します。自分自身では失敗します。 |
