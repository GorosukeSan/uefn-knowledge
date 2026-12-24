# fort_item_owner_pose_modifier_component
> 要約: アイテムを装備した人の構え方を変えるcomponentです。松明を掲げる、地図を両手で広げる、といった持ち方を選べます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
自作の手持ちアイテムの見た目が、銃を持つ姿勢のままで不自然なときに使います。`held_item_template`には最初から付いているので、`GetComponent`で取り出して構えを替えるだけです。自分で作って付けることはできません（`<epic_internal>`）。

公式ドキュメントでは、使えるのは`held_item_template`だけです。ほかの武器のテンプレートに付けると、検証でエラーになるとされています。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# held_item_template から作ったアイテムに付ける。地図を広げる構えにする
map_pose_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Pose := Entity.GetComponent[fort_item_owner_pose_modifier_component]):
            Pose.SetEquippedPose(option{fort_character_pose_modifier_map{}})
```

選べる構えは5つです。

| 値 | 合う物 |
| --- | --- |
| `fort_character_pose_modifier_fire_torch` | 松明。何もしないときの構え |
| `fort_character_pose_modifier_flashlight` | 懐中電灯 |
| `fort_character_pose_modifier_map` | 地図 |
| `fort_character_pose_modifier_consumable_small` | 小さい飲み物や食べ物 |
| `fort_character_pose_modifier_consumable_large` | 大きい飲み物や食べ物 |

装備している最中に替えることもできます。`false`を渡すと、構えの指定が無くなります。設定した値は、シーンに入れる前に替えた場合も、外した後も残っています（v44.00）。

## 宣言
```verse
fort_item_owner_pose_modifier_component<native><public> := class<final><epic_internal>(item_owner_pose_modifier_component):
    OnAddedToScene<native><override>():void

    OnRemovingFromScene<native><override>():void

    @editable
    # Animation layer to apply when this item is equipped. This can be unset if the item doesn't need custom animation logic for its owner.
    var<private> EquippedPose<native><public>:?fort_character_pose_modifier = external {}

    SetEquippedPose<native><public>(InPose:?fort_character_pose_modifier):void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EquippedPose` | `?fort_character_pose_modifier` | 装備したときの構え。`false`なら指定なし。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetEquippedPose` | 構えを替える。`false`で指定を外す。 |
| `OnAddedToScene`、`OnRemovingFromScene` | シーンに入ったとき、外れるときの処理。 |

## 関連
- [アイテムの設計](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)
