# event

> 要約: 自分で作る合図です。`Signal`で送ると、`Await`で待っている処理と、`Subscribe`で登録した関数に届きます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
「扉が開いた」「点数が変わった」のような出来事を、ほかの処理へ知らせるときに使います。送る側は、だれが受けるかを知らなくてかまいません。`event(int)`のように型を書くと値を1つ渡せます。渡す物が無ければ`event()`です。

相手の数や場所が決まっていないなら、`entity`の階層に流す[Entity.SendDown](../entity/SendDown.md)の方が合います。`event`は、参照を持っている相手とつなぐときに使います。

## 使い方
ベルを鳴らすと、待っている処理が動き、登録した関数で回数を数える例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

bell_component<public> := class<final_super>(component):
    # Signal できるのはこの component だけ
    RangSource<private><final>:event(int) = event(int){}
    # 外へは、待つ・登録するだけの形で見せる
    RangEvent<public><final>:listenable(int) = MakeProxyListenable(RangSource)

    # 鳴らす側が呼ぶ。Volume は音の大きさ
    Ring<public>(Volume:int):void =
        RangSource.Signal(Volume)

# ベルと同じ entity に付ける
bell_listener_component<public> := class<final_super>(component):
    var RingCount<private>:int = 0
    var Subscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Bell := Entity.GetComponent[bell_component]):
            set Subscription = option{Bell.RangEvent.Subscribe(CountRing)}

    OnSimulate<override>()<suspends>:void =
        if (Bell := Entity.GetComponent[bell_component]):
            loop:
                Volume := Bell.RangEvent.Await()
                Print("someone rang the bell ({Volume})")
                # 応対している間のベルは、ここでは拾わない
                Sleep(5.0)

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    CountRing(Volume:int):void =
        set RingCount += 1
```

受け方は、待てる場所にいるかで選びます。`OnSimulate`のように`<suspends>`の中なら[Await](Await.md)をループに書くのが簡単で、解除のコードも要りません。それ以外の場所や、1回も取りこぼしたくないときは[Subscribe](Subscribe.md)です。

サンプルでは`event`そのものを`<private>`にし、`MakeProxyListenable`で包んだ物を公開しています。こうすると、外からは受け取れても、勝手に`Signal`はできません。

## 動きと注意点
**送った合図はためておかれません。** だれも待っていないときに`Signal`しても消えるだけで、あとから`Await`しても受け取れません。サンプルの`Await`のループも、`Sleep`している間に鳴ったベルは拾いません。登録した`CountRing`の方は毎回呼ばれます。

「もう起きたか」をあとから知りたい場合は、変数に残してから`Signal`します。受ける側は、変数を見て、まだなら待つ、という順に書きます。

`Subscribe`は、アップロードのバージョンがv43.00以降の島で使えます。

## 宣言
```verse
# A *recurring*, successively signaled parametric `event` with a `payload` allowing a simple mechanism to coordinate between concurrent tasks.
event<native><public>(t:type) := class(signalable(t), awaitable(t), @available {MinUploadedAtFNVersion := 4300} listenable(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/event:)Verse_event_Variance_Inherited<private>(:t):tuple(t, t, t) = external {}

    (/Verse.org/Verse/event:)Verse_event_Variance<private>(:t):tuple(t, t) = external {}

    # Suspends the current task until another task calls `Signal`.
    # If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
    Await<native><override>()<suspends>:t

    # Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.
    #
    # Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
    Signal<native><override>(Val:t):void

    @available {MinUploadedAtFNVersion := 4300}
    # Registers `Callback` to be invoked each time `Signal` is called.
    # Call `Cancel` on the returned `cancelable` to unregister `Callback`.
    Subscribe<native><override>(Callback:type {_(:t):void})<transacts>:cancelable
```

## 関数
| 関数 | 説明 |
| --- | --- |
| [Signal](Signal.md) | 合図を送ります。渡した値が全員に届きます |
| [Await](Await.md) | 次の`Signal`まで待って、その値を返します |
| [Subscribe](Subscribe.md) | `Signal`のたびに呼ばれる関数を登録します |

## 関連
- [自前のeventの待ち方](../../../uefn/01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [Signalはためておかれない](../../../uefn/01_VerseLanguage/EventAndTaskSemantics.md)
