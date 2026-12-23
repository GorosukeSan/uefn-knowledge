# roly_poly.GetMaxHealth

> 要約: ローリーポリーの最大体力を返す。値は 1.0 から 9999.0 の間になる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the maximum health of the Roly Poly. This value will be between 1.0 and 9999.0.
GetMaxHealth<override>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → GetHealth・GetMaxHealth → SetMaxHealth(200) → SetHealth(50) → SetHealth(0) → SetHealth(999) → Heal / Damage とイベント → 読み返し` → `start 800.000000/800.000000 | max200 200.000000/200.000000 | hp50 50.000000 hp0 1.000000 hp999 200.000000 | heal30 80.000000 heal-30 80.000000 | dmg20 60.000000 dmg-20 60.000000 | max0 0.300000/1.000000 max99999 2999.700195/9999.000000 | ev=`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmaxhealth_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Print("最大体力 {Poly.GetMaxHealth()}")
```
