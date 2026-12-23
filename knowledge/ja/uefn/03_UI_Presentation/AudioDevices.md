# Audio デバイス（プレイヤー別 BGM・効果音・ミキサー）

> 要約: 途中で入った人にBGMが鳴らない、ミキサーの音量が変わらない、という場合の、プレイヤー別の音の鳴らし方とミキサーの落とし穴です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## どんな所でつまずくのか

「Registered Players Only」のaudio_player_deviceで`Register(Player)`と`Play()`をしても、**再生中は2人目以降が鳴りません**。Registerは次に起動するときの対象に足すだけで、再生中の`Play()`は無視されるからです。「起動時に再生し直す」を有効にすると、今度は全員の曲が頭に戻ります。

「登録済みプレイヤーに聞こえる」audio_mixer_deviceは、ミックスを有効にしたとき（とリスポーン）にしか、登録の変化が反映されないように見えます。

それから、Fortnite標準の効果音（レベルアップ音など）だけを、個別に下げる手段は、v43.00時点ではありません。

## やり方

### 1. プレイヤー別の再生はInstigator Only + Play(Player) / Stop(Player)

デバイスをInstigator Onlyにして、`Play(Player)`と`Stop(Player)`で一人ずつ鳴らします。曲の再生位置はプレイヤーごとにずれますが、そこは割り切ります。

「最後に鳴らした音を止めて次を鳴らす」場合は、プレイヤーごとに最後のデバイスを覚えておきます。`Stop(P)`してから、新しい音を`Play(P)`してください。音のIDは`enum<open>`にして、IDとデバイスの組を配列で持ちましょう。

### 2. 場所BGMはプレイヤー別スタック

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 場所ごとの entity に付ける（place_music_stack_component を持つ entity の子）。
place_music_component<public> := class<final_super>(component):
    @editable
    Zone:mutator_zone_device = mutator_zone_device{}
    @editable
    Music:audio_player_device = audio_player_device{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscriptions = array:
            Zone.AgentEntersEvent.Subscribe(OnEntered)
            Zone.AgentExitsEvent.Subscribe(OnExited)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Agent:agent):void =
        if (Player := player[Agent]):
            for (Stack : Entity.FindAncestorComponents(place_music_stack_component)):
                Stack.Enter(Player, Self)

    OnExited(Agent:agent):void =
        if (Player := player[Agent]):
            for (Stack : Entity.FindAncestorComponents(place_music_stack_component)):
                Stack.Leave(Player, Self)

# 場所の親 entity に付ける。プレイヤーごとに「入った場所」のスタックを持つ。
place_music_stack_component<public> := class<final_super>(component):
    var Stacks:[player][]place_music_component = map{}

    Enter<public>(Player:player, Place:place_music_component):void =
        Stack := Stacks[Player] or array{}
        if (Top := Stack[Stack.Length - 1]):
            Top.Music.Stop(Player)
        Place.Music.Play(Player)
        if (set Stacks[Player] = Stack + array{Place}) {}

    Leave<public>(Player:player, Place:place_music_component):void =
        Stack := Stacks[Player] or array{}
        NewStack := for (Item : Stack, Item <> Place) { Item }
        if (Top := Stack[Stack.Length - 1], Top = Place):
            Place.Music.Stop(Player)
            if (NewTop := NewStack[NewStack.Length - 1]):
                NewTop.Music.Play(Player)
        if (set Stacks[Player] = NewStack) {}
```

プレイヤーごとに「入った場所の音component」を順番に積んで、**最後の1つだけ**鳴らす形です。広いエリアの中で別の場所に入ればその場所の曲、出れば広いエリアの曲に戻ります。

場所側は「この場所に入った」と知らせるだけにします。どの音を鳴らすかは、場所のentityに付けた音componentが決めます。

ちなみに、デバイスをそのまま積んで比べる書き方はできません。audio_player_deviceは`<unique>`ではないので、`<>`で比べられないためです。

```verse
# NG: audio_player_device は比較できない（<unique> でない）
NewStack := for (M : Stack, M <> Music) { M }
```

### 3. 共通効果音はタグ付きデバイス1台を共有し、見つからなくても止めない

場所ごとに`@editable`を増やさずに、Verseタグを付けたaudio_player_device（インスティゲーターにだけ聞こえる設定）を1台置きます。

開始時に`spawn{}`でタグ検索するのは、検索を待って開始が遅れないようにするためです。あとは`Play(Agent)`で参加者だけに鳴らします。置かれていなければログだけ出して、機能は続けます。

### 4. ミキサーの登録変化はDeactivate → 待機 → Activateで掛け直す

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# entity に付ける。ミキサーとゾーンは詳細パネルで割り当てる。
mixer_reapply_component<public> := class<final_super>(component):
    @editable
    Mixer:audio_mixer_device = audio_mixer_device{}
    @editable
    Zone:mutator_zone_device = mutator_zone_device{}

    # 最新の掛け直し要求の通し番号。古い要求は番号が進んだのを見て何もしない。
    var Ticket:int = 0
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscriptions = array:
            Zone.AgentEntersEvent.Subscribe(OnEntered)
            Zone.AgentExitsEvent.Subscribe(OnExited)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Agent:agent):void =
        Mixer.Register(Agent)
        spawn{Reapply()}

    OnExited(Agent:agent):void =
        Mixer.Unregister(Agent)
        spawn{Reapply()}

    Reapply()<suspends>:void =
        set Ticket += 1
        MyTicket := Ticket
        Mixer.DeactivateMix()
        Sleep(0.2)
        # 最後の要求だけがミックスを入れ直す。
        if (MyTicket = Ticket):
            Mixer.ActivateMix()
```

