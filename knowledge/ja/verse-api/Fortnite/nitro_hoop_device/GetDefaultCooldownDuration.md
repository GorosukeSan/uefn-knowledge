# nitro_hoop_device.GetDefaultCooldownDuration

> 要約: クールダウン状態の既定の長さを秒で返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Return the default duration of the cooldown state in seconds.
GetDefaultCooldownDuration<public>():float = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
