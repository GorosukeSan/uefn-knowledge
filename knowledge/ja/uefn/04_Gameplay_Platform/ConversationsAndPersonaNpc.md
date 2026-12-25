# AI の NPC と会話（Conversations / persona_component）

> 要約: AIのNPCを置いたのに話しかけても無反応、エラーも出ない。そんなときのために、会話できるNPCをVerseから組む手順と落とし穴をまとめます。
> 対象: UEFN v43.00

## はじめに

`/UnrealEngine.com/Conversations`の`persona_component`を使うと、NPCがプレイヤーとボイスで会話したり、指示で動いたり、文字で答えたりできます。v41.30で実験的機能ではなくなり、使った島も公開できるようになりました。ただし、公式ドキュメントによると、ブランドの島（brand islands）では使えません。条件は変わることがあるので、公開の前に公式の案内を確かめてください。

personaは、`AddComponent`で付けるものではありません。NPCキャラクター定義にPersona Modifierを付けると、自動で付きます（1定義に1persona）。NPCでない普通のentityに置く構成はサポート外で、動きません。

つまずきやすいのは、NPC定義にVerseの`npc_behavior`を指定していない場合です。出てきたNPCのagentから`GetComponent[persona_component]`が取れず、エラーも出ないので、ただ無反応に見えます。Persona Modifierだけでは足りません。

また、話せるのは、プレイヤーとNPCのagentが同じvoice_channelにいて、`SetConversationTarget`された状態だけです。どれか1つでも忘れると、エラーも出ないまま無言になります。性格・声・割り込み規則の最初の値は、Persona Modifierで決められます。1つのNPC定義を使い回して、台座（NPCを出す場所に置くentity）ごとに変えるなら、開始時にVerseで入れてあげます。

ボイスチャットが必要で、返答は英語のみです。LLMのセッション（会話の記憶）はラウンドごとに消えます。

言語モデルは、v44.00でConversationsのデフォルトが`gemma-4-26b-npc-v1`になりました。Gemini 3.1 Flash-Liteは2027-02-28に提供が終わると告知されています。モデルを指定する設定の島は、それまでにデフォルトモデルへ移してください。

## 組み立て方

### 1. NPCを出し、personaを「読む」

```verse
# 振る舞い側の大まかな形（FindPedestal / ApplyProfile は台座 component 側の自作の関数）
persona_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if (NpcEntity := GetEntity[], NpcAgent := GetAgent[], Persona := NpcEntity.GetComponent[persona_component], Simulation := NpcEntity.GetSimulationEntity[]):
            MaybePedestal := FindPedestal(Simulation, NpcAgent)      # Owns[NpcAgent] の台座を待つ
            if (Pedestal := MaybePedestal?):
                ApplyProfile(Pedestal.Entity, Persona)              # 台座の性格・声・割り込みを入れる
                # 3 のチャンネル作成 → Pedestal.NotifyNpcReady → loop { 近づいた人を監視 }。defer で片付け
```

NPCは`npc_spawner_device.SpawnAt(位置)`で出します。スポナーは自動で出さない設定にします（ゲーム開始時に有効オフ、有効化でスポーンオフ、タイマーオフ、上限1）。

スポナーは`@editable`のデバイス参照ではなく、Verseタグで探してください。`@editable`だと、MCPから設定できない・保存されないことがあります。`FindCreativeObjectsWithTag`で探して`npc_spawner_device[]`にキャストし、半径内の最寄りを選びます（[NPCスポナーとNPCの制御](NpcSpawnerDevices.md)の6）。

personaの取得と会話をつなぐ処理は、NPCの振る舞い（`npc_behavior`）側でやります。公式サンプルの形で、`OnBegin`の中で`GetEntity[].GetComponent[persona_component]`を読めば確実に取れます。台座のcomponentから`NpcAgent.GetComponent[persona_component]`で外から読むと、タイミングと振る舞いの有無で失敗しやすいです。

役割は、次のように分けます。

