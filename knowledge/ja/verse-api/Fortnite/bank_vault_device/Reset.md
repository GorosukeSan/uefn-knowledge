# bank_vault_device.Reset

> 要約: 金庫を最初の状態に戻す。手順は止まり、弱点の番号は無しになるが、デバイスは有効のまま。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
(/Fortnite.com/Devices/bank_vault_interface:)Reset<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → 弱点を 1 つ壊す → Reset → IsEnabled / IsSequenceActive / 番号` → `enabled=true sequence=false index=none`
- 片側だけ確認（v44.00 実機）: `弱点を壊さず Start 直後に Reset し、Enable → StartSequence をやり直して再び動くか見る（往復）` → `started: sequence=true index=0 | afterReset: enabled=true sequence=false index=none | restarted: enabled=true sequence=true index=0`
- 片側だけ確認（v44.00 実機）: `手順を始めていない状態で Reset し（有効のまま・無効にしてから）、IsEnabled を見る` → `idle: enabledAfterReset=true | disabled=false then Reset -> enabled=false`

## 注意点
- Reset のあと Enable と StartSequence で手順をやり直せた。
- 無効にしてから Reset しても有効にはならず、無効のままだった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 金庫を最初の状態に戻す。手順は止まり、弱点の番号は無しになるが、デバイスは有効のまま。
reset_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
