# persona_component

> 要約: 話しかけると答えるAIのNPCの、性格、声、話し方を受け持つcomponentです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 使いどころ
自分で`AddComponent`する物ではありません。NPCキャラクター定義にPersona Modifierを付けると、出てきたNPCに付いています。

最初の性格、声、割り込みの扱いは、そのモディファイアで決められます。相手や進み具合に合わせてプレイ中に変えたいときに、NPCの行動のクラスからこのcomponentを使います。会話の準備の全体は[AIのNPCと会話](../../../uefn/04_Gameplay_Platform/ConversationsAndPersonaNpc.md)にまとめています。

## 使い方
次の例は、出てきたNPCを、ぶっきらぼうな門番にします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

GatekeeperText<localizes>:message = "ぶっきらぼうな門番。返事は短い。門の合言葉は知っているが、教えない。"

gatekeeper_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if:
            Persona := GetEntity[].GetComponent[persona_component]
            Persona.SetPersonality[GatekeeperText]
            Persona.SetVoice[halley_voice{}]
        then:
            set Persona.PromptInterruptionRule = persona_interruption_rule.InterruptOnPromptStart
            Persona.StopSayEvent.Await()
            Print("最初の返事が終わった")
```

性格と声は同じ`if`で入れているので、どちらかが失敗すると両方ともロールバックされ、元の設定のままになります。

性格の文章には、口調だけでなく、知っていることと話してはいけないことも書きます。

## 動きと注意点
会話の機能はv41.30で実験的機能ではなくなり、使った島も公開できます。ただし、公式ドキュメントによると、ブランドの島（brand islands）では使えません。条件は変わることがあるので、公開の前に公式の案内を確かめてください。

### プレイヤーに話しかけさせる
性格が空のままでもエラーは出ません。空の文章を入れても`SetPersonality[]`は成功します（v44.00）。

性格を入れただけでは、まだ会話できません。プレイヤーとNPCを同じ[voice_channel](../../Verse/voice_channel/README.md)に入れて、[SetConversationTarget](../Conversations/README.md)で相手を決めます。

### NPCから話させる
`PromptToTalk[指示, チャンネル]`で、話す内容を指示します。渡すのはせりふそのものではなく、「あいさつをして、名前を聞いて」のような指示です。NPCがチャンネルに入っていないときと、話している途中で割り込みが許されていないときは失敗します。

### 話した内容を受け取る
`StartSayEvent`が届いた時点では、まだ内容の確認が終わっていません。字幕には、確認のあとに届く`CommitSayEvent`の文章を使います。不適切と判断されたときは、差し替えられた文章が入っています。`Print`に渡すと、ログでは`[Redacted]`と番号になり、中身は読めません。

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

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Personality` | `message` | 性格の文章。変えるのは`SetPersonality[]` |
| `Voice` | `voice_model` | 声。変えるのは`SetVoice[]` |
| `PromptInterruptionRule` | `persona_interruption_rule` | 話している途中で話しかけられたときの動き |
| `StartHearEvent` | `listenable(agent)` | プレイヤーが話しかけ始めた |
| `StopHearEvent` | `listenable(agent)` | プレイヤーが話し終えた |
| `StartSayEvent` | `listenable(tuple(?agent, cancelable))` | 話し始めた。2つ目の`Cancel()`で止められる |
| `CommitSayEvent` | `listenable(tuple(?agent, message))` | 話した内容が確定した |
| `StopSayEvent` | `listenable(logic)` | 話し終えた。途中で止められたら`true` |
| `PromptFailureEvent` | `listenable(ai_error)` | 答えられなかった |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetPersonality` | 性格の文章を入れる。失敗することがある |
| `SetVoice` | 声を選ぶ。失敗することがある |
| `PromptToTalk` | 指示を渡して話させる |
| `GetAISession` | 会話の記憶を持つ[ai_session](../ai_session/README.md)を返す。同じNPCなら、いつも同じ物が返る |

## 関連
- [voice_model](../voice_model/README.md)
- [ai_session](../ai_session/README.md)
- [ai_error](../ai_error/README.md)
