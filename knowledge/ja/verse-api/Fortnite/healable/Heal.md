# healable.Heal

> 要約: 回復する（最大値まで）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Heal the `healable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no healing.
# Use `Heal(:healing_args):void` when healing is being applied from a known instigator and source.
Heal<public>(Amount:float):void

# Cause `Args.Amount` damage to the `damageable` object. Setting `Amount` to less than 0 will cause no damage.
Heal<public>(Args:healing_args):void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `体力 10 にして Heal(25)` → `10+25=35.000000`
- 確認済み（v44.00 実機、Get の読みの差と、イベントが渡す量）: `体力 150/200・シールド 40/150 にして Damage(60) → Heal(70)` → 130 / 0（DamagedShieldEvent 40・DamagedEvent 20）→ 200 / 0（HealedEvent 70）

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 回復する（最大値まで）。
heal_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.Heal(20.0)
```
