# stackable_component
> 要約: 同じ種類のアイテムを1つにまとめて、「弾 30個」のように数で持てるようにするcomponentです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
この型は元になる抽象クラスです。アイテムに付けるのは[basic_stackable_component](../basic_stackable_component/README.md)で、数を読む・増やす・分けるといった操作は、どちらもここの関数で行います。まとまり方を自分で決めたいときだけ、この型から派生して`Split`と`CanMergeInto`を書きます。

武器のように1つずつ持つ物には要りません。

## 使い方
数を減らしてから効果を出す、消耗品の使い方です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# アイテムの entity から Amount 個使う。足りなければ失敗し、1個も減らない
UseItems(Item:entity, Amount:int)<transacts><decides>:void =
    Amount > 0
    Stack := Item.GetComponent[stackable_component]
    Stack.StackSize >= Amount
    Stack.SetStackSize(Stack.StackSize - Amount)

# 呼ぶ側: 使えたときだけ効果を出す
DrinkPotion(Item:entity):void =
    if (UseItems[Item, 1]):
        Print("回復した")
        RemoveIfEmpty(Item)
    else:
        Print("足りない")

# 使い切ったら、インベントリからも外す
RemoveIfEmpty(Item:entity):void =
    if:
        Stack := Item.GetComponent[stackable_component]
        Stack.StackSize <= 0
        Inventory := Item.GetComponent[item_component].GetParentInventory[]
    then:
        Inventory.RemoveItem(Item)
```

`StackSize`は外から書き換えられないので、変えるときは`SetStackSize`を呼びます。この関数は、負の数や上限を超えた数を渡すと、**エラーも出さずに何もしません**。先に自分で足りるかを調べているのはそのためです。0は渡せますが、数が0になるだけなので、例では`RemoveItem`でインベントリからも外しています。

## 動きと注意点
### 上限
`MaxStackSize`が`false`なら、何個でも入ります。`basic_stackable_component`の上限はデフォルトで1なので、まとめたいアイテムでは必ず設定します（v44.00）。

`SetMaxStackSize`で上限を下げても、今の数は減りません。8個のときに上限を5にしても8個のままでした。`?ClampStackSize := true`を付けると、新しい上限に収まります（v44.00）。

### まとめる
`A.MergeInto[B]`は、AをBへ入れます。入り切らない分はAに残ります。Aの5個を、あと1個しか入らないBへ入れると、Aが4個、Bが3個になりました。全部入ってAが0個になると、Aのentityはシーンから外れます（v44.00）。まとめた後にAを触る処理があるなら、残っているかを確かめてください。

digestは、まとめられるかを両方向で調べるように書いています。`A.CanMergeInto[B]`と`B.CanMergeInto[A]`を並べます。自分自身や、`stackable_component`の無い相手では失敗します。

### 分ける
`Split[Amount]`は、分けた分の新しいentityを返します。`basic_stackable_component`では、分けてできるアイテムのプレハブを設定していないと失敗し、数は減りません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# A component that when attached to an entity allows for it to merge or 'stack' with other entities with compatible components.
stackable_component<native><public> := class<abstract><final_super>(component):
    @editable_number(int) {MinValue := option {1}}
    # The current amount of this entity held in the stack.
    var<private> StackSize<native><public>:int = external {}

    @editable
    # The maximum amount this component can hold. If unset, it holds an unlimited amount.
    var<private> MaxStackSize<native><public>:?int = external {}

    # Sets the stack size of this component. If the provided stack size is invalid, e.g. negative or exceeding MaxStackSize, stack size will not change.
    SetStackSize<final><native><public>(NewStackSize:int)<transacts>:void

    # Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize is true, StackSize will be clamped to NewMaxStackSize.
    SetMaxStackSize<final><native><public>(NewMaxStackSize:?int, ?ClampStackSize:logic = external {})<transacts>:void

    Split<native_callable><public>(Amount:int)<transacts><decides>:entity

    # Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. Note that merging should be checked in both directions!
    CanMergeInto<native_callable><public>(TargetEntity:entity)<decides><reads>:void = external {}

    # Attempts to merge this entity into the specified entity. Fails if entities cannot be merged.
    #  If TargetAmount is specified, only that amount will try to be merged into this entity. By default, the entire stack will try to merge.
    #  If the specified amount is invalid, the merge will fail.
    MergeInto<native_callable><public>(TargetEntity:entity, ?TargetAmount:?int = external {})<transacts><decides>:void = external {}

    ChangeStackSizeEvent<native><final><public>:listenable(change_stack_size_result) = external {}

    ChangeMaxStackSizeEvent<native><final><public>:listenable(change_max_stack_size_result) = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StackSize` | `int` | 今の数。読むだけ。デフォルトは1。 |
| `MaxStackSize` | `?int` | まとめられる上限。`false`なら無制限。 |
| `ChangeStackSizeEvent` | `listenable(change_stack_size_result)` | 数が変わったときに届く。前と後の数が入っている（[change_stack_size_result](../change_stack_size_result/README.md)）。 |
| `ChangeMaxStackSizeEvent` | `listenable(change_max_stack_size_result)` | 上限が変わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetStackSize` | 数を変える。範囲の外なら何もしない。 |
| `SetMaxStackSize` | 上限を変える。`?ClampStackSize := true`で、今の数も収める。 |
| `CanMergeInto` | 相手へまとめられるなら成功する。 |
| `MergeInto` | 相手へまとめる。`?TargetAmount`で数を決められる。できなければ失敗する。 |
| `Split` | 指定した数を分けて、新しいentityで返す。できなければ失敗する。 |
| `OnBeginSimulation`、`OnEndSimulation` | componentの始まりと終わりの処理。外した後も数は残っている。 |

## 関連
- [basic_stackable_component](../basic_stackable_component/README.md)
- [アイテムの設計（数を数える）](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)
