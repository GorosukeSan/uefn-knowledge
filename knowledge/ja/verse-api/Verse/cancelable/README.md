# cancelable

> 要約: 始めたことを途中でやめるための取っ手です。いちばんよく出会うのは`Subscribe`の戻り値で、`Cancel()`を呼ぶと、登録した関数が呼ばれなくなります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
イベントに関数を登録したら、必ず受け取って変数に入れておきます。捨ててしまうと外す方法が無くなり、`component`が外れたあとやラウンドをやり直したあとにも、前の関数が残ることがあります。

`OnSimulate`の中で`Await`を使う書き方なら、`component`と一緒に止まるので`cancelable`は要りません。どちらでも書けるなら、`Await`の方が片付けを忘れる心配がありません。

## 使い方
いくつも登録するときは配列に入れて、終わるときに全部まとめて外します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 範囲のメッシュと同じ entity に付ける
gate_watch_component<public> := class<final_super>(component):
    # 動いている間ずっと要る登録
    var Subscriptions<private>:[]cancelable = array{}
    # 最初の 1 回で外す登録
    var MaybeFirstTouch<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)
            set MaybeFirstTouch = option{Mesh.EntityEnteredEvent.Subscribe(OnFirstTouch)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        CancelFirstTouch()
        (super:)OnEndSimulation()

    CancelFirstTouch():void =
        if (FirstTouch := MaybeFirstTouch?):
            FirstTouch.Cancel()
        set MaybeFirstTouch = false

    OnFirstTouch(Other:entity):void =
        Print("gate: first visitor")
        CancelFirstTouch()

    OnEntered(Other:entity):void =
        Print("gate: entered")

    OnExited(Other:entity):void =
        Print("gate: exited")
```

分け方は寿命に合わせます。サンプルでは、動いている間ずっと要る登録を配列に、途中で要らなくなる物を`MaybeFirstTouch`に分けています。同じ配列に混ぜると、途中で1つだけ外すことができません。

プレイヤーごとに登録するなら、`[player]cancelable`のmapに持って、抜けた人のぶんだけ外します。

## 動きと注意点
イベントの登録は、2回`Cancel()`しても問題ありません。何も起きないだけです。

`cancelable`は自分のクラスにも実装できます。その場合は呼ばれた回数だけ中身が動くので、2回目を無視するかどうかは自分で書きます。

失敗した条件の中で`Cancel()`を呼ぶと、外したこと自体が取り消されて、登録が残ります。`if`の条件ではなく、本体で呼んでください。

## 宣言
```verse
# Implemented by classes that allow users to cancel an operation. For example, calling `subscribable.Subscribe` with a callback returns a `cancelable` object. Calling `Cancel` on the return object unsubscribes the callback.
cancelable<native><public> := interface:
    # Prevents any current or future work from completing.
    Cancel<native_callable><public>()<transacts>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Cancel` | 登録などを取り消します |

## 関連
- [サブスクライブと解除の管理](../../../uefn/02_SceneGraphDesign/SubscriptionAndCancelables.md)
- [event.Subscribe](../event/Subscribe.md)
