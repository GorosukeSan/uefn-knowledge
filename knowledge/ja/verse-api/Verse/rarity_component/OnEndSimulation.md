# rarity_component.OnEndSimulation

> 要約: （rarity_component）シミュレーションの終わりの後始末。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
OnEndSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Rarity を epic にした rarity_component の entity を RemoveFromParent` → `rarityAfterRemove=epic inScene=false`
