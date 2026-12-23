# vfx_creator_device.Toggle

> 要約: `Begin` と `End` を切り替える。`Agent` を取るオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Toggles between `Begin` and `End`.
Toggle<public>():void = external {}

# Toggles between `Begin` and `End`.
Toggle<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Toggle() ×2 → Toggle(P) ×2` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

toggle_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Toggle(Agent)
```
