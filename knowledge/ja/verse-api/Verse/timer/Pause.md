# timer.Pause

> 要約: 進みを止める（秒数はそのまま）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Pause updating. Calling `Pause()` when `IsPaused = true` does nothing.
Pause<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play → 0.2 秒 → Pause → さらに 0.3 秒` → `paused seconds=0.201000 playing=true paused=true | 0.3s later seconds=0.201000`

## 例
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

pause_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        T.Play()
        Sleep(1.0)
        T.Pause()
```
