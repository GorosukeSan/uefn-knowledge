# AI の NPC と会話（Conversations / persona_component）

> 要約: AIのNPCを置いたのに話しかけても無反応、エラーも出ない。そんなときのために、会話できるNPCをVerseから組む手順と落とし穴をまとめます。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機で確かめた項目と digest・公式ドキュメントの項目が混ざる。節ごとの内訳は「確認したこと」）

## はじめに

`/UnrealEngine.com/Conversations`の`persona_component`を使うと、NPCがプレイヤーとボイスで会話したり、指示で動いたり、文字で答えたりできます。ただし実験的機能（警告2304）なので、公開する島では使えません。

personaは、`AddComponent`で付けるものではありません。Custom型のNPC Character DefinitionにPersona Modifierを付けると、自動で付きます（1定義に1persona）。NPCでない普通のentityに置く構成はサポート外で、動きません。

つまずきやすいのは、NPC定義にVerseの`npc_behavior`を指定していない場合です。出てきたNPCのagentから`GetComponent[persona_component]`が取れず、失敗もせず無反応に見えます。Persona Modifierだけでは足りません。

また、話せるのは、プレイヤーとNPCのagentが同じvoice_channelにいて、`SetConversationTarget`された状態だけです。どれか1つでも忘れると、無言のまま失敗もしません。性格・声・割り込み規則はエディターから触れないので、開始時にVerseで入れてあげます。

ボイスチャットが必要で、返答は英語のみです。プロジェクト設定で、Scene Graphの実験的機能とLLM会話を有効にします。LLMのセッション（会話の記憶）はラウンドごとに消えます。

言語モデルは、v44.00でConversationsの既定が`gemma-4-26b-npc-v1`になりました。Gemini 3.1 Flash-Liteは2027-02-28に提供が終わると告知されています。モデルを指定する設定の島は、それまでに既定モデルへ移してください。どこでモデルを選ぶか、返答の質がどう違うかは、まだ確認していません。

## 組み立て方

### 1. NPCを出し、personaを「読む」

```verse
# 断片: 振る舞い側の骨格（FindPedestal / ApplyProfile は台座 component 側の自作の関数）
persona_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if (NpcEntity := GetEntity[], NpcAgent := GetAgent[], Persona := NpcEntity.GetComponent[persona_component], Simulation := NpcEntity.GetSimulationEntity[]):
            MaybePedestal := FindPedestal(Simulation, NpcAgent)      # Owns[NpcAgent] の台座を待つ
            if (Pedestal := MaybePedestal?):
                ApplyProfile(Pedestal.Entity, Persona)              # 台座の性格・声・割り込みを入れる
                # 3 のチャンネル作成 → Pedestal.NotifyNpcReady → loop { 近づいた人を監視 }。defer で片付け
```

NPCは`npc_spawner_device.SpawnAt(位置)`で出します。スポナーは自動で出さない設定にします（ゲーム開始時に有効オフ、有効化でスポーンオフ、タイマーオフ、上限1）。

スポナーは`@editable`のデバイス参照ではなく、Verseタグで探してください。`@editable`だと、MCPから設定できない・保存されない事例があります。`FindCreativeObjectsWithTag`で探して`npc_spawner_device[]`にキャストし、半径内の最寄りを選びます（[NpcSpawnerDevices](NpcSpawnerDevices.md)の6）。

personaの取得と会話の配線は、NPCの振る舞い（`npc_behavior`）側でやります。公式サンプルの形で、`OnBegin`の中で`GetEntity[].GetComponent[persona_component]`を読めば確実に取れます。台座のcomponentから`NpcAgent.GetComponent[persona_component]`で外から読むと、タイミングと振る舞いの有無で失敗しやすいです。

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
| 割り込み | 下の行で設定 |

割り込み規則は`set Persona.PromptInterruptionRule = persona_interruption_rule.IgnoreUntilFinished | InterruptOnPromptStart | InterruptOnResponseStart`のように、3つから1つを入れます。

どの声か、どの規則かは、enumや文字列の`@editable`にはしません。digestの`voice_model`派生に直接対応しないためです。抽象`voice_profile_component` / `interrupt_profile_component`の派生を、台座entityに1つ付けて選びます。

NPCと台座は別のentityなので、`GetComponent`で台座側を読んで、`ApplyTo(Persona)`でpersonaに入れてあげます。

### 3. 会話チャンネルの作り方（公式ドキュメントの手順）

```verse
# 断片: 台座 component のメソッドの抜粋（Entity / Group / Channel / Persona / NpcAgent / NearbyPlayers / SaySubscription は台座 component のフィールド）
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /UnrealEngine.com/Conversations }

npc_member_info := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

# NPC の準備ができたとき（1 回）
Setup(NpcAgent:agent, Persona:persona_component):void =
    Group := agent_group(npc_member_info){}
    Channel := voice_channel(npc_member_info){Name := TextMessage("NPC"), Group := Group}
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
```

チャンネルを作ってシミュレーションに登録し、近づいた人を会話相手にする形です。`agent_group`には、プレイヤーだけでなくNPCのagentも入れてください。NPCを入れ忘れると会話相手にできません。`AddChatChannel`も忘れないようにします。

離れた人は、`ClearConversationTarget`と`RemoveMember`で外します。ラウンドをまたぐ前に、片付けておきましょう。

