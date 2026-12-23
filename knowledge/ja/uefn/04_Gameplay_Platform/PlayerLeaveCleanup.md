# プレイヤー退出・途中退出の後始末

> 要約: 抜けたプレイヤーがどこかのリストに残る、途中退出報酬が出ない。そんなときの、退出・切断・強制移動で掃除する場所と順番をまとめました。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## ここでつまずきやすい

区画の機能やUI、演出のように参加者リストを持つものは、親区画、子機能、シーケンス、個別アクションと、何層にもなりがちです。1層だけから外すと、他の層に退出した人が残ります。

順番も大事です。親が先に参加者を外すと、子は「誰が抜けたか」を処理できません。途中退出報酬が出なかったり、最後の1人の退出で先にAbortedで終了したりします。

「退出イベントを受ける側はあるのに、送る側が一度も無かった」というバグも実際に起きました。また、退出済みのプレイヤーをキーにweak_map（セーブなど）へ触ると、ランタイムエラーになります。

### 1. 本当の退出はPlayspaceのPlayerRemovedEventで取る

自前の退出通知をラウンド終了時にも流す設計だと、その通知は「退出」ではなく「片付け」の合図です。滞在時間や途中退出の判定には、`Playspace.PlayerRemovedEvent()`を使いましょう。

#### 特定のプレイヤーの退出で止める場合

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

player_challenge_component<public> := class<final_super>(component):
    var Cancelables:[]cancelable = array{}

    # 誰が呼ぶか: OnSimulate が参加を購読し、すでにいるプレイヤーにも同じ関数を通す
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Cancelables = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)}
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        for (C : Cancelables):
            C.Cancel()
        set Cancelables = array{}
        (super:)OnEndSimulation()

    # Subscribe のハンドラは suspends にできないので spawn する
    OnPlayerAdded(Player:player):void =
        spawn{ StartChallenge(Player) }

    StartChallenge(Player:player)<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            RunChallenge(Playspace, Player)

    # 特定のプレイヤーが抜けたら本体を止める
    RunChallenge(Playspace:fort_playspace, Player:player)<suspends>:void =
        race:
            AwaitLeave(Playspace, Player)   # 抜けたら PlayGame が自動キャンセルされる
            PlayGame(Player)

    AwaitLeave(Playspace:fort_playspace, Target:agent)<suspends>:void =
        loop:
            Removed := Playspace.PlayerRemovedEvent().Await()
            if (Removed = Target):
                break

    # defer はキャンセルされたときも走るので、抜けた側の後始末をここに書く
    PlayGame(Player:player)<suspends>:void =
        defer:
            Print("Challenge stopped")
        loop:
            Sleep(1.0)
```

1人ずつ独立して進むチャレンジのサンプルです。OnSimulateで参加を購読して、raceの片側に退出待ちのAwaitLeaveを置いています。

そのプレイヤーが抜けるとAwaitLeaveが先に終わるので、PlayGameは自動でキャンセルされます。deferはキャンセルされたときも実行されるので、抜けた側の後始末はそこに書けます。

#### 全員の退出で止める場合

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

team_challenge_component<public> := class<final_super>(component):
    # 誰が呼ぶか: OnSimulate が全員の退出を待ちながら本体を走らせる
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            race:
                AwaitEveryoneLeft(Playspace)
                PlayTeamGame()

    # 開始時にいた人を覚え、その人が退出するたびに外して、0 人になったら終わる。
    # 開始後に入った人の退出は数えない。開始時が 0 人なら待たずにすぐ終わる（race の相手の PlayTeamGame も止まる）
    AwaitEveryoneLeft(Playspace:fort_playspace)<suspends>:void =
        var Remaining:[]player = Playspace.GetPlayers()
        loop:
            if (Remaining.Length <= 0):
                break
            Removed := Playspace.PlayerRemovedEvent().Await()
            set Remaining = for (Member : Remaining, Member <> Removed) { Member }

    PlayTeamGame()<suspends>:void =
        defer:
            Print("Team challenge stopped")
        loop:
            Sleep(1.0)
```

全員で進めるゲームは、開始時にいた人を覚えておいて、退出のたびに外し、0人になったら止めます。

開始後に入った人の退出では減らないので、途中参加者が抜けても早く止まることはありません。開始時が0人なら、この待ちはすぐ終わります。もし途中参加者も止める条件に含める場合は、参加イベントでも追加してあげてください。

