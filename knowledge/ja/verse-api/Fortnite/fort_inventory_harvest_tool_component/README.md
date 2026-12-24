# fort_inventory_harvest_tool_component

> 要約: ツルハシを入れておく、1枠だけのインベントリです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
ツルハシに持ち替えさせたいときに使います。中のアイテムを取り出して`Equip`すると、装備された状態になりました（v44.00）。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 採掘エリアに入った人を、ツルハシに持ち替えさせる
mine_entrance_device := class(creative_device):
    @editable
    Mine:volume_device = volume_device{}

    OnBegin<override>()<suspends>:void =
        Mine.AgentEntersEvent.Subscribe(EquipPickaxe)

    EquipPickaxe(Agent:agent):void =
        for:
            Inventory : Agent.FindDescendantComponents(fort_inventory_harvest_tool_component)
            Tool : Inventory.GetItems()
            Item := Tool.GetComponent[item_component]
        do:
            Equipped := Item.Equip()
            if (Equipped.GetError[]):
                Print("持ち替えられなかった")
```

枠が1つしか無いので、別の道具に替えるなら先に今の物を外します。入ったまま`AddItem`するとエラーです。

## 宣言
```verse
# `fort_inventory_harvest_tool_component` is the UEFN inventory for the Fortnite harvest tool.
fort_inventory_harvest_tool_component<native><public> := class<final>(fort_inventory_component):
```

## 関連
- [fort_inventory_component（共通の説明）](../fort_inventory_component/README.md)
