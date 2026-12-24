# item_component.Equip

> 要約: アイテムを装備させます。武器を配った直後に構えさせる、決まった道具に持ち替えさせる、といったときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Attempts to equip this item within the inventory it is currently in.
# Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
Equip<final><native><public>()<transacts>:result(false, []equip_item_error)
```

## 使い方
相手はすでにインベントリに入っているアイテムです。次の例は、ボタンを押すたびに、武器ホットバーの次のアイテムへ持ち替えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人を、武器ホットバーの次のアイテムに持ち替えさせる
next_weapon_device := class(creative_device):
    @editable
    SwitchButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        SwitchButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            EquipNext(Hotbar)

    EquipNext(Hotbar:fort_inventory_weapon_hotbar_component):void =
        Items := for (ItemEntity : Hotbar.GetItems(), Item := ItemEntity.GetComponent[item_component]):
            Item
        # 何も持っていなければ、最初のアイテムにする
        var NextIndex:int = 0
        for (Index -> Item : Items, Item.IsEquipped[]):
            set NextIndex = Index + 1
        if (Next := Items[NextIndex] or Items[0]):
            Next.Equip()
```

プレイヤーの武器は、プレイヤー自身ではなく、その子孫にある[fort_inventory_weapon_hotbar_component](../../Fortnite/fort_inventory_weapon_hotbar_component/README.md)に入っています。`FindDescendantComponents`でたどって、中の`item_component`を取り出します。

## 結果の受け取り方
`Equip`は`[]`で呼ぶ関数ではなく、`result`を返します。できたかを調べるなら、`Result := Item.Equip()`と受けてから`if (Result.GetSuccess[])`と書きます。

エラーになるのは、インベントリの外にあるときと、インベントリの側が断ったときです。まだ配っていないアイテムを装備させようとしていないか見ましょう。すでに装備している物に呼ぶと成功しますが、`EquipItemEvent`は増えません（v44.00）。

## 前の物は外れないことがある
自作のインベントリで2つのアイテムを続けて`Equip`すると、1つ目も装備されたままになりました（v44.00）。1つだけにしたいなら、先に`GetEquippedItems()`で装備中の物を取り出し、`Unequip`してから次を装備します。`GetEquippedItems`は`if`や`for`の条件の中では呼べないので、先に変数で受けてください。

## 関連
- [item_component](README.md)
- [武器ホットバーの枠](../../../uefn/04_Gameplay_Platform/InventorySlots.md)
