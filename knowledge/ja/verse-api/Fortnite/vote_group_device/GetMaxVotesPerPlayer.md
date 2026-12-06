# vote_group_device.GetMaxVotesPerPlayer

> 要約: 各プレイヤーがこの投票で投票できる合計回数を返す。0 以下の場合、プレイヤーは投票できない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The total number of times each player can vote in this poll.
# If zero or less, players cannot vote.
GetMaxVotesPerPlayer<final><public>():int = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
