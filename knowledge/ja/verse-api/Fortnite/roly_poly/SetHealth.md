# roly_poly.SetHealth

> 要約: ローリーポリーの体力を `Health` に設定する。値は 1.0 から `GetMaxHealth` の範囲に制限される。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the health state of the Roly Poly to 'Health'.
# * Health state will be clamped between 1.0 and 'GetMaxHealth'.
# * Health state cannot be directly set to 0.0. To eliminate the Roly Poly, use the 'Dismiss' function on the spawner instead.
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → GetHealth・GetMaxHealth → SetMaxHealth(200) → SetHealth(50) → SetHealth(0) → SetHealth(999) → Heal / Damage とイベント → 読み返し` → `start 800.000000/800.000000 | max200 200.000000/200.000000 | hp50 50.000000 hp0 1.000000 hp999 200.000000 | heal30 80.000000 heal-30 80.000000 | dmg20 60.000000 dmg-20 60.000000 | max0 0.300000/1.000000 max99999 2999.700195/9999.000000 | ev=`

## 注意点
- 体力を直接 0.0 にはできない。倒すにはスポナー側の `Dismiss` を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

sethealth_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.SetHealth(50.0)
```
