# fort_slide_component

> 要約: スライディングの最高速と、滑り込みで敵に与えるダメージの有無を決める`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
氷の坂を勢いよく滑らせたり、スライディングを禁止したりするときに使います。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 氷の坂に入ったとき。Bodyはキャラクターのentity
StartIceSlope<public>(Body:entity):void =
    if (Slide := Body.GetComponent[fort_slide_component]):
        Slide.SetMaxSlideSpeed(2500.0)
        # 競走なので、ぶつかっても蹴らない
        Slide.SetSlideKick(false)
```

坂を抜けたら戻すので、変える前に`MaxSlideSpeed`と`SlideKick`を読んで覚えておきます（[範囲の中だけ変える例](../../../uefn/06_Samples/SpeedZone.md)）。

決めるのは最高速だけです。どれだけ速くなるかは、坂の角度や滑り始めの勢いで変わります。滑っている間の効果音などは、`EnterSlideEvent`で始めて`ExitSlideEvent`で止めます。

## 動きと注意点
- `MaxSlideSpeed`を、滑るのに要る最低の速さ（digestによると標準で400）以下にすると、スライディングできなくなります。遅くしたいだけのときに下げすぎないようにします。禁止したいときは、`Disable`のほうが意図が伝わります。
- デフォルトは、最高速1200、蹴りありです（v44.00）。リスポーンした人はこの状態に戻ります（[再設定のしかた](../fort_locomotion_component/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a momentum-preserving slide with optional slide-kick functionality
fort_slide_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum speed the character can reach while sliding, in cm/s. At or below the minimum slide speed (400 by default), the character cannot slide.
    var<private> MaxSlideSpeed<native><public>:float = external {}

    SetMaxSlideSpeed<native><public>(NewMaxSlideSpeed:float)<transacts>:void

    @editable {}
    # If true, the character's slide impacts enemies, performing Slide Kick damage.
    var<private> SlideKick<native><public>:logic = external {}

    SetSlideKick<native><public>(NewSlideKick:logic)<transacts>:void

    EnterSlideEvent<native><public>:listenable(entity) = external {}

    ExitSlideEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MaxSlideSpeed` `@editable` | `float` | 滑る速さの上限（cm/秒、デフォルト1200）。 |
| `SlideKick` `@editable` | `logic` | 滑り込んで敵にダメージを与えるか（デフォルト`true`）。 |
| `EnterSlideEvent` | `listenable(entity)` | 滑り始めたときに届く。 |
| `ExitSlideEvent` | `listenable(entity)` | 滑り終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetMaxSlideSpeed` | 滑る速さの上限を変える（0〜10000）。 |
| `SetSlideKick` | 敵にダメージを与えるかを変える。 |
| `Enable` / `Disable` | スライディングできるようにする / 禁止する。 |
| `IsEnabled` | スライディングできるなら成功する。 |

## 関連
- [fort_sprint_component](../fort_sprint_component/README.md)
- [スライディングの調整（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-slide-component/)
