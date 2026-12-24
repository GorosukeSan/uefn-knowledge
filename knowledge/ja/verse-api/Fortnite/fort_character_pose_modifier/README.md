# fort_character_pose_modifier

> 要約: 自作アイテムを持ったときの構え方を選ぶための型です。たいまつを掲げる、両手で地図を広げる、といった姿勢が5つ用意されています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使い方
アイテムのプレハブに[fort_item_owner_pose_modifier_component](../fort_item_owner_pose_modifier_component/README.md)を付けて、`EquippedPose`で姿勢を選びます。装備している間だけ、持ち主がその構えになります。

途中で変えるなら`SetEquippedPose`です。次の例は、懐中電灯の構えに変えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/SceneGraph }

HoldLikeFlashlight(Item:entity):void =
    if (PoseModifier := Item.GetComponent[fort_item_owner_pose_modifier_component]):
        PoseModifier.SetEquippedPose(option{fort_character_pose_modifier_flashlight{}})
```

`false`を渡すと、姿勢の指定を外せます。

## 動きと注意点
自分で新しい姿勢のクラスは作れません。次の5つから選びます。

## 宣言
```verse
# Owner poses let an item affect their owner's default animation stance.
# For example, to make a character hold an item like a torch, or a 2-handed weapon.
fort_character_pose_modifier<native><public> := class<abstract><epic_internal>:
```

## 値
| 値 | 意味 |
| --- | --- |
| `fort_character_pose_modifier_fire_torch` | たいまつ |
| `fort_character_pose_modifier_flashlight` | 懐中電灯 |
| `fort_character_pose_modifier_map` | 地図 |
| `fort_character_pose_modifier_consumable_small` | 小さい消費アイテム |
| `fort_character_pose_modifier_consumable_large` | 大きい消費アイテム |

## 関連
- [真っ暗な画面を作り、揺らぐ懐中電灯だけで照らす](../../../uefn/03_UI_Presentation/DarknessAndFlashlight.md)
