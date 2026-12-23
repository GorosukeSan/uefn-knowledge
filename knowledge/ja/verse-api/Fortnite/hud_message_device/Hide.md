# hud_message_device.Hide

> 要約: HUDメッセージを非表示にする。`Agent`を渡すと、そのプレイヤーに対してだけ隠す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Hides the HUD message.
Hide<public>():void = external {}

@available {MinUploadedAtFNVersion := 3100}
# Hides the currently set HUD *Message* on `Agent`s screen.
# Use this when the device is setup to target specific `agent`s.
Hide<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 3100}`（v31.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetText → Show(プレイヤー) → 0.5 秒 → Hide` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# HUDメッセージを非表示にする。`Agent`を渡すと、そのプレイヤーに対してだけ隠す。
hide_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Hide()
```
