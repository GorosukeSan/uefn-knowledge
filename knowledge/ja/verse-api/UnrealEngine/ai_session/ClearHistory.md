# ai_session.ClearHistory

> 要約: AI 会話セッションの履歴を消す。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
# Removes all the history events from the session.
ClearHistory<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- v44.00: `GetAISession → ClearHistory ×2` → `no error`

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Reset(Session:ai_session)<transacts>:void =
    # 会話の履歴を消して最初からやり直す
    Session.ClearHistory()
```
