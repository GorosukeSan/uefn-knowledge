# Cinematic Sequence デバイス（再生対象・途中参加者の同期・プレイヤー別再生）

> 要約: `cinematic_sequence_device` で演出・カメラ・照明・音・Data Layer を再生するときの、誰に再生するか、途中参加者をどう同期するか、プレイヤー別に別状態を見せるかの決まりと罠。引数なしの `Play()` は Visibility が Everyone のときだけ。`StoppedEvent` は引数なしで、ループ再生では来ない。`ForceKeepState` だと Stop しても Data Layer が残る。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## 問題 / 背景
- 引数なしの `Play()` は、Visibility が Everyone のときしか効かない。
- `StoppedEvent` は引数なしで、どのデバイス / 誰の再生が止まったか分からない。ループ再生の設定では `StoppedEvent` 自体が来ない。
- `finishCompletionStateOverride = ForceKeepState` だと、Stop しても Data Layer が Activated のまま残る。

## 解決策

### 1. 再生対象の指定
- Visibility = InstigatorOnly で `Play(Agent)` → その人だけカメラ・映像が切り替わる。
- Visibility = InstigatingTeam で、チームの 1 人を渡して `Play(Agent)` → そのチームだけに音・映像。
- 引数なしの `Play()` は Everyone 設定のときだけ。

### 2. 途中参加者の同期
- 実時刻に合わせた進行なら、経過秒を計算して `Play()` → `SetPlaybackTime(経過秒)`。開始が許容時間を過ぎていたら全体再生はしない、などのガードを置く（許容時間は用途で決める）。合流のサンプルは 3 の続きにある。
- 再同期は、一度 `Stop` してから流し直す、または「位置を記録 → `GoToEndAndStop` → `Play` → `SetPlaybackFrame`」。
- 開始後に入ったプレイヤーには、プレイヤー別プール（下記 3）から 1 台割り当てて経過秒に合わせる。
- 音あり / 音なしの 2 本を用意し、`GetPlaybackTime` で位置を引き継いで切り替えると、ミュート切替になる。

### 3. プレイヤー別の再生はデバイスのプールで
- 同じシーケンスを参照するデバイス（Affect = Instigator）を人数分並べ、空き index のプールから貸し出して `Play(Player)` / `Stop(Player)`、退出時に返却する。`defer` で返却すると取りこぼさない。
- **`StoppedEvent` の取り違え**: 引数なしの `StoppedEvent` を 1 つのハンドラで受け、「最初に見つかった使用中のもの」を解放すると、別人の分を解放するバグになる。デバイスごとに待つ（または index を束縛したラッパーのハンドラを用意する）。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

sequence_pool := class:
    Devices:[]cinematic_sequence_device
    var Free:[]int = array{}

    PlayFor(Player:player)<suspends>:void =
        if (Index := Free[0], Device := Devices[Index]):
            # 枠の取得は条件の外で行う（条件の中の set は、失敗すると巻き戻る）
            set Free = for (Item : Free, Item <> Index) { Item }
            defer:
                Device.Stop(Player)
                set Free += array{Index}
            Device.Play(Player)
            Device.StoppedEvent.Await()     # デバイスごとに待つので取り違えない

# 置き場所: レベルに 1 つ置くデバイス。ボタンを押した人にプールから 1 台割り当てて再生する
pool_user_device<public> := class(creative_device):
    @editable Sequences:[]cinematic_sequence_device = array{}
    @editable Button:button_device = button_device{}
    var Pool:?sequence_pool = false

    OnBegin<override>()<suspends>:void =
        set Pool = option{sequence_pool{Devices := Sequences, Free := for (I := 0..Sequences.Length - 1) { I }}}
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], P := Pool?):
            spawn{P.PlayFor(Player)}
