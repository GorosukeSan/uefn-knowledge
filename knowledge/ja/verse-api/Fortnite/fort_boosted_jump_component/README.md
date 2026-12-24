# fort_boosted_jump_component

> 要約: ダッシュしながら崖の端で跳ぶと出る、勢いの付いた大ジャンプを調整する`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
屋根から屋根へ渡るアスレチックで、届く距離を決めたいときに使います。その場で跳ぶ普通のジャンプは変わりません。そちらは[fort_jump_component](../fort_jump_component/README.md)です。

## 使い方
届く距離は`HorizontalVelocity`、上がる高さは`VerticalVelocity`で決まります。デフォルトは横が1024、縦が80（cm/秒）で、ほとんど横に飛び出す動きです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 広い谷のあるコースに入ったとき。Bodyはキャラクターのentity
UseWideGapRule<public>(Body:entity):void =
    if (Boosted := Body.GetComponent[fort_boosted_jump_component]):
        Boosted.SetHorizontalVelocity(1400.0)
        Boosted.SetVerticalVelocity(300.0)
```

大ジャンプで飛び越えられては困るコースでは、`Disable`で普通のジャンプだけにできます。出したことを知りたいときは、`BoostedJumpEvent`をサブスクライブします。

## 動きと注意点
- 出すにはダッシュが要ります。[fort_sprint_component](../fort_sprint_component/README.md)を止めている間は、この設定を変えても使う場面がありません。
- 数値はv44.00で標準のキャラクターから読んだ値です。リスポーンすると、変えた値はこのデフォルトに戻ります（[再設定のしかた](../fort_locomotion_component/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating an amplified launch impulse when jumping from a ledge while sprinting
fort_boosted_jump_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Vertical jump velocity during a boosted jump, in cm/s.
    var<private> VerticalVelocity<native><public>:float = external {}

    SetVerticalVelocity<native><public>(NewVerticalVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Horizontal velocity the character is instantly boosted to when performing a boosted jump, in cm/s.
    var<private> HorizontalVelocity<native><public>:float = external {}

    SetHorizontalVelocity<native><public>(NewHorizontalVelocity:float)<transacts>:void

    BoostedJumpEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `HorizontalVelocity` `@editable` | `float` | 飛び出す横の速さ（cm/秒、デフォルト1024）。 |
| `VerticalVelocity` `@editable` | `float` | 飛び出す縦の速さ（cm/秒、デフォルト80）。 |
| `BoostedJumpEvent` | `listenable(entity)` | 大ジャンプをしたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetHorizontalVelocity` / `SetVerticalVelocity` | 横と縦の速さを変える（0〜10000）。 |
| `Enable` / `Disable` | 大ジャンプを出せるようにする / 止める。 |
| `IsEnabled` | 有効なら成功する。 |

## 関連
- [fort_jump_component](../fort_jump_component/README.md)
- [大ジャンプの調整（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-boosted-jump-component/)
