# post_process_device.BlendOut

> 要約: ポストプロセス効果を、起動した`Agent`に対してだけ強度0までブレンドアウトし始める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts blending out the post process effect to 0 strength only for the instigating `Agent`.
BlendOut<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `BlendIn(P) → 0.3 秒 → BlendOut(P) → BlendInForAll → BlendOutForAll → Reset(P) → ResetForAll → Disable(P) → Enable(P)` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

blendout_example := class(creative_device):
    @editable
    Device:post_process_device = post_process_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.BlendOut(Agent)
```
