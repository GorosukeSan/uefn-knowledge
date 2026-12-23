# player_checkpoint_device.Register

> 要約: このチェックポイントを`Agent`に登録する。リスポーン地点が設定され、デバイスの設定によっては`Agent`のインベントリが消去される。複数の`agent`を同時に登録できる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Registers this checkpoint for `Agent`. This sets the respawn point and can clear `Agent`'s inventory depending on this device's settings. Multiple `agent`s can be registered to this device at one time.
Register<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsRegistered と GetRegisteredAgents が一致）: `IsRegistered・GetRegisteredAgents → Register(P) → 同じもの → Disable → Enable` → `before in=0 n=0 | register in=1 n=1`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Disable 中に Register → IsRegistered → Enable → Register × 2 → GetRegisteredAgents。イベントの累計` → `off: reg=0 n=0 on: reg=1 n=1 again: n=2 first=1 perAgent=1`
- 片側だけ確認（v44.00 実機）: 無効の間の Register は無視される。同じ人を 2 回 Register すると GetRegisteredAgents に 2 回入る（長さ 2）。FirstActivationEvent・FirstActivationPerAgentEvent は 1 回だけ。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

register_example := class(creative_device):
    @editable
    Device:player_checkpoint_device = player_checkpoint_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人にリスポーン地点を登録する。
        Device.Register(Agent)
```
