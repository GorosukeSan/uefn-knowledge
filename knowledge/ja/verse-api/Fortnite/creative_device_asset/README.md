# creative_device_asset

> 要約: クリエイティブデバイスを表す内部用のアセット型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@predicts_compatible
# Internal asset for representing creative devices.
creative_device_asset<native><public> := class<computes><final><epic_internal>:
```

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
