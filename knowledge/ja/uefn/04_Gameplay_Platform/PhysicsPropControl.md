# 物理 creative_prop を Verse で動かす（操縦・瞬間移動・接地と衝突の判定）

> 要約: physics を有効にした `creative_prop` を、プレイヤーが操縦する乗り物・ドローン・後ろに連なる荷物・NPC として Verse から動かすとき。力の入れ方、瞬間移動、接地と衝突の判定、止め方。
> 対象: UEFN v43.10 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- digest の物理 API（`creative_prop` の `GetLinearVelocity` / `SetLinearVelocity` / `ApplyLinearImpulse` / `ApplyForce` / `GetMass` / `SetDynamic`、`creative_object` の `TeleportTo` / `SetGlobalTransform`）は、単位が m/s・kg・N、ベクトルは `/Verse.org/SpatialMath` の `vector3`（LUF）。physics が無効なら何も起きない（digest の説明文）。`SpawnProp` や `creative_object.TeleportTo(Position, Rotation)` の位置は cm で `/UnrealEngine.com/Temporary/SpatialMath` の型なので、混ぜるときは変換する（[01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)）。
- 物理の反映は 1〜2 フレーム遅れ、返ってくる速度も毎フレーム揺れる。「目標との差を一気に埋める」「1 フレームの差で判定する」は発散・誤判定する。

## 解決策

### 1. 操縦は「目標速度との差に比例した力」で寄せる（片側だけ確認（v43.10 実機））
- 失敗した形:
  - 上下の速度を読んでそのまま書き戻す `SetLinearVelocity` を毎フレーム → 重力が打ち消され、ジャンプの後に上がり続けた。
  - 目標速度との差を毎フレーム丸ごと `ApplyLinearImpulse` → 反映の遅れで行き過ぎを繰り返し、200 m/s を超えて発散した。
- うまくいった形: 差に比例した力 `ApplyForce(差 × 質量 × 応答の強さ)`。応答の強さは 1 秒あたり 5〜8。入力を離した後は弱い値（≒1.2）に切り替えると慣性が出る。上下の差は力に入れない（サンプルでは Up を 0 にする）ので、重力・衝突はそのまま効く。
- 操縦の完全なサンプル（型チェック済み・v44.00）。「誰が呼ぶか」は `OnSimulate` のループ。
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

prop_steering_component<public> := class<final_super>(component):
    @editable var Prop<public>:?creative_prop = false
    # 1 秒あたりの応答の強さ（5〜8 が目安）
    @editable var Responsiveness<public>:float = 6.0
    @editable var TargetSpeed<public>:float = 5.0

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
- 地面で止まっている物は、力をかけても動き出さないことがあった。後ろに連なって付いてくる荷物は、「速度を目標へ少しずつ寄せる（`SetLinearVelocity` を補間）」形で安定した。

### 2. 瞬間的な力（吹き飛ばし・ブースト）は実際の速度に足す（片側だけ確認（v43.10 実機））
- 1 の制御で、吹き飛ばしを「目標の速さ」に足すと、実際の速度が追いつく前に目標が減衰し、ほとんど動かなかった（最大 2 m/s・3 m 程度）。今の速度に直接足す（`SetLinearVelocity(今の速度 + 衝撃)` か `ApplyLinearImpulse`）。

### 3. 物理 prop の瞬間移動は `SetGlobalTransform`（片側だけ確認（v43.10 実機））
- `TeleportTo` は成功を返しても動かないことがあった。直前直後に速度や物理のオン・オフを触ると取り消され、触らなくても動かない状態が続いた。「止める → 0.1 秒 → TeleportTo → 0.3 秒」でも直らなかった。
- `SetGlobalTransform`（`creative_object` にある。`/Verse.org/SpatialMath` の transform）に替えると確実に移った。移動の前後の位置をログで確かめる（[TeleportAndStasis](TeleportAndStasis.md) の 3 と同じ考え方）。
- リセット位置へ戻す完全なサンプル（型チェック済み・v44.00）。物理 prop の移動は `SetGlobalTransform`（[TeleportAndStasis](TeleportAndStasis.md) の方針と同じ）。
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

prop_reset_component<public> := class<final_super>(component):
    @editable var Prop<public>:?creative_prop = false
    @editable var ResetButton<public>:?button_device = false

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

### 4. 接地は「ほぼ動かない状態が続いた時間」で決め、足場との関係は enum で持つ（片側だけ確認（v43.10 実機。直した後の操作感は実機では見ていない））
- 「上下の速度 ≈ 0 なら接地」は、ジャンプの頂点（0 付近にいるのは約 0.05 秒）でも成り立ち、空中で再び跳べた。0.1 秒続いたら接地にする。
- 足場との関係は enum（`grounded` / `falling` / `jumping` など）で持ち、`jumping` の間は接地するまで跳ばせない。判定の遅れは先行入力（押した時刻を覚え、一定時間内に接地したら跳ぶ）、足場を離れた直後はコヨーテタイムで吸収する。
- ジャンプは「押している間」ではなく「押した瞬間」のイベントで受ける。

### 5. 速度の変化で衝突を判定するなら平均を取る（片側だけ確認（v43.10 実機））
- 物理が返す速度は 1 フレームごとに 4〜6 m/s 揺れた（例 -18.5 → -11.9 → -15.5 → -11.1）。「予想した速度との差 > 3 m/s なら衝突ダメージ」は、何もない空中でも当たった。
- 直近 2 フレームの平均で比べ、**速さが急に落ちたときだけ**衝突とする（平均で半分に見える衝撃は ×2 で戻す）。速さが増えた（押された）ときは衝突にしない。壁・地面への衝突は従来どおり拾えた。

### 6. 止めるときに速度をちょうど 0 にしない（未検証: 症状と回避は実機で見たが、原因は推測）
- 1 秒止めてから突進させる NPC が、止まった後に数秒固まることがあった。物理のスリープと見て、止まっている間もごく遅く相手へ寄せ続ける形にすると、40 秒の計測で再発しなかった。
- 「止まったのに次の動き（突進）ができない」状態を作らない。次の動きがまだ使えないときは止めない。

### 7. 置いた prop を使い回すとき
- 置いておいた prop を隠す・出すで使い回すときは、隠している間は物理も止める（`SetDynamic(false)` など）。参照の保存のしかたは [CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md) の 1。

## アンチパターン
- 目標速度との差を毎フレーム丸ごとインパルスで足す。上下の速度を読んで毎フレーム書き戻す。
- 吹き飛ばしを、追従制御の目標値に足す。
- 物理 prop を `TeleportTo` で移し、戻り値だけで成功とみなす。
- 1 フレームの速度（差）で接地・衝突を判定する。

## 関連
- [TeleportAndStasis](TeleportAndStasis.md)
- [CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md)
- [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)
