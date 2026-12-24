# fort_inventory_weapon_hotbar_component
> 要約: プレイヤーが持つ武器とガジェットのインベントリ（武器ホットバー）です。`SetMaxSlots`で、持てる数を変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
持てる武器を2つに絞る、逆に10個まで持たせる、といったルールを作るときに使います。アイランド設定の「最大装備スロット」は0〜5ですが、`SetMaxSlots`ならそれより多くもできます。

武器を渡したり数えたりするのは、継承元の[inventory_component](../../UnrealEngine/inventory_component/README.md)の関数です。

## 使い方
プレイヤーのentityには直接付いていません。子孫を探して見つけます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人が持てる武器を2つにする
two_weapon_device := class(creative_device):
    @editable
    RuleButton:button_device = button_device{}

    WeaponLimit:int = 2

    OnBegin<override>()<suspends>:void =
        RuleButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Hotbar.SetMaxSlots(WeaponLimit)
```

`SetMaxSlots`があるのは、この型だけです。素材や弾薬など、ほかの種類のインベントリでは呼べません。

## 動きと注意点
### 増やした分は、画面では選べないことがある
デフォルトは5枠です。10枠や20枠にすると、その数だけ入り、それを超えた`AddItem`はエラーを返しました（v44.00）。

ただし、アサルトライフルを10個入れても、画面のホットバーは5枠のままでした。6個目からは、数字キーでもマウスホイールでも選べません。`item_component.Equip`で装備させる、自分の画面を用意します（[武器ホットバーの枠を増やしたい](../../../uefn/04_Gameplay_Platform/InventorySlots.md)）。

### 減らすと落ちる
10個持っている人の枠を6に減らすと、入り切らない4個は地面に落ちました（v44.00）。落とさせたくないなら、先に外す物を決めて片付けてから減らします。0や負の数を渡すと、0枠になります。

### 最後に選ばれるインベントリ
digestによると、このインベントリは優先順位が一番低く、`WorldItem`の種類が付いていないアイテムは、入れられるほかのインベントリに空きが無いときだけ、ここへ入ります。

## 宣言
```verse
# `fort_inventory_weapon_hotbar_component` is the UEFN inventory for Fortnite weapons and gadgets. N.B. This inventory has the lowest priority and Items that do not have the WorldItem category will only be added to it if there is no space in any other valid inventory.
fort_inventory_weapon_hotbar_component<native><public> := class<final>(fort_inventory_component):
    # Sets the total number of slots.
    SetMaxSlots<native><public>(InNumSlots:int):void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetMaxSlots` | 枠の数を変える。 |

## 関連
- [武器ホットバーの枠を増やしたい](../../../uefn/04_Gameplay_Platform/InventorySlots.md)
- [item_component](../../UnrealEngine/item_component/README.md)
