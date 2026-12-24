# item_component

> 要約: entityを「持ち物」にするcomponentです。これが付いているentityだけが、インベントリに入り、装備でき、地面に落とせます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
自作のアイテムを作るときと、プレイヤーが持っている武器をVerseから装備させたり落とさせたりするときに使います。

持ち物を入れる側は[inventory_component](../inventory_component/README.md)です。アイテム1つに対する操作（装備する、落とす、今どこにあるか）はこちら、中身の一覧や出し入れはインベントリの方、と分かれています。

初めてアイテムを作るなら、このcomponentを含む一式がそろった[held_item_template](../../Fortnite/held_item_template/README.md)から始めるのが簡単です。そこに、次のような自分のcomponentを足していきます。

## 使い方
アイテムに自分のcomponentを足すと、装備に合わせた動きを付けられます。次の例は、手に持っている間だけ光るランタンです。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ランタン。手に持っている間だけ明かりを点ける（item_component とライトのある entity に付ける）
lantern_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Item := Entity.GetComponent[item_component]):
            set Subscriptions = array{Item.ChangeEquippedEvent.Subscribe(OnEquippedChanged)}
            SetLit(logic{Item.IsEquipped[]})

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEquippedChanged(Change:change_equipped_result):void =
        SetLit(Change.IsItemEquipped)

    SetLit(IsLit:logic):void =
        if (Light := Entity.GetComponent[sphere_light_component]):
            if (IsLit?):
                Light.Enable()
            else:
                Light.Disable()
```

`ChangeEquippedEvent`は変わったときにしか届きません。始まった時点の状態は`IsEquipped[]`で読んで、同じ`SetLit`に渡しています。

拾えるようにするには、見た目のメッシュと[fort_item_pickup_interactable_component](../../Fortnite/fort_item_pickup_interactable_component/README.md)も同じentityに付けます。

## 動きと注意点
### 子にしただけでは持ち物にならない
インベントリのあるentityへ`AddEntities`で子として足しても、入ったことにはなりません。`GetParentInventory[]`も`Equip`も失敗します。入れるときは`PickUp`か、インベントリの`AddItem`を使います。

外すときも同じです。`RemoveFromParent`だけだと、アイテムは親から離れるのに、インベントリの`GetItems`には数えられたまま残ります。`RemoveItem`か`Drop`で外しましょう。

### 移すと装備は外れる
別のインベントリへ移したり、`RemoveItem`で外したりすると、装備も外れます。移した先でも持たせたいなら、もう一度`Equip`を呼びます。

### 成功は「変わった」とは限らない
v44.00では、宣言のコメントで失敗とされる次の3つが成功しました。

- インベントリの中にあり、装備していない物の`Unequip`（インベントリの外ではエラー）
- すでに世界に落ちている物への2回目の`Drop`
- すでに入っているのと同じインベントリへの`PickUp`

変わったかどうかで処理を分けるなら、呼ぶ前に`IsEquipped[]`や`GetParentInventory[]`で調べるか、イベントを待ちます。

## 宣言
```verse
# Anything using this component should be considered an item. Required to interact with inventories.
item_component<native><public> := class<final_super>(component):
    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}

    # Returns the inventory_component this item currently resides in. Fails if it cannot find a valid parent inventory.
    GetParentInventory<native><final><public>()<decides><reads>:inventory_component

    # Succeeds if this item is considered currently within an inventory and equipped.
    IsEquipped<native><final><public>()<decides><reads>:void

    # Broadcast when this item changes inventory.
    ChangeInventoryEvent<native><final><public>:listenable(change_inventory_result) = external {}

    # Broadcast when this item is equipped or unequipped.
    ChangeEquippedEvent<native><final><public>:listenable(change_equipped_result) = external {}

    @available {MinUploadedAtFNVersion := 3800}
    # Attempts to equip this item within the inventory it is currently in.
    # Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
    Equip<final><native><public>()<transacts>:result(false, []equip_item_error)

    @available {MinUploadedAtFNVersion := 3800}
    # Attempts to unequip this item.
    # Fails if not in an inventory, not currently equipped or if unequip_item_query_event contains any errors after querying.
    Unequip<final><native><public>()<transacts>:result(false, []unequip_item_error)

    @editable
    # Add one or more category instances to help define and organize this item.
    Categories<native><public>:[]item_category = external {}

    # Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
    #  Fails if the item is already a pickup. The transform of the item will not be altered except to unparent it from any inventory.
    (/UnrealEngine.com/Itemization/item_component:)Drop<native><public>()<transacts><decides>:void

    # Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
    #  Fails if the item is already in the world. The transform of the dropped item will be set to WorldTransform.
    (/UnrealEngine.com/Itemization/item_component:)Drop<native><public>(WorldTransform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void

    # Fails if this item is already in an inventory, or the inventory cannot accept the item.
    PickUp<native><public>(Inventory:inventory_component)<transacts><decides>:void
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `ChangeInventoryEvent` | 入っているインベントリが変わったときに知らせる。 |
| `ChangeEquippedEvent` | 装備した、外したときに知らせる。どちらかは`IsItemEquipped`で読む。 |
| `Categories` | アイテムの分類（[FortniteItemCategories](../../Fortnite/FortniteItemCategories/README.md)）。デフォルトは空。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnBeginSimulation` | 動き始めるときにエンジンが呼ぶ。自分では呼ばない。 |
| `OnEndSimulation` | 終わるときにエンジンが呼ぶ。自分では呼ばない。 |
| `GetParentInventory` | 入っているインベントリを返す。どこにも入っていなければ失敗する。 |
| `IsEquipped` | インベントリの中で装備されていれば成功する。 |
| [Equip](Equip.md) | 装備する。インベントリの外ではエラーを返す。 |
| `Unequip` | 装備を外す。インベントリの外ではエラーを返す。 |
| [Drop](Drop.md) | インベントリから出して地面に置く。位置を渡すとそこに置く。 |
| `PickUp` | 渡したインベントリに入れる。 |
| `CanEquip`（拡張） | 装備できるかを調べるだけで、装備はしない。 |
| `CanUnequip`（拡張） | 外せるかを調べるだけで、外しはしない。 |

## 関連
- [inventory_component](../inventory_component/README.md)
- [自作アイテムの作り方](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)
- [アイテムの保持とドロップ](../../../uefn/04_Gameplay_Platform/CustomItemRetentionAndDrop.md)
