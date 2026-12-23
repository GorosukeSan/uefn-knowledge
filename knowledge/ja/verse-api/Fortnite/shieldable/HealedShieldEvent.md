# shieldable.HealedShieldEvent

> 要約: シールドが回復されたときに通知されるイベント。`healing_result` を送る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Signaled when the shield is healed.
HealedShieldEvent<public>():listenable(healing_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シールド 10 にして Heal(30) → HealedShieldEvent / HealedEvent の回数（体力は満タン）` → `shieldHealed=0 healed=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

healedshieldevent_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            if (Character := Player.GetFortCharacter[]):
                Check(Character)

    Check(Target:shieldable):void =
        Target.HealedShieldEvent().Subscribe(OnShieldHealed)

    OnShieldHealed(Result:healing_result):void =
        Print("シールドが回復した")
```
