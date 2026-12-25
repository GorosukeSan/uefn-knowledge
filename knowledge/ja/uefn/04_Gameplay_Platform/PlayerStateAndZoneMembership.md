# プレイヤーの状態タグとエリア所属の管理

> 要約: エリアから出ていないのに状態が外れる、隠したHUDが勝手に戻る。そんなときの、状態ID・Volume・HUDの組み合わせ方をまとめました。
> 対象: UEFN v44.10

## こんなところでつまずきます

「区画Aにいる」「機能Bの最中」「入力禁止」のような状態は、エリアごとに挙動を変える島でよく使います。Verseのtagは`Player.AddTag(...)`でplayerのentityにも付き、リスポーンしても残ります。ただ、シミュレーションentityからの`FindDescendantEntitiesWithTag`では見つからないので、状態の一覧は自分で持ちます。

困りやすいのはVolumeまわりです。同じ状態を付けるVolumeが重なっていると、片方を出ただけで状態が外れます。最初から中にいた人にはEnterイベントが来ず、退出、撃破、リスポーン、テレポートではExitが来ないこともあります。全体リセット系の処理が、関係ないエリアの人のHUD非表示まで戻してしまうこともあります。

### 1. 状態は「プレイヤーごとの文字列IDの一覧」で持ち、変わった分をイベントで知らせる

プレイヤーを管理する側に`[player][]string`（状態IDの一覧）を持ち、付け外しのたびに更新イベントを出します。分析やUIの受け側は、前回の一覧との差分から「入った」「出た」を作ります。こうすると、通知を取りこぼしても次の通知でつじつまが合います。

入力キーやUIの条件は、「必須ID一覧（全部必要）」と「禁止ID一覧（1つでもあれば不可）」の2つの`@editable`にします。キーごとにVerseの分岐を書かなくて済みます。開いているUIに禁止IDが付いたら、更新イベントを待って閉じます。

区画の所属も「区画IDを状態として付ける」形にすると、リスポーン時にそのIDを持つ区画だけが反応できます。

### 2. 重なるVolumeは「入っている数」を数え、0と1の間で変わったときだけ付け外しする

エリアの親componentがプレイヤーごとのInsideCountを持ちます。0から1で状態を付け、1から0で外してあげます。子Volumeは有効・無効を切り替えられるようにして（enableable）、無効の間も出入りは記録し、有効にしたときに中の人へ反映します。

出入りのイベントが来ないケースがあるので、退出、最終撃破、リスポーン、強制テレポート、ラウンド終了でもLeave扱いにします。

### 3. 「いま中にいる人」は、トリガーが起動した時点で調べる

一斉移動などは、トリガーが起動した瞬間の`volume_device.GetAgentsInVolume()`で対象を決めます。Enterイベントを数えた結果には頼らないでください。入口のVolumeではexitedをサブスクライブしません。開始時のテレポート直後に必ず来てしまうからです。

### 4. 重なったentityからプレイヤーを取り出す共通関数を1つ持つ

```verse
# 拡張メソッドの例。重なった entity からプレイヤーを取り出す
(Other:entity).GetPlayerAgent()<decides><transacts>:player =
    Character := first:
        Component : Other.GetComponents()
        fort_character[Component]
    player[Character.GetAgent[]]
```

重なったentityの中からfort_characterを探して、そのプレイヤーを取り出す拡張メソッドです。似た関数はシステムごとに重複して作られがちなので、共通ユーティリティに1つ置いておきます。

NPCもagentなので、プレイヤーに限る場合は`player[]`のキャストで除きます。キャラクターentityが誰かのキャラかを調べるときは、`Playspace.GetParticipants()`の`GetFortCharacter[].GetEntity[]`と比べます。アイテムの持ち主を探す関数では、キャラ本体を相手として見分けられないためです。

出入りの検知は、`OnPlayerEntered/Exited(Player, Character)`をoverrideするだけの抽象クラスにします。パッド、報酬の付与、会話ゾーンなどで継承して使い回せます。

### 5. HUDの付け外しは「自分が隠したプレイヤーだけ」戻す

