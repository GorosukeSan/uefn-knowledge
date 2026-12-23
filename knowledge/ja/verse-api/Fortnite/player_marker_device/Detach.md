# player_marker_device.Detach

> 要約: `Agent`からマーカーを外す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Detaches a marker from `Agent`.
Detach<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Attach(P) → 0.3 秒 → Detach(P) → Attach → DetachFromAll → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

detach_example := class(creative_device):
    @editable
    Device:player_marker_device = player_marker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Detach(Agent)
```
