# event.Await

> 要約: 次の`Signal`が来るまで待ち、送られた値を返します。`<suspends>`の関数の中でだけ使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 合図から制限時間内に答えが来たかを調べる
quick_answer_component<public> := class<final_super>(component):
    @editable
    LimitSeconds:float = 5.0

    # 答える側が Signal する
    Answered<public>:event(agent) = event(agent){}
    StartRequested:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        # 先に待ち始めてから、合図を送る
        branch:
            RunQuestion()
        StartRequested.Signal()
        Sleep(LimitSeconds + 1.0)

    RunQuestion()<suspends>:void =
        StartRequested.Await()
        MaybeWinner := AwaitAnswer()
        if (Winner := MaybeWinner?):
            Print("answered in time")
        else:
            Print("time is up")

    # 間に合えば答えた人、時間切れなら false
    AwaitAnswer()<suspends>:?agent =
        race:
            block:
                Winner := Answered.Await()
                option{Winner}
            block:
                Sleep(LimitSeconds)
                false
```

1回だけ待つなら`Await()`を1つ、くり返すなら`loop`に入れます。時間切れや中止も同時に待つなら`race`です。どれかが先に終わると、残りの待ちは自動で取り消されるので、解除のコードは要りません。

## 動きと注意点
受け取れるのは、待ち始めたあとの`Signal`だけです。サンプルで、`branch`の中の待ちを先に始めてから`StartRequested.Signal()`を呼んでいるのはそのためです。順番が逆だと、もう終わった合図を待ち続けることになります。

ループの中でも、前の処理が`Sleep`などで待っている間に来た`Signal`は受け取れません。ボタンの連打を無視したいときはこの性質が役に立ちますが、点数のように1回も落とせない物は[Subscribe](Subscribe.md)で受けます。

## 宣言
```verse
# Suspends the current task until another task calls `Signal`.
# If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
Await<native><override>()<suspends>:t
```

## 関連
- [Signalはためておかれない](../../../uefn/01_VerseLanguage/EventAndTaskSemantics.md)
