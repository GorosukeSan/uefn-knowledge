# fort_swim_component

> 要約: 泳ぐ速さを決め、水に入ったことと出たことを知らせてくれる`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
水の多い島で移動を速くしたいときや、「水に落ちたら失格」のようなルールを作るときに使います。

## 使い方
水に入って一定の時間がたったら失敗にする、息継ぎのルールの例です。その前に上がれば、数え直します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 息が切れたら戻る。Bodyはキャラクターのentity
WaitForOutOfBreath<public>(Body:entity, BreathSeconds:float)<suspends>:void =
    if (Swim := Body.GetComponent[fort_swim_component]):
        loop:
            Swim.EnterSwimEvent.Await()
            RanOut := race:
                block:
                    Sleep(BreathSeconds)
                    true
                block:
                    Swim.ExitSwimEvent.Await()
                    false
            if (RanOut?):
                return
```

## 動きと注意点
- 走る速さを変えても、泳ぐ速さは変わりません。水の中も速くしたいなら、`SetSwimSpeed`も一緒に呼びます。デフォルトは300で、走る速さ550の半分ほどです（v44.00）。
- 付いていないキャラクターでは、上の関数はすぐに戻ります。失格の処理につなげる前に、付いているかを確かめておくと、始まった途端に失格になる事故を防げます。
- リスポーンすると速さはデフォルトに戻り、上の関数も前の体を待ち続けます。キャンセルして、新しい体で始め直します（[再設定のしかた](../fort_locomotion_component/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating surface water traversal with a dedicated movement speed
fort_swim_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum speed while swimming, in cm/s.
    var<private> SwimSpeed<native><public>:float = external {}

    SetSwimSpeed<native><public>(NewSwimSpeed:float)<transacts>:void

    EnterSwimEvent<native><public>:listenable(entity) = external {}

    ExitSwimEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SwimSpeed` `@editable` | `float` | 泳ぐ速さの上限（cm/秒、デフォルト300）。 |
| `EnterSwimEvent` | `listenable(entity)` | 泳ぎ始めたときに届く。 |
| `ExitSwimEvent` | `listenable(entity)` | 泳ぎ終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetSwimSpeed` | 泳ぐ速さの上限を変える（0〜10000）。 |
| `Enable` / `Disable` | 泳ぐ動きを使えるようにする / 止める。 |
| `IsEnabled` | 有効なら成功する。 |

## 関連
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [泳ぎの調整（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-swim-component/)