### 2. 1つの退出を全層に通す。退出・撃破・リスポーン・強制移動・ラウンド終了を同じ扱いにする

各機能は、参加・退出・リスポーン・最終撃破・強制テレポートの4〜5種類の全体イベントを受け取ります。そして、UI、アニメのinstance、オーディオ、参加者リスト、エリア所属といった自分の状態を消します。どの経路で抜けても、状態が残らないようにしておきましょう。

プレイヤー単位UIの基底クラスには、「退出・リスポーン・強制移動で自動で閉じる」「ラウンド終了で全部閉じる」を持たせます。出し続けたいHUDだけ、KeepOnRespawnのようなフラグをoverrideして残します。

参加者リストが何層かある場合は、各層の削除処理を両方呼びます。例えば、シーケンス層のRemoveの後、ラウンド実行中ならRoundやSequenceのCleanupを呼びます。子機能層はRemoveの後にCleanupです。開始前（Ready）の退出でも、上の層の所属解除は必ず試してください。

### 3. 順序: 子に先に知らせ、終了判定は「外した後」

親（区画）が参加者を外す前に、配下の子機能へ退出を直接知らせます。後から届く全体通知は、「処理済みなら何もしない」という冪等な作りにしておきます。

全滅や人数0の終了判定は、退出した人を参加者リストから外した後に行います。外す前だと、退出した人が終了時の参加者に混ざってしまいます。状態IDのような所属を表すタグは、プレイ終了の通知を送った後に外します。

### 4. 退出済みプレイヤーに書き込まない

退出した後は、セーブに書けません。報酬、購入、装備の付与の前には、`Player.IsActive[]`を確認する入口を通してください（[SaveDataOperations](SaveDataOperations.md)）。

定期保存の場合は、次の保存までの間に抜けた分は失われる、という前提で設計します。

### 5. 退出時に止めるべきもの

Eliminatedなどのプレイヤーごとの購読は、`[player]cancelable`のmapで持ちます。退出時は、スタシスなどの解除と、購読のCancelを対で呼びます。

スタシス、カメラのAddTo、HUD非表示、入力Mappingといったデバイスの状態は、付けた機能が外します。外し忘れても次の参加者には影響しませんが、同じプレイヤーにはラウンドをまたいで残ります。

### 6. 離脱の通知は「チームを移す前」に出す

区画Aから抜けるときに、プレイヤーを既定チームへ移した後でカメラや曲を止めようとすると、止まりません。デバイスの「発信者のチームだけに流す」の対象から、もう外れているためです。離脱の通知を先に送ってから、チームを移してください。

ミキサーの掛け直しも順番があって、入った側は、出た側より0.2秒後に掛ける必要がありました（[03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)の4）。

離脱の通知で止める処理が抜けていると、クライアントのログに「観測できないシーケンスの更新を拒否した」が出続ける可能性があります。演出が終わった後も、毎フレーム出る症状です。これは原因の候補で、未検証です。

### 7. 正常でない外れ方をした人を放置しない

演出中や機能の最中に区画の外へ出てしまった人は、その場所ではダメージが通らず、倒されません。そのため参加者の状態が残り、敵のNPCが追いかけて詰まります。ログには多数の警告が出ました。

確認には、道具を使わず「移動だけ」でこの外れ方を再現するのが役に立ちました。対策として、1秒以内に区画ごとの開始地点へ戻す処理を足したところ、警告は0件になりました。

## やってしまいがちな書き方

自前の退出通知をラウンドごとに飛ばしている場合、それを本当の退出とみなすと、滞在や途中退出報酬の判定を誤ります。参加者リストを持つ層のうち1つだけを掃除すると、ほかの層に残ってしまいます。

順番では、退出処理より先に終了判定をしたり、親が外してから子に知らせたりしないようにします。退出イベントは受ける側だけ作って満足せず、送る側も確認してください。送信が0件のイベントは、検索して静的に確認できます。

## 確認したこと
- 片側だけ確認（v43.12実機ログ）: 6の離脱の通知を出す順番。
- 片側だけ確認（v43.12実機、移動だけで再現）: 7の外れた人の対策。
- 型チェックのみ（v44.00）: 1の2つのサンプル。
- 未検証: 6のログが出続ける症状の原因。

## 関連
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [SaveDataOperations](SaveDataOperations.md)
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md)
