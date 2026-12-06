# vote_option_interface.CastVote

> 要約: `Agent` の票をこの選択肢に投じようと試みる。投票グループが投票を開始していて、`Agent` に残り票があれば成功し、なければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Attempts to cast a vote for ‘Agent’
# If the voting agent has votes remaining and the voting group has started a vote, the vote will be cast successfully.
# Fails if Agent does not have votes remaining or voting group has not started.
CastVote<public>(Agent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