```
（型チェック済み・v44.00）

### 3 の続き: 途中参加者を経過秒で合流させる
人ごとのデバイスのプールから 1 台を割り当て、`Play(Player)` のあとに `SetPlaybackTime(経過秒)` で位置を合わせる。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 置き場所: レベルに 1 つ置くデバイス。途中参加者を、経過秒に合わせて再生中のシーケンスへ合流させる
# PlayerSequences は同じシーケンスを参照する人ごとのデバイス（Affect = Instigator）
late_join_sync_device<public> := class(creative_device):
    @editable PlayerSequences:[]cinematic_sequence_device = array{}
    @editable MaxLateSeconds:float = 30.0
    var StartSeconds:float = 0.0
    var Free:[]int = array{}

    OnBegin<override>()<suspends>:void =
        set StartSeconds = GetSimulationElapsedTime()
        set Free = for (I := 0..PlayerSequences.Length - 1) { I }
        GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)

    OnPlayerAdded(Player:player):void =
        spawn{JoinLate(Player)}

    JoinLate(Player:player)<suspends>:void =
        Elapsed := GetSimulationElapsedTime() - StartSeconds
        # 開始から時間が経ちすぎていたら合流させない
        if (Elapsed <= MaxLateSeconds, Index := Free[0], Device := PlayerSequences[Index]):
            set Free = for (Item : Free, Item <> Index) { Item }
            defer:
                Device.Stop(Player)
                set Free += array{Index}
            Device.Play(Player)
            Device.SetPlaybackTime(Elapsed)
            Device.StoppedEvent.Await()
```

### 4. 自分で Stop した通知を区別する
- 自前の停止処理を 1 関数にまとめ、停止直後の短い猶予時間内に来た `StoppedEvent` は無視する。

### 5. 1 本のシーケンスに状態をフレーム別にベイクし、Pause で固定する
- 区画ごとの照明などを 1 本のシーケンスの異なるフレームにベイクし、区画に入ったら `Pause(Agent)` → `SetPlaybackFrame(Frame)` で、その人にだけ適用する。
- 割り当て時に `Stop()` してから `Play(Player)` し、前の再生者の状態をリセットする。
- リスポーン（`player_spawner_device.SpawnedEvent`）で既定に戻す。区画の境界が重なる場合、Exit は「現在の区画 index と一致したときだけ」処理する。
- テストセッションでは開始時点で既にプレイヤーがいるので、`GetPlayers()` で手動初期化する。

### 6. Data Layer
- Desired State や Preroll は、シーケンスの Data Layer トラック側で設定する。Verse は「最初の 1 人が入ったら Play、最後の 1 人が抜けたら Stop」だけ（未検証: ビルドまで）。
- `ForceKeepState` で残った Data Layer を外すには、`desiredState = Unloaded` のシーケンスを別に用意して Play する。

### 7. カメラカットの終端
- CineCamera のシーケンスは、終端フレームの後に通常カメラへ戻る。カメラを保持したい場合は、最後のカットを延ばす。

### 8. プレイヤー参照デバイスのマネキンをシーケンスで動かす
- マネキン（`Creative_Mannequin_C_<N>`）は、エディタを開くたびに作り直されて番号が変わる（サーバーでは順番も違う可能性がある）。マネキンの名前に直接バインドすると、1 人しか踊らない、または誰も踊らない。
- 正しいバインドは「参照先 = プレイヤー参照デバイス / 種類 = `Creative_Mannequin_C`」（UEFN でドラッグして作る形）。Python の `add_possessable` でマネキンやデバイスを足すと、別の形になる。
- 「Epic の不具合で無理」と決めつけず、動いている別プロジェクトのバインドと比較する。

### 9. 既定 Unloaded の Data Layer に人を移すときの順序と、途中退出（片側だけ確認（v43.10 実機））
- 区画を既定 Unloaded の Data Layer に置き、開始時に「開始地点へ移す → 読み込む」の順にすると、サーバーに床の当たり判定がまだ無い間に、プレイヤーが落下した。
- **先に読み込みを始め（プレイヤーごとのシーケンスデバイス、再生対象は instigator のみ・状態を保持）、読み込みが終わるまで待ってから移す**。読み込めているかは、上空へテレポートして撮影すると分かる（読み込まれていなければ床をすり抜ける）。
- 「視認性 = 発信者のみ」の設定でも、途中退出した人の画面から Data Layer を外す処理が、残った人にも効いて落下させた。**読み込みは個別、外すのはその機能の終了時に全員分まとめて**にすると、残った人は留まった（途中で抜けた人の画面に終了まで中身が残るのは許容）。
- Verse の修正とレベルの Data Layer 設定は組で扱う。Verse だけ巻き戻して Data Layer の設定を残すと、本番で落下する。

