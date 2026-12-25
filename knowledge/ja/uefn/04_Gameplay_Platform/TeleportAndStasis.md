# プレイヤーのテレポート・向き変更・スタシス

> 要約: テレポートが効かない、流される、空中で浮く、視点まで回る。そんなときの移し方の選び方と、成功の確かめ方をまとめました。
> 対象: UEFN v44.00

## ここでつまずきやすい

プレイヤーを区画の間で移す、演出で固定する、向きを変える、といった処理は思ったより素直に動きません。位置を書き換えるだけだと移動前の速度や空中状態が残り、到着点から流されたり、空中で固まったりします。

TeleportToは、成功を返しても高さが変わらない、NPCと重なって失敗する、ということがあります。ジャンプや移動の途中でSetGlobalTransformを呼ぶと、サーバーでは位置が変わっても、画面には前の姿が残ることがあります。

それに、`fort_character`には体の向き（yaw）だけを変えるAPIもMoveToもありません。SetLinearVelocityは物理がオフの島では効かず、地面にいるキャラを横へ飛ばそうとしてもすぐに止まります。

### 1. 方法の使い分け

対象と距離で使い分けます。

| 対象・状況 | 方法 |
|---|---|
| 物理prop（距離を問わない） | `SetGlobalTransform`。`TeleportTo`は成功を返しても動かないことがあります（[物理creative_propをVerseで動かす](PhysicsPropControl.md)の3） |
| プレイヤーのキャラ・近距離 | 先に`FortCharacter.TeleportTo[Pos, Rot]`（failable）を呼んで位置差で検証し、失敗したときだけキャラのentityに`SetGlobalTransform` |
| プレイヤーのキャラ・遠距離（遠い区画への入場・演出の終わり・区画間・倒れた人の復帰） | まず`TeleportTo`を試します。entityの`SetGlobalTransform`で位置を先に書き、0.3秒後に150cm以上離れたままなら`TeleportTo`で移し直す方法もあります |
| スタシス中に段階的に落とす・`TeleportTo`で高さが変わらない | キャラのentityに`SetGlobalTransform`を数ステップ書き込み、着いた高さを確かめます |
| 観戦中（キャラ無し） | `Agent.Respawn(Pos, Rot)`。v44.00からは`/Verse.org/SpatialMath`の`Agent.Respawn(Transform)`も使えます（[撃破・リスポーン・観戦と終了判定](EliminationRespawnAndEndCondition.md)） |
| 向きだけ変える（体とカメラ） | 今の位置へ`TeleportTo[CurrentPos, NewRot]`。視点も回ります（9の(a)） |
| 位置だけ移す（視点は変えない） | `TeleportTo`の向きに今の視点を渡します（`GetViewRotation()`、v44.00からは`GetGlobalViewTransform().Rotation`も。9の(a)） |

行き先は、床の高さに合わせます。床から浮いた場所へ移すと、どの関数でも出発した側へ引き戻されることがあります（下の例の後で説明します）。到着後の位置もログで確認しましょう。なお、TeleportToで指定した向きは、後から呼ぶSetGlobalTransformに上書きされます。

`fort_character.TeleportTo`と`fort_vehicle.TeleportTo`には、v44.00で`/Verse.org/SpatialMath`の`vector3` / `rotation`を取るオーバーロードが入りました。そのため、entityの`GetGlobalTransform()`の値を、`Temporary/SpatialMath`へ変換せずにそのまま渡せます。`fort_character.GetGlobalViewTransform()`も同じ型で、視点の位置と向きを返します。

`/UnrealEngine.com/Temporary/SpatialMath`はv44.00で非推奨とされているので、新しいコードは`/Verse.org/SpatialMath`版を使いましょう。

SetGlobalTransformの説明（digest）には、もう1つ注意があります。キャラクターの移動のように、Scene Graphの外が動かしているtransformは、`<predicts>`でクライアントから書いても受け付けられません（v44.10）。プレイヤーの位置は`<predicts>`から書かないでください。

#### entityのtransformを渡して移す

（型チェック済み・v44.00）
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

位置を移すときは、まず`TeleportTo[]`を使い、着いた位置を確かめます。`TeleportTo[]`も失敗することがあるので、近距離では、先に`TeleportTo[]`を呼んで位置の差で確かめ、失敗したときだけentityの位置を書き換える順を基本にします。到着位置はログに出しましょう。

行き先が床から浮いていると、引き戻されます。v44.10で、止まっているキャラを横へ2m・10m・50m移して比べました。床と同じ高さなら、`TeleportTo`（33回）でも`SetGlobalTransform`（36回）でも、3秒後まで行き先に残りました。ところが行き先を1m浮かせると、どちらも0.1秒ほどで出発した側へ引き戻されました。2mの移動では15回ずつ試して一度も行き先に残らず、10mと50mの移動でも、最大で1.5mほど手前になりました。`SetGlobalTransform`は、5cm浮かせただけでも同じでした。