| 担当 | やること |
|---|---|
| 台座component | `Spawner` / `TalkRadius`などの設定、ラウンド開始の`SpawnAt`、出したagentを覚える、派生がoverrideするフック（準備完了・近づいた・離れた） |
| 振る舞い | personaの取得、性格・声・割り込みの`ApplyTo`、agent_group / voice_channelの作成と`AddChatChannel`、TalkRadiusの監視、フック呼び出し、消えるときの片付け（`defer`） |

振る舞いが自分を出した台座を見つけるときは、`GetEntity[].GetSimulationEntity[].FindDescendantComponents(台座の型)`を使います。台座が覚えたagentと`GetAgent[]`が一致するものを探します（`Owns[agent]`）。`SpawnAt`が戻る前に`OnBegin`が始まることがあるので、0.1秒間隔で少し待ってあげましょう。

NPCを出すのは、ラウンド開始（`fort_round_manager.SubscribeRoundStarted`）のときです。前のラウンドのNPCが`GetFortCharacter[].IsActive[]`なら出し直しません。ラウンド終了（`SubscribeRoundEnded`）で、チャンネルと会話相手を片付けます。

### 2. 設定は派生componentの付け替えで選ぶ

| 設定 | 入れ方 |
|---|---|
| 性格 | `Persona.SetPersonality[TextMessage(文字列)]`。`<decides>`なので失敗したらPrint。文字列は`@editable` |
| 声 | `Persona.SetVoice[voice_model]`（`<decides>`）。`moxie_voice{}` / `elmira_voice{}` / `orin_voice{}` / `halley_voice{}` / `terns_voice{}`など、digestの`voice_model`派生を渡す |
| 割り込み | 表の下で説明します |

割り込み規則は`set Persona.PromptInterruptionRule = persona_interruption_rule.IgnoreUntilFinished | InterruptOnPromptStart | InterruptOnResponseStart`のように、3つから1つを入れます。

声や規則をenumの`@editable`で選ぶなら、`case`で値ごとに`voice_model`の派生へ対応させる処理が要ります。ここではその対応表を書かずに済むように、抽象`voice_profile_component` / `interrupt_profile_component`の派生を、台座entityに1つ付けて選びます。

NPCと台座は別のentityなので、`GetComponent`で台座側を読んで、`ApplyTo(Persona)`でpersonaに入れてあげます。

### 3. 会話チャンネルの作り方

```verse
# 台座 component のメソッドの抜粋（Group / Channel / Persona / NpcAgent / NearbyPlayers / SaySubscription は台座 component の var のフィールド。値が入る前の扱いは省略）
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /UnrealEngine.com/Conversations }

npc_member_info := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

# NPC の準備ができたとき（1 回）
Setup(NewNpc:agent, NewPersona:persona_component):void =
    set NpcAgent = NewNpc
    set Persona = NewPersona
    set Group = agent_group(npc_member_info){}
    set Channel = voice_channel(npc_member_info){Name := TextMessage("NPC"), Group := Group}
    NpcJoined := Group.AddMember(NpcAgent, npc_member_info{})      # NPC もメンバーにする
    if (Simulation := Entity.GetSimulationEntity[]):
        Added := Simulation.AddChatChannel(Channel)                # シミュレーションに登録
    set SaySubscription = option{Persona.CommitSayEvent.Subscribe(OnSaid)}

# プレイヤーが近づいたとき
OnPlayerNear(Player:player):void =
    Joined := Group.AddMember(Player, npc_member_info{})
    Player.SetConversationTarget(Persona, Channel)

# 離れたとき
OnPlayerAway(Player:player):void =
    Player.ClearConversationTarget()
    Left := Group.RemoveMember(Player)

# ラウンド終了・OnEndSimulation
Release():void =
    for (Player : NearbyPlayers):
        OnPlayerAway(Player)
    LeftNpc := Group.RemoveMember(NpcAgent)
    if (Simulation := Entity.GetSimulationEntity[]):
        Removed := Simulation.RemoveChatChannel(Channel)
    if (Say := SaySubscription?):
        Say.Cancel()
    set SaySubscription = false
```

