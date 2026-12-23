# hud_controller_device.ResetAffectedClass

> 要約: *Affected Class*オプションを初期値に戻す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the *Affected Class* option to its starting value.
ResetAffectedClass<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UpdateAffectedTeam(P) → UpdateAffectedClass(P) → ResetAffectedTeam → ResetAffectedClass → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `beacon・map_indicator・hud_controller・barrier・radio・signal_remote の Enable / Disable を 2 回ずつ、一覧に入れる・外すを続けて呼ぶ（実行時エラーが出ないか）` → `all called`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# *Affected Class*オプションを初期値に戻す。
resetaffectedclass_example := class(creative_device):
    @editable
    Target:hud_controller_device = hud_controller_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ResetAffectedClass()
```
