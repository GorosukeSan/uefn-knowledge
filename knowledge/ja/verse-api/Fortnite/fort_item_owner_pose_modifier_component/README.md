# fort_item_owner_pose_modifier_component

> 要約: アイテムの所有者のポーズを変えるコンポーネント。`item_owner_pose_modifier_component` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EquippedPose` `@editable` | `var<private> EquippedPose<native><public>:?fort_character_pose_modifier = external {}` | Animation layer to apply when this item is equipped. This can be unset if the item doesn't need custom animation logic for its owner. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnAddedToScene](OnAddedToScene.md) |  |
| [OnRemovingFromScene](OnRemovingFromScene.md) |  |
| [SetEquippedPose](SetEquippedPose.md) |  |

## 注意点
- 公式ドキュメントでは、`held_item_template` 以外に付けると検証でエラーになる（メッセージは「This can only be used on the held_item_template」）。武器テンプレートでない entity も、`held_item_template` 以外の武器テンプレートも同じ。既に付いているのは `held_item_template` だけで、対応するのもそれだけ（実機ではない）。
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
