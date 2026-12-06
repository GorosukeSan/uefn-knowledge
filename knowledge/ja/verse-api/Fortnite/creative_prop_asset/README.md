# creative_prop_asset

> 要約: `creative_prop` のインスタンスをスポーンするために使うアセット。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@ignore_constructor_access_specifier
# Asset used to spawn `creative_prop` instances.
creative_prop_asset<native><public> := class<computes><concrete><final><epic_internal>:
```

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
