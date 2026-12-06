# ai_session.ClearHistory

> 要約: AI 会話セッションの履歴を消す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
# Removes all the history events from the session.
ClearHistory<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetAISession → ClearHistory ×2` → `no error`
