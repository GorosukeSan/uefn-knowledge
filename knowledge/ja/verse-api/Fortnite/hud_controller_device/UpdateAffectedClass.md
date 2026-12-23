# hud_controller_device.UpdateAffectedClass

> 要約: *Affected Class*オプションを`Agent`のクラスに設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Affected Class* option to `Agent`'s class.
UpdateAffectedClass<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UpdateAffectedTeam(P) → UpdateAffectedClass(P) → ResetAffectedTeam → ResetAffectedClass → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# *Affected Class*オプションを`Agent`のクラスに設定する。
updateaffectedclass_example := class(creative_device):
    @editable
    Target:hud_controller_device = hud_controller_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.UpdateAffectedClass(Agent)
```
