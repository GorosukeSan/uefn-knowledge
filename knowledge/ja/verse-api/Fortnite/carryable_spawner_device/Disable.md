# carryable_spawner_device.Disable

> 要約: このデバイスを無効にし、入力の待ち受けとイベント送信を止める。無効の間、存在するキャリアブルはスポーン解除される。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device, preventing it from listening for inputs and sending events.
# When disabled, the carryable is unspawned, if it exists.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IsSpawned → Despawn → IsSpawned → Spawn → IsSpawned・SpawnEvent → ForcePlayerToCarry(P) → PickUpEvent → IsEnabled・Disable・Enable` → `spawned0=1 despawn=0 spawn=1 ev=spawn | forceCarry ev=pickUp spawned=1 | enabled=1 disable=0 | despawnWhileCarried=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを無効にし、入力の待ち受けとイベント送信を止める。無効の間、存在するキャリアブルはスポーン解除される。
disable_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
