# Conversations.ClearConversationTarget

> 要約: プレイヤーの会話相手を外す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Unbind player from prompting personas
(Player:player).ClearConversationTarget<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `player` の値に対して `X.ClearConversationTarget(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `会話相手のいないプレイヤーで ClearConversationTarget ×2` → `no error, after=none`

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

EndTalk(Player:player)<transacts>:void =
    Player.ClearConversationTarget()
```
