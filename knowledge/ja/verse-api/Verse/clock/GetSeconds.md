# clock.GetSeconds

> 要約: その clock の今の時刻（秒）。SecondsSinceEpochClock なら 1970 年からの秒（Unix 時刻）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Get the current time from this clock
GetSeconds<public>()<reads>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SecondsSinceEpochClock.GetSeconds() と GetSecondsSinceEpoch() の差、0.2 秒後の増え方` → `epochClock=1796534327.459000 diffToGetSecondsSinceEpoch=0.000000 after0.2s=0.200000`

## 仕様
- `timer` では `GetSeconds` が `<override><final>`（digest の `timer`）。`ReferenceClock` に別の `timer` を渡すと、その `GetSeconds` が基準になる（UEFN 実機）。

## 例
```verse
using { /Verse.org/Simulation }

ElapsedSince(Clock:clock, StartSeconds:float)<reads>:float =
    # 任意の clock の今の秒数から開始時刻を引く
    Clock.GetSeconds() - StartSeconds
```
