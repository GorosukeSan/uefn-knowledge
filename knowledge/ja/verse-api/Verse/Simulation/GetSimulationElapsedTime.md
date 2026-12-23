# Simulation.GetSimulationElapsedTime

> 要約: シミュレーション開始からの経過秒を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
# Get the seconds that have elapsed since the world began simulating
GetSimulationElapsedTime<native><public>()<transacts>:float
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `0.5 秒の Sleep をはさんだ差` → `diff=0.500906 positive=true`
- 確認済み（v44.00 実機、Sleep(1.5) と GetSecondsSinceEpoch の差の両方と一致）: `Sleep(1.5) の前後で GetSecondsSinceEpoch と GetSimulationElapsedTime の差。Sleep(0.0) と Sleep(-1.0) の進み` → `epoch=1.512000 sim=1.511297 zero=0.033390 negative=0.000000`

## 例
```verse
using { /Verse.org/Simulation }
Elapsed()<suspends>:float =
    Start := GetSimulationElapsedTime()
    Sleep(0.5)
    GetSimulationElapsedTime() - Start
```
