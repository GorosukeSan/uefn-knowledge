# component.OnAddedToScene

> 要約: component がシーンに入ったときに呼ばれる（シーン内の entity に足したとき、または足してある entity がシーンに入ったとき）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Called when the component is added to the scene by parenting it under the simulation entity or another entity already in the scene.
# * Querying for components in the scene is valid after this phase completes.
OnAddedToScene<native><native_callable><protected>():void
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーン外の entity に足す → その entity をシーンに入れる → 0.1 秒後` → `notInScene= afterEntityJoined=Added,Begin,Simulate`
