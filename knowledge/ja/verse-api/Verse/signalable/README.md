# signalable

> 要約: `Signal`で合図を送れる物の共通の型です。自作の`event`が当てはまります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
合図を送るだけの処理に`event`を渡すとき、引数の型に使います。`event(int)`のまま渡すと、その関数の中で待つことも登録することもできてしまいます。`signalable(int)`なら「ここは送る役」と型で決められます。受ける側には[listenable](../listenable/README.md)で渡すと、役割がきれいに分かれます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

countdown_component<public> := class<final_super>(component):
    SecondsLeft<private>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        branch:
            ShowSeconds(SecondsLeft)
        CountDown(SecondsLeft, 10)

    # 送る役
    CountDown(Output:signalable(int), From:int)<suspends>:void =
        for (Passed := 0..From):
            Output.Signal(From - Passed)
            Sleep(1.0)

    # 受ける役
    ShowSeconds(Input:listenable(int))<suspends>:void =
        loop:
            Seconds := Input.Await()
            Print("{Seconds}")
```

送ったときに何が起きるか、待っている側と登録した関数がどの順で動くかは、[event.Signal](../event/Signal.md)にまとめています。

## 宣言
```verse
# A parametric interface implemented by events with a `payload` that can be signaled.
# Can be used with `awaitable`, `subscribable`, or both (see: `listenable`).
signalable<native><public>(payload:type) := interface:
    (/Verse.org/Verse/signalable:)Verse_signalable_Variance<private>(:payload):tuple() = external {}

    # Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
    Signal<native_callable><public>(Val:payload):void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Signal` | 待っている処理と登録された関数に値を送ります |