Registerや`Unregister`のたびに、`DeactivateMix()`して約0.2秒待ち、`ActivateMix()`します。**同じフレームで切ってすぐ入れ直すと反映されず**、前のミックスが残りました。

待っている間に次の登録や解除が来たら、通し番号を比べて**最後の1回だけ**`ActivateMix()`します。連続で登録しても掛け直しが重なりません。ただし、掛け直している間は、ほかのプレイヤーにもフェードがかかります。

「有効にしたときにしか反映されない」は推定で、要確認です。片方の記録では実機で発生を見ましたが、もう片方は実機で確かめておらず、決着していません。

### 5. ミュートは参照カウント

登録者が0から1になったらActivateMix、1から0になったらDeactivateMixします。強制ミュートのロックは、プレイヤーごとのカウンタで増減させてください。演出が重なっても、解除の順番で壊れません。

呼び出すときに、呼び出し元が分かるデバッグ文字列を渡しておくと、音が戻らない原因を追いやすくなります。

### 6. 標準効果音は個別に下げられない（v43.00時点）

ミックスから届くのは、効果音全体のサウンドクラス（CB_FortSFX）だけです。SFX全体を下げるか、標準の音が鳴るイベント（例: 称賛デバイスのAward）を保留して、後でまとめて実行してください。

別のシーン用のミキサーを流用していて、曲が無音になったこともありました。シーンで使うミキサーの参照は確かめておきましょう。

### 7. Audio Playerに自作のSoundWaveを入れる

`DeviceToolset.SetClassicDeviceOption`で「オーディオ」に自作のSoundWaveを入れようとすると、「allowed valueではない」（既製の音だけ）と断られました。

エディタのPythonなら、置いたデバイスをload_objectして、`set_editor_property('Audio', sound_wave)`で入れられます。詳細パネルにも出て、ゲームでも鳴りました。

```python
device = unreal.load_object(None, level_path + ":PersistentLevel.<AudioPlayer のアクタ名>")
sound = unreal.load_asset("/<マウント>/<フォルダ>/SFX_X.SFX_X")
device.set_editor_property("Audio", sound)
```

鳴ったかを確かめるには、ゲームの音だけを録音して、合図ごとの周波数を見る方法が使えました。いらなくなった音を消すときは、参照が切れない順（部品 → デバイス → Verse → アセット）で外してください。

### 8. 武器の音量: SoundWaveのVolumeを上げても効かない。WAV自体を加工して差し替える

SoundWaveのVolumeはUEFNの詳細パネルに出ず、スクリプトで大きな値にしても聞こえ方は変わりませんでした。元のWAVのピークがほぼ0 dBFSなので、倍率を上げても最後のリミッターで頭打ちになります（UEの音量倍率にも約4倍の上限があります）。

そこでWAVを加工します。数dB持ち上げて、先読みの短いピークリミッター（上限は0 dBFSを少し下回る値）をかけ、無音部を切り詰める順です。持ち上げ量を増やしても大差ないので、もっと大きくしたい場合は`tanh`のソフトクリップで歪ませます。武器コンポーネントには音量の設定が無いので、音のアセット側で調整してください。

同じ名前で取り込み直すには、AssetImportTaskのreplace_existingを使います（参照は保たれます）。`SoundWaveToolset.ImportFile`は既存アセットを上書きできず、「already exists」になります。

元のアセットを変えずに`_Loud`などの新しい名前で取り込んで、参照を付け替える方法もあります。取り込んだ後は、長さとチャンネル数を確認してください。テクスチャの取り込みは「同じ名前で置き換え」ができました。

### 9. `SetPresentableToPlayers`は音に効かない

SetPresentableToPlayersが効くのは見た目（メッシュ・VFX）だけで、sound_componentの音は消えません。Control Busで音量を0にする案も、複製したMSS経由では効きませんでした。

確実だったのは、Verseから鳴らす音を「その場面では鳴らさない」方法です。Niagaraが中で鳴らすPlayAudioモジュールを切った、音なし版の複製も用意して、その場面ではそちらを置きます（置き物のprefab差し替え設定を使います）。1つのエフェクトにPlayAudioモジュールが複数あった例もあります。

