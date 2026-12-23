# シーケンサー演出がセッションで崩れる原因

> 要約: シーケンサーで作った長い演出が、エディタでは正しいのにセッションで流すと崩れる、というときの原因と対策をまとめます。
> 対象: UEFN v43.12

## なぜエディタとセッションで違うのか

クライアントは、サーバーから届く再生位置とシーケンスのキーを使って画面を作っています。そのため、途中参加・途中停止・パートの境目・空間ロードの外では、キーを通らなかったり、遅れて通ったりすることがあります。

また、Gameplay Event、Character Deviceのアニメ、表示トラックなど、エディタ再生とセッションで挙動が違うものもあります。エディタで正しく見えても、安心はできません。

### 1. トラックの終わり方（RESTORE_STATE / KEEP_STATE / FORCE_*）を表にして確認する

トラックが既定の「元に戻す」だと、区間の境目で一瞬だけ元の状態が見えます。たとえば、PPのBlendWeightが区間の終わりで0に戻って1フレームだけ暗さが消えたり、乗算の不透明度が戻って残った粒が一瞬見えたりします。色の変化が最後にパッと消えることや、区間が重なる数フレームで、前の区間の物が見えることもあります。

ルールは次の3つです。

1. 区間の最後に出す値を、次の区間の頭と同じにします
2. 戻したくない状態は、KEEP_STATEにします
3. 戻す設計のトラックは、戻ったあとの値が次のトラックの1フレーム目と同じになるようにします

親シーケンスの中のパート区間は「状態を保つ」なので、別のパートに進んでも出たままになります。トラックの数だけ、完了時の挙動を表にしておきましょう。

シーケンスから出し入れする物は、`Stop()`だけでは戻らないことがあります。その場合は、プレイヤーを1人ずつ指定して止める、`ForceRestoreState`を使う、といった方法をとります。途中停止や離脱ではキーまで進まないので、非表示キーだけに頼らず、終了時にVerseからも非表示にしましょう。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 演出を終えるときに、止める処理と隠す処理の両方をまとめて行う
cutscene_cleanup_device := class(creative_device):
    @editable
    Sequence:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    ShownProps:[]creative_prop = array{}

    @editable
    EndTrigger:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        EndSubscription := EndTrigger.TriggeredEvent.Subscribe(OnEndRequested)
        defer:
            EndSubscription.Cancel()
        Sleep(Inf)

    OnEndRequested(MaybeAgent:?agent):void =
        Sequence.Stop()
        # 途中で止めると非表示キーまで進まないので、Verse からも隠す
        for (Prop : ShownProps):
            Prop.Hide()
```

節1の「終了時にVerseからも非表示にする」を形にしたものです。終わりの合図をトリガーで受けて、`Stop()`のあとに対象のpropを`Hide()`します。もう一度流す場合は、始める側で`Show()`してください。装置が*Everyone*以外の設定なら、`Stop(Agent)`をプレイヤーごとに呼んでください。

### 2. 空間ロードのactor

次のような症状が出たら、対象のactorの`Is Spatially Loaded`を見ます。オンのactorは、そばにいない間は端末に読み込まれません。

- 2回目の再生で、前回の物が残る
- 区画を移動した直後の1〜2フレームだけ、既定表示の物が映る
- 特定の人にだけ演出が出ない
- 「元に戻す」が届かず、物が残る

対策は次の3つです。

1. 演出で出し入れする物は、常に読み込みます（`is_spatially_loaded=False`）
2. レベルの既定を「ゲームで非表示」にします
3. 次パートの最初の1フレームを、前パートの最後の値にするシーケンスを作ります

空間ロードをオフにしても、2回目に残る症状が直らないことがあります。設定を変えたら、セッションで直ったかを見てください。また、親子で読み込み設定が食い違うと検証エラーになります。Verseから参照する物も、`Is Spatially Loaded`をオフにします。

### 3. 標準プレハブ（岩・崖・建物小道具）はシーケンスの表示・マテリアルが効かない → Prop Manipulator

標準の建物小道具（Static）は、Visibilityトラックも`overrideMaterials`の差し替えも、セッション中は効きません。変わるのはエディタの中だけです。消したり出したりするには、Prop ManipulatorデバイスのHide Props / Show Propsを使います。

ゾーン方式（`AffectAllObjectsInAZone`）は範囲内の他の小道具も消えるので使いません。「操作する追加の小道具」に、対象を明示して登録してください。

運用では次のような罠があります。

- シーケンスのGameplay Eventsキーは、MCPでもPythonでも打てないので、手で打ちます
- デバッグで途中から開始すると、Hideのキーを通らず出たままになります。キーに頼らず、再生位置を0.5秒ごとに見て「再生中かつ時刻 > 閾値ならHide、それ以外はShow」と指示し、状態が変わったときと5秒ごとに指示し直します
- トリガーを動く物の通り道に置くと、プレイヤーが触れて鳴ります。地下に置いて、触れても鳴らない設定にします

標準プレハブでない自作の置き物でも、表示トラックがエディタで効いてセッションで効かないことがあります。効かなかったのはシーケンス直下のバインドの表示キーで、サブシーケンス内のキーはセッションでも効きました。表示の切り替えは、セッションで確認できるまでを完了にしてください。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 再生を始めてからの経過時間を見て、標準の小道具を出し入れする
sequence_prop_visibility_device := class(creative_device):
    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    Sequence:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    Manipulator:prop_manipulator_device = prop_manipulator_device{}

    # 再生開始からこの秒数を過ぎたら隠す
    @editable
    HideAfterSeconds:float = 10.0

    # シーケンスの長さ。シーケンサーで見た秒数を入れる
    @editable
    SequenceSeconds:float = 30.0

    PollSeconds:float = 0.5
    ResendSeconds:float = 5.0

    # 再生を始めた時刻。再生していなければ false
    var StartedAt:?float = false
    var Hidden:logic = false

    OnBegin<override>()<suspends>:void =
        StartSubscription := StartTrigger.TriggeredEvent.Subscribe(OnStartRequested)
        StopSubscription := Sequence.StoppedEvent.Subscribe(OnStopped)
        defer:
            StartSubscription.Cancel()
            StopSubscription.Cancel()
        var SinceSent:float = ResendSeconds
        loop:
            WantsHidden := ShouldHide()
            # 状態が変わったときと、一定の間隔ごとに指示し直す
            if (WantsHidden <> Hidden or SinceSent >= ResendSeconds):
                Apply(WantsHidden)
                set SinceSent = 0.0
            Sleep(PollSeconds)
            set SinceSent += PollSeconds

    OnStartRequested(MaybeAgent:?agent):void =
        # 再生中の合図は無視する。時計だけが先頭に戻るのを防ぐ
        if (not IsPlaying[]):
            set StartedAt = option{GetSimulationElapsedTime()}
            Sequence.Play()

    OnStopped():void =
        set StartedAt = false

    # シーケンスに聞かず、自分の時計で測る
    GetElapsed()<transacts><decides>:float =
        GetSimulationElapsedTime() - StartedAt?

    IsPlaying()<transacts><decides>:void =
        GetElapsed[] < SequenceSeconds

    ShouldHide()<transacts>:logic =
        if (IsPlaying[], GetElapsed[] > HideAfterSeconds):
            true
        else:
            false

    Apply(WantsHidden:logic):void =
        set Hidden = WantsHidden
        if (WantsHidden?):
            Manipulator.HideProps()
        else:
            Manipulator.ShowProps()
```

