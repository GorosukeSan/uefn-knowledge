# AI の NPC と会話（Conversations / persona_component）

> 要約: `/UnrealEngine.com/Conversations` の `persona_component` を使って、NPC がプレイヤーとボイスで会話する・指示で動く・文字で答える仕組みを Verse から組むとき。persona はキャラクター定義側で付き、Verse は読んで設定・接続するだけ。実験的機能（警告 2304）なので公開する島では使えない。`Prompt` に許可されない型を渡すと実行時エラーになる。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機で確かめた項目と digest・公式ドキュメントの項目が混ざる。節ごとに印を付けた）

## 問題 / 背景
- `persona_component` は Verse の `AddComponent` で付けるものではない。**Custom 型の NPC Character Definition に Persona Modifier を付けると自動で付く**（1 定義に 1 persona）。普通の entity（NPC でない）に置く構成はサポート外で動かない。
- **NPC 定義に Verse の `npc_behavior` が指定されていないと、出てきた NPC の agent から `GetComponent[persona_component]` が取れない**（失敗もせず無反応に見える）。Persona Modifier だけでは足りない（片側だけ確認（v43.00））。
- persona の設定（性格・声・割り込み規則）はエディターから触れない。開始時に Verse で入れる。
- プレイヤーが persona と話せるのは、**プレイヤーと NPC の agent が同じ voice_channel にいて**、`SetConversationTarget` された状態だけ。どれかを忘れると無言のまま失敗もしない。
- `ai_session.Prompt` の応答 struct に `string` フィールドを置くと使えない。
- 制約（公式ドキュメント）: ボイスチャットが必要、返答は英語のみ、`@experimental`（警告 2304、島は公開できない）、プロジェクト設定で Scene Graph の実験的機能と LLM 会話を有効にする、LLM のセッション（会話の記憶）はラウンドごとに消える。
- 使われる言語モデル: v44.00 のリリースノートで、Conversations の既定モデルが `gemma-4-26b-npc-v1` になったと告知されている。同じリリースノートで Gemini 3.1 Flash-Lite は 2027-02-28 に提供を終了すると告知されている。モデルを指定する設定を使っている島は、それまでに既定モデルへ移す。どこでモデルを選ぶか・返答の質の違いは未検証。

## 解決策

### 1. NPC を出し、persona を「読む」
- NPC は `npc_spawner_device.SpawnAt(位置)` で出す（スポナーは自動で出さない設定: ゲーム開始時に有効オフ、有効化でスポーンオフ、タイマーオフ、上限 1）。スポナーは `@editable` のデバイス参照ではなく **Verse タグで探す**（`FindCreativeObjectsWithTag` → `npc_spawner_device[]` キャスト → 半径内の最寄り。[NpcSpawnerDevices](NpcSpawnerDevices.md) の 6）。
- **persona の取得と会話の配線は NPC の振る舞い（`npc_behavior`）側で行う**（公式サンプルの形）。`OnBegin` の中で `GetEntity[].GetComponent[persona_component]` を読めば確実に取れる。台座の component から `NpcAgent.GetComponent[persona_component]` で外から読む形は、タイミングと振る舞いの有無で失敗しやすい（片側だけ確認（v43.00）: 振る舞いが無い NPC は外から component を一切読めない）。
- 役割分担: 台座 component = `Spawner` / `TalkRadius` などの設定、ラウンド開始の `SpawnAt`、出した agent を覚える、派生が override するフック（準備完了・近づいた・離れた）。振る舞い = persona の取得、台座 entity の性格・声・割り込み component を `ApplyTo`、agent_group / voice_channel の作成と `AddChatChannel`、TalkRadius の監視、フック呼び出し、消えるときの片付け（`defer`）。
- 振る舞いが自分を出した台座を見つける: `GetEntity[].GetSimulationEntity[].FindDescendantComponents(台座の型)` から、台座が覚えた agent と `GetAgent[]` が一致するもの（`Owns[agent]`）。`SpawnAt` が戻る前に `OnBegin` が始まることがあるので、見つかるまで 0.1 秒間隔で短く待つ。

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
- ラウンド開始（`fort_round_manager.SubscribeRoundStarted`）で出し、前ラウンドの NPC が `GetFortCharacter[].IsActive[]` なら出し直さない。ラウンド終了（`SubscribeRoundEnded`）でチャンネルと会話相手を片付ける（LLM セッションもラウンドで消える）。

### 2. 設定は派生 component の付け替えで選ぶ
- 性格: `Persona.SetPersonality[TextMessage(文字列)]`（`<decides>`。失敗したら Print）。文字列は `@editable`。
- 声: `Persona.SetVoice[voice_model]`（`<decides>`）。`moxie_voice{}` / `elmira_voice{}` / `orin_voice{}` / `halley_voice{}` / `terns_voice{}` など digest の `voice_model` 派生。
- 割り込み: `set Persona.PromptInterruptionRule = persona_interruption_rule.IgnoreUntilFinished | InterruptOnPromptStart | InterruptOnResponseStart`。
- 「どの声か」「どの規則か」は enum の `@editable` ではなく、抽象 `voice_profile_component` / `interrupt_profile_component` の派生を台座 entity に 1 つ付けて選ぶ。NPC 側の persona には台座の component から `ApplyTo(Persona)` で入れる（NPC と台座は別 entity なので、`GetComponent` で台座側を読んで渡す）。