### 10. ミキサーの罠: Sound Class未設定の曲を消す、掛け直しが他の側を上書きする

プレイヤーが待つエリアのミキサーが、効果音の一部の系統を0にしていたことがあります。Sound Classの無いシーケンス曲も、どれかの系統に入って一緒に消えていました。

そのエリアの中の各場所は、ミキサーがかかったままになります。そこで、場所の音を止める入口を、「曲＋ミキサー」を止める入口に広げて対処しました。ゲーム終了の瞬間だけ聞こえたのは、ミキサーが先に外れたからです。

もう1つは掛け直しです。節4のサンプルのReapplyに当たる自作のcomponent（EpicのAPIではありません）は、登録を外した側（プレイヤーが待つエリア）でも、0.2秒後にActivateMixします。別のゲーム区間に入ると、入った側のあとに、外れた側が掛け直されました。ミックスが全体に効く場合は後勝ちなので、入った側のバス設定が実機で効かない原因の候補です。

区間を移動する瞬間に、曲の音量が数dB上がって、数秒続いたこともありました。Verseの音操作やミキサーの付け外しはログに無く、位置の書き換え・PutInStasis・カメラ戻し・ワールド読み込みが同時に起きる区間でした。PutInStasisの保持を短くすると、カメラの有無の録画の差は小さく収まりました（原因は特定していません）。測るときは、同じ曲の2つの録画を、0.1秒刻みの波形の差分で比べます。

### 11. Control Bus Mixを作って、標準の音を下げる・消す

この節は2023〜2024年の公開情報をもとにしていて、まだ確かめていません。

1. コンテンツブラウザで右クリック → オーディオ → モジュレーション → コントロールバスミックスを選びます。
2. Mix Stagesに要素を足して、Busで対象の音の系統を選びます。値が音量で、0.0で完全に消えます。Attack Timeなどは、その値になるまでの時間です。
3. Audio Mixerデバイスのミックスにこのアセットを入れて、イベントかVerseの`ActivateMix` / `DeactivateMix`で切り替えます。

選べるのは系統の単位なので、特定の1音だけは消せません（節6と同じです）。「しゃがんでいる間だけ、足音以外を下げる」といった使い方ができます。

### 12. 配信者向けの音楽ミュートに自作の曲も従わせる

サウンドアセットの「アセットユーザーデータ」に、MuteForStreamSafeのチェックがあります。オンにすると、Fortniteの設定で著作権のある音楽を切っているプレイヤーには、その音も鳴らなくなるとされています。これは2024年の伝聞で、動作は確かめていません。権利のある曲を使う島では、公開前に設定と動作を確かめてください。

### 13. 自作の音をPatchworkの楽器にする

v29.40の頃の公開情報で、まだ試していません。

サウンドウェーブを右クリックしてフュージョンパッチを作り、Patchworkの楽器プレイヤーの「カスタムの楽器」に入れます。音の細かい設定はフュージョンパッチ側で行います。使う音は、利用規約に合うものにしてください。

### v43.00での変更

43.00で「`Enable()`でAutoPlayオフのサウンド/パーティクルが再生されてしまう不具合」が修正されました。`Enable()`で鳴ることを前提にしたコード（Enableの直後にPlayを呼ばないなど）があれば直してください。

## やってしまいがちなこと

再生中のデバイスに`Register`と`Play()`をしても、途中参加者は足せません。全員共通の1台で場所のBGMを切り替えるのも避けましょう。

ミキサーの`DeactivateMix` / `ActivateMix`を同じフレームで呼ぶと、掛け直しが反映されません。

## 確認したこと
- 片側だけ確認（v43.00）: ページ全体は、実機とビルドでの記録です。
- 要確認: 4の「有効化時にしか反映されない」こと。
- 片側だけ確認（v43.10実機）: 7の自作SoundWaveの入れ方。
- 片側だけ確認（WAVの測定値）: 8の音量の話（ゲーム内の聞こえ方は主観です）。`ImportFile`が上書きできないことはv43.10で確認しました。
- 片側だけ確認（v43.12実機）: 9の`SetPresentableToPlayers`が音に効かないこと。
- 片側だけ確認（v43.10実機）: 10の曲が消える原因（修正後の確認は未実施です）。
- 未検証: 10の掛け直しが他の側を上書きする原因の候補と、音量が上がる現象（1回の観察）。
- 未検証: 11（2023〜2024年の公開情報）。
- 未検証: 12（2024年の伝聞で、動作は確かめていません）。
- 未検証: 13（v29.40の頃の公開情報）。
- 未検証: v43.00での変更点が、今もそのままかどうか（v43以降で変わった可能性があります）。

## 関連
- [FortniteHUDControl](FortniteHUDControl.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
