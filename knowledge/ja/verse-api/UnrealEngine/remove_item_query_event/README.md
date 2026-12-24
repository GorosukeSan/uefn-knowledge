# remove_item_query_event

> 要約: アイテムがインベントリから出る直前に「出してよいか」を尋ねてくるイベントです。断ると、捨てることも取り上げることもできなくなります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
呪いの装備のように、手放せないアイテムを作る場合に使います。受け取り方は[add_item_query_event](../add_item_query_event/README.md)と同じで、こちらはアイテムのentityに付けたcomponentにも届きました（v44.00）。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

cursed := class<computes>(remove_item_error){}

# 手放せないアイテム（item_component と同じ entity に付ける）
cursed_item_component<public> := class<final_super>(component):
    Reject:cursed = cursed{}
    var Locked:logic = true

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Locked?
            Query := remove_item_query_event[SceneEvent]
        then:
            Query.AddError(Reject)
        false

    # 回収する前に呼ぶ
    Unlock<public>():void =
        set Locked = false
```

## 動きと注意点
断るのは、プレイヤーが捨てるときだけではありません。自分のコードの`RemoveItem`も同じように止まります。回収する前に外せるよう、例の`Unlock`のような切り替えを必ず用意してください。

捨てられたくないだけなら、断るより、落ちた後に戻す方が扱いやすいです（[アイテムの保持とドロップ](../../../uefn/04_Gameplay_Platform/CustomItemRetentionAndDrop.md)）。

## 宣言
```verse
# Can be used to veto item removal. Sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
remove_item_query_event<native><public> := class<epic_internal>(scene_event):
    Item<native><public>:item_component

    Inventory<native><public>:inventory_component

    var<private> Errors<native><public>:[]remove_item_error = external {}

    AddError<public>(Error:remove_item_error):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Item` | `item_component` | 出ようとしているアイテム。 |
| `Inventory` | `inventory_component` | 今入っているインベントリ。 |
| `Errors` | `[]remove_item_error` | これまでに断った理由の一覧。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddError` | 理由を渡して断ります。 |
