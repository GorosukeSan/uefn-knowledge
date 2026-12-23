# fort_item_owner_pose_modifier_component.SetEquippedPose

> 要約: 装備時のポーズ（`?fort_character_pose_modifier`）を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
SetEquippedPose<native><public>(InPose:?fort_character_pose_modifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `held_item_template の pose modifier: 既定の EquippedPose → torch → flashlight → false を読み返す` → `default=torch torch=torch flashlight=flashlight none=none`
- 片側だけ確認（v44.00 実機）: `装備中の held item で SetEquippedPose(map → consumable_large) を読み返す` → `equipped map=map large=large`