経過時間を0.5秒ごとに見て、Prop Manipulatorへ指示する形です。状態が変わったときに加えて5秒ごとにも送り直すので、1回届かなくても次で追いつけます。

再生位置を`GetPlaybackTime()`で読んでいないのは、v44.00の実機で`NaN`が返った記録があるためです（このとき長さも0でした。[GetPlaybackTime](../../verse-api/Fortnite/cinematic_sequence_device/GetPlaybackTime.md)）。代わりに、この装置が`Play()`した時刻から測ります。シーケンスの再生はこの装置から始め、シーケンス装置は*Everyone*、ループなし、等速にしてください。途中の位置から再生する作りには使えません。

### 4. Gameplay Event（イベントチャンネル）のキー

このキーの時刻は、Pythonから読むことも動かすこともできません。`.uasset`の名前の表とEventChannelの時間（800 tick = 1フレーム）から読みます。

エディタ再生では鳴りません。Camera Shake Source経由の揺れも同じです。そのため、区間の外に打ったDisableは鳴らず、有効のまま残る範囲が出ます。範囲の「プレイヤーを範囲内に固定」がtrueだと閉じ込められ、falseだと漏れて上へ流され続けます。

また、合図の数で進行段階を決めると1つずれます。合図が無いパートがあったり、同じ名前が2か所で鳴ったりするからです。段階ごとの開始トリガーを名前で参照して、前進だけにするのがオススメです。

シーケンスのCut終端のCan Blend（プレイヤーカメラへなめらかに戻す設定）や、Niagaraの値トラックの「どの値か」の指定も、v43.12でPythonから試したときは触れませんでした。最初から「人に頼む作業」として台帳に載せておきましょう。

### 5. Verseから毎フレーム書いた位置・Niagaraの値は段になる。滑らかさはクライアント側に持たせる

サーバーのVerseが毎フレーム書いた値は、各クライアントには通信間隔でしか届きません。シーケンスで動かしていた物をVerseに移して、毎フレーム位置を書くのは避けましょう。位置の動きはシーケンサー（各自のクライアントで補間されます）に任せて、Verseは表示のオン / オフのような区切りのある操作にします。

短い表示切り替えは、画面に出ないこともあります。数フレームだけの表示や、ごく短い時間の拡大縮小が見えなかったことがあります。

NiagaraのUser値も同じです（[NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)の7）。

### 6. 「プレイヤーによる起動」がオンのトリガーはシーケンス以外でも動く

シーケンスの合図で物を出し入れするトリガーを、プレイヤーが通る床に置くと、踏まれたときにも動きます。消したはずの物がまた出る原因になります。

「プレイヤーによる起動 / 乗り物による起動 / 水による起動」は、既定でオンになっています。シーケンスの合図だけで動かすトリガーは、この3つをオフにしてください。合図はそのまま動きます。

また、親の表示を「子が出ている間だけ」にした仕組みが、トラック終了時の「元に戻す」と食い違って、親だけ表示のまま残ることもあります。

## やってしまいがちなこと

- トラックの終わり方を既定のままにするときも、境目の値は確認してください
- 「エディタで消えた」だけでは、「セッションでも消える」とは言えません
- 空間ロードのオフは万能ではないので、セッションで効いたかを見てください
- 毎フレーム位置を書き込んでも、滑らかな動きにはなりません

## 関連
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
