# fort_character

> 要約: プレイヤーやNPCが今動かしている体です。移動、固定、無敵、撃破の検知など、体に何かするときは、まず`agent`からこの型を取り出します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
プレイヤー本人は`agent`（`player`）、その人の体は`fort_character`、と分かれています。点数や持ち物のように人に付いていくデータは`agent`をキーにして覚えて、体に触るときだけ`Agent.GetFortCharacter[]`で取り出しましょう。逆に体から人へ戻るときは`GetAgent[]`です。仕掛けの関数は`agent`を受け取るものが多いので、キャラクターのイベントから仕掛けを動かすときに使います。

体力とシールドは[healthful](../healthful/README.md)と[shieldable](../shieldable/README.md)、ダメージは[damageable](../damageable/README.md)、体の位置は[positional](../positional/README.md)の関数を、この型の値からそのまま呼べます。走る速さやジャンプの高さはここには無く、体のentityに付いている[fort_locomotion_component](../fort_locomotion_component/README.md)などで変えます。

## 使い方
次の例は、ボタンを押した人を開始位置へ移して、3秒だけ止めてから試合に出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボタンを押した人を開始位置へ移し、3 秒止めてから試合に出す
arena_entry_device := class(creative_device):
    @editable
    JoinButton:button_device = button_device{}

    # 開始位置の目印にする prop（当たり判定は切っておく）
    @editable
    StartMarker:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        JoinButton.InteractedWithEvent.Subscribe(OnJoin)

    OnJoin(Agent:agent):void =
        spawn{Enter(Agent)}

    Enter(Agent:agent)<suspends>:void =
        if:
            Character := Agent.GetFortCharacter[]
            Character.IsActive[]
            Destination := StartMarker.GetGlobalTransform()
            Character.TeleportTo[Destination.Translation, Destination.Rotation]
        then:
            Character.SetVulnerability(false)
            Character.PutInStasis(stasis_args{AllowTurning := true})
            Sleep(3.0)
            Character.ReleaseFromStasis()
            Character.SetVulnerability(true)
        else:
            Print("開始位置へ移せなかった")
```

`GetFortCharacter[]`は倒れている間も成功します。そのため、時間をおいて使うときは`IsActive[]`と組で書きます。取り出す、倒れていないか見る、移す、はどれが失敗しても「入場できなかった」なので、1つの`if`にまとめました。移せなかった人に無敵や固定だけが付くこともありません。

順番は、移してから止めます。`PutInStasis`の直後に呼んだ`TeleportTo[]`は失敗するためです。無敵と固定は時間がたっても自動では戻らないので、戻す2行まで同じ関数に書いています。

## 動きと注意点
### 復帰したとき
倒されて復帰しても、`fort_character`は同じ物のままです。イベントのサブスクライブは続くので、登録し直すと通知が2回届きます。一方、`GetEntity[]`の返すentityは別の物に替わるので、体に付けた物は付け直しです（[GetEntity](GetEntity.md)）。

### 今の姿勢を調べる
`IsOnGround[]`、`IsCrouching[]`などは、その状態のときに成功します。着地を待つなら、`Sleep`を挟みながら`IsOnGround[]`が成功するまで繰り返します。途中で倒されると着地しないこともあるので、`IsActive[]`か時間切れも一緒に見てください。

落下中は`IsInAir[]`と`IsFalling[]`の両方が成功します。v44.00で150m上から落としたときは、着地まで`IsGliding[]`が一度も成功しませんでした。高い所から落ちたことを拾うなら`IsFalling[]`を見ます。

### 姿勢が変わった瞬間を知る
`JumpedEvent()`、`CrouchedEvent()`、`SprintedEvent()`をサブスクライブします。しゃがみとダッシュは、始めたときとやめたときの両方で届くので、回数を数えるなら2つ目の`logic`で絞ります。

```verse
OnCrouched(Character:fort_character, IsCrouching:logic):void =
    if (IsCrouching?):
        Print("しゃがんだ")
