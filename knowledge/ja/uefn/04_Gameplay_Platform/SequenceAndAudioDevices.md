# シーケンス・オーディオ・プレイヤー参照デバイスの再生対象

> 要約: シーケンスや曲が一部の人にしか流れない、途中参加者に届かない、止まらない。そんなときの、再生対象の決め方と回避策をまとめました。
> 対象: UEFN v43.00

## ここでつまずきやすい

Cinematic Sequence Device、Audio Player Device、Player Reference Deviceは、演出、エリアBGM、キャラクターの動きの同期でよく使います。ただ、「一部の人だけ」「途中参加者も含めて」再生しようとすると、落とし穴があります。

VisibilityがInstigator Onlyのシーケンスデバイス1台に、何人分も`Play(Agent)`すると、一部の人にしか再生されません。対象なしの`Play()`が効くのは、Everyone設定のときだけです。

Audio Playerの`Register(Player)`は「次の起動の対象に足す」だけで、再生中の`Play()`には反映されません。「起動時に再生し直す」を有効にすると、全員の曲が頭に戻ります。

StoppedEventは、自分の`Stop()`によるものか、外の要因かを区別できません。ループ再生の設定だと、StoppedEvent自体が来ません。また、Data Layerを切り替えるシーケンスは終了時の状態を保持する（ForceKeepState）ので、Stopだけでは元に戻りません。

### 1. プレイヤーごとに鳴らす音はInstigator Only + Play(Player)

Audio PlayerをInstigator Onlyにして、`Play(Player)` / `Stop(Player)`でプレイヤーごとに鳴らします。曲の位置が人ごとにずれるのは許容します。

共通のSEは、タグを付けたAudio Player（インスティゲーターのみ）を1台置いて全区画で共有し、`Play(Agent)`を参加者の分だけ呼びます。区画ごとに`@editable`を増やさないでください。デバイスの検索は開始を遅らせないようにspawnで行います。見つからなくてもログだけ出して、機能は止めません。

### 2. 複数人に流すシーケンスは「プール」か「チーム再生」

Instigator Onlyのシーケンスは、最大人数分のデバイスを並べてプールし、1人に1台割り当てます。

集団に流す曲は、Instigator's Teamの再生にして、参加者を専用チームへ移します（[チームで、場所ごとに対象のプレイヤーを分ける](TeamsAsIsolationZones.md)）。そして、参加者1人を起点に`Play(Agent)`します。入退場のたびに「Stop、参加者1人を起点にPlay、演出側シーケンスの`GetPlaybackTime`に`SetPlaybackTime`で同期」します。`GetPlaybackTime`は`NaN`を返すことがあるので、渡す前に確かめてください（[Cinematic Sequenceデバイス](../03_UI_Presentation/CinematicSequenceDevice.md)の2）。

### 3. 自前のStopと外部のStopを、止めてからの経過時間で区別

自分で止める処理は1つの関数にまとめて、止めた時刻を`GetSimulationElapsedTime()`で記録します。0.5秒以内に来たStoppedEventは、自分が原因として無視します。終わりを検知したいシーケンスは、ループ再生にしないでください。

#### 自前の停止を無視する場合

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

sequence_stop_component<public> := class<final_super>(component):
    @editable
    var Sequence<public>:?cinematic_sequence_device = false

    var LastSelfStop:float = -100.0
    var StoppedSubscription:?cancelable = false

    # 誰が呼ぶか: OnSimulate が StoppedEvent をサブスクライブし、cancelable を保持する
    OnSimulate<override>()<suspends>:void =
        if (Device := Sequence?):
            set StoppedSubscription = option{Device.StoppedEvent.Subscribe(OnStopped)}

    OnEndSimulation<override>():void =
        if (Subscription := StoppedSubscription?):
            Subscription.Cancel()
        set StoppedSubscription = false
        (super:)OnEndSimulation()

    # 自前の停止は必ずここを通し、停止時刻を記録する
    StopSelf():void =
        if (Device := Sequence?):
            set LastSelfStop = GetSimulationElapsedTime()
            Device.Stop()

    # 0.5 秒以内に来た StoppedEvent は自分の Stop() によるものとして無視する
    OnStopped():void =
        if (GetSimulationElapsedTime() - LastSelfStop < 0.5):
            return
        HandleExternalStop()

    HandleExternalStop():void =
        Print("Stopped by something else")
