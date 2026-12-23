# Conversations.SetConversationTarget

> 要約: プレイヤーが該当のホットキーを使ったときに話しかけるペルソナを設定する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Sets the persona the player will attempt to prompt when they use the relevant hotkey.
# The persona must be in the voice channel with the player in order for the player to be able to successfully prompt.
(Player:player where member_info:subtype(has_voice_member_info)).SetConversationTarget<native><public>((local:)Persona:persona_component, Channel:voice_channel(member_info))<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `player` の値に対して `X.SetConversationTarget(...)` と呼ぶ

## 注意点
- ペルソナがプレイヤーと同じボイスチャンネルにいないと、話しかけられない。

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Talk(Player:player, Persona:persona_component, Channel:voice_channel(has_voice_member_info))<transacts>:void =
    # このプレイヤーの声を、この persona との会話として扱う
    Player.SetConversationTarget(Persona, Channel)
```
