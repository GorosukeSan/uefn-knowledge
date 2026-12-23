# healable.HealedEvent

> 要約: `healable`オブジェクトが回復を受けたときに通知される。`healing_result`を送る`listenable`を返す。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Signaled when healing is applied to the `healable` object.
HealedEvent<public>():listenable(healing_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `体力 50 にして Heal(10) → HealedEvent` → `healedEvents=1`
- v44.00: `体力 150/200・シールド 40/150 にして Damage(60) → Heal(70)` → 130 / 0（DamagedShieldEvent 40・DamagedEvent 20）→ 200 / 0（HealedEvent 70）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 回復したときに知らせるイベント。
healedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.HealedEvent().Subscribe(OnHealed)

    OnHealed(Result:healing_result):void =
        Print("回復した")
```
