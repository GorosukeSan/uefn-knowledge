# player_movement_settings_device.AddTo

> 要約: 移動設定を`Agent`に追加し、最も優先度が高ければ有効にする。最も優先度が高いデバイスがプレイヤーとテストプレイヤーに適用され、同順位なら最後に適用されたものが優先される。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the movement settings to the provided agent, activating if it is in the highest priority.
# * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
# * Fails if the provided agent is unsupported including NPC agents like Guard, Wildlife or Custom NPCs.
AddTo<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `GetRegisteredAgents・IsEnabled・GetPriority → AddTo(P) → RemoveFrom(P) → AddToAll → RemoveFromAll → Disable → Enable` → `priority=0.000000 start reg=1 enabled=1 | addTo reg=1 enabled=1 | removeFrom reg=0 enabled=1 | addToAll reg=1 enabled=1 | removeFromAll reg=0 enabled=1 | disable reg=0 enabled=0 | enable reg=0 enabled=1`

## 注意点
- ガードなどのNPCエージェントのように、対応していない`agent`では失敗する。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

addto_example := class(creative_device):
    @editable
    Device:player_movement_settings_device = player_movement_settings_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人に移動設定を適用する。
        Device.AddTo(Agent)
```