```

外の要因で止まったときだけ処理したい場合の形です。止めるときは必ずStopSelfを通すので、OnStoppedで自分の停止を見分けられます。

#### ループ再生でないシーケンスの終わりを待つ場合

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

sequence_wait_component<public> := class<final_super>(component):
    # ループ再生にしないシーケンス（ループだと StoppedEvent が来ない）
    @editable
    var Sequence<public>:?cinematic_sequence_device = false

    var RoundSubscription:?cancelable = false

    # 誰が呼ぶか: OnSimulate が round manager にサブスクライブする。始まった直後はデバイスの準備が終わっていない
    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            Subscription := Manager.SubscribeRoundStarted(PlayAndWait)
            set RoundSubscription = option{Subscription}

    OnEndSimulation<override>():void =
        if (Subscription := RoundSubscription?):
            Subscription.Cancel()
        set RoundSubscription = false
        (super:)OnEndSimulation()

    # ラウンド開始: 再生して、終わりまでここで待つ
    PlayAndWait()<suspends>:void =
        if (Device := Sequence?):
            # 対象なしの Play() は、シーケンスデバイスの Visibility が Everyone のときだけ効く
            Device.Play()
            Device.StoppedEvent.Await()
            OnSequenceFinished()

    OnSequenceFinished():void =
        Print("Sequence finished")
```

再生して終わりを待つだけなら、これで大丈夫です。自分の停止と区別しなくてよい場合に使います。

シーケンスを割り当てていないデバイスや、VisibilityがEveryoneでないデバイスでは再生が始まらず、`Await()`から戻りません。

### 4. Data Layerは読み込み用とアンロード用の2本のシーケンスで切り替える

VerseはシーケンスのPlay/Stopだけを担当します。Data Layerの状態は、シーケンスのData Layer Trackで設定して、役割が二重にならないようにします。

消すときは、UnloadedにするシーケンスをPlayするように、別に1本用意します。読み込み用とアンロード用に同じ場所タグを付けて、役割タグで区別します（[Verseからクリエイティブデバイスを参照する方法と配置の管理](DeviceReferenceAndLookup.md)）。

### 5. Player Reference Deviceのマネキンへのバインド

シーケンスを、マネキン（`Creative_Mannequin_C_N`）の名前に直接バインドすると、1人しか動かない、または誰も動かない状態になります。名前の番号が、エディタを開くたびに変わるためです。

正しいのは「参照先 = プレイヤー参照デバイス / 種類 = Creative_Mannequin_C」の形で、UEFNでドラッグして作ります。Pythonの`add_possessable`で作ると、違う形になります。

他で動いている実績があるなら、「エンジンのバグで無理」と決めつけず、アセットの中身を比べてみましょう。

「分身」の演出をしたい場合は、`player_reference_device.Register(P)`で見た目を写します。本体は`Hide()`して、`MoveTo(pos, rot, 0.1)`で追いかけさせます（しゃがみ中はZを補正します）。

### 6. シーケンスの長さは`GetSequenceLength()`で取る

`cinematic_sequence_device.GetSequenceLength()`は、シーケンスの長さを秒で返します。再生前でも再生中でも同じ値で、3.5秒のシーケンスなら3.5です。シーケンスを割り当てていないデバイスでは0が返るので（v44.00）、すぐ終わってしまうときは割り当てを確かめてください。

演出の終わりを待つのに、長さを`@editable`や定数で持たなくて大丈夫です。ループ再生でStoppedEventが来ない場合も、`Sleep(Sequence.GetSequenceLength())`で区切れます。

### 7. チーム再生・離脱の順序の落とし穴

「発信者のチームだけに流す」デバイスのカメラや曲は、対象の人を別のチームへ移した後に止めても止まりません。対象から外れているためです。離脱の通知を先に送ってから移してください（[プレイヤー退出・途中退出の後始末](PlayerLeaveCleanup.md)の6）。

別のシーケンスデバイスで流すカメラと本編が数フレームずれる話は、[03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)にあります。

## やってしまいがちな書き方

Instigator Onlyのシーケンス1台を全員に使い回すと、一部の人にしか流れません。離脱させる人を別チームへ移してから、チーム宛ての停止を出しても止まりません。

再生中のAudio PlayerにRegisterしても鳴りませんし、StopだけではData Layerも元に戻らないので気を付けてください。

## 関連
- [チームで、場所ごとに対象のプレイヤーを分ける](TeamsAsIsolationZones.md)
- [プレイヤー退出・途中退出の後始末](PlayerLeaveCleanup.md)
- [Verseからクリエイティブデバイスを参照する方法と配置の管理](DeviceReferenceAndLookup.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
