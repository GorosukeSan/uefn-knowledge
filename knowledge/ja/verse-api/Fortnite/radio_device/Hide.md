# radio_device.Hide

> 要約: このデバイスをワールドから非表示にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Hides this device from the world.
Hide<public>()<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Register(P) → Play → 0.3 秒 → Stop → Hide → Show → Unregister(P) → UnregisterAll` → `no error`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `beacon・map_indicator・hud_controller・barrier・radio・signal_remote の Enable / Disable を 2 回ずつ、一覧に入れる・外すを続けて呼ぶ（実行時エラーが出ないか）` → `all called`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hide_example := class(creative_device):
    @editable
    Device:radio_device = radio_device{}

    OnBegin<override>()<suspends>:void =
        Device.Hide()
```
