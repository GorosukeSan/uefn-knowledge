# ライフサイクルの層分けと「必ず通る 1 本の終端」

> 要約: ラウンド制のゲームで、全滅すると後片付けが走らない、報酬が二重に入る、前のプレイの状態が残る。そんな困りごとを防ぐための、フックの分け方と終了処理のまとめ方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 未検証

## こんな困りごとが起きます

ここで扱うのは、「プレイ1回 > シーケンス > ラウンド」のように何段かになっているゲームです。実際にあった困りごとが3つあります。

1つ目は、ラウンドループのたびにBeginが呼ばれていたことです。「プレイ1回のセットアップ」と思っていたフックが、実はラウンドごとに走っていました。名前が実態と違っていたわけです。

2つ目は、全滅すると後片付けが走らなかったことです。全滅時は中断（Abort）の経路になり、シーケンスの「次へ」を通りません。そのため、シーケンスの続きに置いた後始末まで辿り着けませんでした。

3つ目は、最終ラウンド中の全滅がクリア扱いになったことです。「現在ラウンド ≥ 最大」が成り立ってしまうためです。

この対策は、フックを層ごとに分けて実態どおりの名前を付けることです。そして終了処理は、クリア・全滅・中断のどれでも必ず発火するイベント1本に載せます。

## 作り方

### 1. 3層 × 2系統のフック

| 層 | 参加者単位 | 全体1回 | 配り手 |
|---|---|---|---|
| プレイ1回 | `SetupPlay(Agent)` | `OnSetupPlay()` | ゲーム本体が全子孫アクションへ |
| シーケンス | `SetupSequence(Agent)` | `OnSetupSequence()` | 各シーケンスが自分配下のアクションだけへ |
| ラウンド | `SetupRound(Agent)` | `OnRunRound()<suspends>` | ラウンド本体 |

ラウンド本体は`race: OnRunRound() / EndRoundEvent.Await()`の形にして、途中で打ち切れるようにします。終了は、正常な`EndRound`と、中断の`AbortRound`に分けておきましょう。

HUDのようにactionを継承しないcomponentには、setupとcleanup専用のイベントをSendDownで配ります。

### 1b. 「このラウンドの間だけ有効」な配置物は収集して直接駆動

開始地点や壁メッシュのような、そのラウンドだけ使う配置物の話です。基底の`round_condition_component`（`ApplyRound` / `ResetRound`）を継承して作ると、ゲーム領域のどこにでも置けるようになります。

配置物はゲーム本体の兄弟に置かれることもあり、その場合はSendDownが届きません。そのため、本体が**ゲーム領域ルートの子孫から集めて直接呼びます**。

非表示にするときはCollidableとQueryableも切って、プレイが終わったら配置時の状態に戻します。`castable_subtype`の引数で、種類別に絞る関数も用意しておくと使いやすいです。

### 2. シーケンスの遷移はクラスで表す

```verse
# 断片
sequence_route<public> := class<abstract>{}
route_reset<public> := class(sequence_route){}          # 同じシーケンスをもう一度（ラウンドループ）
route_next<public> := class(sequence_route):
    Sequence<public>:castable_subtype(sequence_component)
route_finish<public> := class(sequence_route){}

NextSequence<public>():sequence_route = route_finish{}   # 各シーケンスが override
```

次にどこへ進むかを、クラスで返すようにしたコードです。同じシーケンスをもう一度、次のシーケンスへ、終了、の3種類があり、各シーケンスが`NextSequence`をoverrideします。

状態はenum（Idle / Running / Aborted）で持ちます。こうしておくと、外部から正常に打ち切るEndと、次へ遷移させないAbortを区別できます。

基底の本体は、デフォルトで`Sleep(Inf)`にしておきます。overrideを忘れても、すぐに終了してしまうことがありません。

### 3. 終了処理は必ず発火する終端イベント1本

```verse
# 断片
FinishPlay(Reason:end_reason):void =
    if (not PlayActive?) then return
    set PlayActive = false
    Entity.SendDown(play_result_event{Reason := Reason, Stats := Stats})  # 結果・cleanup を先に配る
    set Participants = array{}      # 配った「後」に空にする
    set Stats = map{}
```

プレイの終わりは、必ずこのFinishPlayを通します。先に結果とcleanupを配って、配った後で参加者と統計を空にしています。

クリアにするのは、終了理由がClearedのときだけです。ラウンド番号から推測しないようにしてください。

1回のプレイで1回だけになることは、`PlayActive`が担保しています。そのため、報酬を渡す側では重複チェックをしません。受け手は、この1か所を信頼すれば大丈夫です。

#### 使用例: 1本の終端を通す

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

end_reason<public> := enum:
    Cleared
    GameOver
    Aborted

