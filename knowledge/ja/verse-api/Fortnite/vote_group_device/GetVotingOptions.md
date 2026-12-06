# vote_group_device.GetVotingOptions

> 要約: この投票グループに現在含まれる選択肢（`vote_option_interface`）のリストを返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get the list of options currently in this voting group.
GetVotingOptions<final><public>():[]vote_option_interface = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
