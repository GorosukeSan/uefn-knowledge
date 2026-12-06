# vote_group_device.GetTimeLimit

> 要約: 投票が終了するまでの受付時間（秒）を返す。0 の場合は時間制限では終了しない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The amount of time this poll is available before ending, in seconds.
# If set to zero, the poll will not be ended by a time limit.
GetTimeLimit<final><public>():float = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