近づいた・離れたを知らせるイベントはありません。NPCの`GetFortCharacter[].GetTransform().Translation`と各プレイヤーの距離を0.25秒ごとに比べて、`[player]logic`で変化だけ拾います。台座に[02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)の共有detectorを置いて、`PlayerEnteredEvent` / `PlayerExitedEvent`を使っても大丈夫です。

NPCの発話は`CommitSayEvent:listenable(tuple(?agent, message))`、誰が話しかけたかは`StartHearEvent:listenable(agent)`で分かります。

質問を受けず、話すだけのNPCなら、`SetConversationTarget`せずに`Persona.PromptToTalk[TextMessage(指示), Channel]`を呼びます。personaがチャンネルにいないか、割り込み規則で止められていると失敗します（`<decides>`）。

次の例も実験的機能を使います。セッションでは動かせますが、入れたままだと島を公開できません（警告2304）。試作用のプロジェクトで使ってください。コードは型チェックまでで、実際に話すかは確かめていません。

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
# 断片: Persona は取得済みの persona_component、OnFollow は自作のハンドラ
order := struct:
    Accepted:logic = true          # 中身は使わない。「選ばれた」ことが大事

Session := Persona.GetAISession()
Binding := prompt_binding_definition{Name := TextMessage("follow"), Description := TextMessage("「ついてきて」と頼まれたときに使う")}
Subscription := Session.RegisterAction(Binding, false, order, OnFollow)   # cancelable。OnEndSimulation で Cancel
```

AIが発話からactionを選ぶと、そのコールバックが呼ばれます。「ついてきて」の場合は、`StartHearEvent`で覚えた話者を相手にしてあげます。

移動は、全NPC共通の`npc_actions_component.NavigateTo(MakeNavigationTarget(Agent), ?ReachRadius := 250.0)` / `StopNavigation()`を使います。ジャンプやエモートの`guard_actions_component.Jump()` / `PlayRandomEmote()`はガード種専用で、Custom型では動きません。

移動ループは`race { StopSignal.Await() / loop { NavigateTo … } }`にします。「止まって」と言われたら、`StopSignal.Signal()` → `StopNavigation()`と呼びます。

### 5. 文字で答えをもらう（Promptに型を渡す）

```verse
# 断片: Persona は取得済みの persona_component、Question は質問の文字列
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

注意したいのは、それ以外の型を渡しても型チェックは通ることです。呼んだ時点で回復できない実行時エラー（`ErrRuntime_Internal … Structured data request failed - Disallowed type`）になり、セッションのVerseがすべて止まります。`Prompt`に`string`、`RegisterAction`に普通のclassを渡して起きました（各1回。許される型で通ることはまだ確かめていない）。

`Prompt`はsuspendsです。ハンドラから`spawn`して、処理中フラグと`defer`で二重に尋ねないようにします。

### 6. 制限の一覧（v43.00）

| 項目 | 内容 |
|---|---|
| 公開 | `@experimental`。使うと島を公開できない（警告2304）。セッション・編集中は動く |
| 前提設定 | Scene Graphの実験的機能、LLM会話（Conversations）を有効化 |
| 音声 | ボイスチャットが必要。返答は英語のみ |
| 記憶 | LLMセッションはラウンドごとに消える |
| personaの数 | キャラクター定義1つに1persona。Verseで追加はできない |
| 設定 | 性格・声・割り込みはエディターから触れない。Verseで入れる |

### 7. モデル・音声・保護者設定・通報

公式ドキュメントの内容で、実機では見ていません。応答の文章は、Epicがホストする`gemma-4-26b-npc-v1`（GoogleのGemma 4 26B A4BをNPC会話向けにしたもの）が作ります。それをEleven v4 Turboが音声にします。公式ページでは、2027-03-01以降、会話を使うすべての島がこのモデルになると告知されています。

モデルの上には、Fortniteの開発者ルールに沿うための安全層とフィルターがあります。応答は英語のみです。

プレイヤーがAI機能と話すには、保護者設定でAI機能（音声・文字）の許可が必要です。許可は、メインメニューの保護者設定か、子のEpicアカウント設定から行います。Cabined Accountの子は、先に保護者がアカウント設定を終える必要があります。許可の無いプレイヤーは話せない前提で、島の導線を作りましょう。

AIキャラクターの発言は、サイドバー → Report → Submit a Report → Conversational AIから通報できます。

音声は言語モデルへ安全に送られて、応答に使われます。Epicはプレイヤーの音声を保存せず、書き起こしも通報されない限り保存や学習に使いません。通報されたときだけ、やり取りのテキストログが安全対策の改善のためにEpicへ渡ります。

## 確認したこと
- 片側だけ確認（v43.00）: 振る舞いが無いNPCはcomponentを外から読めないこと、1の外から読む形の失敗しやすさ。
- 公式ドキュメント: 制約、3の会話チャンネルの手順、7の内容。モデルの告知はv44.00のリリースノートと公式ページです。
- 片側だけ確認（v43.12）: 許されない型を渡すと実行時エラーになること。
- 未検証: モデルを選ぶ場所と返答の質の違い。許される型で通ること。

## 関連
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
- [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [ApiVersionMigration](ApiVersionMigration.md)
