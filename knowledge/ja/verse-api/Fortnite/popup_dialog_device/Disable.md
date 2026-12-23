# popup_dialog_device.Disable

> 要約: このデバイスを無効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTitleText・SetDescriptionText・SetButtonCount(2)・SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 秒 → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Show(P) → Hide(P) → Disable → Show(P) → Enable → Show(P) → Hide()。イベントの累計` → `| show: shown=1 dismiss=0 timeout=0 resp=0 | hide: shown=1 dismiss=1 timeout=0 resp=0 | off: shown=1 dismiss=1 timeout=0 resp=0 | showOff: shown=1 dismiss=1 timeout=0 resp=0 | on: shown=1 dismiss=1 timeout=0 resp=0 | showOn: shown=2 dismiss=1 timeout=0 resp=0 | hideAll: shown=2 dismiss=2 timeout=0 resp=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
