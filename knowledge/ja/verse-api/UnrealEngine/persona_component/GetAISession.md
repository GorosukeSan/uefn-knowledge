# persona_component.GetAISession

> 要約: persona の AI 会話セッション（ai_session）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
# The session which will process all this persona's prompts
# When the persona is in a voice channel, every session in that channel will automatically
# propagate conversation history entries to all sessions found in the channel.
# All and only conversation directly to or from a persona will be automatically recorded.
GetAISession<native><public>()<transacts>:ai_session
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `同じ persona で 2 回、別の persona で 1 回 GetAISession` → `sameTwice=true otherPersonaSame=false`

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Reset(Persona:persona_component)<transacts>:void =
    Persona.GetAISession().ClearHistory()
```
