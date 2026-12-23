# timer.Resume

> 要約: Pause した位置から進みを再開する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Resume updating. Calling `Resume()` when `IsPaused = false` does nothing.
Resume<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `0.2 秒進めて Pause → 0.3 秒止める → Resume → 0.2 秒` → `seconds=0.400000 playing=true paused=false`
- 片側だけ確認（v44.00 実機）: `Play していない timer で Resume` → `resumeWithoutPlay seconds=0.000000 playing=false paused=false`

## 例
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

resume_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        T.Play()
        T.Pause()
        Sleep(1.0)
        T.Resume()
```
