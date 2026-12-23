# disguise_device.IsAnyDisguiseApplied

> 要約: `player` に何らかのディスガイズが適用されていれば成功する（`<decides>`）。他のディスガイズデバイスやディスガイズキットによるものも含む。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the provided `player` has any disguise applied.
# Includes disguises applied by any disguise device, or by a disguise kit.
IsAnyDisguiseApplied<public>(Player:player)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、IsDisguiseApplied と Apply / Remove のイベントが一致）: `状態 → ApplyDisguise(P) → 状態・イベント → RemoveDisguise(P) → 状態・イベント → ApplyDisguise → RemoveAnyDisguise → 状態 → IsEnabled・Disable・Enable` → `start applied=0 any=0 | apply applied=1 any=1 ev=apply,applyAny | remove applied=0 any=0 ev=remove,removeAny | apply+removeAny applied=0 any=0 ev=apply,applyAny,remove,removeAny | enabled=1 disable=0 applyWhileDisabled applied=0 any=0 enable=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `player` に何らかのディスガイズが適用されていれば成功する（`<decides>`）。
isanydisguiseapplied_example := class(creative_device):
    @editable
    Target:disguise_device = disguise_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            if (Target.IsAnyDisguiseApplied[Player]):
                Print("IsAnyDisguiseApplied が成功した")
            else:
                Print("IsAnyDisguiseApplied が失敗した")
```
