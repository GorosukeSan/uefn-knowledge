# プレイヤーのテレポート・向き変更・スタシス

> 要約: テレポートが効かない、流される、空中で浮く、視点まで回る。そんなときの移し方の選び方と、成功の確かめ方をまとめました。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

## ここでつまずきやすい

プレイヤーを区画の間で移す、演出で固定する、向きを変える、といった処理は思ったより素直に動きません。位置を書き換えるだけだと移動前の速度や空中状態が残り、到着点から流されたり、空中で固まったりします。

TeleportToは、成功を返しても高さが変わらない、NPCと重なって失敗する、ということがあります。ジャンプや移動中のSetGlobalTransformは、サーバーでは効いても画面に残ることがあります。

それに、`fort_character`には体の向き（yaw）だけを変えるAPIもMoveToもありません。地面にいるキャラや物理OFFのキャラには、SetLinearVelocityが効きません。

### 1. 方法の使い分け

対象と距離で使い分けます。ただ、全体の結論はまだ出ていません（要確認）。

| 対象・状況 | 方法 |
|---|---|
| 物理prop（距離を問わない） | `SetGlobalTransform`。`TeleportTo`は成功を返しても動かないことがあります（[PhysicsPropControl](PhysicsPropControl.md)の3） |
| プレイヤーのキャラ・近距離 | 先に`FortCharacter.TeleportTo[Pos, Rot]`（failable）を呼んで位置差で検証し、失敗したときだけキャラのentityに`SetGlobalTransform` |
| プレイヤーのキャラ・遠距離（遠い区画への入場・演出の終わり・区画間・倒れた人の復帰） | entityの`SetGlobalTransform`で位置を先に書き、0.3秒後に150cm以上離れたままなら`TeleportTo`で移し直します |
| スタシス中に段階的に落とす・`TeleportTo`で高さが変わらない | キャラのentityに`SetGlobalTransform`を数ステップ書き込みます |
| 観戦中（キャラ無し） | `Agent.Respawn(Pos, Rot)`。v44.00からは`/Verse.org/SpatialMath`の`Agent.Respawn(Transform)`も使えます（[EliminationRespawnAndEndCondition](EliminationRespawnAndEndCondition.md)） |
| 向きだけ変える（体とカメラ） | 今の位置へ`TeleportTo[CurrentPos, NewRot]`。視点も回ります（9の(a)） |
| 位置だけ移す（視点は変えない） | `TeleportTo`の向きに今の視点を渡します（`GetViewRotation()`、v44.00からは`GetGlobalViewTransform().Rotation`も。9の(a)） |

近距離の行はUEFNでまだ確認していません。遠距離の行は近距離の行と順番が食い違っていて、こちらも実機では見ていません。

entityの位置とキャラ本体の位置がずれるケースもあって、entityの書き換えだけではキャラが移らない場面もありました。両方の方式を選べるようにして、到着後の位置をログで確認しましょう。なお、TeleportToで指定した向きは、後から呼ぶSetGlobalTransformに上書きされます。

`fort_character.TeleportTo`と`fort_vehicle.TeleportTo`には、v44.00で`/Verse.org/SpatialMath`の`vector3` / `rotation`を取る多重定義が入りました。そのため、entityの`GetGlobalTransform()`の値を、`Temporary/SpatialMath`へ変換せずにそのまま渡せます。`fort_character.GetGlobalViewTransform()`も同じ型で、視点の位置と向きを返します。

`/UnrealEngine.com/Temporary/SpatialMath`はv44.00で非推奨とされているので、新しいコードは`/Verse.org/SpatialMath`版を使いましょう。

SetGlobalTransformの説明（digest）には、もう1つ注意があります。キャラクターの移動のように、Scene Graphの外が動かしているtransformは、`<predicts>`でクライアントから書いても後でサーバーの値に直されます。プレイヤーの位置は`<predicts>`から書かないでください。

#### entityのtransformを渡して移す