公式ドキュメントの手順です。チャンネルを作ってシミュレーションに登録し、近づいた人を会話相手にする形です。`agent_group`には、プレイヤーだけでなくNPCのagentも入れてください。NPCを入れ忘れると会話相手にできません。`AddChatChannel`も忘れないようにします。

離れた人は、`ClearConversationTarget`と`RemoveMember`で外します。ラウンドをまたぐ前に、片付けておきましょう。

近づいた・離れたを知らせるイベントはありません。NPCの`GetFortCharacter[].GetTransform().Translation`と各プレイヤーの距離を0.25秒ごとに比べて、`[player]logic`で変化だけ拾います。台座に[02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)の共有detectorを置いて、`PlayerEnteredEvent` / `PlayerExitedEvent`を使っても大丈夫です。

NPCの発話は`CommitSayEvent:listenable(tuple(?agent, message))`、誰が話しかけたかは`StartHearEvent:listenable(agent)`で分かります。`CommitSayEvent`の文は、`Print`に渡すとログでは`[Redacted]`と番号になります。中身を読みたいときは、HUDメッセージに出してください。

質問を受けず、話すだけのNPCなら、`SetConversationTarget`せずに`Persona.PromptToTalk[TextMessage(指示), Channel]`を呼びます。personaがチャンネルにいないか、割り込み規則で止められていると失敗します（`<decides>`）。

次は、話すだけのNPCの例です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/AgentGroup }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Chat }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

npc_line_member := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

NpcChannelName<localizes>:message = "NPC"

GreetInstruction<localizes>:message = "短くあいさつしてください"

# 話すだけの NPC: チャンネルを作り、指示して 1 回しゃべらせる
npc_greeting_component<public> := class<final_super>(component):
    Group:agent_group(npc_line_member) = agent_group(npc_line_member){}

    var MaybeChannel:?voice_channel(npc_line_member) = false
    var MaybeNpc:?agent = false

    # NPC の振る舞い側が、agent と persona を取れたら呼ぶ
    Greet(NpcAgent:agent, Persona:persona_component):void =
        # 出し直した NPC で呼ばれても、前のチャンネルを残さない
        Release()
        Channel := voice_channel(npc_line_member){Name := NpcChannelName, Group := Group}
        # NPC もメンバーに入れる
        Group.AddMember(NpcAgent, npc_line_member{})
        set MaybeNpc = option{NpcAgent}
        if (Simulation := Entity.GetSimulationEntity[]):
            Simulation.AddChatChannel(Channel)
        set MaybeChannel = option{Channel}
        # 割り込み規則で止められると失敗する
        if (Persona.PromptToTalk[GreetInstruction, Channel]):
            Print("[npc_greeting] 話し始めた")
        else:
            Print("[npc_greeting] 話せなかった")

    OnEndSimulation<override>():void =
        Release()
        (super:)OnEndSimulation()

    Release():void =
        if (NpcAgent := MaybeNpc?):
            Group.RemoveMember(NpcAgent)
        set MaybeNpc = false
        if:
            Channel := MaybeChannel?
            Simulation := Entity.GetSimulationEntity[]
        then:
            Simulation.RemoveChatChannel(Channel)
        set MaybeChannel = false
```

話すだけのNPCなら、この長さで1つのcomponentになります。チャンネルを登録して`PromptToTalk`を呼び、`OnEndSimulation`でチャンネルとメンバーを外します。`Greet`は振る舞い側から呼んでください。

### 4. 発話をゲームプレイに繋ぐ（RegisterAction）

```verse
# Persona は取得済みの persona_component、OnFollow は自作のハンドラ
order := struct:
    Accepted:logic = true          # 中身は使わない。「選ばれた」ことが大事

