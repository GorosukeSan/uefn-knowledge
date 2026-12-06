# component.OnBeginSimulation

> 要約: シーンに入った後、シミュレーションが始まるときに呼ばれる（OnAddedToScene の後、OnSimulate の前）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Called when the component begins simulating within the scene.
# * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately.
# * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
OnBeginSimulation<native><native_callable><protected>():void
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーン内の entity に足して 0.1 秒後のフックの順番` → `log=Added,Begin,Simulate`
