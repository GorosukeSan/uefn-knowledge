# Cinematic Sequence デバイス（再生対象・途中参加者の同期・プレイヤー別再生）

> 要約: 引数なしのPlayが効かない、途中で入った人に演出がずれる、人ごとに別の状態を見せたい、という場合のシーケンスデバイスの使い方です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## 知らないと困る3つの決まり

cinematic_sequence_deviceは、演出・カメラ・照明・音・Data Layerを再生できるデバイスです。ただ、先に知っておきたい決まりがあります。

引数なしの`Play()`は、VisibilityがEveryoneのときしか効きません。StoppedEventは引数なしなので、どのデバイスや誰の再生が止まったのかは分からず、ループ再生の設定ではイベント自体が来ません。そして`finishCompletionStateOverride = ForceKeepState`だと、StopしてもData LayerがActivatedのまま残ります。

## やり方

### 1. 再生対象の指定

- VisibilityがInstigatorOnlyの場合、`Play(Agent)`すると、その人だけカメラと映像が切り替わります。
- InstigatingTeamの場合は、チームの1人を渡して`Play(Agent)`すると、そのチームだけに音と映像が出ます。
- 引数なしの`Play()`は、Everyone設定のときだけです。

### 2. 途中参加者の同期

実時刻に合わせて進める場合は、経過秒を計算して`Play()` → `SetPlaybackTime(経過秒)`とします。開始が許容時間を過ぎていたら、全体の再生はしない、といったガードも置いておきましょう（許容時間は用途で決めます）。合流のサンプルは3の続きにあります。

再同期するときは、一度Stopしてから流し直すか、「位置を記録 → `GoToEndAndStop` → `Play` → `SetPlaybackFrame`」の順にします。開始後に入った人には、下の3のプレイヤー別プールから1台割り当てて、経過秒に合わせてあげます。

音ありと音なしの2本を用意して、`GetPlaybackTime`で位置を引き継いで切り替えると、ミュートの切り替えになります。

### 3. プレイヤー別の再生はデバイスのプールで

（型チェック済み・v44.00）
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
    @editable
    Sequences:[]cinematic_sequence_device = array{}
    @editable
    Button:button_device = button_device{}
    var Pool:?sequence_pool = false

    OnBegin<override>()<suspends>:void =
        set Pool = option{sequence_pool{Devices := Sequences, Free := for (I := 0..Sequences.Length - 1) { I }}}
        PressSubscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], P := Pool?):
            spawn{P.PlayFor(Player)}
