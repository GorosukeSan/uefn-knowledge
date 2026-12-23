# overlord_spire_device.SetTarget

> 要約: スパイアの主な標的を`TargetAgent`に設定し、`Activation Distance`内にいる間その`agent`を集中して攻撃させる。無効な`agent`を渡すと標的を解除する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the main target of the Spire, causing the Spire to focus attacks on the 'TargetAgent' while they are within the `Activation Distance`.
# * `TargetAgent` is an invalid `agent`, this function will clear the target.
SetTarget<public>(TargetAgent:?agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `TargetChangeEvent を購読して SetTarget(option{P}) → SetTarget(false)` → `setTarget(P) called targetChangeEvents=0 afterSetFalse=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settarget_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人をスパイアの標的にする。
        Device.SetTarget(option{Agent})
```