行き先の高さを床に合わせられないときは、着地を待ってから、その高さのまま横だけもう一度`TeleportTo`します。2m・10m・50mを3回ずつ試すと、すべてずれが直りました。

遠距離の移動では、逆の順で移す方法もあります。entityの位置を先に書いて、0.3秒後に150cm以上離れたままなら`TeleportTo`で移し直す共通関数を作り、移らなかったときだけログを出します。この順で使う場合は、移した直後の0.3秒は、まだ移っていない人が元の場所にいる点に注意してください。

上のv44.10の記録は、止まっているキャラを移したときのものです。移動中や演出の終わりでも同じになるとは限らないので、0.3秒後に近くにいても、1秒ほどたってからもう一度位置を見ておくと安心です。

遠くへ移すときは、ロード画面を1秒挟んでから移す共通の関数を作っておくと安心です。リスポーンや強制移動の通知でロード画面が閉じられても、出し直せるようにしておきます。

### 2. 到着直後は短時間スタシスで勢いを消す

到着した直後に`PutInStasis`して、少し後で`ReleaseFromStasis`します。物理OFFでも有効です。

プレビュー台のように固定したい演出は、次の順です。

1. スタシス（AllowFalling=false）をかける
2. 次のフレームで解除する
3. `IsOnGround[]`を上限付きで待つ
4. 水平のずれが閾値以上なら、着地した高さのまま立ち位置へ戻す
5. 固定する

空中で固定すると、浮いたままになるためです。

### 3. テレポートの成功を位置差で検証し、失敗時は代替地点

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# 戻り値: 移動に成功した候補があれば true
# 型に注意: Targets は /Verse.org/SpatialMath の transform、Char.GetTransform() は /UnrealEngine.com/Temporary/SpatialMath の transform。
# 単位はどちらも cm で、違うのは軸の表し方。移す前と後は同じ型どうしで比べている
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

スタシスをかけた直後にTeleportToを呼ぶと失敗します（9の(c)）。スタシス中に向きを変える場合は、解除、TeleportTo、すぐ再固定を同じフレームで行います。同じフレームで再生したアニメはInterruptedになるので、0.1秒遅らせて再生してください。

`stasis_args`は用途で使い分けます。撮影や固定視点の最中は、`{AllowTurning:=false, AllowFalling:=false, AllowEmotes:=false}`にします（`AllowTurning:=false`ならカメラも止まります）。見学中は、回転とエモートを許可します。

スタシス中でも、`input_action`のMove / Jump / CrouchのイベントはVerseに届きます。そのため、キャラクターをスタシスで止めて隠し、入力で乗り物やドローンのpropを動かせます（[物理creative_propをVerseで動かす](PhysicsPropControl.md)）。

ただ、ボタンのあるWBPのような入力を受け取るUIを出している間は、入力イベントが届きませんでした（0件）。また、カメラが切り替わっていないと、GetViewRotationはずっと同じ値です。

### 6. 速度で動かす前に浮かせる

`SetLinearVelocity`が効くのは、島設定の「物理演算を有効化」がオンの島だけです。オフの島では、持ち上げてから速度を入れても動きません。

地面にいるキャラを横へ飛ばすときは、先に50cmほど持ち上げて、続けてすぐ速度を入れます。v44.10で前へ8m/秒を入れると、地面のままでは約20cmで止まり、50cm持ち上げてからなら約1.8m動きました。持ち上げるのは`TeleportTo`でも`SetGlobalTransform`でも同じです。真上へ10m/秒なら、地面のままでも約1.9m上がりました。

### 7. Skydive Volumeでの打ち上げ

`launchVelocity`はスカラーで、地上から入ったときだけ効きます。立ったまま有効化しても、スカイダイブ中に入っても上がりません。一度スカイダイブを止めて、BigJumpなどで1回浮かせてから、少し遅れてVolumeで受けます。

`pushForce`はローカル+Zで、Volumeの回転に従います。`zoneWidth/Depth`がどの軸に対応するかは、1台だけ置いて実際の大きさ（bounds）を測り、それから配置を計算してください。

勝手に起動する場合は、Triggerが「踏むと反応」のままか、EnabledOnPhaseがGameplay Onlyのままになっていないかを確かめます。柱全体を覆うと、スカイダイブ中に自分で下へ潜れるので、待たせたい高さだけを覆います。

### 8. 複数の場所から掛け外しするスタシスは、理由を登録する1つのクラスで管理する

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

