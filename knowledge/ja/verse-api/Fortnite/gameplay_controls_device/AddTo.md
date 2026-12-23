# gameplay_controls_device.AddTo

> 要約: ゲームプレイコントロールを`Agent`のコントロールスタックに追加し、アクティブなコントロールにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the gameplay control to the `Player`'s gameplay controls stack and pushes it to be the active control.
AddTo<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `三人称の装置で AddTo(P) → 0.3 秒 → RemoveFrom(P) → AddToAll → RemoveFromAll → Disable → Enable` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ゲームプレイコントロールを`Agent`のコントロールスタックに追加し、アクティブなコントロールにする。
addto_example := class(creative_device):
    @editable
    Target:gameplay_controls_third_person_device = gameplay_controls_third_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddTo(Agent)
```