（型チェック済み・v44.00。実行時は未検証）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# v44.00: entity の transform をそのまま渡す
MoveToMarker<public>(Char:fort_character, Marker:entity)<transacts><decides>:void =
    T := Marker.GetGlobalTransform()
    Char.TeleportTo[T.Translation, T.Rotation]

# 呼び出し側: 失敗した場合の扱いはここで決める
teleport_arrive_component<public> := class<final_super>(component):
    Arrive(Agent:agent, Marker:entity):void =
        if (Char := Agent.GetFortCharacter[], MoveToMarker[Char, Marker]) {}
        else:
            Print("移せなかった")
```

目印のentityのtransformを、そのままTeleportToに渡すサンプルです。失敗した場合の扱いは、呼ぶ側で決めます。

移し方の順番には、まだ決着がついていない点があります。v43.00のセッションで、キャラのentityへの`SetGlobalTransform`だけで移す方式が4地点とも失敗して、入場処理が取り消されました。v43以降は「`TeleportTo[]`を先に、位置差で検証して、失敗時だけentityを書く」を既定にして、到着位置をログに出します。これは1セッションの観測で、未検証です。旧方式だけの箇所は、grepで洗い出しておきます。

一方で、v43.10以降の遠距離の移動では、逆の順に統一した実装もあります。TeleportToが先だと黒いフェードと「再配置中」が出るためです。entityの位置を先に書いて、0.3秒後に150cm以上離れたままなら移し直す共通関数にしました（移らなかったときだけログを出します）。

ただし、黒いフェードはコードのコメントに書かれた理由で、実機で確認した記録はありません（要確認）。v43.00の「entityの書き換えだけでは失敗」とも食い違います。v43.10以降か、遠距離かで使い分けるのが妥当で、どちらが安定するかはこれから確かめることです。

この順で使う場合は、移した直後の0.3秒は、まだ移っていない人が元の場所にいる点に注意してください。大きな移動には、ロード画面を1秒挟む共通の入口を作ると安心です。リスポーンや強制移動の通知で閉じられても、出し直せるようにしておきます。

### 2. 到着直後は短時間スタシスで勢いを消す

到着した直後に`PutInStasis`して、少し後で`ReleaseFromStasis`します。物理OFFでも有効です。

プレビュー台のように固定したい演出は、次の順です。

1. スタシス（AllowFalling=false）をかける
2. 次のフレームで解除する
3. `IsOnGround[]`を上限付きで待つ
4. 水平のずれが閾値以上なら、着地した高さのまま立ち位置へ戻す
5. 固定する

空中で固定すると、浮いたままになるためです。この着地待ちの手順は設計だけで、実機では確かめていません。

### 3. テレポートの成功を位置差で検証し、失敗時は代替地点

（型チェック済み・v44.00。実行時は未検証）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# 戻り値: 移動に成功した候補があれば true
# 型に注意: Targets は /Verse.org/SpatialMath の transform、Char.GetTransform() は /UnrealEngine.com/Temporary/SpatialMath（cm）。
# 単位の違う 2 つの型を混ぜていて、しきい値 500 は後者（cm）に合わせた値
TryTeleport<public>(Char:fort_character, Targets:[]transform)<suspends>:logic =
    for (T : Targets):
        Before := Char.GetTransform().Translation
        if (Char.TeleportTo[T.Translation, T.Rotation]) {}
        Sleep(0.2)
        After := Char.GetTransform().Translation
        Dx := After.X - Before.X
        Dy := After.Y - Before.Y
        Dz := After.Z - Before.Z
        if (Dx * Dx + Dy * Dy + Dz * Dz >= 250000.0):   # 500 cm の 2 乗
            return true
    false

# 呼び出し側: 全候補で失敗したら入場自体を取り消す
EnterStage<public>(Agent:agent, Targets:[]transform)<suspends>:void =
    if (Char := Agent.GetFortCharacter[]):
        Succeeded := TryTeleport(Char, Targets)
        if (Succeeded = false):
            Print("全候補で失敗したので入場を取り消す")
```

移す前の位置を覚えて、テレポートの0.2秒後にどれだけ動いたかを見るサンプルです。動いた距離が閾値未満なら失敗とみなして、次の候補地点を試します。閾値は例えば500cmで、0.2秒で歩きやダッシュで動ける約2mより十分大きい値です。

