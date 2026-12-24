# fort_inventory_component

> 要約: プレイヤーが最初から持っているインベントリ（武器、建築、素材など）に共通の型です。[inventory_component](../../UnrealEngine/inventory_component/README.md)に、枠の数を調べる`GetMaxSlots`が加わっています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
武器を渡す前に空きを数える、持ち物の画面を自作する、といったときに使います。入れる、外す、中を調べる、は継承元の関数をそのまま使います。

自分では作れない型です。宝箱やカバンのような自作のインベントリは、`inventory_component`で作ります。

## 使い方
この型でまとめて探すこともできますが、普通は種類ごとの型で探します。次の例は、武器ホットバーの空きを数えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人の武器ホットバーが、あと何枠空いているかを出す
free_slot_device := class(creative_device):
    @editable
    CheckButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        CheckButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for:
            Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)
            MaxSlots := Hotbar.GetMaxSlots[]
        do:
            Print("空き: {MaxSlots - Hotbar.GetItems().Length}")
```

インベントリはプレイヤー自身のentityではなく、その子孫に付いています。参加した直後はまだ無いことがあるので、開始時に使うなら、少し待ってから何回か探し直します。

## 枠の数
`GetMaxSlots[]`は、枠の上限が無いインベントリでは失敗します。v44.00のプレイヤーでは次のとおりでした。

| インベントリ | 枠の数 |
| --- | --- |
| 武器ホットバー | 5 |
| 建築 | 4 |
| 収集ツール | 1 |
| 種類の付かない物の1つ | 30 |
| 通貨、素材、弾薬、罠 | 失敗する（上限なし） |

失敗を「枠が0」と読み違えないようにしましょう。枠を増やせるのは武器ホットバーだけで、[SetMaxSlots](../fort_inventory_weapon_hotbar_component/README.md)を使います。v44.00では、いっぱいの収集ツールの枠に`AddItem`するとエラーが返りました。建築の枠に武器を入れようとしたときもエラーです。

## 宣言
```verse
# `fort_inventory_component` is a shared class for all Fortnite inventories, with appropriate default UI and behavior. The HUD when using the BR Style Inventory Configuration will only be shown when using the default configuration. If new inventories are added you will need to create your own custom HUD using Verse UI.
fort_inventory_component<native><public> := class<epic_internal>(inventory_component):
    # Returns the total number of slots in this inventory.
    GetMaxSlots<native><public>()<decides><reads>:int
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetMaxSlots` | 枠の数を返す。上限の無いインベントリでは失敗する。 |

## 関連
- [fort_inventory_weapon_hotbar_component](../fort_inventory_weapon_hotbar_component/README.md)
- [武器ホットバーの枠](../../../uefn/04_Gameplay_Platform/InventorySlots.md)
