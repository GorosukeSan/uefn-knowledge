# water_device.Reset

> 要約: ボリューム内の水位を、*Default Vertical Water Percentage* オプションの値へ戻す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Resets the water level in the volume to the value set in the *Default Vertical Water Percentage* option.
(/Fortnite.com/Devices/water_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
