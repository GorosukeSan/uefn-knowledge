# timeline_element_point.SetTime

> 要約: 点の時刻を設定する（Time を読むと変わっている）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
# Sets this point's time.
SetTime<native><public>(NewTime:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_ability_timeline_element_point{} の Time を SetTime(2.5) / SetTime(-1.0)` → `default=0.000000 set2.5=2.500000 setNeg=-1.000000`
- 片側だけ確認（v44.00 実機）: `別の作り方: SetTime を使わず、初期化（Time := -2、別の派生クラスで -4）で負の値を入れる` → `archetype Time -2=-2.000000 | damage_point archetype Time -4=-4.000000`
- 片側だけ確認（v44.00 実機）: `別の派生クラスと極端な値: fort_ability_damage_point に SetTime(-1) / -Inf / NaN` → `damage_point -1=-1.000000 -Inf=-Inf NaN=NaN`

## 仕様
- UEFN 実機の記録: `SetTime(2.5)` → 2.5、`SetTime(-1.0)` → -1。
- UEFN 実機の記録: `SetTime(-1)` → -1、`-Inf` → -Inf、`NaN` → NaN。いずれも拒否されず、値がそのまま入る。
- UEFN 実機の記録: `SetTime` を使わなくても、アーキタイプの初期化で `Time := -2` を入れられる。

## 注意点
- 負の値も SetTime(-1.0) でそのまま設定される。

## 例
```verse
using { /Verse.org/Timeline }

MoveTo(P:timeline_element_point, T:float):void =
    P.SetTime(T)
```
