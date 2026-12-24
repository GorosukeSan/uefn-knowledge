# fort_jump_component

> 要約: ジャンプの勢いと、続けて跳んだときの弱まり方を変えられる`component`です。ジャンプを禁止することもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
高く跳べる靴、跳べる回数を決めたパズル、ジャンプ禁止のエリアなどに使います。踏んだ人を1回だけ打ち上げたいなら、[ジャンプ台](../../../uefn/06_Samples/JumpPad.md)の形が向いています。

## 使い方
決めた回数だけ跳べて、使い切ると跳べなくなる例です。`JumpEvent`は、その体がジャンプするたびに届きます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# パズルを始めるときにspawnする。Bodyはキャラクターのentity
LimitJumps<public>(Body:entity, JumpCount:int)<suspends>:void =
    if (Jump := Body.GetComponent[fort_jump_component]):
        for (Index := 1..JumpCount):
            Jump.JumpEvent.Await()
        Jump.Disable()

# パズルを抜けたとき
AllowJumps<public>(Body:entity):void =
    if (Jump := Body.GetComponent[fort_jump_component]):
        Jump.Enable()
```

途中で抜けられるパズルなら、`LimitJumps`を`race`で「抜けた」の待ちと競わせて、数えるのを止めてから`AllowJumps`を呼びます。

### 続けて跳んだときの弱まり方
`JumpChainVelocityScalars`は、続けて跳んだときの勢いの倍率を、1回目から順に並べた配列です。デフォルトは`1.0, 1.0, 0.75, 0.5, 0.25`で、5回目には4分の1になります。跳び続けて進むアスレチックで弱まってほしくないなら、すべて`1.0`にします。

何秒以内を「続けて」と数えるかは`JumpChainInterval`で、デフォルトは1秒です。

```verse
Jump.SetJumpChainVelocityScalars(array{1.0, 1.0, 1.0, 1.0, 1.0})
```

## 動きと注意点
- `JumpVelocity`は高さではなく、跳び上がる瞬間の速さ（cm/秒）です。高さは速さの2乗に比例して伸びるので、1.4倍にしただけでほぼ2倍の高さになります。少しずつ上げて確かめましょう。
- `JumpEvent`が渡すのは`agent`ではなく`entity`です。誰のジャンプかを使いたいなら、上の例のように、人ごとに待つ関数を動かして、その人を引数で持っておきます。
- リスポーンすると新しい体になり、禁止も勢いも元に戻ります。`LimitJumps`も前の体を数えたままなので、キャンセルして、新しい体で動かし直します。出てくるたびに設定する形は[fort_locomotion_component](../fort_locomotion_component/README.md)にあります。
- 表の「デフォルト」は、v44.00で標準のキャラクターから読んだ値です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating jumping settings to drive Fortnite movement settings
fort_jump_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Initial vertical velocity applied when the pawn jumps, in cm/s.
    var<private> JumpVelocity<native><public>:float = external {}

    SetJumpVelocity<native><public>(NewJumpVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {3600.000000}}
    # The max time between jumps, sequencing through values in the JumpChainVelocityScalars.
    var<private> JumpChainInterval<native><public>:float = external {}

    SetJumpChainInterval<native><public>(NewJumpChainInterval:float)<transacts>:void

    @editable
    # Penalty applied to the `JumpVelocity` when jumping in quick succession. Index 0 is the first jump.
    var<private> JumpChainVelocityScalars<native><public>:[]float = external {}

    SetJumpChainVelocityScalars<native><public>(NewJumpChainVelocityScalars:[]float)<transacts>:void

    JumpEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `JumpVelocity` `@editable` | `float` | 跳び上がる瞬間の速さ（cm/秒、デフォルト550）。 |
| `JumpChainInterval` `@editable` | `float` | 続けて跳んだと数える間隔（秒、デフォルト1.0）。 |
| `JumpChainVelocityScalars` `@editable` | `[]float` | 続けて跳んだときの勢いの倍率。先頭が1回目。 |
| `JumpEvent` | `listenable(entity)` | ジャンプしたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetJumpVelocity` | 跳び上がる速さを変える（0〜10000）。 |
| `SetJumpChainInterval` | 続けて跳んだと数える間隔を変える（0〜3600秒）。 |
| `SetJumpChainVelocityScalars` | 倍率の配列を丸ごと入れ替える。 |
| `Enable` / `Disable` | ジャンプできるようにする / 禁止する。 |
| `IsEnabled` | ジャンプできるなら成功する。 |

## 関連
- [fort_boosted_jump_component](../fort_boosted_jump_component/README.md)
- [キャラクターの移動の回避策](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
- [ジャンプの調整（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-jump-component/)
