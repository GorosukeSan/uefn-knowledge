# shieldable.DamagedShieldEvent

> 要約: シールドがダメージを受けたときに通知されるイベント。`damage_result` を送る。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Signaled when the shield is damaged.
DamagedShieldEvent<public>():listenable(damage_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `シールド 50 にして Damage(20) → DamagedShieldEvent / DamagedEvent の回数` → `shieldDamaged=1 damaged=0 healthAfter=100.000000`
- v44.00: `体力 150/200・シールド 40/150 にして Damage(60) → Heal(70)` → 130 / 0（DamagedShieldEvent 40・DamagedEvent 20）→ 200 / 0（HealedEvent 70）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

damagedshieldevent_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            if (Character := Player.GetFortCharacter[]):
                Check(Character)

    Check(Target:shieldable):void =
        Target.DamagedShieldEvent().Subscribe(OnShieldDamaged)

    OnShieldDamaged(Result:damage_result):void =
        Print("シールドがダメージを受けた")
```