```

### 狙っている先を求める
視点の位置は頭ではなくカメラの位置です。v44.00の三人称視点では、体から約2.5m離れていました。体の3m先に何かを出したいときは、視点の位置ではなく体の位置から、視線の向きへ進めます。

```verse
# どちらも /Verse.org/SpatialMath の型。位置の単位は cm
Body := Character.GetGlobalTransform().Translation
View := Character.GetGlobalViewTransform()
Front := Body + View.Rotation.GetForwardAxis() * 300.0
```

`GetViewLocation`と`GetViewRotation`も同じ視点を返しますが、古い`/UnrealEngine.com/Temporary/SpatialMath`の型です。`GetGlobalViewTransform`はv44.00から使えます（[2つの型の違い](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)）。

### 速さを読む
`GetLinearVelocity`の単位はm/秒で、落下中は`Up`が負になります。v44.00で150m上から落とすと、1秒後に-26、3秒後からは-40でした。位置はcmなので、位置の差から出した速さと比べるときは単位をそろえます。速度を与える側は、物理が無効な島では効きません（[SetLinearVelocity](SetLinearVelocity.md)）。

### 隠す
`Hide`は姿を消すだけです。ダメージも受けないようにしたいなら`SetVulnerability(false)`を別に呼びます。途中で取り消される処理の中で隠すときは、`defer`に`Show`を書いておくと、消えたままになりません。

### 乗り物に乗っているか
`GetVehicle[]`は、乗っていればその`fort_vehicle`を返し、降りると失敗します。「乗っていたら」の判定と、乗り物の取り出しが1回で済みます。

## 宣言
```verse
# Main API implemented by Fortnite characters.
fort_character<native><public> := interface<unique><epic_internal>(positional, healable, healthful, damageable, shieldable, game_action_instigator, game_action_causer):
    # Returns the agent associated with this `fort_character`. Use this when interacting with APIs that require an `agent` reference.
    GetAgent<public>()<transacts><decides>:agent

    # Signaled when this `fort_character` is eliminated from the match.
    EliminatedEvent<public>():listenable(elimination_result)

    # Returns the rotation where this `fort_character` is looking or aiming at.
    GetViewRotation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

    # Returns the location where this `fort_character` is looking or aiming from.
    GetViewLocation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

    @available {MinUploadedAtFNVersion := 4400}
    # Returns the transform this `fort_character` is looking or aiming from, with identity scale.
    GetGlobalViewTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform

    # Signaled when this `fort_character` jumps. Returns a listenable with a payload of this `fort_character`.
    JumpedEvent<public>():listenable(fort_character)

    # Signaled when this `fort_character` changes crouch state.
    # Sends `tuple` payload:
    #  - 0: the `fort_character` that changed crouch states.
    #  - 1: `true` if the character is crouching. `false` if the character is not crouching.
    CrouchedEvent<public>():listenable(tuple(fort_character, logic))

    # Signaled when this `fort_character` changes sprint state.
    # Sends `tuple` payload:
    #  - 0: the `fort_character` that changed sprint state.
    #  - 1: `true` if the character is sprinting. `false` if the character stopped sprinting.
    SprintedEvent<public>():listenable(tuple(fort_character, logic))

    # Succeeds if this `fort_character` is in the world and has not been eliminated. Most fort_character actions will silently fail if this fails. Please test IsActive if you want to handle these failure cases rather than allow them to silently fail.
    IsActive<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is in the 'Down But Not Out' state. In this state the character is down but can still be revived by teammates for a period of time.
    IsDownButNotOut<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is crouching.
    IsCrouching<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is standing on the ground.
    IsOnGround<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is standing in the air.
    IsInAir<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is inside water volume.
    IsInWater<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is in falling locomotion state.
    IsFalling<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is in gliding locomotion state.
    IsGliding<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is in flying locomotion state.
    IsFlying<public>()<transacts><decides>:void

    # Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
    PutInStasis<public>(Args:stasis_args)<transacts>:void

    # Release this `fort_character` from stasis.
    ReleaseFromStasis<public>()<transacts>:void

    # Sets this `fort_character` visibility to visible.
    Show<public>():void

    # Sets this `fort_character` visibility to invisible.
    Hide<public>():void

    # Control if this `fort_character` can be damaged.
    SetVulnerability<public>(Vulnerable:logic)<transacts>:void

    # Succeeds if this `fort_character` can be damaged. Fails if this `fort_character` cannot be damaged.
    IsVulnerable<public>()<transacts><decides>:void

    # Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
    TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4400}
    # Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
    TeleportTo<public>(Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts><decides>:void

    # Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
    GetEntity<public>()<transacts><decides>:entity

    # Returns a ‘fort_character’s linear velocity in meters/second.
    GetLinearVelocity<public>()<reads>:(/Verse.org/SpatialMath:)vector3

    # Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
    SetLinearVelocity<public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void

    # Apply a linear impulse to a ‘fort_character’ with units in Newton*seconds. Will not do anything if physics is disabled.
    ApplyLinearImpulse<public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void

    # Returns a ‘fort_character’s mass in kilograms.
    GetMass<public>()<reads>:float

    # Apply a force to a ‘fort_character’ with units in Newtons. Will not do anything if physics is disabled.
    ApplyForce<public>(Force:(/Verse.org/SpatialMath:)vector3):void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetAgent` | この体の持ち主の`agent`を返す。いなければ失敗する。 |
| [GetEntity](GetEntity.md) | 今の体のentityを返す。復帰すると別のentityになる。 |
| [IsActive](IsActive.md) | ワールドにいて、倒されていなければ成功する。 |
| [EliminatedEvent](EliminatedEvent.md) | 倒されたときに届く。倒した相手も分かる。 |
| `IsDownButNotOut` | ダウン中（味方が蘇生できる状態）なら成功する。 |
| [TeleportTo](TeleportTo.md) | 指定した位置と向きへ移す。入れない場所なら失敗する。 |
| [PutInStasis](PutInStasis.md) | 動きを止める。回転・落下・エモートを許すかは引数で選ぶ。 |
| `ReleaseFromStasis` | スタシスを解く。 |
| [SetVulnerability](SetVulnerability.md) | ダメージを受けるかどうかを決める。`false`で無敵。 |
| `IsVulnerable` | ダメージを受ける状態なら成功する。 |
| `Show` | 隠した姿を戻す。 |
| `Hide` | 姿を隠す。 |
| `GetGlobalViewTransform` | 視点の位置と向き。大きさは1。v44.00から。 |
| `GetViewLocation` | 視点（カメラ）の位置。古い型。 |
| `GetViewRotation` | 視点の向き。古い型。 |
| `IsOnGround` | 地面に立っていれば成功する。 |
| `IsInAir` | 空中にいれば成功する。 |
| `IsFalling` | 落下中なら成功する。 |
| `IsGliding` | 滑空中なら成功する。 |
| `IsFlying` | 飛行中なら成功する。 |
| `IsInWater` | 水のボリュームの中にいれば成功する。 |
| `IsCrouching` | しゃがんでいれば成功する。 |
| `JumpedEvent` | ジャンプしたときに届く。 |
| `CrouchedEvent` | しゃがんだとき（`true`）と、立ち上がったとき（`false`）に届く。 |
| `SprintedEvent` | ダッシュを始めたとき（`true`）と、やめたとき（`false`）に届く。 |
| `GetLinearVelocity` | 今の速度（m/秒）。 |
| [SetLinearVelocity](SetLinearVelocity.md) | 速度（m/秒）を置き換える。 |
| `ApplyLinearImpulse` | 衝撃（N・秒）を一度だけ与える。 |
| `ApplyForce` | 力（N）を加える。 |
| `GetMass` | 質量（kg）。試したプレイヤーでは約91.8（v43.12）。 |
| `GetVehicle`（拡張） | 乗っている乗り物を返す。乗っていなければ失敗する。 |
| `GetPlayAnimationController`（拡張） | アニメーションを再生するためのコントローラーを返す。 |
| `GetFocusInterface`（拡張） | 非推奨。[npc_actions_component](../npc_actions_component/README.md)を使う。 |
| `GetNavigatable`（拡張） | 非推奨。[npc_actions_component](../npc_actions_component/README.md)を使う。 |
| `GetFortLeashable`（拡張） | 非推奨。[guard_actions_component](../guard_actions_component/README.md)を使う。 |

## 関連
- [人に物をくっつける（playerとキャラクターのentityの違い）](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)
- [テレポート・向き変更・スタシス](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
- [アニメーションの再生（GetPlayAnimationController）](../../../uefn/03_UI_Presentation/CharacterAnimationPlayback.md)
- [移動の回避策](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
