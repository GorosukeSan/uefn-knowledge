# gameplay_controls_device.RemoveFromAll

> 要約: ゲームプレイコントロールをすべての`Agent`のコントロールスタックから外す。アクティブだった場合は、スタックの次のコントロールに切り替わる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the gameplay control from all `Agent`s gameplay controls stack and pops from being the active control replacing it with the next one in the stack.
RemoveFromAll<public>():void = external {}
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

# ゲームプレイコントロールをすべての`Agent`のコントロールスタックから外す。
removefromall_example := class(creative_device):
    @editable
    Target:gameplay_controls_third_person_device = gameplay_controls_third_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RemoveFromAll()
```
