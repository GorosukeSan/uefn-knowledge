# chair_device.DisableExit

> 要約: 座っている `agent` が手動で降りられないようにする。無効の間は `Eject` で強制的に降ろす。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Prevents any seated `agent` from leaving the Chair manually.
# While Exit is disabled, call Eject to force them out.
DisableExit<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 座っている `agent` が手動で降りられないようにする。無効の間は `Eject` で強制的に降ろす。
disableexit_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DisableExit()
```
