# collectible_object_device.Respawn

> 要約: きっかけとなった `agent` 向けにオブジェクトを即座にリスポーンする。*Consume If Collected By* の設定の影響を受ける。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Immediately respawns the object for the instigating agent.
# This will be affected by the option *Consume If Collected By*.
(/Fortnite.com/Devices/collectible_object_device:)Respawn<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Hide → Show → Respawn(P) → RespawnForAll` → `no error`

## 例
```verse
using { /Fortnite.com/FortPlayerUtilities }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# きっかけとなった `agent` 向けにオブジェクトを即座にリスポーンする。
respawn_example := class(creative_device):
    @editable
    Target:collectible_object_device = collectible_object_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Respawn(Agent)
```
