# ai_session.Prompt

> 要約: persona の AI セッションに問いかけ、答えを指定した型で受け取る。失敗は ai_error（timeout / throttled / moderated / character_limit）で返る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Sends instructions to the model with the session's full context (personality, pinned facts, history).
# The response is parsed into response_type, which must be a struct containing only:
# numeric types, messages, booleans, enums, agents, or structs/arrays of those types.
# Field names and type names guide the model on how to fill out the structure.
Prompt<native><public>((local:)Prompt:message, response_type:type)<suspends>:result(response_type, ai_error)
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: 答えの型に `string` を渡して呼ぶと、その場で回復できない実行時エラーになり、セッションの Verse がすべて止まった。メッセージは `ErrRuntime_Internal: An internal runtime error occurred. (Structured data request failed - Disallowed type.)`（`RegisterAction` で普通の class を渡したときと同じ）。型チェックは通る。

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

npc_reply := struct:
    Line:message

Ask(Session:ai_session, Question:message)<suspends>:void =
    # 答えは struct で受け取る（string は渡さない）
    Result := Session.Prompt(Question, npc_reply)
    if (Reply := Result.GetSuccess[]):
        Print(Reply.Line)
    else:
        Print("AI がうまく答えられなかった")
```
