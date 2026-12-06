# vote_option_interface.GetVoteGroup

> 要約: この選択肢に対応するグループデバイスがあれば `?vote_group_device` として返す。グループに属していない場合や、同じ ID のグループデバイスがない場合は失敗する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the group device this option corresponds to, if any.
# Fails if the option is not in a group, or there is no corresponding group device with the same ID.
GetVoteGroup<public>():?vote_group_device
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
