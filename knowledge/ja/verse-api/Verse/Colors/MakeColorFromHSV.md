# Colors.MakeColorFromHSV

> 要約: HSV から color を作る。Hue は度（0〜360）。`MakeColorFromHSV(120.0, 1.0, 1.0)` を MakeHSVFromColor で戻すと (120, 1, 1) になった。返る color の R,G,B はリニアの値なので、sRGB の (0,1,0) そのものにはならない（(0.38, 0.81, 0.11) だった）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from `Hue`, `Saturation`, and `Value` components.
# Components use the HSV color model in the sRGB color space. Expected ranges:
# * `0.0 <= Hue <= 360.0`
# * `0.0 <= Saturation <= 1.0`
# * `0.0 <= Value <= 1.0`
# Values out of expected ranges will undergo range reduction and conversion.
MakeColorFromHSV<native><public>(Hue:float, Saturation:float, Value:float)<converges>:color
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeColorFromHSV(120,1,1) と (0.333,1,1)、MakeHSVFromColor で戻す` → `h120=(0.382988,0.813441,0.111537) h0.333=(0.439803,0.090048,0.017558) hsvBack=(120.000000,1.000000,1.000000)`
