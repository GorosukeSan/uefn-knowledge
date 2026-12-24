# fort_glide_component

> 要約: グライダーの速さと、開ける高さ、空中での開き直しを決める`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
塔から滑空して的に降りるゲームや、空中で何度も開き直せる島を作るときに使います。グライダーを開く前の落ち方は、[fort_skydive_component](../fort_skydive_component/README.md)です。

## 使い方
低い塔からでも滑空できて、何度でも開き直せるようにする例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 滑空のコースに入ったとき。Bodyはキャラクターのentity
UseGlideCourse<public>(Body:entity):void =
    if (Glide := Body.GetComponent[fort_glide_component]):
        Glide.SetGliderRedeploy(true)
        Glide.SetMinimumDeployHeight(300.0)
        # ゆっくり降りて、横へは速く進む
        Glide.SetTerminalVelocity(250.0)
        Glide.SetMaxLateralSpeed(2400.0)
```

遠くまで飛ばしたいときは、降りる速さ（`TerminalVelocity`）を下げるか、横の速さ（`MaxLateralSpeed`）を上げます。`LateralFriction`を下げると、横へ流れる勢いが残りやすくなり、狙った所へ止めにくくなります。

## 動きと注意点
- グライダーは、スカイダイブできる間しか開けません。グライダーを禁止したいときに[fort_skydive_component](../fort_skydive_component/README.md)を止めると、滑空もできなくなります。
- デフォルトでは、空中での開き直しはできません。地面から576 cmより低いと開けず、3500 cmまで落ちると自動で開きます（v44.00）。
- `TerminalVelocity`は下向きの速さを正の数で書きます。v44.00で`-700.0`を入れると`0.0`になりました。
- リスポーンするとデフォルトの性能に戻ります（[再設定のしかた](../fort_locomotion_component/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a deployable glider providing steerable, speed-limited descent
fort_glide_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while gliding, damping lateral drift.
    var<private> LateralFriction<native><public>:float = external {}

    SetLateralFriction<native><public>(NewLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while gliding, in cm/s.
    var<private> MaxLateralSpeed<native><public>:float = external {}

    SetMaxLateralSpeed<native><public>(NewMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while gliding, in cm/s.
    var<private> TerminalVelocity<native><public>:float = external {}

    SetTerminalVelocity<native><public>(NewTerminalVelocity:float)<transacts>:void

    @editable {}
    # If true, the glider can be redeployed mid-air when the character is at a sufficient height.
    var<private> GliderRedeploy<native><public>:logic = external {}

    SetGliderRedeploy<native><public>(NewGliderRedeploy:logic)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Minimum height above the ground at which the glider can be deployed, in cm.
    var<private> MinimumDeployHeight<native><public>:float = external {}

    SetMinimumDeployHeight<native><public>(NewMinimumDeployHeight:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Height above the ground at which the glider deploys automatically, in cm.
    var<private> AutoDeployHeight<native><public>:float = external {}

    SetAutoDeployHeight<native><public>(NewAutoDeployHeight:float)<transacts>:void

    EnterGlideEvent<native><public>:listenable(entity) = external {}

    ExitGlideEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TerminalVelocity` `@editable` | `float` | 降りる速さの上限（cm/秒、デフォルト500）。 |
| `MaxLateralSpeed` `@editable` | `float` | 横へ進む速さの上限（cm/秒、デフォルト1800）。 |
| `LateralFriction` `@editable` | `float` | 横へ流れる勢いを弱める摩擦（1/秒、デフォルト1.2）。大きいほど早く止まる。 |
| `GliderRedeploy` `@editable` | `logic` | 空中で開き直せるか（デフォルト`false`）。 |
| `MinimumDeployHeight` `@editable` | `float` | 開ける高さの下限（地面から、cm、デフォルト576）。 |
| `AutoDeployHeight` `@editable` | `float` | 自動で開く高さ（地面から、cm、デフォルト3500）。 |
| `EnterGlideEvent` | `listenable(entity)` | 滑空を始めたときに届く。 |
| `ExitGlideEvent` | `listenable(entity)` | 滑空が終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetTerminalVelocity` | 降りる速さの上限を変える（0〜10000）。 |
| `SetMaxLateralSpeed` | 横へ進む速さの上限を変える（0〜10000）。 |
| `SetLateralFriction` | 横の摩擦を変える（0〜100）。 |
| `SetGliderRedeploy` | 空中で開き直せるかを変える。 |
| `SetMinimumDeployHeight` | 開ける高さの下限を変える（0〜100000）。 |
| `SetAutoDeployHeight` | 自動で開く高さを変える（0〜100000）。 |
| `Enable` / `Disable` | 滑空できるようにする / 禁止する。 |
| `IsEnabled` | 滑空できるなら成功する。 |

## 関連
- [fort_skydive_component](../fort_skydive_component/README.md)
- [グライダーの調整（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-glide-component/)
