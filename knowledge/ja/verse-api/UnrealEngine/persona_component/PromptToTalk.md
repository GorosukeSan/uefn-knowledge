# persona_component.PromptToTalk

> 要約: 指示（`Instructions`）でセッションに問いかけ、その結果をチャンネルへ音声で話させる。割り込みルールで送信できない場合や、ペルソナがチャンネルにいない場合は失敗する（`<decides>`）。`PromptInterrupt` を取るオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
# Prompts the session with instructions and speaks the result to the channel parameter.
# Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
PromptToTalk<native><public>((Instructions:message, Channel:voice_channel(member_info)) where member_info:subtype(has_voice_member_info))<transacts><decides>:void

# Prompts the session with instructions and speaks the result to the channel parameter.
# Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
# Override the interrupt rules for this prompt only.
PromptToTalk<native><public>((Instructions:message, PromptInterrupt:persona_interruption_rule, Channel:voice_channel(member_info)) where member_info:subtype(has_voice_member_info))<transacts><decides>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Greet(Persona:persona_component, Channel:voice_channel(has_voice_member_info))<transacts>:void =
    # NPC に、チャンネルに向かって話すよう指示する
    if (Persona.PromptToTalk[GreetText, Channel]):
        Print("prompted")

GreetText<localizes>:message = "旅人に挨拶する"
```