到着点が元から近い場合は、判定できないのでログだけ出します。全候補で失敗したら、入場そのものを取り消してください。「区画Aにいるのに区画Bの状態だけ付く」という食い違いを防げます。

戻り地点がふさがっているときは、周囲の8方向へずらして再試行し、移し終えるまで区画を空けません。着地点にNPCスポナーが重なっていると毎回失敗するので、着地点の近くにはNPCを置かないでください。リスポーン直後はCharacterがまだ有効でないことがあるので、0.1秒ずつ最大10回リトライします。

### 4. 向きの変更

今の位置へ`TeleportTo`すると、体とカメラのyawが変わります。体はサーバーですぐ変わりますが、カメラは数フレーム遅れて追いつきます。

遅れて返るGetViewRotationを毎フレームの基準にすると、補正がぶれてカクつきます。使うのは開始時の値だけにして、後は自分のyawを補間で進めましょう。

空中で行うと落下が止まって滞空するので、着地を待ってから行います。空中で毎フレームTeleportToすると、落下が打ち消されて浮きます。

### 5. スタシスの挙動

スタシス中は、足場が消えても落ちません。床が抜ける演出は、次の床へTeleportToで移して表現します。

スタシスをかけた直後にTeleportToを呼ぶと失敗します（9の(c)）。スタシス中に向きを変える場合は、解除、TeleportTo、すぐ再固定を同じフレームで行います（v44.00の時点で未検証）。同じフレームで再生したアニメはInterruptedになるので、0.1秒遅らせて再生してください。

`stasis_args`は用途で使い分けます。撮影や固定視点の最中は、`{AllowTurning:=false, AllowFalling:=false, AllowEmotes:=false}`にします（`AllowTurning:=false`ならカメラも止まります）。見学中は、回転とエモートを許可します。

スタシス中でも、`input_action`のMove / Jump / CrouchのイベントはVerseに届きます。そのため、キャラクターをスタシスで止めて隠し、入力で乗り物やドローンのpropを動かせます（[PhysicsPropControl](PhysicsPropControl.md)）。

ただ、ボタンのあるWBPのような入力を受け取るUIを出している間は、入力イベントが届きませんでした（0件）。また、カメラが切り替わっていないと、GetViewRotationはずっと同じ値です。

### 6. 速度で動かす前に浮かせる

地面にいるキャラに速度を入れても動きません。先にキャラのentityを`SetGlobalTransform`で数十cm持ち上げてから、`SetLinearVelocity`してあげます。物理OFFのキャラには、何も起きません。

### 7. Skydive Volumeでの打ち上げ

`launchVelocity`はスカラーで、地上から入ったときだけ効きます。立ったまま有効化しても、スカイダイブ中に入っても上がりません。一度スカイダイブを止めて、BigJumpなどで1回浮かせてから、少し遅れてVolumeで受けます。

`pushForce`はローカル+Zで、Volumeの回転に従います。`zoneWidth/Depth`の軸の対応は、1台のboundsで実測してから配置を計算してください。

勝手に起動する場合は、Triggerが「踏むと反応」のままか、EnabledOnPhaseがGameplay Onlyのままになっていないかを確かめます。柱全体を覆うと、スカイダイブ中に自分で下へ潜れるので、待たせたい高さだけを覆います。

### 8. 複数の場所から掛け外しするスタシスは「理由つきの持ち主」にまとめる

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Characters }

stasis_reason<public> := enum{Preview, FixedView, Cutscene}

