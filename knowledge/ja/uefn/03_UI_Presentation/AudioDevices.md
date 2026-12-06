# Audio デバイス（プレイヤー別 BGM・効果音・ミキサー）

> 要約: プレイヤーごとに違う BGM・効果音を鳴らす、場所ごとに曲を切り替える、特定の音量を一時的に下げるときの `audio_player_device` と `audio_mixer_device` の罠。再生中の `Register` + `Play()` は途中参加者に効かない。ミキサーの登録変化は掛け直しが要る。v43.00 時点では、標準の効果音だけを個別に下げる手段は無い。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## 問題 / 背景
- 「Registered Players Only」の `audio_player_device` で `Register(Player)` + `Play()` しても、**再生中は 2 人目以降が鳴らない**（Register は次回起動の対象に足すだけで、再生中の `Play()` は無視される）。「起動時に再生し直す」を有効にすると、全員の曲が頭に戻る。
- 「登録済みプレイヤーに聞こえる」`audio_mixer_device` は、ミックスの有効化時（とリスポーン）にしか登録の変化を反映しないように見える。
- v43.00 時点では、Fortnite 標準の効果音（レベルアップ音など）だけを個別に下げる手段が無い。

## 解決策

### 1. プレイヤー別の再生は Instigator Only + Play(Player) / Stop(Player)
- デバイスを Instigator Only にし、`Play(Player)` / `Stop(Player)` で個別に鳴らす。曲の再生位置はプレイヤーごとにずれる（許容する）。
- 「最後に鳴らした音を止めて次を鳴らす」: プレイヤー別に最後のデバイスを記録し、`Stop(P)` してから新しい音を `Play(P)` する。音 ID は `enum<open>` で表し、ID とデバイスの組を配列で持つ。

