# inventory_component

> 要約: アイテムを入れる入れ物のcomponentです。プレイヤーの武器や素材も、自作の宝箱やカバンの中身も、この型を通して出し入れします。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
Verseから武器を渡す、持ち物を調べる、特定のアイテムだけ回収する、といったときに使います。決まったアイテムを配るだけなら、[item_granter_device](../../Fortnite/item_granter_device/README.md)を置く方が簡単です。

入れられるのは[item_component](../item_component/README.md)が付いたentityだけです。付いていないentityを`AddItem`するとエラーが返ります。

## 使い方
次の例は、ボタンを押した人の武器ホットバーにピストルを入れて、そのまま構えさせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人にピストルを 1 丁渡して構えさせる。持ちきれなければ渡さない
pistol_stand_device := class(creative_device):
    @editable
    TakeButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        TakeButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Give(Hotbar, pistol_template{})

    Give(Hotbar:inventory_component, ItemEntity:entity):void =
        Added := Hotbar.AddItem(ItemEntity, ?AllowMergeItems := false)
        if:
            Added.GetSuccess[]
            Item := ItemEntity.GetComponent[item_component]
        then:
            Item.Equip()
        else:
            Print("ピストルを渡せなかった")
```

プレイヤーの持ち物は1つの入れ物ではなく、武器、建築、素材などに分かれて、プレイヤーの子孫に付いています。武器を渡すときは[fort_inventory_weapon_hotbar_component](../../Fortnite/fort_inventory_weapon_hotbar_component/README.md)を探して、そこへ`AddItem`します。

`AddItem`や`RemoveItem`は`result`を返す関数です。いっぱいのときなどはエラーが返るので、変数で受けてから`GetSuccess[]`で確かめます。

## 入れる
### AddItemとAddItemDistribute
`AddItem`は、呼んだ入れ物だけに入れます。`AddItemDistribute`は、中にある入れ物も候補にして入れ先を決めます。

v44.00では、中に入れ物があっても、何もしなければ`AddItemDistribute`は呼んだ入れ物自身に入れました。中の入れ物に入れたいときは、その入れ物側のcomponentで[find_inventory_event](../find_inventory_event/README.md)を受けて、自分を選びます。また、プレイヤーの一番上の入れ物に武器を渡すとエラーになりました。入れ先が決まっているなら、その入れ物を探して`AddItem`する方が確実です。

### 別の入れ物から移す
ほかの入れ物に入っているアイテムを`AddItem`すると、移動になります。元の入れ物では`RemoveItemEvent`、先では`AddItemEvent`が届くので、先に外す必要はありません。すでに入っている物を同じ入れ物へもう一度`AddItem`しても成功しますが、数は増えず、イベントも届きません（v44.00）。

### 1つにまとめる
`?AllowMergeItems`は、重ねられるアイテムを今ある山に足してよいかです。配った分だけ後で回収したいときは`false`にします。山に混ざると、どれが配った物か分からなくなるためです。

## 調べる
| したいこと | すぐ下だけ | 入れ子の中も |
| --- | --- | --- |
| アイテムを並べる | `GetItems` | `FindItems` |
| 入れ物を並べる | `GetInventories` | `FindInventories` |

カバンのように「アイテムでもある入れ物」は、それ自体もアイテム1つに数えます。カバンの中に1つ入っていれば、外から見た`FindItems`は2つです。種類で絞るときは、取り出したentityに目印のcomponentがあるかを見ます。

## 外す
回収するときは[RemoveItem](RemoveItem.md)を使います。`RemoveFromParent`でentityを外すだけでは、`GetItems`に残ったままになります。

## 宣言
```verse
# Inventory components hold items. An entity with an inventory component can be considered to have an inventory.
# The inventory component controls which items can enter or exit.
# They also determine whether an item can be equipped.
inventory_component<native><public> := class<final_super>(component):
    @available {MinUploadedAtFNVersion := 4000}
    OnReceive<override><native>(SceneEvent:scene_event):logic

    @available {MinUploadedAtFNVersion := 3800}
    # Adds the item to this inventory only, ignoring sub-inventories. Fails if no items could be added.
    AddItem<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)

    @available {MinUploadedAtFNVersion := 3800}
    # Adds the item to this inventory, including sub-inventories. Fails if no items could be added.
    AddItemDistribute<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)

    @available {MinUploadedAtFNVersion := 3800}
    # Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
    RemoveItem<native><final><public>(Item:entity)<transacts>:result(remove_item_result, []remove_item_error)

    # Returns a list of items within this inventory only.
    GetItems<native><final><public>()<reads>:[]entity

    # Returns a list of items (of a specific type) within this inventory only.
    GetItems<native><final><public>(Type:castable_subtype(item_component))<reads>:[]entity

    @available {MinUploadedAtFNVersion := 2930}
    # Returns a list of all items within this inventory and its descendant inventories.
    FindItems<native><final><public>()<reads>:generator(entity)

    # Returns a list of all items (of a specific type) within this inventory and its descendant inventories.
    FindItems<native><final><public>(Type:castable_subtype(item_component))<reads>:[]entity

    # Returns a list of sub-inventories of this inventory only.
    GetInventories<native><final><public>()<reads>:[]inventory_component

    @available {MinUploadedAtFNVersion := 2930}
    # Returns a list of all sub-inventories within this inventory and its descendant inventories.
    FindInventories<native><final><public>()<reads>:generator(inventory_component)

    GetEquippedItems<final><native><public>():[]entity

    # Triggered when an item is added. Fires on this inventory, then propagates up to all ancestor inventories.
    AddItemEvent<native><final><public>:listenable(add_item_result) = external {}

    # Triggered when an item is removed. Fires on this inventory, then propagates up to all ancestor inventories.
    RemoveItemEvent<native><final><public>:listenable(remove_item_result) = external {}

    # Triggered when an item is equipped. Fires on this inventory, then propagates up to all ancestor inventories.
    EquipItemEvent<native><final><public>:listenable(equip_item_result) = external {}

    # Triggered when an item is unequipped. Fires on this inventory, then propagates up to all ancestor inventories.
    UnequipItemEvent<native><final><public>:listenable(unequip_item_result) = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `AddItemEvent` | アイテムが入ったときに知らせる。外側の入れ物にも順に届く。 |
