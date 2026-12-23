# collectible_object_device.RespawnForAll

> 要約: すべての `agent` 向けにオブジェクトを即座にリスポーンする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Immediately respawns the object for all agents.
RespawnForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `Hide → Show → Respawn(P) → RespawnForAll` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# すべての `agent` 向けにオブジェクトを即座にリスポーンする。
respawnforall_example := class(creative_device):
    @editable
    Target:collectible_object_device = collectible_object_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RespawnForAll()
```
