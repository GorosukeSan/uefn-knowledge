# キャラの飛行・ジャンプ制限・滑らかな移動の回避策

> 要約: Verse にキャラを「飛行状態」にする API やジャンプを止める命令が無いときの擬似的な作り方（見えない床・椅子 + `MoveTo`、頭上の小天井）と、`TeleportTo` の刻み移動がカクつくときにバウンサーで滑らかに押す方法。v44.00 で増えた移動 component と Movement Modulator の Verse API もまとめる。乗り物・空中移動・ダッシュ系の遊びを作るときに読む。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（節ごとに印を付けた）

## 問題 / 背景
- `fort_character` には `IsFlying`（読み取り）しか無く、飛行状態にする API は v44.00 時点では無い。`PutInStasis` の `AllowFalling=false` は歩けなくなる。
- v43.x ではジャンプを無効にする API が無かった（`JumpedEvent` は通知のみ）。v44.00 では `fort_jump_component` が `enableable` で公開されたので、付いているキャラクターなら `Disable()` で止められる可能性がある（4）。標準操作（TraversalMapping）を外すと、Space / Ctrl / Shift の入力も Verse に届かなくなる。
- 物理オフのキャラには速度を与える命令が効かない（実測 0）。`TeleportTo` はサーバーで位置を書き換えるだけで、細かく刻んでもクライアントには飛び飛びに届いてカクつく。

## 解決策

### 1. 擬似飛行は「見えない足場」か「椅子 + `MoveTo`」（digest の宣言。実機の挙動は複数版の記録）
- (a) **見えない床**（立方体、Visible=false・Collidable=true）をキャラの足元の約 3 m 上へ毎フレーム動かして乗せる。
- (b) **椅子**（`chair_device` は `creative_object` なので `MoveTo` / `TeleportTo` が使える。モデルは透明）に `Seat` させ、カメラの向きと WASD から速度を作り、`MoveTo` で慣性付きに動かす。
- 入力: Verse で押下が分かるのは `(/Fortnite.com/Input:)Character` の Jump / Crouch / Sprint / Move / Interact / WeaponPrimary・Secondary / Reload。F キーとアビリティ系は読めない。押下中は `input_events` の `BeginDetectEvent` / `EndDetectEvent`。
- v43.x では移動速度を上げる API が無く（`MovementSpeedMultiplier` は NPC 用、`SetLinearVelocity` は物理無効だと何もしない）、加速（ブースト）は `TeleportTo` で刻んでいた。v44.00 では 4 の手段（移動 component・Movement Modulator の Verse API）を先に検討する。
- 地面追従: 点 sweep で真下の地面を探し、足場の高さを「地面 + 最小クリアランス〜最大クリアランス」にクランプする。足元が足場の面より 40 cm 以上下なら `TeleportTo` で戻す。
- 一定間隔の処理は、実際に経過した時間で積分する。0.05 秒ごとに動かしているのに加速量へ 0.1 秒分を足していて、加減速が 2 倍で効いた例がある。ガタつきの調査では、同じ値の毎回書き込み、止まっている間の `MoveTo` の繰り返しも除く。片側だけ確認（コードの読み取り。実機での改善は見ていない）。
- 乗り込み時の `TeleportTo` が足場やカメラ周りの当たりで失敗しないよう、乗り物の台などの装飾メッシュは `NoCollision` にする（[TeleportAndStasis](TeleportAndStasis.md) の 9）。
- 椅子の予約などで `chair_device` を map のキーや比較に使うと型エラーになる（比較できない型）。位置など別の手がかりで識別する。

### 2. ジャンプを止めたいときは頭上に見えない小天井
未検証（digest の確認まで。実機では見ていない）。
- Space を「上昇」専用にしたいとき、頭のすぐ上に見えない小さな天井（60 cm 四方・厚さ 20 cm 程度）を置いて毎フレーム追従させ、ジャンプの高さを約 30 cm に抑える。
- 副作用の候補: カメラが天井に当たって寄る、乗り込み時の `TeleportTo` が天井に当たる。クリアランスの値（天井との隙間）で調整する。