Session := Persona.GetAISession()
Binding := prompt_binding_definition{Name := TextMessage("follow"), Description := TextMessage("「ついてきて」と頼まれたときに使う")}
Subscription := Session.RegisterAction(Binding, false, order, OnFollow)   # cancelable。OnEndSimulation で Cancel
```

AIが発話からactionを選ぶと、そのコールバックが呼ばれます。「ついてきて」の場合は、`StartHearEvent`で覚えた話者を相手にしてあげます。

移動は、全NPC共通の`npc_actions_component.NavigateTo(MakeNavigationTarget(Agent), ?ReachRadius := 250.0)` / `StopNavigation()`を使います。ジャンプやエモートの`guard_actions_component.Jump()` / `PlayRandomEmote()`はGuardタイプ専用で、Customタイプでは動きません。

移動ループは`race { StopSignal.Await() / loop { NavigateTo … } }`にします。「止まって」と言われたら、`StopSignal.Signal()` → `StopNavigation()`と呼びます。

### 5. 文字で答えをもらう（Promptに型を渡す）

```verse
# Persona は取得済みの persona_component、Question は質問の文字列
EmptyText<localizes>:message = ""
answer := struct:
    Answer:message = EmptyText     # string は不可

Result := Persona.GetAISession().Prompt(TextMessage(Question), answer)
if (Reply := Result.GetSuccess[]):
    Print(Reply.Answer)
else if (Error := Result.GetError[]):
    Print("AI が答えられなかった")
```

`ai_session.Prompt`に渡す応答のstructに入れられるのは、数値・`message`・`logic`・enum・`agent`と、それらのstruct / 配列だけです。`string`は使えないので、`message`にしましょう。`RegisterAction`の出力の型も同じです。

注意したいのは、それ以外の型を渡しても型チェックは通ることです。呼んだ時点で回復できない実行時エラー（`ErrRuntime_Internal … Structured data request failed - Disallowed type`）になります。v43.12で`Prompt`に`string`、`RegisterAction`に普通のclassを渡したときは、セッションのVerseがすべて止まりました。止まる範囲はエラーによって違います（[並行処理の規則](../01_VerseLanguage/ConcurrencyRules.md)の10）。

`Prompt`はsuspendsです。ハンドラから`spawn`して、処理中フラグと`defer`で二重に尋ねないようにします。

### 6. 制限の一覧

| 項目 | 内容 |
|---|---|
| 公開 | できる（v41.30から）。ブランドの島では使えない |
| 音声 | ボイスチャットが必要。返答は英語のみ |
| 記憶 | LLMセッションはラウンドごとに消える |
| personaの数 | キャラクター定義1つに1persona。Verseで追加はできない |
| 設定 | 性格・声・割り込みの最初の値はPersona Modifierで決める。プレイ中に変えるならVerse |

### 7. モデル・音声・保護者設定・通報

公式ドキュメントでは、応答の文章は、Epicがホストする`gemma-4-26b-npc-v1`（GoogleのGemma 4 26B A4BをNPC会話向けにしたもの）が作ります。それをEleven v4 Turboが音声にします。公式ページでは、2027-03-01以降、会話を使うすべての島がこのモデルになると告知されています。

モデルには、Fortniteの開発者ルールに沿うための安全対策の仕組みとフィルターが付いています。応答は英語のみです。

プレイヤーがAI機能と話すには、保護者設定でAI機能（音声・文字）の許可が必要です。許可は、メインメニューの保護者設定か、子のEpicアカウント設定から行います。Cabined Accountの子は、先に保護者がアカウント設定を終える必要があります。許可の無いプレイヤーは話せない前提で、島の導線を作りましょう。

AIキャラクターの発言は、サイドバー → Report → Submit a Report → Conversational AIから通報できます。

音声は言語モデルへ安全に送られて、応答に使われます。Epicはプレイヤーの音声を保存せず、書き起こしも通報されない限り保存や学習に使いません。通報されたときだけ、やり取りのテキストログが安全対策の改善のためにEpicへ渡ります。

## 関連
- [NPCスポナーとNPCの制御](NpcSpawnerDevices.md)
- [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [UEFNバージョン更新時のAPI移行](ApiVersionMigration.md)