`hud_controller_device`を包むような、HUDを隠す自作componentには、「自分が隠したプレイヤーだけ戻す」フラグを持たせて有効にします。全体通知（リスポーン・強制移動・ラウンド終了）で全員のHUDを戻すと、別のエリアの非表示まで解除され、順番次第で打ち消し合います。

エリアを移るときは、「前の場所を出る（戻す）」の後に「新しい場所で隠す」の順にします。逆にすると、隠した直後に戻されます。デバイスを適用するとHUDが戻ることがあるので、移動と固定が終わるまで隠し直してください（1フレーム見えるのは許容します）。

もう1つ、参加やリスポーンの直後に標準HUDを隠すと、隠したはずのミニマップが出ることがありました。

出現が落ち着いた0.5秒後に、HUDの分だけ再適用します。Audio Mixerの掛け直しは、同じミックスを聞いている他の人にもフェードがかかるので、分けて扱います。

### 6. テストプレイヤー（Test Player）はplayerではない

テストプレイヤーは`player`にキャストできず、`GetPlayers()`やPlayerAddedEventには入りません。`GetParticipants()`と`ParticipantAddedEvent()`、`ParticipantRemovedEvent()`には入ります。公式ドキュメントも、テストプレイヤーで試すなら`GetParticipants()`などを使うよう勧めています。player前提の機能は、エラーも出さずにテストプレイヤーを無視します。

区画への入場、名簿、移動のようにテストプレイヤーで確かめたい処理は、`agent`で受けます。`player`に残すのは、UI、報酬、セーブだけです。HUDの仲間欄には「Unnamed Pawn」と出ます。

本物のプレイヤーとは、次の点も違います（v43.00〜v43.10の時点）。

- VerseからもNPCからもダメージを受けない（無敵設定ではありません）
- キー入力を持たない
- ナビメッシュの無い場所では、1.5m先でも移動が`unreachable`になる
- 回復の道具が効かない
- 開始地点に出ない回があった（agentで受ける作りにした後は、開始地点への移動まで通った回もあります）

遠くのテストプレイヤーは、体が消えてツルハシだけ見えることがあります。参加者の定義の置き方によっては、「この使い方では無効」という検証エラーになります。

撃破、ダウン、チーム、途中参加の確認は、2つ目のアカウントで本物のクライアントを2つそろえて行ってください。テストプレイヤーの途中参加では、「ダウンせず直接撃破」のような本物では起きない異常が出ました。なお、1人だけのときは味方がいないので、DBNOにならず直接撃破になります。実機で確かめるときは画面を録画しておくと、後で見比べられます。

### 7. 参加者の状態は1人1つのenumにして名簿のmapで持ち、変える関数を1つに絞る

「撃破済み一覧」「途中参加待ち」「最後の1人か」のように、意味の重なる変数を別々に持つと危ないです。通知が1つ届かなかっただけで食い違い、誤って終了判定してしまいます（ラウンドの出し直しの復帰通知が例です）。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

participant_state<public> := enum{Entering, Fighting, Respawning, Spectating}

roster_component<public> := class<final_super>(component):
    ParticipantChangedEvent<public>:event(agent) = event(agent){}
    var States<private>:[agent]participant_state = map{}

    # 状態を変える関数はこれ 1 つ。呼ぶのは入場・撃破・リスポーンなどの通知を受けた側
    SetState<public>(Agent:agent, New:participant_state):void =
        if (set States[Agent] = New):
            ParticipantChangedEvent.Signal(Agent)

    # 名簿から外す関数: 退出した agent の状態を消す。呼ぶのは退出の通知を受けた側。
    # map から要素を消せないので、残す agent だけで作り直す
    Remove<public>(Agent:agent):void =
        var Remaining:[agent]participant_state = map{}
        for (Key->Value : States, Key <> Agent):
            if (set Remaining[Key] = Value) {}
        set States = Remaining

    # 受け手: 変化のたびに「終了判定 → クラス調整」の順で処理する
    # Signal はためておかれないので、処理の途中に来た分は失われる（→ 10）
    OnSimulate<override>()<suspends>:void =
        loop:
            Agent := ParticipantChangedEvent.Await()
            CheckRoundEnd()
            AdjustClass(Agent)

    CheckRoundEnd():void =
        Print("終了判定")

    AdjustClass(Agent:agent):void =
        if (States[Agent] = participant_state.Spectating):
            Print("観戦に移った")
