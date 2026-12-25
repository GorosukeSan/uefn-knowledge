# Audio デバイス（プレイヤー別 BGM・効果音・ミキサー）

> 要約: 途中で入った人にBGMが鳴らない、ミキサーの音量が変わらない、という場合の、プレイヤー別の音の鳴らし方とミキサーの落とし穴です。
> 対象: UEFN v43.00

## どんな所でつまずくのか

「Registered Players Only」のaudio_player_deviceで`Register(Player)`と`Play()`をしても、**再生中は2人目以降が鳴りません**。Registerは次に起動するときの対象に足すだけで、再生中の`Play()`は無視されるからです。「起動時に再生し直す」を有効にすると、今度は全員の曲が頭に戻ります。

「登録済みプレイヤーに聞こえる」audio_mixer_deviceは、ミックスを有効にした後で登録を変えても、反映されないことがあります。

それから、Fortnite標準の効果音（レベルアップ音など）の音量だけを個別に下げる方法は、v43.00時点ではありません。

## やり方

### 1. プレイヤー別の再生はInstigator Only + Play(Player) / Stop(Player)

デバイスをInstigator Onlyにして、`Play(Player)`と`Stop(Player)`で一人ずつ鳴らします。曲の再生位置はプレイヤーごとにずれますが、そこは割り切ります。

「最後に鳴らした音を止めて次を鳴らす」場合は、プレイヤーごとに最後のデバイスを覚えておきます。`Stop(P)`してから、新しい音を`Play(P)`してください。音のIDは`enum<open>`にして、IDとデバイスの組を配列で持ちましょう。

### 2. 場所ごとのBGMは、プレイヤー別のスタックで切り替える

（型チェック済み・v44.10）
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

    OnSimulate<override>()<suspends>:void =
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

### 4. ミキサーの登録を変えたら、Deactivate → 待機 → Activateで掛け直す

（型チェック済み・v44.10）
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

    # 掛け直しの通し番号。待っている間に番号が進んでいたら、古い方の掛け直しは何もしない。
    var Ticket:int = 0
    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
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
        # 最後に始まった掛け直しだけがミックスを入れ直す。
        if (MyTicket = Ticket):
            Mixer.ActivateMix()
