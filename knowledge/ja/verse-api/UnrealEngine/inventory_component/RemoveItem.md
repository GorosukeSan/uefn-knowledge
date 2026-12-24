# inventory_component.RemoveItem

> 要約: アイテムをインベントリから外します。貸した武器を返してもらう、鍵を使ったら無くす、といった回収に使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
RemoveItem<native><final><public>(Item:entity)<transacts>:result(remove_item_result, []remove_item_error)
```

## 使い方
渡すのは、外したいアイテムのentityそのものです。配ったときのentityを覚えておくと、同じ種類の別の物を取り上げずに済みます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# エリアの中だけピストルを貸す。出たら、貸した物だけを返してもらう
pistol_rental_device := class(creative_device):
    @editable
    Range:volume_device = volume_device{}

    var Lent:[agent]entity = map{}

    OnBegin<override>()<suspends>:void =
        Range.AgentEntersEvent.Subscribe(OnEnter)
        Range.AgentExitsEvent.Subscribe(OnExit)

    OnEnter(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Pistol := pistol_template{}
            Added := Hotbar.AddItem(Pistol, ?AllowMergeItems := false)
            if (Added.GetSuccess[], set Lent[Agent] = Pistol) {}

    OnExit(Agent:agent):void =
        if:
            Pistol := Lent[Agent]
            Item := Pistol.GetComponent[item_component]
            # 今どこに入っているか。捨てられていれば失敗する
            Inventory := Item.GetParentInventory[]
        then:
            Removed := Inventory.RemoveItem(Pistol)
            if (Removed.GetError[]):
                Print("返してもらえなかった")
```

持ち主がどのインベントリに移したか分からないので、外す前に`GetParentInventory[]`で今の場所を調べています。地面に捨てられていれば、ここで失敗します。

## 外した後
外したアイテムはどのインベントリにも入っておらず、世界にも出ません。地面に置きたいときは、`RemoveItem`ではなく`item_component`の[Drop](../item_component/Drop.md)を使います。装備していた物は、外すと同時に装備も解けます。

## 結果はいったん変数で受ける
入っていないアイテムを渡すとエラーが返ります。結果は例のように変数で受けてから調べてください。`if`の条件の中で`RemoveItem(…).GetSuccess[]`と書くと、後ろの条件が1つでも失敗したときに、取り外しごとロールバックされます（[ロールバック](../../../uefn/01_VerseLanguage/FailableRollback.md)）。

## 関連
- [inventory_component](README.md)
- [アイテムの保持とドロップ](../../../uefn/04_Gameplay_Platform/CustomItemRetentionAndDrop.md)
