# ai_session

> 要約: AI セッションの状態（会話履歴、固定エントリ、登録された機能）を管理するクラス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
@export_metadata {Category := "PublishingMutators"; Key := "Conversations"; Value := ""}
# Manages AI session state: conversation history, pinned entries, and registered capabilities (tools, signals, listenables).
# History is automatically compacted by the runtime. Completed goals are summarized into history.
ai_session<native><public> := class<unique>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ClearHistory](ClearHistory.md) | Removes all the history events from the session. |
| [Prompt](Prompt.md) | Sends instructions to the model with the session's full context (personality, pinned facts, history). The response is pa |
| [RegisterAction](RegisterAction.md) | Registers a fire-and-forget side-output the model can emit alongside any response, during prompts and goals. When Requir |
