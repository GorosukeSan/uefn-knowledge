# item_component.Drop

> 要約: アイテムをインベントリから出して、拾える状態で世界に置きます。倒した相手の持ち物をばらまく、装備を取り上げる、報酬を地面に出す、といったときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
# Fails if the item is already a pickup. The transform of the item will not be altered except to unparent it from any inventory.
(/UnrealEngine.com/Itemization/item_component:)Drop<native><public>()<transacts><decides>:void

# Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
# Fails if the item is already in the world. The transform of the dropped item will be set to WorldTransform.
(/UnrealEngine.com/Itemization/item_component:)Drop<native><public>(WorldTransform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void
```

## 使い方
`Drop[]`は今の位置のまま、`Drop[位置]`は渡したtransformの場所に置きます。次の例は、罠に入った人の武器を足元へ並べて落とします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 罠に入った人の武器を、1m ずつずらして足元に落とす
disarm_trap_device := class(creative_device):
    @editable
    Trap:volume_device = volume_device{}

    OnBegin<override>()<suspends>:void =
        Trap.AgentEntersEvent.Subscribe(OnEnter)

    OnEnter(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Feet := Character.GetGlobalTransform().Translation
            for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
                DropAll(Hotbar, Feet)

    DropAll(Hotbar:fort_inventory_weapon_hotbar_component, Feet:vector3):void =
        for:
            Index -> ItemEntity : Hotbar.GetItems()
            Item := ItemEntity.GetComponent[item_component]
        do:
            Place := transform{Translation := Feet + vector3{Left := 100.0 * (Index + 1)}}
            if (Item.Drop[Place]) {}
```

どこにも入っていないアイテムにも使えるので、Verseで作ったアイテムを最初に世界へ出すときもこの関数です。

## 近くに落とすとまとまる
重ねられる同じアイテムを近くへ続けて落とすと、1つの山にまとまり、位置もずれます（v43.10）。個数を見せたいときは間を空けるか、`AddEntities`でシーンに足してから`SetGlobalTransform`で置きます。

## 失敗を当てにしない
宣言のコメントでは、すでに世界にある物だと失敗します。v44.00で、`Drop`で出した物にもう一度`Drop[]`を呼ぶと成功しました。「まだ持っているか」を調べたいなら`GetParentInventory[]`を使います。

プレイヤーが自分の操作で落とすのを止める働きも、この関数にはありません。落とせないアイテムの作り方は[アイテムの保持とドロップ](../../../uefn/04_Gameplay_Platform/CustomItemRetentionAndDrop.md)にあります。

## 関連
- [item_component](README.md)
- [自作アイテムの作り方](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)
