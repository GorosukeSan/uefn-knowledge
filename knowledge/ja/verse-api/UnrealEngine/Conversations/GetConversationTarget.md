# Conversations.GetConversationTarget

> 要約: プレイヤーの会話相手（persona と音声チャンネル）を返す。いなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Retrieve the persona and channel the player is currently bound to prompt.
(Player:player).GetConversationTarget<native><public>()<decides><reads>:tuple(persona_component, voice_channel(has_voice_member_info))
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `player` の値に対して `X.GetConversationTarget(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `会話相手を決めていないプレイヤーで GetConversationTarget` → `none`

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Report(Player:player):void =
    if (Target := Player.GetConversationTarget[]):
        Print("talking to a persona")
    else:
        Print("no conversation")
```
