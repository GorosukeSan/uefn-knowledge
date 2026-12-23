# fort_item_owner_pose_modifier_component.OnRemovingFromScene

> 要約: コンポーネントがシーンから取り除かれるときに呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
OnRemovingFromScene<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `武器・held_item の template に fort_item_owner_pose_modifier_component があるか → SetEquippedPose → シーンに入れて外す` → `[none][none][none][pose 1->1 inScene=1 removed=0]`
