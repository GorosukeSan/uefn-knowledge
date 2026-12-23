# guard_spawner_device.Reset

> 要約: デバイスを初期状態に戻す（出した数の数えなど）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the spawn count allowing spawning of a new batch of guards.
(/Fortnite.com/Devices/guard_spawner_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Reset → GetAgents の数` → `agentsAfterReset=1`
<!-- CHK:BEGIN -->

## 注意点
- Spawn の後に Reset しても、GetAgents の数は 1 のままだった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスを初期状態に戻す（出した数の数えなど）。
reset_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
