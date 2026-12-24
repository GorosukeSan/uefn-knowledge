# Verse.GetSecondsSinceEpoch

> 要約: 現実の時刻を、1970年1月1日（UTC）からの秒数で返します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
デイリーボーナスのように、遊んでいない間の時間も数えたいときに使います。秒数を1日の長さで割ると「何日目か」の番号になり、前回と違えば日付が変わっています。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

SecondsPerDay:float = 86400.0
JapanOffsetSeconds:float = 32400.0

# 日本時間での、今日の番号
GetTodayNumber()<transacts><decides>:int =
    Floor[(GetSecondsSinceEpoch() + JapanOffsetSeconds) / SecondsPerDay]

CanClaimDailyBonus(LastClaimedDay:int)<transacts><decides>:void =
    GetTodayNumber[] > LastClaimedDay
```

日本時間の0時で切り替えたいので、9時間を足しています。前回の番号はセーブデータに入れておきます。

## 動きと注意点
- 値が変わるのはフレームごとです。同じフレームの中では、重い処理の前後で呼んでも差は0です（v44.00）。処理にかかった時間を測る用途には使えません。
- 試合の中の経過時間なら、[GetSimulationElapsedTime](../Simulation/GetSimulationElapsedTime.md)で足ります。

## 宣言
```verse
# Returns the number of seconds since January 1, 1970 UTC, ignoring leap seconds. I.e, this function implements Unix time. This function always returns the same value within the same transaction.
GetSecondsSinceEpoch<native><public>()<reads>:float
```

## 関連
- [実時刻スケジュールの設計](../../../uefn/02_SceneGraphDesign/RealTimeClockAndSchedule.md)
- [セーブデータ](../../../uefn/01_VerseLanguage/SaveDataPatterns.md)
