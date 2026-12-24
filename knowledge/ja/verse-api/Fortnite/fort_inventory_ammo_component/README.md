# fort_inventory_ammo_component

> 要約: プレイヤーが持っている弾薬のインベントリです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
残りの弾を数える、弾切れの人にだけ補給する、といったときに`Agent.FindDescendantComponents(fort_inventory_ammo_component)`で探します。数は`stackable_component`の`StackSize`で読みます。

次の例は、弾が少ない人にだけ補給するdeviceです。補給には、弾を配る設定にした[item_granter_device](../item_granter_device/README.md)を使います。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人の弾が30発より少なければ、補給する
ammo_station_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    # 弾を配る設定にした item_granter_device
    @editable
    AmmoGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Total := CountAmmo(Agent)
        if (Total < 30):
            AmmoGranter.GrantItem(Agent)
        else:
            Print("残り{Total}発")

    CountAmmo(Agent:agent):int =
        var Total:int = 0
        for:
            Inventory : Agent.FindDescendantComponents(fort_inventory_ammo_component)
            Item : Inventory.GetItems()
            Stack := Item.GetComponent[stackable_component]
        do:
            set Total += Stack.StackSize
        Total
```

入るのは弾薬だけで、アサルトライフルを`AddItem`するとエラーになりました。枠の上限は無く、`GetMaxSlots[]`は失敗します（v44.00）。

## 宣言
```verse
# `fort_inventory_ammo_component` is the inventory for Fortnite ammo.
fort_inventory_ammo_component<native><public> := class<final>(fort_inventory_component):
```

## 関連
- [fort_inventory_component（共通の説明）](../fort_inventory_component/README.md)
