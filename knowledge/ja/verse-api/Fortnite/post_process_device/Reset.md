# post_process_device.Reset

> 要約: 開始時の強度に戻し、進行中のブレンドを、起動した`Agent`に対してだけ終了する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets to the starting strength, ending any ongoing blending only for the instigating `Agent`.
(/Fortnite.com/Devices/post_process_device:)Reset<public>(Agent:agent):void = external {}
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

reset_example := class(creative_device):
    @editable
    Device:post_process_device = post_process_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 開始時の強度に戻し、進行中のブレンドを止める。
        Device.Reset(Agent)
```