```

状態は、入場、戦闘、リスポーン中、観戦のような1人1つのenumにします。名簿mapの持ち主は1つのcomponentに決め、外す関数のRemoveも同じところに置きます。mapから要素は消せないので、Removeは残すagentだけで作り直しています。

状態を変える関数は1つにして、変化のたびに「通知、終了判定、クラス調整」の順で処理します。あわせて0.5秒ごとにキャラクターの実際の状態と突き合わせ、取りこぼしを直します。直すときは、直す前のコードで不具合を再現してから、直した後のコードで同じ手順を試します。

### 8. エリア・入退出・重なりの抜けの探し方

まずコードを読んで候補を出し、次にゲーム内で、わざと普通でない順番や場所で操作して確かめます。

対策は、「エリアが変わったら、その機能への参加を終える処理」と「そのエリアにいる人だけ戻す」です。テレポートのように歩いては起きない経路は、優先度を下げて記録だけ残します。

### 9. 入場イベントで状態IDを付けるVolumeは、「最初から中にスポーンした人」を位置で補う

`mesh_component.EntityEnteredEvent`で入口エリアなどの状態IDを付ける場合は、スポナーの位置に気を付けてください。プレイヤースポナーがVolumeの中にあると入場イベントが来ず、状態が付きません。

直すときは、状態IDを付けるVolumeの部品全体に位置判定を足します。確認のきっかけは、ラウンド開始時の全員、途中参加、リスポーン、強制テレポートの通知です。

1. 最初の確認の前に0.5秒待ちます。
2. 0.5秒ごとに最大15秒、キャラの位置がVolumeの箱の中かを計算で判定します（立方体メッシュは-50〜50の立方体×スケール、回転込み）。
3. 位置で入れた人には退出イベントが来ないので、箱から少し離れたら外します（閾値は用途で決めます）。確認は世代番号で打ち切ります。

Volumeの入退場イベントの一般的な性質は、[02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)にあります。HUDの非表示のような効果が出現直後に外れる話は、5の後半を見てください。

### 10. 状態IDの変化は「サブスクライブしてキューに入れ、別の処理が順に報告」にする

1つの処理の中で状態IDを何個も変える箇所では、通知が抜けることがあります。区画の切り替えで全員のIDを付け外しする、区画IDと所属を続けて付ける、などです。Signalはためておかれないので、報告する処理がAwaitのループで1つずつ待ち、報告の途中に`Sleep`などの別の待ちがあると、その間に来たSignalは失われます。

そこで、`event.Subscribe`で受けた差分をキューに入れます。そして、報告する処理に自前のイベントで知らせて、キューの順に報告させます（v43.00から自前のeventもlistenableです）。受け手の中で直接報告しないのは、必須・禁止IDの判定が状態IDを変えている途中で走ってしまうためです。

ラウンドの終わりから始まりまでの変化と、島を抜けた人の変化は、キューに入れません。「ちょうどN個」のルールでNを入れ忘れると、すべての変化に反応してしまうので、起動ログで知らせます。

## やってしまいがちな書き方

Volumeごとに直接状態を付け外しすると、重なりで外れます。入場イベントだけに頼ると、最初から中にスポーンした人に状態が付きません。「中にいる人」をEnter/Exitイベントだけで管理するのや、全員のHUDを一括で戻すのも避けましょう。

また、テストプレイヤーはダメージを受けず、playerでもありません。撃破・ダウン・チームをそれで確かめて「動いた」としないでください。撃破済み一覧と最後の1人フラグのような重なる状態を、別々の変数で持って別々の場所から書き換えるのも食い違いの元です。

## 関連
- [プレイヤーの参加と、ラウンドの開始・終了の処理](PlayerJoinAndRoundLifecycle.md)
- [プレイヤー退出・途中退出の後始末](PlayerLeaveCleanup.md)
- [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [02_SceneGraphDesign/AbstractBaseAndKitPattern](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md)