```

Registerや`Unregister`のたびに、`DeactivateMix()`して約0.2秒待ち、`ActivateMix()`します。**同じフレームで切ってすぐ入れ直すと反映されず**、前のミックスが残りました。

待っている間に次の登録や解除が来たら、通し番号を比べて**最後の1回だけ**`ActivateMix()`します。連続で登録しても掛け直しが重なりません。ただし、掛け直している間は、ほかのプレイヤーにもフェードがかかります。

### 5. ミュートは参照カウントで管理する

登録者が0から1になったらActivateMix、1から0になったらDeactivateMixします。強制ミュートのロックは、プレイヤーごとのカウンタで増減させてください。演出が重なっても、どの順番で解除しても正しく戻ります。

呼び出すときに、呼び出し元が分かるデバッグ文字列を渡しておくと、音が戻らない原因を追いやすくなります。

### 6. 標準効果音は個別に下げられない（v43.00時点）

ミックスで音量を変えられるのは、効果音全体のサウンドクラス（CB_FortSFX）だけです。SFX全体を下げるか、標準の音が鳴るイベント（例: アコレードデバイスのAward）を保留して、後でまとめて実行してください。

別のシーン用のミキサーを流用すると、曲が無音になることがあります。シーンで使うミキサーの参照は確かめておきましょう。

### 7. Audio Playerに自作のSoundWaveを入れる

`DeviceToolset.SetClassicDeviceOption`で「オーディオ」に自作のSoundWaveを入れようとすると、v43.10では「allowed valueではない」というエラーになります。この方法で選べるのは、既製の音だけです。

エディタのPythonなら、置いたデバイスをload_objectして、`set_editor_property('Audio', sound_wave)`で入れられます。詳細パネルにも出て、ゲームでも鳴りました。

```python
device = unreal.load_object(None, level_path + ":PersistentLevel.<AudioPlayer のアクター名>")
sound = unreal.load_asset("/<マウント>/<フォルダ>/SFX_X.SFX_X")
device.set_editor_property("Audio", sound)
```

鳴ったかを確かめるには、ゲームの音だけを録音して、合図ごとの周波数を見る方法が使えました。いらなくなった音を消すときは、参照している側から先に、部品 → デバイス → Verse → アセットの順で外してください。

### 8. 武器の音量: SoundWaveのVolumeを上げても効かない。WAV自体を加工して差し替える

SoundWaveのVolumeはUEFNの詳細パネルに出ず、スクリプトで大きな値にしても聞こえ方は変わりませんでした。元のWAVのピークがほぼ0 dBFSなので、倍率を上げても最後のリミッターで頭打ちになります（UEの音量倍率にも約4倍の上限があります）。

そこでWAVを加工します。数dB持ち上げて、先読みの短いピークリミッター（上限は0 dBFSを少し下回る値）をかけ、無音部を切り詰める順です。持ち上げ量を増やしても大差ないので、もっと大きくしたい場合は`tanh`のソフトクリップで歪ませます。武器コンポーネントには音量の設定が無いので、音のアセット側で調整してください。

同じ名前で取り込み直すには、AssetImportTaskのreplace_existingを使います（参照は保たれます）。`SoundWaveToolset.ImportFile`は、v43.10では既存アセットを上書きできず、「already exists」になります。

元のアセットを変えずに`_Loud`などの新しい名前で取り込んで、参照を付け替える方法もあります。取り込んだ後は、長さとチャンネル数を確認してください。テクスチャの取り込みは「同じ名前で置き換え」ができます。

### 9. `SetPresentableToPlayers`は音に効かない

SetPresentableToPlayersが効くのは見た目（メッシュ・VFX）だけです。v43.12のセッションでは、sound_componentの音は消えませんでした。Control Busで音量を0にする案も、複製したMSS経由では効きませんでした。

確実だったのは、Verseから鳴らす音を「その場面では鳴らさない」方法です。Niagaraが中で鳴らすPlayAudioモジュールを切った、音なし版の複製も用意して、その場面ではそちらを置きます（置き物のprefab差し替え設定を使います）。1つのエフェクトにPlayAudioモジュールが複数入っていることもあるので、全部切ってください。

### 10. ミキサーの注意点: Sound Class未設定の曲も消える、掛け直しがほかのゾーンのミックスを上書きする

ミキサーで効果音の一部の系統を0にすると、Sound Classを設定していない曲も一緒に消えることがあります。v43.10のセッションでは、Sound Classの無いシーケンス曲が、0にした系統のどれかに入って消えていました。

場所の音を止める処理は、曲とミキサーをまとめて止める形にしておきましょう。曲だけを止めると、ミキサーがかかったまま残ります。

もう1つは掛け直しです。節4のサンプルの`Reapply`は、登録を外したとき（`OnExited`）にも、0.2秒後に`ActivateMix`します。そのため、別のゾーンに移ると、入ったゾーンのミックスの後に、出たゾーンのミックスが掛け直されます。

カメラの切り替えで曲の音量が変わることもあります。v43.12のセッションの録画では、カメラカットの映像が出ている間だけ、曲が約1.5倍の音量で数秒続きました。カットを流さなければ起きません。カットの間だけ、曲の音量キーを約0.66倍にすると収まります。

### 11. Control Bus Mixを作って、標準の音を下げる・消す

1. コンテンツブラウザで右クリックして、「高度なアセットを作成」→ オーディオ → モジュレーション → コントロールバスミックスを選びます。
2. Mix Stagesに要素を足して、Busで対象の音の系統を選びます（足音なら`CB_FortFootstep`、武器なら`CB_FortWeapon`など）。値が音量の倍率で、0.0で音が消えます。Attack Timeはその値になるまでの時間、Release Timeは無効にして元へ戻るまでの時間です。
3. Audio Mixerデバイスのミックスにこのアセットを入れて、イベントかVerseの`ActivateMix` / `DeactivateMix`で切り替えます。

選べるのは系統の単位なので、特定の1音だけは消せません（節6と同じです）。「しゃがんでいる間だけ、足音以外を下げる」といった使い方ができます。

### 13. 自作の音をPatchworkの楽器にする

1. サウンドウェーブを編集で開いて、圧縮タイプをPCMに変えます。
2. サウンドウェーブを選んで右クリックし、フュージョンパッチを作ります。音の細かい設定はフュージョンパッチ側で行います。
3. Patchworkの楽器プレイヤーの詳細パネルで、「高度」の「カスタムの楽器」をオンにして、作ったフュージョンパッチを入れます。

1つの音を元の高さだけで鳴らしたい場合は、フュージョンパッチのMin・Root・Maxを同じ音にします。使う音は、利用規約に合うものにしてください。

### v43.00での変更

43.00で「`Enable()`でAutoPlayオフのサウンド/パーティクルが再生されてしまう不具合」が修正されました。`Enable()`で鳴ることを前提にしたコード（Enableの直後にPlayを呼ばないなど）があれば直してください。

## やってしまいがちなこと

再生中のデバイスに`Register`と`Play()`をしても、途中参加者は足せません。全員共通の1台で場所のBGMを切り替えるのも避けましょう。

ミキサーの`DeactivateMix` / `ActivateMix`を同じフレームで呼ぶと、掛け直しが反映されません。

## 関連
- [Fortnite標準HUDの表示制御](FortniteHUDControl.md)
- [Cinematic Sequenceデバイス](CinematicSequenceDevice.md)
- [Niagaraとキャラクター追従VFX](NiagaraAndCharacterVFX.md)
