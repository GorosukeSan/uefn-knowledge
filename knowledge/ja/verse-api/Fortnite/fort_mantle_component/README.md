# fort_mantle_component

> 要約: 壁の縁や高い段差に手を掛けて、よじ登る動きを決める`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
塀を越えられては困る脱出ゲームや、決めた道だけを通らせたいコースで、よじ登りを止めるのに使います。走りながら低い障害物を越える動きは、[fort_hurdle_component](../fort_hurdle_component/README.md)です。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 脱出ゲームが始まったとき。Bodyはキャラクターのentity
LockWalls<public>(Body:entity):void =
    if (Mantle := Body.GetComponent[fort_mantle_component]):
        Mantle.Disable()
    # 低い柵を越える動きは別のcomponentなので、一緒に止める
    if (Hurdle := Body.GetComponent[fort_hurdle_component]):
        Hurdle.Disable()
```

二つの`if`を分けているのは、片方が付いていないキャラクターでも、もう片方は止めたいからです。

## 動きと注意点
- `MinLedgeHeight`は「この高さより低い縁には、よじ登らない」という下限です。登れる高さの上限ではないので、上げても高い壁に登れるようにはなりません。デフォルトは地上で245 cm、水中で140 cmです（v44.00）。
- リスポーンした人や途中参加の人は登れる状態なので、出てくるたびに止めます（[書き方](../fort_locomotion_component/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal onto ledges above hurdle height
fort_mantle_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum ledge height the character can mantle onto, in cm.
    var<private> MinLedgeHeight<native><public>:float = external {}

    SetMinLedgeHeight<native><public>(NewMinLedgeHeight:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum ledge height the character can mantle onto while in water, in cm.
    var<private> MinLedgeHeightInWater<native><public>:float = external {}

    SetMinLedgeHeightInWater<native><public>(NewMinLedgeHeightInWater:float)<transacts>:void

    MantleEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MinLedgeHeight` `@editable` | `float` | よじ登れる縁の、いちばん低い高さ（cm、デフォルト245）。 |
| `MinLedgeHeightInWater` `@editable` | `float` | 水中からよじ登れる縁の、いちばん低い高さ（cm、デフォルト140）。 |
| `MantleEvent` | `listenable(entity)` | よじ登ったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetMinLedgeHeight` | 地上での下限を変える（0〜10000）。 |
| `SetMinLedgeHeightInWater` | 水中での下限を変える（0〜10000）。 |
| `Enable` / `Disable` | よじ登れるようにする / 禁止する。 |
| `IsEnabled` | よじ登れるなら成功する。 |

## 関連
- [fort_hurdle_component](../fort_hurdle_component/README.md)
- [よじ登りの調整（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-mantle-component/)