stasis_owner<public> := class:
    var Reasons<private>:[agent][]stasis_reason = map{}

    # 入口: 理由を足して、固定を反映する
    Add<public>(Agent:agent, Reason:stasis_reason):void =
        Current := GetReasons(Agent)
        if (set Reasons[Agent] = Current + array{Reason}) {}
        Apply(Agent)

    # 出口: 自分の理由だけ外す。ほかの理由が残っていれば固定は続く
    Remove<public>(Agent:agent, Reason:stasis_reason):void =
        Rest := for (R : GetReasons(Agent), R <> Reason) { R }
        if (set Reasons[Agent] = Rest) {}
        Apply(Agent)

    GetReasons<private>(Agent:agent)<transacts>:[]stasis_reason =
        if (Found := Reasons[Agent]):
            Found
        else:
            array{}

    Apply<private>(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (GetReasons(Agent).Length > 0):
                Character.PutInStasis(stasis_args{})
            else:
                Character.ReleaseFromStasis()

# 呼び出し側: 持ち主は component が 1 つだけ持ち（全員ぶんを map で管理）、掛け外しは全箇所ここを通す
preview_stand_component<public> := class<final_super>(component):
    StasisOwner:stasis_owner = stasis_owner{}

    # 誰が呼ぶか: プレビュー台に入った・出たときのハンドラ
    EnterPreview(Agent:agent):void =
        StasisOwner.Add(Agent, stasis_reason.Preview)

    ExitPreview(Agent:agent):void =
        StasisOwner.Remove(Agent, stasis_reason.Preview)
```

9か所が直接スタシスを掛け外ししていたため、後から外した側が、別の理由の固定まで外してしまう抜けがありました。

そこで、理由ごとに登録する持ち主を1つ作ります。理由が1つでも残っていれば固定、0になったら解除する形で、全箇所をここ経由にします。HUDを隠す理由の管理と同じ型です。入口で付けた理由は覚えておいて、出口で必ず外してください。

### 9. 到着点・順序・視点の追加の落とし穴

(a) TeleportToは向きのyawとpitchを適用するので、視点（カメラ）も回ります。「カメラの方を向かせる」つもりで使うと、視点も同じ向きになりました。三人称カメラが真後ろ（壁ぎわ）へ回って縮んだ形です。位置だけ移す場合は、向きに今の視点を渡します。

また、v44.00の不具合修正で、プレイヤーのキャラクターのentityに`SetGlobalTransform`をかけると視点も回るようになりました。v43.xでは「体の向きだけ変えるならentityの`SetGlobalTransform`」という使い分けができましたが、もう成り立たないと考えられます（未検証。実機では見ていません）。視点を残したいときは、書き込むtransformの向きを今の視点に合わせるか、カメラデバイスやScene Graphカメラで視点を別に固定します。

(b) 到着点がコリジョン付きの箱の中だと、TeleportToが毎回失敗します。実例では、スタンドを囲む大きな箱（QueryOnly）の内側が立ち位置になっていました。v43.00より前は`SetGlobalTransform`が当たり判定を無視して置けていたので、隠れていた形です。

背景用の箱はNoCollisionにします。キャラが固定される場所なら、床が無くても立てます。キャラを毎フレーム`TeleportTo`で追わせる乗り物の台も、NoCollisionにしないと乗っている間に当たり続けて揺れます。

(c) `PutInStasis`の直後の`TeleportTo`は失敗します。2回目は成功しても、高さが前のままでした。先に移動してから`PutInStasis`してください。着地後に目標の高さと50cm以上違う場合は、立ち位置へ置き直す補正を足しました。

(d) 「対象区画のVolumeの中にいる人だけ移す」設定は、Volumeの判定が0人だと誰も送られません。対象が0人だった旨のログが出ました。全員を対象にする設定の方が安全です。

通路にいる人が、演出終了時のテレポートから漏れる問題もありました。演出の開始で見えない壁を出し、その間に通路の人を区画内へ移して、終了で壁を消す形にしました。見えない板の範囲が狭いと、浮いていた人が足元の床を失って落ち、演出から外れます。

(e) 「受け付けた」を返すなら、必ず移し終えてください。椅子ごとのテレポートを「予定を覚えるだけ」にして成功を返す入口は危険です。同じ合図で段階の切り替えのような別の処理が走ると、実行前に予定が捨てられます。乗り物だけ移って、人が置き去りになりました（順序はログのミリ秒で確かめました）。

呼ぶ側が「そのまま / 目的地で着地 / 目的地で降ろす」を選び、受け付けたら必ず移し終えます。この約束を入口のコメントに書いて、直接テレポートしている箇所も入口経由にします。

(f) `TeleportTo`で区画間を移した直後だけ、パワーアップデバイスの見た目（`visual_effect_powerup_device`）が外れて原点に落ちる、という疑いがあります（未検証）。`SetGlobalTransform`の移動では外れません。フォーラムに「原点から遠いと外れる」という報告はありますが、TeleportToの報告はありません。0.5秒待ってClear、Pickupで付け直すと、一人称の処理が外した頭装備まで復活したので、取り消しました。

(g) TeleportToで少しずつ動かすとカクつきます。滑らかな移動は[CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)の3を見てください。

### 10. テレポーターデバイス（`teleporter_device`）で移すとき

`teleporter_device`の`Teleport(Agent)`は「このデバイスの所へ移す」です。`Activate(Agent)`は「このデバイスに入ったときと同じく、ターゲットグループへ移す」です。どちらも戻り値は`void`なので、失敗に気付けません。挙動はまだ確認していません。

到着点が物や人でふさがっていると、移らないことがあります。同じテレポーターへ同時に移せるのは2人程度だった、という報告もあります。大人数なら到着点を分けるか、`fort_character.TeleportTo[]`（failable）と3の位置差の確認を使いましょう。

相対位置を保ったまま移したい場合は、2台とも効果範囲を0.1のように0より大きくします。そして「相対的な位置を維持」をオンにして、移動元を`Activate`（「起動」）で動かします。`Teleport`（「テレポート」）や範囲0では相対移動にならなかった、という報告があります。範囲内にいる他のプレイヤーも一緒に移ります。

### 11. ほかの人と同期するエモート中は`TeleportTo`を避ける

複数人で同期するエモートの最中に`TeleportTo`を呼ぶと、Verseが止まったという報告があります。今の版で直っているかは未検証です。移動の直前に同期エモート中の人がいそうな島では、この組み合わせを実機で一度試してください。

## やってしまいがちな書き方

毎tick`TeleportTo`で持ち上げると、画面がガクガクします。到着点をコリジョンのある箱の内側にしたり、`PutInStasis`の直後に`TeleportTo`したりすると失敗します。テレポートは、戻り値だけで成功とみなさないでください。

演出用メッシュのコリジョンをQueryOnlyにしておくのも避けましょう。キャラの移動では壁扱いになって到着点から弾き出されるので、NoCollisionにします。

## 確認したこと
- 型チェックのみ（v44.00）: 1・3・8のサンプル。1と3は実行時の動きが未検証です。
- 片側だけ確認（v43.10実機）: 1の物理propの行、5の入力イベントがスタシス中も届くこと。
- 片側だけ確認: 1のスタシス中の段階的な移動（ページ全体の目安）。
- 片側だけ確認（修正後にユーザーが確認）: 向きだけ変える方法、位置だけ移す方法、9の(a)の視点が回ること。
- 片側だけ確認（v43.10ビルド。実機はプレビュー台のみ）: 8の理由つきの持ち主。
- 片側だけ確認（失敗ログと、当たり判定を変えた後の復旧）: 9の(b)。
- 片側だけ確認（ログで1回目が失敗、順序の入れ替え後に成功）: 9の(c)。
- 片側だけ確認（v43.10実機ログ）: 9の(e)。
- digestの宣言やリリースノートの内容（v44.00）: TeleportToの多重定義、`<predicts>`の扱い、Respawnの多重定義、entityへの書き込みで視点が回る修正。
- 要確認: 1の全体の結論と、遠距離で先にSetGlobalTransformを使う順番。
- 未検証: 1の近距離の使い分け（v43.00の1セッションの観測1件が根拠）。2の着地待ちの手順。5のスタシス中の向き変更。9の(a)の体だけ回す使い分けと、9の(f)。10の挙動。11の直っているか。

## 関連
- [PhysicsPropControl](PhysicsPropControl.md)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)
- [EliminationRespawnAndEndCondition](EliminationRespawnAndEndCondition.md)
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
