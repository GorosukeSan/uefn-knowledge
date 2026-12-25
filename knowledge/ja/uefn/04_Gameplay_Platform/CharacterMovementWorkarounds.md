# キャラの飛行・ジャンプ制限・滑らかな移動の回避策

> 要約: キャラを飛ばしたい、ジャンプを止めたい、`TeleportTo`の移動がカクつく。そんな乗り物や空中移動を作るときの回避策をまとめます。
> 対象: UEFN v44.00

## できないことを先に

`fort_character`には読み取り用の`IsFlying`しかなく、v44.00時点では飛行状態にするAPIがありません。`PutInStasis`の`AllowFalling=false`を使うと、歩けなくなります。

ジャンプを無効にするAPIは、v43.xにはありませんでした（`JumpedEvent`は通知だけです）。v44.00では`fort_jump_component`が`enableable`で公開されたので、付いているキャラクターなら`Disable()`で止められます。標準操作（TraversalMapping）を外す方法だと、Space / Ctrl / Shiftの入力もVerseに届かなくなります。

また、物理オフのキャラには、速度を与える関数が効きません（測ると0のままでした）。`TeleportTo`はサーバーで位置を書き換えるだけなので、細かく刻んでもクライアントには飛び飛びに届いてカクつきます。

## 回避策

### 1. 擬似飛行は「見えない足場」か「椅子 + `MoveTo`」

方法は2つあります。1つは、Visible=false・Collidable=trueの立方体を「見えない床」にする方法です。キャラの足元の約3 m上へ毎フレーム動かして、乗せてあげます。

もう1つは、透明なモデルの椅子に`Seat`させる方法です。`chair_device`は`creative_object`なので、`MoveTo` / `TeleportTo`が使えます。カメラの向きとWASDから速度を作って、`MoveTo`で慣性を付けて動かします。

押されたことがVerseから分かる入力は、`(/Fortnite.com/Input:)Character`のJump / Crouch / Sprint / Move / Interact / WeaponPrimary・Secondary / Reloadです。Fキーとアビリティ系は読めません。押している間の判定には、`input_events`の`BeginDetectEvent` / `EndDetectEvent`を使います。

v43.xには移動速度を上げるAPIが無かったので、加速（ブースト）は`TeleportTo`で刻んでいました。`MovementSpeedMultiplier`はNPC用で、`SetLinearVelocity`は物理無効だと何もしません。v44.00では、4の移動componentやMovement ModulatorのVerse APIを先に検討してみてください。

地面に追従させる場合は、点のスイープで真下の地面を探します。足場の高さは「地面 + 最小の隙間」から「地面 + 最大の隙間」までに収めます。足元が足場の面より40 cm以上下なら、`TeleportTo`で戻してあげます。

一定間隔の処理は、実際に経過した時間を掛けて計算してください。ガタつきを調べるときは、同じ値の毎回書き込みや、止まっている間の`MoveTo`の繰り返しも取り除きます。

乗り込みの`TeleportTo`が足場やカメラ周りの当たり判定で失敗しないように、乗り物の台などの装飾メッシュは`NoCollision`にします（[プレイヤーのテレポート・向き変更・スタシス](TeleportAndStasis.md)の9）。

また、椅子の予約などで`chair_device`をmapのキーや比較に使うと、比較できない型なのでエラーになります。位置など、別の手がかりで見分けてください。

### 2. ジャンプを止めたいときは頭上に見えない天井を置く

Spaceを「上昇」専用にしたい場合の方法です。頭のすぐ上に60 cm四方・厚さ20 cm程度の見えない天井を置いて、毎フレーム追従させます。頭と天井の隙間の分だけしか、上に動けなくする作りです。

天井との隙間（クリアランス）は、設定で変えられるようにしておきます。カメラと乗り込みの`TeleportTo`が天井に当たらないかも、合わせて見てください。

### 3. 滑らかな移動はエンジンの移動に任せる

`TeleportTo`で細かく動かすとカクつき、物理オフのキャラには`SetLinearVelocity` / `ApplyLinearImpulse`も効きません。

