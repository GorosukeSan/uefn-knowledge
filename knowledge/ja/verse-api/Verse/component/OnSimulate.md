# component.OnSimulate

> 要約: シミュレーション開始後に呼ばれる非同期の関数。entity がシーンから外れると止められる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Called when the component begins simulating within the scene.
# * Use this to add asynchronous/suspends update logic for a component.
# * `OnBeginSimulation` is guaranteed to run before `OnSimulate`.
# * `OnSimulate` will be cancelled before `OnEndSimulation`
OnSimulate<native_callable><protected>()<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `付けて 0.1 秒後に entity を RemoveFromParent → ライフサイクルの記録` → `log=Added,Begin,Simulate,End,Removing`
- 確認済み（v44.00 実機、呼ばれた順の記録と、終了後にループの回数が増えないこと）: `コールバックの中と外で component.IsInScene・entity.IsInScene・IsSimulating を記録する（入れる前 → 入れた後 → 外した後）` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        defer:
            Print("cleanup (OnEndSimulation より先)")
        Sleep(0.0)   # 兄弟の OnBeginSimulation を待つ
        loop:
            Sleep(1.0)
```
