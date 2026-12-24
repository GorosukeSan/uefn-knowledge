# subscribable

> 要約: `Subscribe`で関数を登録できる物のインターフェースです。待つ（`Await`）ことと送る（`Signal`）ことはできません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
関数の引数を「サブスクライブさえできればよい」と宣言したいときに使います。ただ、イベントを外へ公開するなら、待つこともできる[listenable](../listenable/README.md)の方が、使う側に親切です。

| 型 | サブスクライブする | 待つ | 送る |
| --- | --- | --- | --- |
| `subscribable(t)` | ○ | × | × |
| [awaitable](../awaitable/README.md)`(t)` | × | ○ | × |
| [listenable](../listenable/README.md)`(t)` | ○ | ○ | × |
| [event](../event/README.md)`(t)` | ○ | ○ | ○ |

## 使い方
送る側の都合を知らなくても数えられる、カウンターの例です。`agent`を送るイベントなら、`button_device`の`InteractedWithEvent`でも`volume_device`の`AgentEntersEvent`でも渡せます。`trigger_device`の`TriggeredEvent`は`?agent`を送るので、型が合いません。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

agent_counter := class:
    var Count:int = 0
    var Subscription:?cancelable = false

    Start(Source:subscribable(agent)):void =
        Stop()
        set Subscription = option{Source.Subscribe(OnAgent)}

    Stop():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false

    OnAgent(Agent:agent):void =
        set Count += 1
```

`Subscribe`が返す`cancelable`を取っておき、終わったら`Cancel()`します。捨ててしまうと、登録を外す方法がありません。

## 動きと注意点
`Cancel()`したあとの`Signal`では、関数は呼ばれません（v44.00）。渡す値が無いイベントは、`subscribable()`と書けます（`subscribable(tuple())`の別名）。

## 宣言
```verse
# A parametric interface implemented by events with a `payload` that can be subscribed to.
# Matched with `signalable.`
subscribable<native><public>(t:type) := interface:
    (/Verse.org/Verse/subscribable:)Verse_subscribable_Variance<private>():tuple(t) = external {}

    # Registers `Callback` to be invoked on matching calls to `signable.Signal`.
    # Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
    Subscribe<public>(Callback:type {_(:t):void})<transacts>:cancelable
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Subscribe` | イベントが届くたびに呼ぶ関数を登録し、外すための`cancelable`を返す |

## 関連
- [event](../event/README.md)
- [サブスクライブと cancelable の管理](../../../uefn/02_SceneGraphDesign/SubscriptionAndCancelables.md)
