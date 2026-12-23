# damageable.DamagedEvent

> 要約: `damageable` オブジェクトにダメージが与えられたときに通知される。`damage_result` を送る `listenable`。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Signaled when damage is applied to the `damageable` object.
DamagedEvent<public>():listenable(damage_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `体力 100 で Damage(10) → DamagedEvent` → `damagedEvents=1 healthAfterDamage10=90.000000`
- 確認済み（v44.00 実機、Get の読みの差と、イベントが渡す量）: `体力 150/200・シールド 40/150 にして Damage(60) → Heal(70)` → 130 / 0（DamagedShieldEvent 40・DamagedEvent 20）→ 200 / 0（HealedEvent 70）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ダメージを受けたときに知らせるイベント。
damagedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.DamagedEvent().Subscribe(OnDamaged)

    OnDamaged(Result:damage_result):void =
        Print("ダメージを受けた")
```