### 3. 会話チャンネルの作り方（公式ドキュメントの手順）
```verse
# 断片: 台座 component のメソッドの抜粋（Entity / Group / Channel / Persona / NearbyPlayers / SaySubscription は台座 component のフィールド）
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
- 近づいた・離れたは、NPC の `GetFortCharacter[].GetTransform().Translation` と各プレイヤーの距離を 0.25 秒ごとに比べ、`[player]logic` で変化だけ拾う（近さを知らせるイベントは無い）。台座に [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md) の共有 detector を置いて `PlayerEnteredEvent` / `PlayerExitedEvent` を使ってもよい。
- NPC の発話は `CommitSayEvent:listenable(tuple(?agent, message))`、誰が話しかけたかは `StartHearEvent:listenable(agent)`。
- 話すだけの NPC（質問は受けない）は `SetConversationTarget` せず `Persona.PromptToTalk[TextMessage(指示), Channel]`。persona がチャンネルにいない、または割り込み規則で止められていると失敗する（`<decides>`）。

### 4. 発話をゲームプレイに繋ぐ（RegisterAction）
```verse
# 断片: Persona は取得済みの persona_component、OnFollow は自作のハンドラ
order := struct:
    Accepted:logic = true          # 中身は使わない。「選ばれた」ことが大事

Session := Persona.GetAISession()
Binding := prompt_binding_definition{Name := TextMessage("follow"), Description := TextMessage("「ついてきて」と頼まれたときに使う")}
Subscription := Session.RegisterAction(Binding, false, order, OnFollow)   # cancelable。OnEndSimulation で Cancel
```
- AI が発話から選んだ action のコールバックが呼ばれる。`StartHearEvent` で覚えた話者を「ついてきて」の相手にする。
- 移動は全 NPC 共通の `npc_actions_component.NavigateTo(MakeNavigationTarget(Agent), ?ReachRadius := 250.0)` / `StopNavigation()`。ジャンプ・エモートは `guard_actions_component.Jump()` / `PlayRandomEmote()`（ガード種専用。Custom 型では動かない）。
- 移動ループは `race { StopSignal.Await() / loop { NavigateTo … } }` にして、「止まって」で `StopSignal.Signal()` → `StopNavigation()`。

### 5. 文字で答えをもらう（Prompt に型を渡す）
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
- 応答 struct に入れられる型は **数値・`message`・`logic`・enum・`agent` と、それらの struct / 配列だけ**（`string` は不可）。`RegisterAction` の出力の型も同じ。
- **それ以外の型を渡しても型チェックは通る**。呼んだ時点で回復できない実行時エラー（`ErrRuntime_Internal … Structured data request failed - Disallowed type`）になり、セッションの Verse がすべて止まる。`Prompt` に `string`、`RegisterAction` に普通の class を渡して起きた（片側だけ確認（v43.12）: 各 1 回。許される型で通ることはまだ確かめていない）。
- `Prompt` は suspends。ハンドラから `spawn` し、処理中フラグ＋`defer` で二重に尋ねない。

### 6. 制限の一覧（v43.00）
| 項目 | 内容 |
|---|---|
| 公開 | `@experimental` → 使うと島を公開できない（警告 2304）。セッション・編集中は動く |
| 前提設定 | Scene Graph の実験的機能、LLM 会話（Conversations）を有効化 |
| 音声 | ボイスチャットが必要。返答は英語のみ |
| 記憶 | LLM セッションはラウンドごとに消える |
| persona の数 | キャラクター定義 1 つに 1 persona。Verse で追加はできない |
| 設定 | 性格・声・割り込みはエディターから触れない。Verse で入れる |

## アンチパターン
- NPC でない entity に `persona_component` を付ける（サポート外。動かない）。
- NPC 定義に振る舞い（`npc_behavior`）を指定しない（Verse から NPC の component が一切読めず、persona が「無い」と判定される）。
- `Prompt` の応答 struct に `string` フィールドを置く（`message` にする）。
- NPC の agent を `agent_group` に入れ忘れる（プレイヤーだけ入れても会話相手にできない）。`AddChatChannel` も忘れない。
- NPC スポナーを `@editable` のデバイス参照で持つ（MCP から設定できない・保存されない事例あり。タグで探す）。
- 近づいたプレイヤーを `ClearConversationTarget` / `RemoveMember` せずにラウンドをまたぐ。
- 「どの声か」を enum や文字列の `@editable` にする（digest の `voice_model` 派生に直接対応しない。派生 component で選ぶ）。

## 関連
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
- [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [ApiVersionMigration](ApiVersionMigration.md)
