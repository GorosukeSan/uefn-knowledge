# roly_poly.Damage

> 要約: ローリーポリーに、`Amount` ぶんのダメージを発信元なしで与える。`Amount` が 0 未満ならダメージは発生せず、発信元とダメージ元が分かる場合は `damage_args` を取るオーバーロードを使う。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage.
# Use 'Damage(:damage_args):void' when damage is being applied from a known instigator and source.
# Damage caused by events will not cause players to be bucked from the Roly Poly.
Damage<override>(Amount:float):void = external {}

# Damage the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no damage.
# Damage caused by events will not cause players to be bucked from the Roly Poly.
Damage<override>(Args:damage_args):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → GetHealth・GetMaxHealth → SetMaxHealth(200) → SetHealth(50) → SetHealth(0) → SetHealth(999) → Heal / Damage とイベント → 読み返し` → `start 800.000000/800.000000 | max200 200.000000/200.000000 | hp50 50.000000 hp0 1.000000 hp999 200.000000 | heal30 80.000000 heal-30 80.000000 | dmg20 60.000000 dmg-20 60.000000 | max0 0.300000/1.000000 max99999 2999.700195/9999.000000 | ev=`

## 注意点
- イベント経由のダメージでは、プレイヤーはローリーポリーから振り落とされない。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

damage_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.Damage(20.0)
            Print("体力 {Poly.GetHealth()}")
```
