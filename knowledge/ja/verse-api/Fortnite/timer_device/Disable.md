# timer_device.Disable

> 要約: タイマーを無効にする（無効中は Start しても進まない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device for `Agent`. While disabled this device will not receive signals.
Disable<public>(Agent:agent):void = external {}

# Disables this device. While disabled this device will not receive signals.
Disable<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Disable → Start → 0.5 秒後の GetActiveDuration` → `activeAfterStartWhileDisabled=10.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
