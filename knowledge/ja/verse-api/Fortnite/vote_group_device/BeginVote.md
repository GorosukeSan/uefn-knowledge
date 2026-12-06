# vote_group_device.BeginVote

> 要約: このグループの選択肢への投票を受け付け始め、該当する場合はタイマーを開始する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Allows votes to be cast for this group’s options, and starts a timer if applicable.
BeginVote<final><public>():void = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
