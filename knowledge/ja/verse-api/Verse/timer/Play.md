# timer.Play

> 要約: 最初から進め始める。再生中にもう一度呼ぶと最初からやり直す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Begin updating from the starting state. Subsequent calls to `Play()` will restart.
Play<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play → 0.3 秒後 → もう一度 Play した直後` → `after0.3s seconds=0.301000 playing=true paused=false | replayed seconds=0.000000`

## 例
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

play_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        # 再生中に呼ぶと最初からやり直す
        T.Play()
```
