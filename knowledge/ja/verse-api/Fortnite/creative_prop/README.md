# creative_prop

> 要約: 島に置いた小道具（prop）をVerseから動かす型です。動く床、消える足場、開く壁、蹴れるボールなど、ギミックの「物」はだいたいこれで作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
エディターで置いたpropを`@editable`で受け取るか、`SpawnProp`でゲーム中に出して使います。Scene Graphのentityで作った物には使えません。そちらはentityの位置を直接動かします。

位置を動かす、消すだけなら物理は要りません。押すと転がるような動きには、島の物理の設定と、物理に対応したpropの両方が必要です。

## 使い方
次の例は、踏むと沈んで消え、3秒後に元の場所へ戻る足場です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 踏むと少し沈んでから消え、しばらくして戻る足場
crumbling_floor_device := class(creative_device):
    @editable
    Platform:creative_prop = creative_prop{}

    # 足場の上に重ねて置いたトリガー
    @editable
    StepTrigger:trigger_device = trigger_device{}

    @editable
    ReturnSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        Home := Platform.GetGlobalTransform()
        Sunk := transform:
            Translation := Home.Translation + vector3{Up := -30.0}
            Rotation := Home.Rotation
            Scale := Home.Scale
        loop:
            StepTrigger.TriggeredEvent.Await()
            Platform.MoveTo(Sunk, 0.6)
            Platform.Hide()
            Sleep(ReturnSeconds)
            Platform.SetGlobalTransform(Home)
            Platform.Show()
