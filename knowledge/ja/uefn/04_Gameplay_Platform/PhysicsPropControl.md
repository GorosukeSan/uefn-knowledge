# 物理 creative_prop を Verse で動かす（操縦・瞬間移動・接地と衝突の判定）

> 要約: physicsを有効にした`creative_prop`をVerseで操縦したら、行き過ぎる、瞬間移動しない、空中でまた跳べる、と困ったときの動かし方をまとめました。
> 対象: UEFN v43.10 ／ 確かさ: 片側だけ確認

## 先に知っておくこと

physicsを有効にしたcreative_propは、乗り物やドローン、後ろに連なる荷物、NPCのようにVerseから動かせます。physicsが無効な場合は、何も起きません（digestの説明文）。

使うのはGetLinearVelocity、SetLinearVelocity、ApplyLinearImpulse、ApplyForce、GetMass、SetDynamicです。`creative_object`のTeleportTo、SetGlobalTransformも使います。単位はm/s・kg・Nで、ベクトルは`/Verse.org/SpatialMath`の`vector3`（LUF）です。

一方で、SpawnPropや`creative_object.TeleportTo(Position, Rotation)`の位置はcmです。型も`/UnrealEngine.com/Temporary/SpatialMath`の方です。混ぜて使うときは変換してあげましょう（[01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)）。

もう1つ、物理の反映は1〜2フレーム遅れて、返ってくる速度も毎フレーム揺れます。そのため「目標との差を一気に埋める」「1フレームの差で判定する」という書き方をすると、発散したり誤判定したりします。

### 1. 操縦は「目標速度との差に比例した力」で寄せる

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

prop_steering_component<public> := class<final_super>(component):
    @editable
    var Prop<public>:?creative_prop = false
    # 1 秒あたりの応答の強さ（5〜8 が目安）
    @editable
    var Responsiveness<public>:float = 6.0
    @editable
    var TargetSpeed<public>:float = 5.0

    # 誰が呼ぶか: OnSimulate が一定間隔で Steer を呼ぶ
    OnSimulate<override>()<suspends>:void =
        if (SteeredProp := Prop?):
            Direction := vector3{Forward := 1.0, Left := 0.0, Up := 0.0}
            loop:
                Steer(SteeredProp, Direction * TargetSpeed, Responsiveness)
                Sleep(0.05)

    # 目標速度との差に比例した力で寄せる（差を一気に埋めない）。
    # 上下（Up）の差は 0 にして力へ入れないので、重力・衝突はそのまま効く。実行時の動きは確かめていない
    Steer(SteeredProp:creative_prop, TargetVelocity:vector3, Strength:float):void =
        Diff := TargetVelocity - SteeredProp.GetLinearVelocity()
        Horizontal := vector3{Forward := Diff.Forward, Left := Diff.Left, Up := 0.0}
        SteeredProp.ApplyForce(Horizontal * SteeredProp.GetMass() * Strength)
```

OnSimulateのループがSteerを呼んで、propを前へ進めるサンプルです。`ApplyForce(差 × 質量 × 応答の強さ)`のように、差に比例した力を掛けています。

応答の強さは1秒あたり5〜8です。入力を離した後は弱い値（≒1.2）に切り替えてあげると、慣性が出ます。上下（Up）の差は0にして力に入れないので、重力や衝突はそのまま効きます。

ここでうまくいかなかった書き方が2つあります。上下の速度を読んで、そのまま`SetLinearVelocity`で毎フレーム書き戻すと、重力が打ち消されてジャンプの後に上がり続けました。

また、目標速度との差を毎フレーム丸ごと`ApplyLinearImpulse`すると、反映の遅れで行き過ぎを繰り返します。このときは200m/sを超えて発散しました。

それと、地面で止まっている物は、力をかけても動き出さないことがありました。後ろに連なって付いてくる荷物は、`SetLinearVelocity`を補間して、速度を目標へ少しずつ寄せる形で安定しました。

### 2. 瞬間的な力（吹き飛ばし・ブースト）は実際の速度に足す

吹き飛ばしを入れるときは、今の速度に直接足してください。`SetLinearVelocity(今の速度 + 衝撃)`か、ApplyLinearImpulseを使います。

というのも、1の操縦で「目標の速さ」の方に足すと、実際の速度が追いつく前に目標が減衰してしまいます。このときは最大2m/s・3m程度しか動かず、ほとんど飛びませんでした。

### 3. 物理propの瞬間移動は`SetGlobalTransform`

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

prop_reset_component<public> := class<final_super>(component):
    @editable
    var Prop<public>:?creative_prop = false
    @editable
    var ResetButton<public>:?button_device = false

    var StartTransform:?transform = false
    var ButtonSubscription:?cancelable = false

    # 誰が呼ぶか: OnSimulate が開始時の位置を覚え、ボタンの押下で ResetProp を呼ぶ
    OnSimulate<override>()<suspends>:void =
        if (StartProp := Prop?, Button := ResetButton?):
            set StartTransform = option{StartProp.GetGlobalTransform()}
            set ButtonSubscription = option{Button.InteractedWithEvent.Subscribe(OnPressed)}

    OnEndSimulation<override>():void =
        if (Subscription := ButtonSubscription?):
            Subscription.Cancel()
        set ButtonSubscription = false
        (super:)OnEndSimulation()

    OnPressed(Agent:agent):void =
        ResetProp()

    # 物理 prop は TeleportTo ではなく SetGlobalTransform で移す
    ResetProp():void =
        if (MovedProp := Prop?, Target := StartTransform?):
            MovedProp.SetGlobalTransform(Target)
```

