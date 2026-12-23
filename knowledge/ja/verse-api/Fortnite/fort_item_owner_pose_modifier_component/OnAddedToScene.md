# fort_item_owner_pose_modifier_component.OnAddedToScene

> 要約: コンポーネントがシーンに追加されたときに呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
OnAddedToScene<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンに入れる前に SetEquippedPose(map) → シーンへ入れる → 外す（OnAddedToScene / OnRemovingFromScene で値が消えないか）` → `beforeScene set map → afterAdd=map afterRemove=map`