```

`MoveTo`は動き終わるまで次へ進まないので、沈む、消える、待つ、戻る、を上から順に書けます。位置はcmです。大きさも一緒に渡す型なので、元の`Scale`を引き継いでいます。

動いている間に踏まれた分は、`Await`の前なので数えません。足場ごとにこのデバイスを1つ置けば、それぞれが別々に動きます。

## 動かし方の選び方
| したいこと | 使う物 |
| --- | --- |
| 1回ずつ、着くのを待って動かす | `MoveTo` |
| 同じ動きをずっと続ける | [GetAnimationController](GetAnimationController.md) |
| 一瞬で移す | `TeleportTo`、`SetGlobalTransform` |
| 物理で飛ばす、転がす | [ApplyLinearImpulse](ApplyLinearImpulse.md) |

`MoveTo`、`TeleportTo`、`SetGlobalTransform`は、継承元の[creative_object](../creative_object/README.md)にあります。

## 動きと注意点
### 隠すか、取り除くか
`Hide`は見た目と一緒に当たり判定も切り、`Show`で両方戻ります。見えない壁を作る用途には使えません。

`Dispose`は島から取り除く関数で、元には戻せません。もう一度使う物は`Hide`にしておき、`SpawnProp`で出して用が済んだ物を`Dispose`します。`SpawnProp`には上限があるので、出しっぱなしにすると途中から出なくなります（[出し方と上限](../../../uefn/04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)）。

### 欄が空のとき
`@editable`にpropを入れ忘れると、中身は`creative_prop{}`のままです。この状態では`IsValid[]`と`TeleportTo[…]`が失敗し、重さは0が返ります。実行時エラーで止まることはなく、`TeleportTo`の失敗がログに`The specified object has been disposed or is otherwise invalid`と出るだけです（v44.00）。動かないときは、最初に欄を見ましょう。

`Dispose`した後も`IsValid[]`は失敗します。取り除いたpropに`GetTransform`を呼ぶと実行時エラーになるので、消えているかもしれないpropは、先に`IsValid[]`を確かめてください。

### 見た目を替える
`SetMaterial`は、番号を省くと0番だけを替えます。マテリアルが複数あるpropは、`?Index`で1つずつ替えてください。

## 宣言
```verse
# A Fortnite prop that has been placed or spawned in the island.
creative_prop<native><public> := class<concrete><final>(creative_object, invalidatable):
    # Destroys the `creative_prop` and remove it from the island.
    Dispose<native><override>():void

    # Succeeds if this object has been disposed of either via `Dispose()` or through an external system.
    IsDisposed<native><final><public>()<transacts><decides>:void

    # Succeeds if this object has not been disposed of either via `Dispose()` or through an external system.
    IsValid<native><override>()<transacts><decides>:void

    # Changes the Mesh used by this instance.
    SetMesh<native><public>(Mesh:mesh)<transacts>:void

    # Changes the Material of the Mesh used by this instance. Optionally can specify which Mesh element index to apply the material to, otherwise defaults to the 0 (default) Mesh element
    SetMaterial<native><public>(Material:material, ?Index:int = external {})<transacts>:void

    # Shows the `creative_prop` in the world and enable collisions.
    Show<native><public>()<transacts>:void

    # Hides the `creative_prop` in the world and disable collisions.
    Hide<native><public>()<transacts>:void

    # Enable/disable whether this prop can be damaged. If disabled, the creative prop will not take damage from attacks.
    var CanBeDamaged<public>:logic = external {}

    # Returns a ‘creative_prop’s linear velocity in meters/second.
    GetLinearVelocity<native><public>()<reads>:(/Verse.org/SpatialMath:)vector3

    # Set a ‘creative_prop’s linear velocity in meters/second. Will not do anything if physics is disabled.
    SetLinearVelocity<native><public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void

    # Apply a linear impulse to a ‘creative_prop’ with units in Newton*seconds. Will not do anything if physics is disabled.
    ApplyLinearImpulse<native><public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void

    # Returns a ‘creative_prop’s angular velocity in radians/second.
    GetAngularVelocity<native><public>()<reads>:(/Verse.org/SpatialMath:)vector3

    # Set a ‘creative_prop’s angular velocity in radians/seconds. Will not do anything if physics is disabled.
    SetAngularVelocity<native><public>(AngularVelocity:(/Verse.org/SpatialMath:)vector3):void

    # Apply an angular impulse to a ‘creative_prop’ with units in Newton*meter*seconds. Will not do anything if physics is disabled.
    ApplyAngularImpulse<native><public>(AngularImpulse:(/Verse.org/SpatialMath:)vector3):void

    # Returns a ‘creative_prop’s mass in kilograms.
    GetMass<native><public>()<reads>:float

    # Apply a force to a ‘creative_prop’ with units in Newtons. Will not do anything if physics is disabled.
    ApplyForce<native><public>(Force:(/Verse.org/SpatialMath:)vector3):void

    # Apply a torque to a ‘creative_prop’ with units in Newton*meters. Will not do anything if physics is disabled.
    ApplyTorque<native><public>(Torque:(/Verse.org/SpatialMath:)vector3):void

    # Get whether a ‘creative_prop’ is dynamic (affected by physics functions).
    GetDynamic<native><public>()<reads>:logic

    # Set whether a ‘creative_prop’ is dynamic (affected by physics functions). Will not do anything if physics is disabled OR the prop does not have a FortPhysicsComponent.
    SetDynamic<native><public>(Dynamic:logic):void
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `CanBeDamaged` | 攻撃でダメージを受けるか。`false`にすると壊されない。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Dispose` | 島から取り除く。元には戻せない。 |
| `IsDisposed` | 取り除かれていれば成功する。 |
| `IsValid` | 取り除かれていなければ成功する。 |
| `SetMesh` | 形（メッシュ）を替える。 |
| `SetMaterial` | マテリアルを替える。`?Index`を省くと0番。 |
| `Show` | 表示し、当たり判定も戻す。 |
| `Hide` | 隠し、当たり判定も切る。 |
| `GetLinearVelocity` | 速度（m/秒）を返す。 |
| `SetLinearVelocity` | 速度（m/秒）を決める。物理が無効なら何も起きない。 |
| [ApplyLinearImpulse](ApplyLinearImpulse.md) | 一瞬の力（N·s）を加える。物理が無効なら何も起きない。 |
| `GetAngularVelocity` | 回る速さ（ラジアン/秒）を返す。 |
| `SetAngularVelocity` | 回る速さ（ラジアン/秒）を決める。物理が無効なら何も起きない。 |
| `ApplyAngularImpulse` | 一瞬の回す力（N·m·s）を加える。物理が無効なら何も起きない。 |
| `GetMass` | 重さ（kg）を返す。 |
| `ApplyForce` | 力（N）を加える。続けて押すときは毎回呼ぶ。物理が無効なら何も起きない。 |
| `ApplyTorque` | 回す力（N·m）を加える。物理が無効なら何も起きない。 |
| `GetDynamic` | 物理で動く状態なら`true`を返す。 |
| `SetDynamic` | 物理で動くかどうかを切り替える。物理を使えないpropでは何も起きない。 |
| [GetAnimationController](GetAnimationController.md)（拡張） | くり返しの動きを付けるための[animation_controller](../animation_controller/README.md)を返す。 |

## 関連
- [creative_object](../creative_object/README.md)
- [propの使い回しのサンプル](../../../uefn/06_Samples/ObjectPool.md)
- [物理のpropを動かす](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)
