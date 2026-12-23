# disguise_device.ApplyDisguise

> 要約: `player` にディスガイズを適用する。デバイスのフィルターを通らない場合や、別のディスガイズがあり *Stomp Existing Disguise* が false の場合は適用されない。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Applies the disguise to the provided `player`.
# If the provided `player` does not pass the device's filter settings, or if another disguise is already present and the device's *Stomp Existing Disguise* option is set to false, the disguise will not be applied.
ApplyDisguise<public>(Player:player):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsDisguiseApplied と Apply / Remove のイベントが一致）: `状態 → ApplyDisguise(P) → 状態・イベント → RemoveDisguise(P) → 状態・イベント → ApplyDisguise → RemoveAnyDisguise → 状態 → IsEnabled・Disable・Enable` → `start applied=0 any=0 | apply applied=1 any=1 ev=apply,applyAny | remove applied=0 any=0 ev=remove,removeAny | apply+removeAny applied=0 any=0 ev=apply,applyAny,remove,removeAny | enabled=1 disable=0 applyWhileDisabled applied=0 any=0 enable=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `player` にディスガイズを適用する。
applydisguise_example := class(creative_device):
    @editable
    Target:disguise_device = disguise_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            Target.ApplyDisguise(Player)
```