| `RemoveItemEvent` | アイテムが出たときに知らせる。外側の入れ物にも順に届く。 |
| `EquipItemEvent` | 中のアイテムが装備されたときに知らせる。外側の入れ物にも順に届く。 |
| `UnequipItemEvent` | 中のアイテムの装備が外れたときに知らせる。外側の入れ物にも順に届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnReceive` | シーンのイベントを受けたときにエンジンが呼ぶ。自分では呼ばない。 |
| `AddItem` | この入れ物だけに入れる。 |
| `AddItemDistribute` | 中にある入れ物も候補にして入れる。 |
| [RemoveItem](RemoveItem.md) | この入れ物か、中の入れ物からアイテムを外す。 |
| `GetItems` | すぐ下のアイテムを返す。 |
| `FindItems` | 入れ子の中も含めてアイテムを返す。 |
| `GetInventories` | すぐ下の入れ物を返す。 |
| `FindInventories` | 入れ子の中も含めて入れ物を返す。 |
| `GetEquippedItems` | 装備中のアイテムを返す。2つ以上のこともある。 |
| `CanAddItem`（拡張） | `AddItem`できるかを調べるだけで、入れはしない。 |
| `CanAddItemDistribute`（拡張） | `AddItemDistribute`できるかを調べるだけで、入れはしない。 |
| `CanRemoveItem`（拡張） | `RemoveItem`できるかを調べるだけで、外しはしない。 |

## 関連
- [item_component](../item_component/README.md)
- [アイテムの付与と回収](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
- [用意されているentity](../../../uefn/02_SceneGraphDesign/StandardEntities.md)
