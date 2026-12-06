# skydive_volume_device.EnableVolumeLocking

> 要約: ボリューム内ロックを有効にして、いったん入ったユーザーがボリュームから出られないようにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Enables volume locking which prevents users from leaving the volume once they've entered.
EnableVolumeLocking<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
