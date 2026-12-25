# fort_hurdle_component

> 要約: 柵のような低い障害物を、走る勢いのまま飛び越える動きを決める`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
障害物競走でボタンを押さなくても飛び越えさせたいときや、柵を越えさせたくないときに使います。手を掛けて登る高い段差は、[fort_mantle_component](../fort_mantle_component/README.md)です。

## 使い方
障害物競走の間だけ自動で越えられるようにして、越えた数を数える例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Goal個を越えたら戻る。Bodyは走る人のentity
RunHurdleRace<public>(Body:entity, Goal:int)<suspends>:void =
    if (Hurdle := Body.GetComponent[fort_hurdle_component]):
        Hurdle.SetAutoHurdle(true)
        defer:
            Hurdle.SetAutoHurdle(false)
        for (Index := 1..Goal):
            Hurdle.HurdleEvent.Await()
```

時間切れでキャンセルしたいなら、`Sleep`と一緒に`race`に並べます。途中で止められても、`defer`があるので設定は戻ります。

## 動きと注意点
- 標準のキャラクターは、`AutoHurdle`も`HurdleOverJumpableObjects`も`false`でした（v44.00）。普通に跳んで越えられる高さの物も飛び越える動きにしたいときに、`HurdleOverJumpableObjects`を`true`にします。
- 走っている人が倒されると、リスポーンしたあとは別の`entity`です。上の例は前の体のイベントを待ち続けるので、リスポーンの待ちと一緒に`race`に並べて、キャンセルされるようにします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal over low obstacles at full forward speed
fort_hurdle_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable {}
    # Whether the character automatically hurdles.
    var<private> AutoHurdle<native><public>:logic = external {}

    SetAutoHurdle<native><public>(NewAutoHurdle:logic)<transacts>:void

    @editable {}
    # Whether the character can hurdle over low obstacles when they can be jumped over.
    var<private> HurdleOverJumpableObjects<native><public>:logic = external {}

    SetHurdleOverJumpableObjects<native><public>(NewHurdleOverJumpableObjects:logic)<transacts>:void

    HurdleEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AutoHurdle` `@editable` | `logic` | 操作しなくても飛び越えるか（デフォルト`false`）。 |
| `HurdleOverJumpableObjects` `@editable` | `logic` | ジャンプで越えられる物も飛び越えるか（デフォルト`false`）。 |
| `HurdleEvent` | `listenable(entity)` | 飛び越えたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetAutoHurdle` | 自動で飛び越えるかを変える。 |
| `SetHurdleOverJumpableObjects` | ジャンプで越えられる物も対象にするかを変える。 |
| `Enable` / `Disable` | 飛び越えられるようにする / 禁止する。 |
| `IsEnabled` | 飛び越えられるなら成功する。 |

## 関連
- [fort_mantle_component](../fort_mantle_component/README.md)
- [障害物の飛び越え（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-hurdle-component/)
