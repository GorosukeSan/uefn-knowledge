# held_item_template

> 要約: 手に持てる自作アイテムのプレハブの元です。拾う、持つ、見た目、アイテムとしての情報が最初からそろっています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 使いどころ
鍵、旗、ポーションのように、撃たない道具を作るときに使います。エディタでプレハブを作るほか、Verseだけでも`class<concrete>(held_item_template){}`で作れます。銃にしたい場合は`pistol_template`などの武器用のテンプレートを選びます。

作った物を渡すには、プレイヤーの武器ホットバーを探して`AddItem`します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

torch := class<concrete>(held_item_template){}

# ボタンを押した人にたいまつを渡す
torch_stand_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Added := Hotbar.AddItem(torch{})
            if (Added.GetError[]):
                Print("空きが無い")
```

## 動きと注意点
シーンに置くと、そのまま拾える物になります。最初から付いているcomponentは、拾う・構え・メッシュ・アイテムなど8個でした（v44.00）。能力のcomponentは入っていないので、持っている間の効果は[fort_item_ability_component](../fort_item_ability_component/README.md)のページの例のように自分で足します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4230}
# The entity prefab for a creator customizable held item
held_item_template<public> := class<concrete>(entity):
```

- `@available {MinUploadedAtFNVersion := 4230}`（v42.30 以降にアップロードしたプロジェクトで使える）

## 関連
- [fort_inventory_weapon_hotbar_component](../fort_inventory_weapon_hotbar_component/README.md)
- [独自アイテムを作る](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
