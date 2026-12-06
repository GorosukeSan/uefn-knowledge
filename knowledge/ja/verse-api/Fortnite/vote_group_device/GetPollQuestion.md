# vote_group_device.GetPollQuestion

> 要約: この投票の表示テキスト（`message`）を返す。例：「昼食は何にする？」
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The display text for this poll.
# For example the string “What to have for lunch?”
GetPollQuestion<final><public>():message = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
