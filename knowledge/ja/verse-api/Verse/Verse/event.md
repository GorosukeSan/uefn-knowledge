# Verse.event

> 要約: 渡す値の無いイベントの型です。`event(){}`で作り、`Signal()`で知らせます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
「準備ができた」「終わった」のように、起きたことだけを知らせたいときに使います。だれが、何点で、といった値も渡したいなら、[event(t)](../event/README.md)です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

round_gate := class:
    OpenedSignal<private>:event() = event(){}

    # 外からは、AwaitとSubscribeだけができる
    GetOpenedEvent<public>():listenable() =
        OpenedSignal

    Open<public>():void =
        OpenedSignal.Signal()

WaitForGate(Gate:round_gate)<suspends>:void =
    Gate.GetOpenedEvent().Await()
    Print("開いた")
```

イベント本体を`<private>`にして、外には`listenable()`で見せます。こうすると、`Signal`を呼ぶのは自分のクラスだけになります。

## 動きと注意点
- `Signal()`したときに待っている人だけに届きます。あとから`Await()`しても、前の`Signal()`は受け取れません。先に開いていたかも知りたいなら、`logic`などの変数に覚えておきます。
- `Await()`で待っている処理が先に再開し、そのあとに`Subscribe`した関数が呼ばれます。関数どうしの順番は毎回変わるので（v44.00）、順番が大事な処理は1つの関数の中に並べます。

## 宣言
```verse
# A *recurring*, successively signaled event allowing a simple mechanism to coordinate between concurrent tasks.
event<public>() := event(tuple())
```

## 関連
- [event](../event/README.md)
- [listenable](../listenable/README.md)
- [event と task の意味](../../../uefn/01_VerseLanguage/EventAndTaskSemantics.md)