そこでオススメなのが、見えないバウンサーで押して、移動をエンジンに任せる形です。v43.10のセッションでは、前方への押しを7.5、跳ねを3にすると滑らかに動きました。ポーズは`GetPlayAnimationController[].Play`で別に再生します。`TeleportTo`は壁などで失敗します。

バウンサーの判定の箱は、倍率を上げると高さも一緒に大きくなります。Classic Bouncerは、倍率1のとき、横の半分が830 cm、高さの半分が141 cmで、中心は足場の160 cm上です。倍率4にすると高さも4倍になり、ジャンプ中の人まで跳ね上げて二段ジャンプのように見えました。空中でも出し続ける場合は、高さを確かめておきましょう。

床で常に出ているバウンサーは、足が付く前に跳ね返します。そのため`IsOnGround`が一度もtrueにならず、「着地でリセット」の使用済みフラグが戻りません。リセット条件にバウンスも加えてください。

### 4. v44.00で増えた、移動をVerseから変える手段

v44.00のdigestでは、`/Fortnite.com/Characters`の移動componentが分割されて、新しいものも増えました。どれも`enableable`で、`Enable` / `Disable` / `IsEnabled`を持っています。

| component | 主な値・イベント |
|---|---|
| `fort_locomotion_component` | `WalkSpeed` / `JogSpeed`（新規）/ `RunSpeed`、`SetAcceleration`、`SetAirControl`、`SidewaysSpeedModifier` / `BackwardSpeedModifier`、`EnterInAirEvent` / `ExitInAirEvent`。`SprintSpeed`は削除 |
| `fort_sprint_component`（新規） | `SprintSpeed`、`SetSprintAcceleration`、`SetSprintEnergyCost` / `SetSprintJumpEnergyCost`、`SetShoulderBash`、`EnterSprintEvent` / `ExitSprintEvent` |
| `fort_crouch_component` | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed`（旧`CrouchSpeed`は削除）、`EnterCrouchEvent` / `ExitCrouchEvent` |
| `fort_skydive_component` | `FreeFall*`と`Diving*`の2系統（`FreeFallTerminalVelocity`、`DivingMaxLateralSpeed`、`Set*LateralFriction`など）、`SetMaxAcceleration`。旧`TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction`は削除（Unknown member） |
| `fort_jump_component` | `JumpVelocity`、`SetJumpChainInterval`、`JumpChainVelocityScalars`、`JumpEvent` |
| `fort_slide_component` / `fort_mantle_component` / `fort_hurdle_component` / `fort_boosted_jump_component`（新規） | スライドの最高速、よじ登りの最小の高さ、障害物の自動乗り越え、崖からのブーストジャンプ。それぞれEventあり |
| `fort_strafe_component`（新規、44.00） | `SetTargetLock(?entity)`。カメラの向き（または固定した対象）を向く。外すと移動方向を向く |
| `fort_glide_component` / `fort_swim_component` / `fort_down_but_not_out_component` | 滑空・水泳・ダウン状態 |

v43.xのままの`Locomotion.SetSprintSpeed` / `Crouch.SetCrouchSpeed` / `Skydive.SetTerminalVelocity`は、v44.00では削除されているので置き換えが必要です。

ジャンプを止めたいときは、2の天井より先に`fort_jump_component`の`Disable()`を使ってください。公式ドキュメントでは、どの動きも、付いているcomponentを無効にすると無くなります。走る、しゃがむ、よじ登るを止める場合も、各componentの`Disable()`です。

これらのcomponentが付いているのは`fort_player_character`です。自作のプレイヤーキャラクターのentity prefabで、`LocomotionComponent` / `SprintComponent` / `JumpComponent` / `CrouchComponent` / `SlideComponent` / `MantleComponent` / `SkydiveComponent` / `StrafeComponent` / `CosmeticLoadoutComponent`などをフィールドで持っています。Custom Player Character（Fort Player Template + Cosmetic API）は、v44.00のリリースノートでは正式版です。

デフォルトのプレイヤーのentityには、v43.00では`fort_locomotion_component`がありませんでした。v44.10では、遊んでいるプレイヤーのentityにも付いていました（[野生動物をVerseから出す](WildlifeEntities.md)の5）。使う前に、`FindDescendantComponents(fort_sprint_component)`などで有無を確かめてください。

また、v44.00でMovement ModulatorデバイスにVerse APIが追加されました。デバイス1台で、人ごとに倍率と時間を変えた加速を掛けられます。

| API | 内容 |
|---|---|
| `ApplyMovementSpeed(Agent, movement_modulator_speed{SpeedMultiplier, Duration})` | 速度の効果を掛ける |
| `ClearMovementSpeed(Agent)` | 速度の効果だけ外す（勢い・インパルスは外さない） |
| `Activate` / `Deactivate` / `DeactivateForAll` | 発動と解除 |
| `var Speed:?movement_modulator_speed` | 速度の設定 |
| `var Impulse:?movement_modulator_impulse` | 前と上だけ効く（`ShouldUseInstigatorForward`） |

ほかに`ResetDelay`、`ShouldAffectPlayers` / `ShouldAffectNPCs`、見た目の設定があります。

ブースト（型チェック済み・v44.00）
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

`boost_example`がMovement Modulatorを参照して、3秒だけ1.5倍の速度にします。`ClearMovementSpeed`を呼べば、途中で速度の効果だけを外せます。

なお、`fort_character.TeleportTo`には`/Verse.org/SpatialMath`の型を受け取るオーバーロードが追加されました（[プレイヤーのテレポート・向き変更・スタシス](TeleportAndStasis.md)）。

### 4-2. v44.10のリリースノートに載った移動まわり

フォートナイトキャラクターentityは、スカイダイブのcomponentが無効の間、自由落下やグライダー展開を始めなくなりました。グライダーを出したくないときは、`fort_skydive_component`の`Disable()`を使います。

ターゲットロック中の滑空と、遠すぎる対象を向く不具合も修正されています。

### 4-3. キャラクターテンプレートの動きとpawnの選び方

公式ドキュメントでは、1つの動き（mechanic）につき、Scene Graphのcomponentが1つです。各値は公開で読めて、`<transacts>`のsetterで変えます。数値の`@editable`は最小値が0で、どの動きも実行時にオン・オフできます。単位は、速度がcm/s、高さがcm、加速がcm/s²、摩擦が1/sです。

`fort_player_character`には、4の表の動きが全部付いています。無効にしたり外したりすると、その動きが無くなります。

たとえば`fort_skydive_component`を無効にすると、グライダーも出せなくなります。グライダーは、スカイダイブできる間だけ展開できるためです。`fort_glide_component`には、空中で再展開する`GliderRedeploy`、`MinimumDeployHeight`、`AutoDeployHeight`があります。

- `fort_strafe_component`を外すと、向きがカメラではなく移動方向になる（`TargetLock`が有効なら、その対象の周りを回る）
- `fort_hurdle_component`は`AutoHurdle`と`HurdleOverJumpableObjects`を持つ
- `fort_slide_component`の`SlideKick`は、スライディングで敵にダメージを与える
- `fort_sprint_component`の`ShoulderBash`は、ダッシュで閉じたドアを破る

`fort_down_but_not_out_component`があると、倒されても即脱落せずダウン状態（`MaxSpeed`で這う）になります。味方が`TimeToRevive`秒押し続ければ蘇生します。`Revivable`をfalseにすると蘇生できません。`PercentageHealthAfterRevive`は、蘇生後の体力の割合です。

`fort_jump_component`の`JumpChainInterval`と`JumpChainVelocityScalars`は、連続ジャンプの間隔とペナルティです（インデックス0が1回目）。`fort_locomotion_component.AirControl`は0.0〜1.0です。

pawnは、プロジェクト設定 > Character Template ClassのPawn Selectionで選びます。物理が無効なら、Default / None（カメラだけの軽いpawn、体なし）/ 自作のキャラクターテンプレート / `fort_player_character`から選べます。物理（Enable Physics (Beta)）が有効な場合は、Physics CharacterとNoneです。

物理を変えると選択肢も変わるので、先にIsland Settingsで物理を決めてからpawnを選びましょう。PIEや編集セッションの接続中は、物理設定もこのドロップダウンも変えられません。

自作のキャラクターテンプレートはentity prefabで、Defaultのpawnにだけ効きます（NoneとNewtonPawnでは無視されます）。適用されるのは、プレイヤーがpawnを得るとき（スポーン・リスポーン）です。リスポーンしても、プレイヤーのentityは作り直されずに引き継がれます。島の設定が届く前に入ったプレイヤーにも、届いた後で適用されます。

作り方は、entity prefabの親に`fort_player_character`を選び、`fort_cosmetic_loadout_component`の`CosmeticLoadout`に`OutfitCosmeticCategory`で使うアウトフィットを入れます。あとはプロジェクト設定で選ぶだけです。レベルにそのprefabを直接置く手もあります。

ちなみに、Star Warsのフォース パワーは、ホットバーのアイテムとして扱えるentityです（[アイテム付与・インベントリ・クラス設定・装備VFX](ItemsInventoryAndClassSetup.md)の12）。

### 5. 当たり判定付きの足場の扱い方

アニメ中に足場を生成するとき、当たり判定がずっと付いて回ると衝突し続けます。そこで、状態ごとに扱い方を変えます。

1. 展開中はワールド直下に置く（判定あり）
2. 展開後はキャラの子にして、判定をオフ
3. 降りたらワールドへ戻して、足場として残す
4. ボリュームの外で消す

消すときは、先にワールドへ移してから格納アニメを再生します。

### 6. 乗り物から一時的に降ろしてエモートさせる間は、広い見えない床を敷く

空中で乗り物（椅子）から降ろして、エモートさせる場合の話です。足場になるのが、その場に止めた小物（約1 m × 0.7 m）の当たり判定だけだと、降りた弾みや位置のずれ、アニメの動きで足場から外れて地面まで落ちてしまいます。

降ろす前に、足元の高さ（立ち位置 − 足のオフセット − 2 cm）へ広い見えない床を敷いてあげましょう。大きさはたとえば4 m × 4 mで、設定で変えられるようにしておきます。そして、乗り直す、終える、アイテムが消える、のどの場合にも必ず通る1つの関数で消します。

展開アニメの途中の小物は足場にならないので、5の「展開中は判定あり」の扱い方と合わせます。

### 7. プレイヤーを吹き飛ばす（ノックバック）

Movement Modulatorを使う場合は、デバイスを見えない場所に置いたままで、攻撃された人に`Activate(Agent)`します。

向きは`movement_modulator_impulse`の`ShouldUseInstigatorForward`で決まります。trueはプレイヤーの前方、falseはデバイスの前方が基準です。攻撃者と反対へ飛ばすならfalseにして、デバイスを飛ばしたい向きへ回してから`Activate`します。

威力は、v44.00から`var Impulse`でVerseから変えられます。威力違いのデバイスを何台も並べる代わりに、1台の値を書き換えられます。

物理を有効にした島であれば、`fort_character`の`ApplyLinearImpulse`（N・s）/ `ApplyForce`（N）を使います。物理が無効だと何も起きません。

2026年8月に試したときは、接地したままだと`ApplyForce`が効きませんでした。先にMovement Modulatorを`Activate`して浮かせ、`Sleep(0.1)`の後に`ApplyForce`すると飛びました。浮かせてから速度を与える点は、[プレイヤーのテレポート・向き変更・スタシス](TeleportAndStasis.md)の6と同じです。

### 8. 椅子で運ばれる人と、見ている人では見え方が違う

`chair_device`に座った人を`MoveTo`で動かすと、座っている本人には遅れなく見えます。2024年3月に試したときは、ほかの人の画面では少し遅れました。別のキャラの背中に乗せるような見た目は、ほかの人の画面でも見てください。

## 関連
- [プレイヤーのテレポート・向き変更・スタシス](TeleportAndStasis.md)
- [クラシックデバイス・クラスデザイナーの設定](ClassicDeviceSettingsAndOverride.md)
- [UEFNバージョン更新時のAPI移行](ApiVersionMigration.md)
