# vote_group_device.EndVote

> 要約: これ以上の投票を受け付けず、得票数に基づいて勝者を決める。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Prevents any more votes from being cast and picks a winner based on vote count.
EndVote<final><public>():void = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