ボタンを押すと、開始時に覚えた位置へpropを戻すサンプルです。移動には`creative_object`のSetGlobalTransformを使っていて、渡すのは`/Verse.org/SpatialMath`のtransformです。

TeleportToは、成功を返しても動かないことがありました。直前直後に速度や物理のオン・オフを触ると取り消され、触らなくても動かない状態が続きました。「止める → 0.1秒 → TeleportTo → 0.3秒」でも直りませんでした。

SetGlobalTransformに替えると、確実に移りました。移動の前後の位置はログで確かめておきましょう。[TeleportAndStasis](TeleportAndStasis.md)の3と同じ考え方です。

### 4. 接地は「ほぼ動かない状態が続いた時間」で決め、足場との関係はenumで持つ

「上下の速度がほぼ0なら接地」にすると、ジャンプの頂点でも成り立ってしまいます。0付近にいるのは約0.05秒ですが、そこで空中なのにもう一度跳べました。なので、0.1秒続いたら接地にします。

足場との関係は、`grounded`、`falling`、`jumping`のようなenumで持ちます。`jumping`の間は、接地するまで跳ばせません。ジャンプは「押している間」ではなく、「押した瞬間」のイベントで受けます。

判定の遅れは先行入力で吸収します。押した時刻を覚えておいて、一定時間内に接地したら跳ぶ形です。足場を離れた直後は、コヨーテタイムで吸収してあげます。

### 5. 速度の変化で衝突を判定するなら平均を取る

物理が返す速度は、1フレームごとに4〜6m/s揺れました（例 -18.5 → -11.9 → -15.5 → -11.1）。そのため「予想した速度との差 > 3m/sなら衝突ダメージ」にすると、何もない空中でも当たってしまいます。

直近2フレームの平均で比べて、速さが急に落ちたときだけ衝突にしましょう。平均だと衝撃が半分に見えるので、×2で戻します。速さが増えた（押された）ときは衝突にしません。この形でも、壁や地面への衝突は今まで通り拾えました。

### 6. 止めるときに速度をちょうど0にしない

1秒止めてから突進させるNPCが、止まった後に数秒固まることがありました。物理のスリープと考えて、止まっている間もごく遅く相手へ寄せ続ける形にしたところ、40秒の計測では再発しませんでした。原因は推測で、未検証です。

「止まったのに次の動き（突進）ができない」状態は作らないようにします。次の動きがまだ使えないときは、止めません。

### 7. 置いたpropを使い回すとき

置いておいたpropを隠したり出したりして使い回すときは、隠している間は`SetDynamic(false)`などで物理も止めます。参照の保存のしかたは、[CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md)の1にあります。

## やってしまいがちな書き方

目標速度との差を毎フレーム丸ごとインパルスで足したり、上下の速度を読んで毎フレーム書き戻したりすると、制御が壊れます。吹き飛ばしを追従制御の目標値に足しても、ほとんど飛びません。

物理propをTeleportToで移して戻り値だけで成功とみなすのも危険です。接地や衝突を1フレームの速度（差）で判定するのも避けましょう。

## 確認したこと
- 片側だけ確認（v43.10実機）: 1の力の寄せ方、2の速度への足し方、3のSetGlobalTransform、5の平均での衝突判定。
- 片側だけ確認（v43.10実機）: 4の接地の判定。ただし、直した後の操作感は実機では見ていません。
- 未検証: 6の固まる症状。症状と回避は実機で見ましたが、原因は推測です。
- 型チェックのみ（v44.00）: 2つのサンプル。操縦サンプルの実行時の動きは確かめていません。

## 関連
- [TeleportAndStasis](TeleportAndStasis.md)
- [CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md)
- [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)