### 10. シーケンス欄は `SetClassicDeviceOption` で書けない: ObjectToolset を使う（片側だけ確認（v43.12 エディタ））
- `SetClassicDeviceOption` でシーケンス欄を指定すると、「not an allowed value（Allowed values 空）」で拒否される（refPath の形式を変えても同じ）。`EditorToolset.ObjectToolset.SetProperties` の `Sequence` プロパティ（refPath 指定）で直接書くと通り、既存デバイスと同じ値で読み戻せる。視認性・完了状態などの他の設定は ClassicDeviceOption で書ける。

```text
SetProperties(instance=<device>, values='{"Sequence":{"refPath":"/Game/<フォルダ>/LS_X.LS_X"}}')
```
- MCP からデバイスの配列を書くと、Sequence 型プロパティで落ちやすい。

### 11. 途中参加者・人ごと再生の作り方（未検証: ビルドまで）
- すでに終わったシーケンスの終了状態（KeepState）は、途中参加者に復元されない。発信者のみのデバイスを 1 人 1 台割り当て、`Play(Player)` の直後に `GoToEndAndStop(Player)` して最終状態を見せる。デバイスは人数ぶんのプールとしてタグで集め、退出・ラウンド境界で返却する。
- 人ごとに曲を合わせるなら、チーム変更方式（見る人をチームへ移して視認性を「発信者のチーム」にする）は、チームを外れた人の画面にシーケンス位置が届かず、曲がぷつぷつループする疑いがある（未検証）。「全員用アニメ 1 台＋音だけ Instigator Only の複数台」に作り直すとよい: 見始めた人に音専用デバイスを 1 台割り当て、`Play(Player)` → `SetPlaybackTime` でメインの秒に合わせ、止めるときは `GoToEndAndStop(Player)` で終えてデバイスを返す。
- 再同期方式（`restart_at_frame` / `set_frame` / `set_time` など）を一定間隔で切り替えて録画で聞き比べる検証手順が使える。
- 参加者にだけ別のカメラ用シーケンスを流す設計は [SequencerSessionBehavior](SequencerSessionBehavior.md)。

### 12. `GetSequenceLength()`（v43.00 で追加）と Data Layer トラックの既知の報告
- `cinematic_sequence_device.GetSequenceLength()` が 43.00 で追加された。Data Layer の読み込みをロード画面の長さに足すときは、読み込みシーケンスの長さをロード画面の長さに足す。デバイスは Instigator のみ（対象者の画面だけが読み込む）、`FinishCompletionStateOverride = ForceKeepState`。空きデバイスを人ごとに割り当て、長さが過ぎたら空ける。退出は結果画面を見終えてから外す（未検証: 設計のみ）。
- キャラクターデバイスは Data Layer に入れられない（v43 で確認）。初期状態 Unloaded の Data Layer に入れたアセットは、読み込む仕組みが無いままだとゲーム中は出ない。
- 公開のフォーラム報告（未検証: 自分では確認していない）: データレイヤートラックで「2 回目以降のオンで数フレーム見えて消える」（FORT-1167009、報告時点で未修正）、「データレイヤーはサーバー単位で全員に効く」。曲の鳴り直し、Instigator Only のシーケンスが 2 ラウンド目以降に流れない件も、報告時点では未修正で、確かな回避策の報告は無い。
- キャラの Fortnite アニメは、エディタで止まって見えてセッションでは動く物がある（エディタとセッションの違い。[SequencerSessionBehavior](SequencerSessionBehavior.md)）。

## アンチパターン
- InstigatorOnly のデバイスに引数なし `Play()`。
- プールの解放を、引数なしの共通 `StoppedEvent` ハンドラで行う。
- ループ再生のシーケンスの終了を `StoppedEvent` で待つ。

## 関連
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CameraDevices](CameraDevices.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
