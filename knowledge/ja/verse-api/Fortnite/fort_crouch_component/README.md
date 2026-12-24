# fort_crouch_component

> 要約: しゃがんで動く速さを決め、しゃがんだことと立ったことを知らせてくれる`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
隠れて進むゲームで、しゃがんだ人だけ見つかりにくくする、低い通路をゆっくり進ませる、といった場面に使います。

## 使い方
しゃがんでいる間だけ「隠れている」とみなす例です。イベントは切り替わった瞬間にしか届かないので、結果を変数に持っておき、見張りの側はそれを読みます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

stealth_state := class:
    Body:entity
    var IsHidden<public>:logic = false

    # ゲームに入ったときにspawnする
    Watch<public>()<suspends>:void =
        if (Crouch := Body.GetComponent[fort_crouch_component]):
            Crouch.SetCrouchRunSpeed(180.0)
            loop:
                Crouch.EnterCrouchEvent.Await()
                set IsHidden = true
                Crouch.ExitCrouchEvent.Await()
                set IsHidden = false
```

### 三つの速さ
前へ進む速さは`CrouchRunSpeed`です。前へ進む間はいつも「走っている」扱いになるためで、`CrouchWalkSpeed`だけを変えても、前へ進む速さは変わりません。後ろ向きなど前以外には`CrouchJogSpeed`が使われ、横と後ろへ動くときは、さらに倍率が掛かります。

## 動きと注意点
- 立っているときの速さには影響しません。横と後ろの倍率も、[fort_locomotion_component](../fort_locomotion_component/README.md)とは別に持っています。
- v43.12までの`CrouchSpeed`と[SetCrouchSpeed](SetCrouchSpeed.md)は、v44.00で三つの速さに分かれました。
- デフォルトの値は、v44.00で標準のキャラクターから読んだ物です。リスポーンするとデフォルトに戻り、待っている関数も前の体を見たままになります。上の例は、新しい体で作り直してください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating crouch settings to drive Fortnite crouched movement
fort_crouch_component<native><public> := class<final_super><epic_internal>(component, enableable, fort_strafeable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while walking crouched, in cm/s.
    var<private> CrouchWalkSpeed<native><public>:float = external {}

    SetCrouchWalkSpeed<native><public>(NewCrouchWalkSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while jogging crouched, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward.
    var<private> CrouchJogSpeed<native><public>:float = external {}

    SetCrouchJogSpeed<native><public>(NewCrouchJogSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while running crouched, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward crouched speed.
    var<private> CrouchRunSpeed<native><public>:float = external {}

    SetCrouchRunSpeed<native><public>(NewCrouchRunSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving sideways crouched.
    var SidewaysSpeedModifier<override><native>:float = external {}

    SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving backwards crouched.
    var BackwardSpeedModifier<override><native>:float = external {}

    SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void

    EnterCrouchEvent<native><public>:listenable(entity) = external {}

    ExitCrouchEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CrouchRunSpeed` `@editable` | `float` | しゃがんで前へ進む速さ（cm/秒、デフォルト250）。 |
| `CrouchJogSpeed` `@editable` | `float` | しゃがんで前以外へ動く速さ（cm/秒、デフォルト225）。 |
| `CrouchWalkSpeed` `@editable` | `float` | しゃがんで歩く速さ（cm/秒、デフォルト200）。 |
| `SidewaysSpeedModifier` `@editable` | `float` | 横へ動くときの倍率（0〜1、デフォルト0.8）。 |
| `BackwardSpeedModifier` `@editable` | `float` | 後ろへ動くときの倍率（0〜1、デフォルト0.65）。 |
| `EnterCrouchEvent` | `listenable(entity)` | しゃがんだときに届く。 |
| `ExitCrouchEvent` | `listenable(entity)` | しゃがむのをやめたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetCrouchRunSpeed` / `SetCrouchJogSpeed` / `SetCrouchWalkSpeed` | それぞれの速さを変える（0〜10000）。 |
| `SetSidewaysSpeedModifier` / `SetBackwardSpeedModifier` | 横と後ろの倍率を変える。範囲の外は0〜1に収まる。 |
| `Enable` / `Disable` | しゃがめるようにする / 禁止する。 |
| `IsEnabled` | しゃがめるなら成功する。 |
| [SetCrouchSpeed](SetCrouchSpeed.md) | v43.12までの関数。v44.00で無くなった。 |

## 関連
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [しゃがみの調整（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-crouch-component/)
