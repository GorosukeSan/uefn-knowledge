# Colors.MakeColorFromTemperature

> 要約: 色温度（ケルビン）から color を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from the chromaticity of a blackbody radiator at `Temperature` Kelvin.
# `Temperature` is clamped such that `0 <= Temperature`.
MakeColorFromTemperature<native><public>(Temperature:float)<converges>:color
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeColorFromTemperature(6500) / (2000)` → `6500K=(1.019333,0.993759,1.030134) 2000K=(1.359081,0.754264,0.134091)`

## 注意点
- 1000 K 未満・15000 K 超は digest の説明（`0 <=`）より狭い範囲で止まる。UEFN 実機で 1000 K 未満と 15000 K 超を試した記録は無い（2000 K と 6500 K だけ）。

## 例
```verse
using { /Verse.org/Colors }

Candle()<computes>:color = MakeColorFromTemperature(1900.0)
Daylight()<computes>:color = MakeColorFromTemperature(6500.0)
```