### 2. 場所 BGM はプレイヤー別スタック
- プレイヤーごとに「入った場所の音 component」を順に積み、**最後の 1 つだけ**鳴らす（広いエリアの中で別の場所に入ればその場所の曲、出れば広いエリアの曲に戻る）。
- 場所側は「この場所に入った」を通知するだけにする。どの音を鳴らすかは、場所の entity に付けた音 component が決める。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 場所ごとの entity に付ける（place_music_stack_component を持つ entity の子）。
place_music_component<public> := class<final_super>(component):
    @editable Zone:mutator_zone_device = mutator_zone_device{}
    @editable Music:audio_player_device = audio_player_device{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Zone.AgentEntersEvent.Subscribe(OnEntered)
        Zone.AgentExitsEvent.Subscribe(OnExited)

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

デバイスをそのまま積んで比べる書き方は、`audio_player_device` が `<unique>` でなく `<>` で比べられないため書けない。

```verse
# NG: audio_player_device は比較できない（<unique> でない）
NewStack := for (M : Stack, M <> Music) { M }
```

### 3. 共通効果音はタグ付きデバイス 1 台を共有し、見つからなくても止めない
- 場所ごとに `@editable` を増やさず、Verse タグを付けた `audio_player_device`（インスティゲーターのみ聞こえる設定）を 1 台置く。
- 開始時に `spawn{}` でタグ検索し（検索待ちで開始を遅らせない）、`Play(Agent)` で参加者だけに鳴らす。未配置ならログだけ出して機能は続ける。

### 4. ミキサーの登録変化は Deactivate → 待機 → Activate で掛け直す
- `Register` / `Unregister` のたびに `DeactivateMix()` → 約 0.2 秒 → `ActivateMix()`。
- 待機中に次の登録・解除が来たら、通し番号を比べて**最後の 1 回だけ** `ActivateMix()` する（連続した登録で掛け直しが重ならないように）。
- **同フレームで切って入れ直すと反映されない**（前のミックスが残った）。
- 副作用: 掛け直し中は、他のプレイヤーにもフェードがかかる。
- 要確認: 「有効化時にしか反映されない」は推定。記録の片方は実機で発生を見たが、もう片方は実機で確かめておらず、決着していない。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# entity に付ける。ミキサーとゾーンは詳細パネルで割り当てる。
mixer_reapply_component<public> := class<final_super>(component):
    @editable Mixer:audio_mixer_device = audio_mixer_device{}
    @editable Zone:mutator_zone_device = mutator_zone_device{}

    # 最新の掛け直し要求の通し番号。古い要求は番号が進んだのを見て何もしない。
    var Ticket:int = 0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Zone.AgentEntersEvent.Subscribe(OnEntered)
        Zone.AgentExitsEvent.Subscribe(OnExited)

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

### 5. ミュートは参照カウント
- 登録者 0 → 1 で `ActivateMix`、1 → 0 で `DeactivateMix`。
- 強制ミュートのロックはプレイヤー単位のカウンタで増減する（複数の演出が重なっても、解除の順番で壊れない）。
- 呼び出しごとに、呼び出し元を示すデバッグ文字列を渡して追跡できるようにすると、音が戻らない原因を追いやすい。

### 6. 標準効果音は個別に下げられない（v43.00 時点）
- ミックスから届くのは、効果音全体のサウンドクラス（`CB_FortSFX`）だけ。SFX 全体を下げるか、標準音を鳴らすイベント（例: 称賛デバイスの `Award`）を保留して後でまとめて実行する。
- シーンで使うミキサーの参照違い（別のシーン用のミキサーを流用）で、曲が無音になる事例があった。

### 7. Audio Player に自作の SoundWave を入れる（片側だけ確認（v43.10 実機））
- `DeviceToolset.SetClassicDeviceOption` で「オーディオ」に自作の SoundWave を入れようとすると、「allowed value ではない」（既製の音だけ）として拒否された。
- エディタの Python で、置いたデバイスを `load_object` し、`set_editor_property('Audio', sound_wave)` で入れると、詳細パネルにも出て、ゲームで鳴った。

```python
device = unreal.load_object(None, level_path + ":PersistentLevel.<AudioPlayer のアクタ名>")
sound = unreal.load_asset("/<マウント>/<フォルダ>/SFX_X.SFX_X")
device.set_editor_property("Audio", sound)
```
- 鳴ったかの確認は、ゲームの音だけを録音し、合図ごとの周波数を見る方法が使えた。
- 不要になった音を消すときは、参照が切れない順（部品 → デバイス → Verse → アセット）で外す。

### 8. 武器の音量: SoundWave の Volume を上げても効かない。WAV 自体を加工して差し替える（片側だけ確認（WAV の測定値）。ゲーム内の聞こえは主観）
- SoundWave の Volume は UEFN の詳細パネルに出ず、スクリプトで大きな値にしても聞こえに差が出なかった。元の WAV はピークがほぼ 0 dBFS で、倍率を上げても最終段のリミッターで頭打ちになる（UE の音量倍率にも上限約 4 倍がある）。
- 加工: 数 dB 持ち上げ → 先読みの短いピークリミッター（上限は 0 dBFS を少し下回る値）→ 無音部の切り詰め。持ち上げ量を増やしても頭打ちで大差ないので、さらに大きくするなら `tanh` のソフトクリップで歪ませる。武器コンポーネントには音量設定が無く、音のアセット側で調整する。
- 同名の取り込みは `AssetImportTask` の `replace_existing`（参照は維持される）。一方 `SoundWaveToolset.ImportFile` は既存アセットを上書きできず「already exists」になる（片側だけ確認（v43.10））。元のアセットを変えずに `_Loud` など新しい名前で取り込み、参照を付け替える。取り込み後に長さ・チャンネル数を確認する。テクスチャの取り込みは「同じ名前で置き換え」ができた。

### 9. `SetPresentableToPlayers` は音に効かない（片側だけ確認（v43.12 実機））
- `SetPresentableToPlayers` は見た目（メッシュ・VFX）だけに効き、`sound_component` の音は消えない。Control Bus で音量を 0 にする案も、複製した MSS 経由では効かなかった。
- 確実だったのは、Verse から鳴らす音を「その場面では鳴らさない」ことと、Niagara が内部で鳴らす `PlayAudio` モジュールを切った複製（音なし版）を、その場面では置く方式（置き物の prefab 差し替え設定で行う）。1 つのエフェクトに `PlayAudio` モジュールが複数あった例もある。

### 10. ミキサーの罠: Sound Class 未設定の曲を消す、掛け直しが他の側を上書きする
- プレイヤーが待つエリアのミキサーが特定の系統（効果音の一部）を 0 にしていたため、Sound Class の無いシーケンス曲もどれかの系統に入って消えていた（片側だけ確認（v43.10 実機）。原因の特定は実機で確認したが、修正後の確認は未実施）。そのエリアの中の各場所はミキサーがかかったままになる。場所の音を止める入口を「曲＋ミキサー」を止める入口に広げる形で対処した。ゲーム終了の瞬間だけ聞こえたのは、ミキサーが先に外れたため。
- 自作の component（ミキサーの掛け直しをする処理。節4 のサンプルの `Reapply` に相当する。Epic の API ではない）が、登録を外した側（プレイヤーが待つエリア）でも 0.2 秒後に `ActivateMix` するので、別のゲームの区間に入ったとき、入った側のあとに外れた側が掛け直された。ミックスが全体に効く場合は後勝ちで、入った側のバス設定が実機で効かない原因の候補（未検証: 候補）。
- 区間を移動する瞬間に、曲の音量が数 dB 上がり、数秒間続く現象があった（未検証: 1 回の観察）。移動のたびの Verse の音操作もミキサーの付け外しもログに無く、位置書き換え・`PutInStasis`・カメラ戻し・ワールド読み込みが同時に起きる区間だった。`PutInStasis` の保持を短くしたところ、カメラ有無の録画の差が小さく収まった（原因の特定はしていない）。測り方: 同一曲の 2 つの録画を 0.1 秒刻みの波形の差分で比べる。

### v43.00 での変更
- 43.00 で「`Enable()` で AutoPlay オフのサウンド/パーティクルが再生されてしまう不具合」が修正された。`Enable()` で鳴ることを前提にしたコード（Enable 直後に Play を呼ばない等）があれば直す（未検証（v43 以降で変わった可能性））。

## アンチパターン
- 再生中のデバイスに `Register` + `Play()` で途中参加者を足す。
- 全員共通の 1 台で場所 BGM を切り替える。
- ミキサーの `DeactivateMix` / `ActivateMix` を同フレームで呼ぶ。

## 関連
- [FortniteHUDControl](FortniteHUDControl.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
