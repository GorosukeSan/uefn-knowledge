# equip_item_query_event

> 要約: アイテムを構える直前に「装備してよいか」を尋ねてくるイベントです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
持ってはいられるが、条件がそろうまで構えられない武器を作れます。レベル不足、充電中、チーム専用、といった制限です。拾わせたくないだけなら[add_item_query_event](../add_item_query_event/README.md)で断ります。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

charging := class<computes>(equip_item_error){}

# 充電が済むまで構えられない（item_component と同じ entity に付ける）
charged_item_component<public> := class<final_super>(component):
    @editable
    ChargeSeconds:float = 10.0

    Reject:charging = charging{}
    var Ready:logic = false

    OnSimulate<override>()<suspends>:void =
        Sleep(ChargeSeconds)
        set Ready = true

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Query := equip_item_query_event[SceneEvent]
            not Ready?
        then:
            Query.AddError(Reject)
        false
```

アイテムのentityに付けたcomponentにも、インベントリのentityに付けたcomponentにも届きました。断ると`IsEquipped[]`は失敗したままです（v44.00）。`CanEquip`で調べただけでも届くので、ここでは判定だけをします。

## 宣言
```verse
# When equipping an item, 'equip_item_query_event' can be used to veto the equip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
equip_item_query_event<native><public> := class(scene_event):
    Item<native><public>:item_component

    var<private> Errors<native><public>:[]equip_item_error = external {}

    AddError<public>(Error:equip_item_error):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Item` | `item_component` | 構えようとしているアイテム。 |
| `Errors` | `[]equip_item_error` | これまでに断った理由の一覧。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddError` | 理由を渡して断ります。 |
