# Simulation.GetSimulationElapsedTime

> 要約: ゲームの世界が動き始めてからの秒数を返します。2回呼んだ差で、経過時間を測ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使い方
始まりの時刻を覚えておき、終わりに引き算します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

lap_timer := class:
    var StartSeconds:float = 0.0

    Start():void =
        set StartSeconds = GetSimulationElapsedTime()

    GetLapSeconds()<transacts>:float =
        GetSimulationElapsedTime() - StartSeconds
```

残り時間を出すときも同じで、「制限時間 − 経過時間」を毎回計算します。1秒ずつ引いていくより、ずれが出ません。

## 動きと注意点
セッションごとに数え直しになるので、値を保存して次回に使うことはできません。日付や、前に遊んだときからの時間が必要なら、[GetSecondsSinceEpoch](../Verse/GetSecondsSinceEpoch.md)を使います。

## 宣言
```verse
# Get the seconds that have elapsed since the world began simulating
GetSimulationElapsedTime<native><public>()<transacts>:float
```

## 関連
- [Sleep](Sleep.md)
