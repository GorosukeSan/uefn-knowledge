# persona_component

> 要約: NPC のペルソナを扱うコンポーネント。性格 `Personality`、声 `Voice`、割り込みルール、聞き取り開始・終了のイベントなどを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
@export_metadata {Category := "PublishingMutators"; Key := "Conversations"; Value := ""}
# NPC Persona component
persona_component<native><public> := class<final_super>(component):
    # The personality of the persona
    var<private> Personality<public>:message = external {}

    SetPersonality<native><public>(NewPersonality:message)<transacts><decides>:void

    # The session which will process all this persona's prompts
    # When the persona is in a voice channel, every session in that channel will automatically
    # propagate conversation history entries to all sessions found in the channel.
    # All and only conversation directly to or from a persona will be automatically recorded.
    GetAISession<native><public>()<transacts>:ai_session

    # The voice assigned to this persona.
    var<private> Voice<public>:voice_model = external {}

    SetVoice<native><public>(NewVoice:voice_model)<transacts><decides>:void

    # How the persona will handle overlapping prompts.
    var PromptInterruptionRule<public>:persona_interruption_rule = external {}

    # Listenable which is signaled when the player starts prompting the persona.
    StartHearEvent<native><public>:listenable(agent) = external {}

    # Listenable which is signaled when the player finishes prompting the persona.
    StopHearEvent<native><public>:listenable(agent) = external {}

    # Listenable which is signaled when the persona begins speaking (before moderation resolves).
    #  1/ The agent (if involved) that prompted the response.
    #  2/ Cancelable to stop the persona from talking.
    StartSayEvent<native><public>:listenable(tuple(?agent, cancelable)) = external {}

    # Listenable which is signaled when the spoken message is finalized (after moderation).
    #  Contains the actual message delivered — either the original or the canned replacement.
    #  1/ The agent (if involved) that prompted the response.
    #  2/ The final message that was said.
    CommitSayEvent<native><public>:listenable(tuple(?agent, message)) = external {}

    # Listenable which is signaled when the target stops talking.
    #  1/ logic that is true when interrupted
    StopSayEvent<native><public>:listenable(logic) = external {}

    # Prompts the session with instructions and speaks the result to the channel parameter.
    #  Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
    PromptToTalk<native><public>((Instructions:message, Channel:voice_channel(member_info)) where member_info:subtype(has_voice_member_info))<transacts><decides>:void

    # Prompts the session with instructions and speaks the result to the channel parameter.
    #  Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
    #  Override the interrupt rules for this prompt only.
    PromptToTalk<native><public>((Instructions:message, PromptInterrupt:persona_interruption_rule, Channel:voice_channel(member_info)) where member_info:subtype(has_voice_member_info))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4000}
    OnReceive<override>(SceneEvent:scene_event):logic = external {}

    # Listenable which is signaled when the persona was requested to talk, either by a player or prompt and failed.
    #  Callback receives:
    #    1) The persona which had the failure
    #    2) The error
    PromptFailureEvent<native><public>:listenable(ai_error) = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Personality` | `var<private> Personality<public>:message = external {}` | persona の性格。 |
| `Voice` | `var<private> Voice<public>:voice_model = external {}` | この persona に割り当てた声。 |
| `PromptInterruptionRule` | `var PromptInterruptionRule<public>:persona_interruption_rule = external {}` | prompt が重なったときに persona がどう扱うか。 |
| `StartHearEvent` | `StartHearEvent<native><public>:listenable(agent) = external {}` | プレイヤーが persona への prompt を始めたときに通知する listenable。 |
| `StopHearEvent` | `StopHearEvent<native><public>:listenable(agent) = external {}` | プレイヤーが persona への prompt を終えたときに通知する listenable。 |
| `StartSayEvent` | `StartSayEvent<native><public>:listenable(tuple(?agent, cancelable)) = external {}` | persona が話し始めたとき（モデレーションの判定が出る前）に通知する listenable。1/ 応答のきっかけになった agent（関係する場合）。2/ persona の発話を止めるための cancelable。 |
| `CommitSayEvent` | `CommitSayEvent<native><public>:listenable(tuple(?agent, message)) = external {}` | 発話したメッセージが（モデレーション後に）確定したときに通知する listenable。実際に届けられたメッセージ（元の文か、差し替えの定型文）を含む。1/ 応答のきっかけになった agent（関係する場合）。2/ 実際に話された最終的なメッセージ。 |
| `StopSayEvent` | `StopSayEvent<native><public>:listenable(logic) = external {}` | 対象が話し終えたときに通知する listenable。1/ 途中で中断された場合に true になる logic。 |
| `PromptFailureEvent` | `PromptFailureEvent<native><public>:listenable(ai_error) = external {}` | プレイヤーまたは prompt から persona に発話を要求して失敗したときに通知する listenable。コールバックが受け取るのは、1) 失敗が起きた persona、2) エラー。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetPersonality](SetPersonality.md) |  |
| [GetAISession](GetAISession.md) | persona の AI 会話セッション（ai_session）を返す。 |
| [SetVoice](SetVoice.md) |  |
| `PromptToTalk` | 指示（`Instructions`）でセッションに問いかけ、その結果をチャンネルへ音声で話させる。割り込みルールで送信できない場合や、ペルソナがチャンネルにいない場合は失敗する（`<decides>`）。`PromptInterrupt` を取るオーバーロードもある。 |
| [OnReceive](OnReceive.md) |  |