# 呼び出し側: stasis_owner は component が 1 つだけ持ち（全員ぶんを map で管理）、掛け外しは全箇所ここを通す
preview_stand_component<public> := class<final_super>(component):
    StasisOwner:stasis_owner = stasis_owner{}

    # 誰が呼ぶか: プレビュー台に入った・出たときのハンドラ
    EnterPreview(Agent:agent):void =
        StasisOwner.Add(Agent, stasis_reason.Preview)

    ExitPreview(Agent:agent):void =
        StasisOwner.Remove(Agent, stasis_reason.Preview)
```

あちこちで直接スタシスを掛け外しすると、後から外した側が、別の理由の固定まで外してしまいます。

そこで、理由ごとに登録して管理するクラスを1つ作ります。理由が1つでも残っていれば固定、0になったら解除する形で、全箇所をここ経由にします。HUDを隠す理由の管理と同じ考え方です。入口で付けた理由は覚えておいて、出口で必ず外してください。

### 9. 到着点・順序・視点の追加の落とし穴

(a) TeleportToは向きのyawとpitchを適用するので、視点（カメラ）も回ります。「カメラの方を向かせる」つもりで使うと、視点も同じ向きになります。位置だけ移す場合は、向きに今の視点を渡します。

また、v44.00のリリースノートによると、プレイヤーのキャラクターのentityに`SetGlobalTransform`をかけたときも、視点が回るようになりました。位置を移すときは、1のとおりまず`TeleportTo`を使います。entityに書く場面で視点を残したいときは、書き込むtransformの向きを今の視点に合わせるか、カメラデバイスやScene Graphカメラで視点を別に固定します。

(b) 到着点は、コリジョン付きの箱の中に置かないでください。v44.10のセッションで標準のcubeの中へ移すと、TeleportToは成功しますが、すぐ横か上へ押し出されました。

背景用の箱はNoCollisionにします。キャラが固定される場所なら、床が無くても立てます。キャラを毎フレーム`TeleportTo`で追わせる乗り物の台も、NoCollisionにしないと乗っている間に当たり続けて揺れます。

(c) `PutInStasis`の直後の`TeleportTo`は失敗します。2回目は成功しても、高さが前のままでした。先に移動してから`PutInStasis`してください。着地後に目標の高さと50cm以上違う場合は、立ち位置へ置き直します。

(d) 「対象区画のVolumeの中にいる人だけ移す」設定は、Volumeの判定が0人だと誰も送られません。全員を対象にする設定の方が安全です。

(e) 「受け付けた」を返すなら、必ず移し終えてください。移す予定を変数に入れただけで成功を返す関数は危険です。実際に移す前に別の処理が走ると、予定が捨てられて、その人が置き去りになります。

呼ぶ側が「そのまま / 目的地で着地 / 目的地で降ろす」を選び、受け付けたら必ず移し終えます。この決まりを関数のコメントに書いて、直接テレポートしている箇所も、その関数を通すようにします。

(f) TeleportToで少しずつ動かすとカクつきます。滑らかな移動は[キャラの飛行・ジャンプ制限・滑らかな移動の回避策](CharacterMovementWorkarounds.md)の3を見てください。

### 10. テレポーターデバイス（`teleporter_device`）で移すとき

`teleporter_device`の`Teleport(Agent)`は「このデバイスの所へ移す」です。`Activate(Agent)`は「このデバイスに入ったときと同じく、ターゲットグループへ移す」です。どちらも戻り値は`void`なので、失敗に気付けません。v44.00では、Disable中の`Teleport`と、行き先のリンクが無い`Activate`では、プレイヤーは動きませんでした。

到着点が物や人でふさがっていると、移らないことがあります。2023年に試したときは、同じテレポーターへ同時に移せるのは2人程度でした。大人数なら到着点を分けるか、`fort_character.TeleportTo[]`（failable）と3の位置差の確認を使いましょう。

相対位置を保ったまま移したい場合は、2台とも効果範囲を0.1のように0より大きくします。そして「相対的な位置を維持」をオンにして、移動元を`Activate`（「起動」）で動かします。2023年に試したときは、`Teleport`（「テレポート」）や範囲0では相対移動になりませんでした。範囲内にいる他のプレイヤーも一緒に移ります。

## やってしまいがちな書き方

毎tick`TeleportTo`で持ち上げると、画面がガクガクします。到着点をコリジョンのある箱の内側にすると、箱の外へ押し出されます。`PutInStasis`の直後の`TeleportTo`は失敗します。テレポートは、戻り値だけで成功とみなさないでください。

演出用メッシュのコリジョンをQueryOnlyにしておくのも避けましょう。キャラの移動では壁扱いになって到着点から弾き出されるので、NoCollisionにします。

## 関連
- [物理creative_propをVerseで動かす](PhysicsPropControl.md)
- [キャラの飛行・ジャンプ制限・滑らかな移動の回避策](CharacterMovementWorkarounds.md)
- [撃破・リスポーン・観戦と終了判定](EliminationRespawnAndEndCondition.md)
- [NPCスポナーとNPCの制御](NpcSpawnerDevices.md)