```

同じシーケンスを参照するデバイス（Affect = Instigator）を、人数分並べます。空いている番号のプールから貸し出して`Play(Player)` / `Stop(Player)`し、退出したら返してもらいます。deferで返却すれば、取りこぼしません。

注意したいのは**StoppedEventの取り違え**です。引数なしのStoppedEventを1つのハンドラで受けて、「最初に見つかった使用中のもの」を解放すると、別の人の分を解放してしまいます。サンプルのようにデバイスごとに待つか、番号を束縛したハンドラを用意してください。

### 3の続き: 途中参加者を経過秒で合流させる

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 置き場所: レベルに 1 つ置くデバイス。途中参加者を、経過秒に合わせて再生中のシーケンスへ合流させる
# PlayerSequences は同じシーケンスを参照する人ごとのデバイス（Affect = Instigator）
late_join_sync_device<public> := class(creative_device):
    @editable
    PlayerSequences:[]cinematic_sequence_device = array{}
    @editable
    MaxLateSeconds:float = 30.0
    var StartSeconds:float = 0.0
    var Free:[]int = array{}

    OnBegin<override>()<suspends>:void =
        set StartSeconds = GetSimulationElapsedTime()
        set Free = for (I := 0..PlayerSequences.Length - 1) { I }
        JoinSubscription := GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
        defer:
            JoinSubscription.Cancel()
        Sleep(Inf)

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

人ごとのデバイスのプールから1台割り当てて、`Play(Player)`の後に`SetPlaybackTime(経過秒)`で位置を合わせています。開始から時間が経ちすぎていた場合は、合流させません。

### 4. 自分でStopした通知を区別する

自分で止める処理は1つの関数にまとめておきます。停止した直後の短い猶予時間に来たStoppedEventは、無視してください。

### 5. 1本のシーケンスに状態をフレーム別にベイクし、Pauseで固定する

区画ごとの照明などは、1本のシーケンスの別々のフレームに焼き込んでおきます。区画に入ったら`Pause(Agent)` → `SetPlaybackFrame(Frame)`で、その人にだけ反映します。

割り当てるときは、`Stop()`してから`Play(Player)`して、前に使っていた人の状態をリセットします。リスポーン（`player_spawner_device.SpawnedEvent`）では既定に戻してください。区画の境界が重なる場合、Exitは「今の区画の番号と一致したときだけ」処理します。テストセッションでは、開始時点でもうプレイヤーがいるので、`GetPlayers()`で手動で初期化します。

### 6. Data Layer

Desired StateやPrerollは、シーケンスのData Layerトラック側で設定します。Verse側は「最初の1人が入ったらPlay、最後の1人が抜けたらStop」だけです。この形はビルドまでしか確かめていません。

ForceKeepStateで残ったData Layerを外すには、`desiredState = Unloaded`のシーケンスを別に用意してPlayします。

### 7. カメラカットの終端

CineCameraのシーケンスは、最後のフレームの後で通常カメラに戻ります。カメラをそのまま保ちたい場合は、最後のカットを長くしてください。

### 8. プレイヤー参照デバイスのマネキンをシーケンスで動かす

マネキン（`Creative_Mannequin_C_<N>`）は、エディタを開くたびに作り直されて番号が変わります。サーバーでは順番も違うかもしれません。なので、マネキンの名前に直接バインドすると、1人しか動かない、または誰も動かないことになります。

正しいバインドは、「参照先＝プレイヤー参照デバイス / 種類＝`Creative_Mannequin_C`」です（UEFNでドラッグして作る形です）。Pythonの`add_possessable`でマネキンやデバイスを足すと、別の形になります。うまくいかないときは、「Epicの不具合で無理」と決めつけず、動いている別のプロジェクトのバインドと比べてみましょう。

### 9. 既定UnloadedのData Layerに人を移すときの順序と、途中退出

区画を既定UnloadedのData Layerに置いて、「開始地点へ移す → 読み込む」の順にしたことがあります。サーバーに床の当たり判定がまだ無い間に、プレイヤーが落下しました。

**先に読み込みを始めて、読み込み終わるまで待ってから移してください**。読み込みには、プレイヤーごとのシーケンスデバイス（再生対象はinstigatorのみ、状態は保持）を使います。読み込めているかは、上空にテレポートして撮影すれば分かります（読み込まれていなければ床をすり抜けます）。

途中退出にも注意です。「視認性＝発信者のみ」の設定でも、退出した人の画面からData Layerを外す処理が、残った人にも効いて落下させました。**読み込みは個別、外すのはその機能が終わるときに全員分まとめて**にすると、残った人は落ちませんでした。途中で抜けた人の画面に、終了まで中身が残るのは割り切ります。

また、Verseの修正とレベルのData Layer設定は、セットで扱ってください。Verseだけ巻き戻して設定を残すと、本番で落下します。

### 10. シーケンス欄は`SetClassicDeviceOption`で書けない: ObjectToolsetを使う

SetClassicDeviceOptionでシーケンス欄を指定すると、「not an allowed value（Allowed values空）」で拒否されます（refPathの形式を変えても同じです）。`EditorToolset.ObjectToolset.SetProperties`のSequenceプロパティ（refPath指定）なら直接書けて、既存のデバイスと同じ値で読み戻せます。

```text
SetProperties(instance=<device>, values='{"Sequence":{"refPath":"/Game/<フォルダ>/LS_X.LS_X"}}')
```

視認性や完了状態など、ほかの設定はClassicDeviceOptionで書けます。MCPからデバイスの配列を書くと、Sequence型のプロパティで失敗しやすいです。

### 11. 途中参加者・人ごと再生の作り方

ここで紹介する作り方は、ビルドまでしか確かめていません。

すでに終わったシーケンスの終了状態（KeepState）は、途中で入った人には復元されません。発信者のみのデバイスを1人1台割り当てて、`Play(Player)`の直後に`GoToEndAndStop(Player)`で最終状態を見せてあげましょう。デバイスはタグで集めて人数分のプールにし、退出やラウンドの境目で返します。

人ごとに曲を合わせるときは、チーム変更方式（見る人をチームに移して、視認性を「発信者のチーム」にする）に注意が必要です。チームを外れた人の画面にシーケンスの位置が届かず、曲がぷつぷつループする疑いがあります。

「全員用アニメ1台＋音だけInstigator Onlyの複数台」に作り直すのがオススメです。見始めた人に音専用のデバイスを1台割り当て、`Play(Player)` → `SetPlaybackTime`でメインの秒に合わせます。止めるときは`GoToEndAndStop(Player)`で終えて、デバイスを返してください。

再同期の方式（restart_at_frame / set_frame / set_timeなど）を一定間隔で切り替えて、録画を聞き比べる確かめ方も使えます。

### 12. `GetSequenceLength()`（v43.00で追加）とData Layerトラックの既知の報告

`cinematic_sequence_device.GetSequenceLength()`が使えます。Data Layerを読み込むときは、読み込み用シーケンスの長さを、ロード画面の長さに足してください。デバイスはInstigatorのみ（対象の人の画面だけが読み込みます）、`FinishCompletionStateOverride = ForceKeepState`にします。空いているデバイスを人ごとに割り当てて、長さが過ぎたら空けます。人が抜けるときに読み込んだData Layerを外すのは、結果画面を見終えてからにします。この読み込みの作りは設計だけで、まだ試していません。

キャラクターデバイスはData Layerに入れられません（v43で確認）。初期状態UnloadedのData Layerに入れたアセットは、読み込む仕組みが無いと、ゲーム中は出てきません。

公開のフォーラムには、こんな報告もあります。データレイヤートラックで「2回目以降のオンで数フレーム見えて消える」（FORT-1167009、報告時点で未修正）というものや、「データレイヤーはサーバー単位で全員に効く」というものです。曲の鳴り直しや、Instigator Onlyのシーケンスが2ラウンド目以降に流れない件も未修正で、確かな回避策は見つかっていません。

また、キャラのFortniteアニメは、エディタでは止まって見えても、セッションでは動くものがあります（[SequencerSessionBehavior](SequencerSessionBehavior.md)）。

### 13. 物の動きは全員用のシーケンス、視点はカメラデバイスで人ごとに切り替える

物を動かすシーケンスはEveryoneで流して、視点だけを固定点カメラデバイスの`AddTo(Player)` / `RemoveFrom(Player)`で切り替える、という作り方もできます（2025年の公開情報で、まだ確かめていません）。そのシーケンスにCamera Cuts（カメラカット）トラックが残っていると、視点がシーケンスのカメラに固定されます。保存の前に消しておいてください。

### 14. 再生中のシーケンスのカメラは、親のpropを動かすと付いてくる

2023年の公開情報では、シーケンスが使うカメラを小道具に親子付けして、再生中にVerseで動かすと、画面も一緒に動いたそうです。ただ、動きはカクついたとされています。追従や巡回のカメラは、先にScene Graphカメラ（[SceneGraphCamera](SceneGraphCamera.md)の4・5）で作れないか考えてみてください。

## やってしまいがちなこと

InstigatorOnlyのデバイスに引数なしの`Play()`を呼んでも、効きません。プールの解放を引数なしの共通StoppedEventハンドラですると、別の人の分を解放してしまいます。

ループ再生のシーケンスはStoppedEventが来ないので、終了をそれで待たないでください。

## 確認したこと
- 片側だけ確認: ページ全体は、実機とビルドでの記録です。コードはv44.00で型チェック済みです。
- 片側だけ確認（v43.10実機）: 9の内容。
- 片側だけ確認（v43.12エディタ）: 10の内容。
- v43で確認: 12のキャラクターデバイスをData Layerに入れられないこと。
- 未検証: 6のData Layerの切り替え（ビルドまで）。
- 未検証: 11の作り方（ビルドまで）。
- 未検証: 12のロード画面に長さを足す作り（設計のみ）と、フォーラムの報告（自分では確認していません）。
- 未検証: 13（2025年の公開情報）。
- 未検証: 14（2023年の公開情報）。

## 関連
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CameraDevices](CameraDevices.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