play_session_component<public> := class<final_super>(component):
    FinishedEvent<public>:event(end_reason) = event(end_reason){}

    var IsActive<private>:logic = false
    var Participants<private>:[]agent = array{}

    StartPlay<public>(Agents:[]agent):void =
        if (not IsActive?):
            set IsActive = true
            set Participants = Agents

    # クリア・全滅・中断は、全部ここを通る
    FinishPlay<public>(Reason:end_reason):void =
        if (IsActive?):
            set IsActive = false
            # 先に配って、配った後で空にする
            FinishedEvent.Signal(Reason)
            # 受け手がその場で次のプレイを始めていたら、新しい参加者を消さない
            if (not IsActive?):
                set Participants = array{}

    ReportEliminated<public>(Agent:agent):void =
        set Participants = for (Other : Participants, Other <> Agent):
            Other
        if (Participants.Length = 0):
            FinishPlay(end_reason.GameOver)
```
（型チェック済み・v44.10）

何度呼んでも`IsActive`が落ちていれば何もしないので、報酬の側は重複を確かめずに`FinishedEvent`を信じられます。クリアかどうかは引数の理由で決め、ラウンド番号から推測しません。型チェックまでで、UEFNでは動かしていません。

### 4. 終了判定は「アクティブな参加者0人」に一本化

退出と撃破のどちらをきっかけにしても、「撃破されて観戦中でない参加者」が0になったら終了します。残っている人がいればGameOver、誰もいなければAbortedです。

撃破者数 ≥ 参加者数のような、数の比較は使いません。というのも、退出した人が片方のリストにだけ残って、誤判定してしまうためです。

もう一つ、入場直後のクラス変更などで一度リスポーンすると、撃破の通知が飛んできます。入場待ちに猶予の秒数を足した間は、撃破を数えないようにしましょう。

判定するのは、退出と撃破のときだけです。個別のアクションに持たせて、あちこちに分散させないでください。

### 5. デバッグ操作も通常の終了経路を走らせる

「ラウンド +1」のデバッグ操作では、現在ラウンドを書き換えません。残りの出現数を0にして、出ている敵を撃破し、いつもの終了経路を走らせます。

退出ボタンも同じで、検証済みの切断経路につなぎます。掃除のための新しい経路は作りません。

### 6. 終了演出待ちのハンドシェイク

結果の演出を見せている間、参加者を残しておきたい場面の仕組みです。`HoldExit()`は、終了通知を配信している間だけ受け付けます。

呼ばれた場合はResult状態で参加者を残し、結果の側が`ReleaseExit()`で解放します。誰も呼ばなければ、今までどおりすぐに戻ります。

本体は、結果の中身を知りません。集計は配信の直後に消されるので、受け手はその場で写し取っておいてください。

### 7. 終了・掃除のチェックリスト

終了と掃除まわりは、次の項目を見直してみてください。

- (a) 参加者リストや統計を次のプレイに持ち越していませんか。結果を配信した後で空にします。
- (b) 敵の掃除で固定ダメージを与えて、撃破扱いになっていませんか。先に進行中フラグを下ろして、体力＋シールド＋1をインスティゲータなしで与えます。
- (c) 生成した敵は、戻り値のagentだけを登録していますか。共有のSpawnedEventを購読すると、他のアクションの敵が混ざります。
- (d) 設定不備の分岐がPrintしてreturnするだけで、`Sleep(Inf)`の待ちから抜けられなくなっていませんか。Abortかタイムアウトを用意します。
- (e) 準備OKの案内のような状態に依存する通知に、状態のガードはありますか。退出時に全員へもう一度通知してしまうバグがありました。

### 8. 最終値は正常終了フックで送る

カウントダウン表示を`Sleep(1.0)×5`、本体を`Sleep(5.0)×1`で回すと、分けて待つ側が数フレーム遅れることがあります。すると、最後の「0」が送られないままになってしまいます。

最終値はループの中で送らず、正常終了のコールバックで1回だけ送ります。中断の場合は送りません。

これはコードを読んで推測した話で、まだ確かめていません。同じ内容が[01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)の3にあります。

### 9. 一時無効化は起点1か所の @editableスイッチで

未完成の機能を止めたい場合は、入場条件のような、以降の処理すべての起点になる1か所に`@editable Enabled`を置きます。削除せずにスイッチにして、外し方も記録しておきましょう。

## やりがちな失敗

後始末を「シーケンスの続き」や、各アクションの末尾に置いてしまうと、通らない終わり方が出てきます。ラウンド番号や配列の長さを比べて、終了理由を推測するのも避けましょう。

デバッグ機能が状態を直接書き換える作りも同じです。通常の終了経路を通らなくなってしまいます。

## 確認したこと
- 未検証: このページの作り方は、まだ確かめていません。
- 未検証: 8の「最後の0が送られないことがある」という話は、コードを読んで推測したものです。

## 関連
- [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SceneEventRouting](SceneEventRouting.md)
