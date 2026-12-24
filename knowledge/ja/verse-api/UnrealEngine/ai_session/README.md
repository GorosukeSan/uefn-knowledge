# ai_session

> 要約: AIのNPCとの会話の記憶です。声に出させずに文字で答えをもらったり、会話からゲームの処理を動かしたりもできます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 使い方
[persona_component](../persona_component/README.md)の`GetAISession()`で受け取ります。`Prompt`に質問と構造体の型を渡すと、AIがその形に埋めて返します。

次の例は、プレイヤーに出すヒントと、その難しさを受け取ります。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Simulation }

hint_level := enum:
    Easy
    Hard

hint_answer := struct:
    Hint:message
    Difficulty:hint_level

AskForHint(Session:ai_session, Question:message, Fallback:message)<suspends>:message =
    Result := Session.Prompt(Question, hint_answer)
    if (Answer := Result.GetSuccess[]):
        Answer.Hint
    else:
        # 混雑や時間切れのときに出す、決まった文
        Fallback
```

フィールドの名前もAIに伝わります。`Text1`のような名前より、`Hint`や`Difficulty`のように中身が分かる名前にしたほうが、期待した答えになります。

## 動きと注意点
### 答えは英語だけ
AIの返事は英語だけです。日本語の画面にそのまま出すより、`Difficulty`のような列挙型や数で受け取って、表示する文は自分で用意するほうが向いています。

### 答えの型に使えるもの
構造体のフィールドに使えるのは、数値、`message`、`logic`、列挙型、`agent`と、それらの構造体や配列だけです。`string`は使えません。

使えない型を渡しても、コンパイルは通ってしまいます。呼んだ瞬間に`Disallowed type`の実行時エラーになり、島のVerseがすべて止まりました（v43.12）。文章は必ず`message`で受け取ります。`RegisterAction`に渡す型も同じです。

### 会話でゲームを動かす
`RegisterAction`に動作の名前と説明を登録しておくと、AIが会話の流れで選んだときに、渡した関数が呼ばれます。「扉を開けて」と頼まれたら開ける、のような使い方です。

```verse
Open := prompt_binding_definition{Name := OpenName, Description := OpenDescription}
Registration := Session.RegisterAction(Open, false, open_door_args, OnOpenDoor)
```

2つ目を`true`にすると、返事のたびに必ず選ばせます。NPCを片付けるときは、返ってきた`cancelable`の`Cancel()`で登録を外します。

### 記憶を消す
同じNPCからは、いつも同じ`ai_session`が返ります。前の人との話を次の人に引き継がせたくないなら、相手が替わるときに`ClearHistory()`を呼びます。

同じ会話チャンネルに複数のNPCを入れると、会話の記録は全員の`ai_session`に伝わります。別々の記憶を持たせたいNPCは、チャンネルを分けます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
@export_metadata {Category := "PublishingMutators"; Key := "Conversations"; Value := ""}
# Manages AI session state: conversation history, pinned entries, and registered capabilities (tools, signals, listenables).
# History is automatically compacted by the runtime. Completed goals are summarized into history.
ai_session<native><public> := class<unique>:
    # Removes all the history events from the session.
    ClearHistory<native><public>()<transacts>:void

    @available {MinUploadedAtFNVersion := 4100}
    # Sends instructions to the model with the session's full context (personality, pinned facts, history).
    #  The response is parsed into response_type, which must be a struct containing only:
    #  numeric types, messages, booleans, enums, agents, or structs/arrays of those types.
    #  Field names and type names guide the model on how to fill out the structure.
    Prompt<native><public>((local:)Prompt:message, response_type:type)<suspends>:result(response_type, ai_error)

    @available {MinUploadedAtFNVersion := 4120}
    # Registers a fire-and-forget side-output the model can emit alongside any response, during prompts and goals.
    #  When Required is true, the model must emit this every response.
    #  Returns a cancelable that unregisters the action.
    RegisterAction<native><public>(Definition:prompt_binding_definition, Required:logic, output_type:type, Callback:type {_(:output_type):void})<transacts>:cancelable
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Prompt` | 質問して、渡した型の答えを待つ。失敗は[ai_error](../ai_error/README.md)で返る |
| `RegisterAction` | AIが選べる動作を登録する |
| `ClearHistory` | 会話の記憶を消す |

## 関連
- [persona_component](../persona_component/README.md)
- [prompt_binding_definition](../prompt_binding_definition/README.md)
- [ai_error](../ai_error/README.md)
