# roly_poly.Heal

> 要約: ローリーポリーを `Amount` ぶん発信元なしで回復する。`Amount` が 0 未満なら回復せず、発信元と回復元が分かる場合は `healing_args` を取るオーバーロードを使う。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing.
# Use 'Heal(:healing_args):void' when healing is being applied from a known instigator and source.
Heal<override>(Amount:float):void = external {}

# Heal the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no healing.
Heal<override>(Args:healing_args):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → GetHealth・GetMaxHealth → SetMaxHealth(200) → SetHealth(50) → SetHealth(0) → SetHealth(999) → Heal / Damage とイベント → 読み返し` → `start 800.000000/800.000000 | max200 200.000000/200.000000 | hp50 50.000000 hp0 1.000000 hp999 200.000000 | heal30 80.000000 heal-30 80.000000 | dmg20 60.000000 dmg-20 60.000000 | max0 0.300000/1.000000 max99999 2999.700195/9999.000000 | ev=`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

heal_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.Heal(20.0)
```
