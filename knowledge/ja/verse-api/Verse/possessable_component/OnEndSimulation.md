# possessable_component.OnEndSimulation

> 要約: シミュレーション終了時の処理を上書きするための関数（`possessable_component` の `OnEndSimulation`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
OnEndSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_player_character{} の PossessableComponent: シーンに入れる前 → 入れて 0.3 秒 → 外して 0.1 秒の IsInScene・IsSimulating・Agent` → `before=000 inScene=110 removed=000 (inScene,simulating,agent)`

## 仕様
- 中身は `external {}`（digest）で、Verse からは見えない。中で `Agent` を空にするかは UEFN 実機では未確認。
