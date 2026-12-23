# player_movement_settings_device.RemoveFrom

> 要約: 移動設定を`Agent`から外す。`Agent`にその設定が適用されていない場合は失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the movement settings from the provided agent.
# Fails if the provided agent doesn't have the movement settings applied.
RemoveFrom<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `GetRegisteredAgents・IsEnabled・GetPriority → AddTo(P) → RemoveFrom(P) → AddToAll → RemoveFromAll → Disable → Enable` → `priority=0.000000 start reg=1 enabled=1 | addTo reg=1 enabled=1 | removeFrom reg=0 enabled=1 | addToAll reg=1 enabled=1 | removeFromAll reg=0 enabled=1 | disable reg=0 enabled=0 | enable reg=0 enabled=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removefrom_example := class(creative_device):
    @editable
    Device:player_movement_settings_device = player_movement_settings_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.RemoveFrom(Agent)
```