### 3. 滑らかな移動はエンジンの移動に任せる（片側だけ確認（v43.10））
- `TeleportTo` の刻み移動はカクつく。物理オフのキャラは `SetLinearVelocity` / `ApplyLinearImpulse` が効かない。
- エンジンの移動に任せられる**見えないバウンサー**で押す形が滑らか（前方への押し 7.5、跳ね 3 を使った例）。ポーズは `GetPlayAnimationController[].Play` で別に流す。`TeleportTo` は壁などで失敗する。
- バウンサーの判定箱は**倍率で高さも比例する**。Classic Bouncer の判定は倍率 1 で横半分 830 cm・高さ半分 141 cm、中心が足場の 160 cm 上。倍率 4 で高さも 4 倍になり、ジャンプ中の人まで跳ね上げた（二段ジャンプに見えた）。
- 床で常時出ているバウンサーは、足が付く前に跳ね返るので `IsOnGround` が一度も true にならず、「着地でリセット」の使用済みの印が消えない。リセット条件にバウンスも加える。
- 追従カメラ・アニメのガクつきは、サーバーのログが正常（骨・当たり・`MoveTo` の遅れが無い）でも、クライアントへの送達の段が原因になりうる。追従は「サーバーが毎フレーム `TeleportTo`」より、プラットフォーム側の仕組み（グラインドレールなど → [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md) の 7）に任せる方が滑らかな可能性がある。未検証（原因の特定は未了）。

### 4. v44.00 で増えた、移動を Verse から変える手段（v44.00 の digest の宣言。実行時の挙動は v44.00 時点で未検証）
- **移動 component の分割と新設**（`/Fortnite.com/Characters`、どれも `enableable` で `Enable` / `Disable` / `IsEnabled` を持つ）:
  | component | 主な値・イベント |
  |---|---|
  | `fort_locomotion_component` | `WalkSpeed` / `JogSpeed`（新規）/ `RunSpeed`、`SetAcceleration`、`SetAirControl`、`SidewaysSpeedModifier` / `BackwardSpeedModifier`、`EnterInAirEvent` / `ExitInAirEvent`。**`SprintSpeed` は削除** |
  | `fort_sprint_component`（新規） | `SprintSpeed`、`SetSprintAcceleration`、`SetSprintEnergyCost` / `SetSprintJumpEnergyCost`、`SetShoulderBash`、`EnterSprintEvent` / `ExitSprintEvent` |
  | `fort_crouch_component` | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed`（旧 `CrouchSpeed` は削除）、`EnterCrouchEvent` / `ExitCrouchEvent` |
  | `fort_skydive_component` | `FreeFall*` と `Diving*` の 2 系統（`FreeFallTerminalVelocity`、`DivingMaxLateralSpeed`、`Set*LateralFriction` など）、`SetMaxAcceleration`。旧 `TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction` は削除（ビルドで確認（v44.00）: Unknown member） |
  | `fort_jump_component` | `JumpVelocity`、`SetJumpChainInterval`、`JumpChainVelocityScalars`、`JumpEvent` |
  | `fort_slide_component` / `fort_mantle_component` / `fort_hurdle_component` / `fort_boosted_jump_component`（新規） | スライドの最高速、よじ登りの最小の高さ、障害物の自動乗り越え、崖からのブーストジャンプ。それぞれ Event あり |
  | `fort_strafe_component`（新規、44.00） | `SetTargetLock(?entity)`。カメラの向き（または固定した対象）を向く。外すと移動方向を向く |
  | `fort_glide_component` / `fort_swim_component` / `fort_down_but_not_out_component` | 滑空・水泳・ダウン状態 |
- **ジャンプを止める**: `fort_jump_component` を `Disable()` する形が使える可能性がある（未検証）。2 の小天井より先に試す。走らせない・しゃがませない・よじ登らせないも、各 component の `Disable()`。
- **これらが付いているのは `fort_player_character`**（自作のプレイヤーキャラクターの entity prefab。`LocomotionComponent` / `SprintComponent` / `JumpComponent` / `CrouchComponent` / `SlideComponent` / `MantleComponent` / `SkydiveComponent` / `StrafeComponent` / `CosmeticLoadoutComponent` などをフィールドで持つ）。v44.00 のリリースノートでは Custom Player Character（Fort Player Template + Cosmetic API）は正式版。v43.00 では、既定のプレイヤーのキャラクター entity に `fort_locomotion_component` は無かった。v44.00 で既定のプレイヤーにも付くかは未検証。プレイヤーの entity から `FindDescendantComponents(fort_sprint_component)` などで有無を確かめてから使う。
- **Movement Modulator デバイスの Verse API**（v44.00 で追加）: `ApplyMovementSpeed(Agent, movement_modulator_speed{SpeedMultiplier, Duration})` / `ClearMovementSpeed(Agent)`（速度の効果だけ外す。勢い・インパルスは外さない）、`Activate` / `Deactivate` / `DeactivateForAll`、`var Speed:?movement_modulator_speed`、`var Impulse:?movement_modulator_impulse`（前と上だけ効く。`ShouldUseInstigatorForward`）、`ResetDelay`、`ShouldAffectPlayers` / `ShouldAffectNPCs`、見た目の設定。デバイス 1 台で、人ごとに倍率と時間を変えた加速を Verse から掛けられる。

ブースト（型チェック済み・v44.00。実行時の動きは未検証）。`boost_example` を置いたデバイスが、Movement Modulator を参照して 3 秒だけ 1.5 倍にする。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boost_example := class(creative_device):

    @editable
    Modulator : movement_modulator_device = movement_modulator_device{}

    # 呼び出し側（ボタンのイベントなど）から使う
    Boost(Agent : agent) : void =
        Modulator.ApplyMovementSpeed(Agent, movement_modulator_speed{SpeedMultiplier := 1.5, Duration := 3.0})

    # 速度の効果だけを外す
    StopBoost(Agent : agent) : void =
        Modulator.ClearMovementSpeed(Agent)
```
- `fort_character.TeleportTo` に `/Verse.org/SpatialMath` 版の多重定義が入った（[TeleportAndStasis](TeleportAndStasis.md)）。

