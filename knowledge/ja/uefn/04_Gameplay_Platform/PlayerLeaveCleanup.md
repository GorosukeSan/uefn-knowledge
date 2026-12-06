# プレイヤー退出・途中退出の後始末

> 要約: 退出・切断・強制移動のときに、どの層の状態をどの順で掃除するか。参加者リストを持つ機能（区画の機能、UI、演出）を書くときに使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- 参加者リストが複数の層（例: 親区画 → 子機能 → シーケンス → 個別アクション）にあると、1 層だけ外して他の層に退出者が残る。
- 親が先に参加者を外すと、子が「誰が抜けたか」を処理できない（途中退出報酬が出ない、最後の 1 人の退出で先に Aborted 終了する）。
- 「退出イベントの受信側だけあって送信が一度も無い」バグが実際に起きた。
- 退出済みプレイヤーをキーに weak_map（セーブ等）へ触るとランタイムエラーになる。

## 解決策

### 1. 本当の退出は Playspace の PlayerRemovedEvent で取る
- 自前の全体通知（退出通知イベント等）をラウンド終了時にも流す設計なら、それは「退出」ではなく「片付け」の合図。滞在時間・途中退出判定は `Playspace.PlayerRemovedEvent()` で取る。

#### 特定のプレイヤーの退出で止める場合
- そのプレイヤー 1 人のチャレンジなら、`race` の片側に退出待ちを置く。いつこれを選ぶか: 1 人ごとに独立して進む処理。

完全なサンプル（型チェック済み・v44.00）。`OnSimulate` で参加を購読し、退出で `PlayGame` がキャンセルされる。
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

#### 全員の退出で止める場合
- 全員で進める処理は、退出イベントを人数で数えて 0 になったら止める。開始時にいた人だけを数えるので、開始後に入った人の退出では減らない（途中参加者の退出で早く止まらない）。開始時が 0 人なら、この待ちはすぐ終わる。途中参加者も止める条件に含めるなら、参加イベントでも追加する。

完全なサンプル（型チェック済み・v44.00）。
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

### 2. 1 つの退出を全層に通す。退出・撃破・リスポーン・強制移動・ラウンド終了を同じ扱いにする
- 各機能は「参加・退出・リスポーン・最終撃破・強制テレポート」の 4〜5 種の全体イベントを受け、自分の状態（UI、アニメ instance、オーディオ、参加者リスト、エリア所属）を消す。どの経路で抜けても状態が残らないようにする。
- プレイヤー単位 UI の基底クラスに「退出・リスポーン・強制移動で自動クローズ」「ラウンド終了で全閉じ」を持たせ、継続表示したい HUD だけ `KeepOnRespawn` のようなフラグを override して残す。
- 多層の参加者リストは、各層の削除処理（例: シーケンス層の Remove → ラウンド実行中なら Round/Sequence の Cleanup、子機能層の Remove → Cleanup）を両方呼ぶ。開始前（Ready）中の退出でも、上位の所属解除は必ず試す。

### 3. 順序: 子に先に知らせ、終了判定は「外した後」
- 親（区画）が参加者を外す「前に」、配下（子機能）へ退出を直接通知する。後から届く全体通知は「処理済みなら何もしない」冪等にする。
- 終了判定（全滅・人数 0）は、退出者を参加者リストから外した「後」に行う。外す前だと退出者が終了時の参加者に混ざる。
- 所属を表す状態タグ（状態 ID 等）を外すのは、プレイ終了の通知を送った「後」。

### 4. 退出済みプレイヤーに書き込まない
- 退出後はセーブに書けない。報酬・購入・装備付与の前に `Player.IsActive[]` を確認する入口を通す（→ [SaveDataOperations](SaveDataOperations.md)）。
- 定期保存の間隔の間に抜けた分は失われる前提で設計する。

### 5. 退出時に止めるべきもの
- プレイヤーごとの購読（Eliminated 等）は `[player]cancelable` の map で持ち、解除（スタシス解除など）と Cancel を対で呼ぶ。
- 退出者の分のデバイス状態（スタシス、カメラ AddTo、HUD 非表示、入力 Mapping）は「付けた機能が外す」。外し忘れは次の参加者には影響しないが、ラウンドをまたぐ同一プレイヤーには残る。

### 6. 離脱の通知は「チームを移す前」に出す（片側だけ確認（v43.12 実機ログ））
- 区画 A からの離脱で、カメラの停止や曲の停止を、プレイヤーを既定チームへ移した「後」に行うと、デバイス側の「発信者のチームだけに流す」の対象から外れていて止まらない。離脱の通知を先に送ってから移す。
- ミキサーの掛け直しも、入った側を出た側より後（0.2 秒）に掛ける順序が必要だった（→ [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md) の 4）。
- 離脱の通知で止める処理が抜けていると、演出の終了後にクライアントのログへ「観測できないシーケンスの更新を拒否した」が毎フレーム出続ける、という症状が出うる（未検証: 原因候補。→ [SequenceAndAudioDevices](SequenceAndAudioDevices.md) の 9）。

### 7. 正常でない外れ方をした人を放置しない（片側だけ確認（v43.12 実機、移動だけで再現））
- 演出中や機能の最中に区画の外へ外れた人は、その場所ではダメージが通らず倒されないため、参加者の状態が残り、敵の NPC が追いかけて詰まる（ログに多数の警告）。
- 検証は、道具を使わず「移動だけ」で正常でない外れ方を再現するのが有効だった。対策: 1 秒以内に区画ごとの開始地点へ戻す処理を足し、再検証で警告が 0 件になった。

## アンチパターン
- 自前の退出通知をラウンドごとに飛ばしているのに、それを本当の退出とみなして滞在・途中退出報酬を判定する。
- 参加者リストを持つ層のうち 1 つだけを掃除する。
- 退出処理より先に終了判定をする／親が外してから子に知らせる。
- 退出イベントを受信する側だけ実装し、送信側の実装を確認しない（送信 0 件のイベントは静的に検索して確認する）。

## 関連
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [SaveDataOperations](SaveDataOperations.md)
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md)
