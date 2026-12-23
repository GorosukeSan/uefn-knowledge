# carryable_spawner_device.ForcePlayerToCarry

> 要約: 指定した `player` にキャリアブルを持たせ、手元へテレポートする。ビークル内など持てない状態や、デバイスのフィルターを通らない場合は無視される。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Forces the carryable to be carried by the provided `player`, teleporting it into their hands.
# If not in a viable state to carry the item (such as in a vehicle), or if the `player` fails the device's filters, it is ignored.
ForcePlayerToCarry<public>(Player:player):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、PickUpEvent が届く）: `IsSpawned → Despawn → IsSpawned → Spawn → IsSpawned・SpawnEvent → ForcePlayerToCarry(P) → PickUpEvent → IsEnabled・Disable・Enable` → `spawned0=1 despawn=0 spawn=1 ev=spawn | forceCarry ev=pickUp spawned=1 | enabled=1 disable=0 | despawnWhileCarried=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 指定した `player` にキャリアブルを持たせ、手元へテレポートする。
forceplayertocarry_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            Target.ForcePlayerToCarry(Player)
```