### 5. 当たり判定付きの足場の持ち方
未検証（実機では見ていない）。
- アニメ中に足場を生成するとき、当たり判定が常に付いて回ると衝突し続ける。展開中は世界直下（判定あり）、展開後はキャラの子で判定オフ、降りたら世界へ戻して足場として残し、ボリュームの外で消す。消す前に世界へ移してから格納アニメを流す。

### 6. 乗り物から一時的に降ろしてエモートさせる間は、広い見えない床を敷く
未検証（コード読みで原因を特定。実機では見ていない）。
- 空中で乗り物（椅子）から一時的に降ろしてエモートさせる間、足場が止めた小物（約 1 m × 0.7 m）の当たり判定だけだと、降りた弾み・位置のずれ・アニメの動きで外れて地面まで落ちる。
- 降ろす前に、足元の高さ（立ち位置 − 足のオフセット − 2 cm）に広い見えない床（例 4 m × 4 m、設定で変えられるようにする）を敷き、演出が終わる全経路（乗り直す／終える／アイテムが消える）が通る 1 つの関数で必ず消す。
- 小物が展開アニメの途中だと足場にならない（5 の「展開中は判定あり」の持ち方と合わせる）。

## アンチパターン
- 飛行・ジャンプ制限のために標準操作（TraversalMapping）を丸ごと外す（他の入力も届かなくなる）。
- v43.x のまま `Locomotion.SetSprintSpeed` / `Crouch.SetCrouchSpeed` / `Skydive.SetTerminalVelocity` を呼ぶ（v44.00 では削除）。
- `TeleportTo` を毎フレーム細かく刻んで、滑らかな移動を期待する。
- 倍率を上げたバウンサーを、高さの変化を確かめずに空中でも出し続ける。

## 関連
- [TeleportAndStasis](TeleportAndStasis.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [ApiVersionMigration](ApiVersionMigration.md)
