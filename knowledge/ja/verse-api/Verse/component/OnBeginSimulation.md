# component.OnBeginSimulation

> 要約: シーンに入った後、シミュレーションが始まるときに呼ばれる（OnAddedToScene の後、OnSimulate の前）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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

## 仕様
- 同じ `AddComponents` の配列で、尋ねる側を相手より前に並べると、`OnBeginSimulation` の中で `GetComponent` した相手の `IsSimulating[]` が失敗した。相手を先に並べると成功した（確認済み（v43.00 実機）。digest の `GetComponent` のコメントとは食い違う）。
- 実行時に作った entity（プレハブなど）を、根 component の `OnBeginSimulation` の中で `SetGlobalTransform` で動かすと、子の entity は作られた場所に残る。`OnSimulate` の `Sleep(0.0)` の後で動かすと子も付いてくる（確認済み（v43.00 実機））。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # 購読・同期の初期化はここ。待つ処理は OnSimulate へ
        Print("begin")
```
