# Concurrency（モジュール直下の関数・値）

> 要約: 終わるのを待てる物（`awaitable`と`task`）のモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Concurrency`

## awaitable()
`awaitable()`は、受け取る値が無い[awaitable](../awaitable/README.md)の短い書き方です。「終わったことだけ分かればよい」関数の引数にすると、イベントでも`spawn`した処理でも渡せるようになります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Concurrency }
using { /Verse.org/Simulation }

# 終わるまで待つ。ただし、長くても TimeoutSeconds まで
WaitAtMost(Work:awaitable(), TimeoutSeconds:float)<suspends>:void =
    race:
        Work.Await()
        Sleep(TimeoutSeconds)

PlayIntro()<suspends>:void =
    Sleep(5.0)

StartGame()<suspends>:void =
    Intro := spawn{PlayIntro()}
    WaitAtMost(Intro, 3.0)
    Print("開始")
```

時間切れで進んだときに終わるのは、待つことだけです。`PlayIntro`は最後まで動き続けます。

## 関連
- [awaitable](../awaitable/README.md)
- [task](../task/README.md)
- [race / sync / branch の使い方とハマりどころ](../../../uefn/01_VerseLanguage/RaceSyncBranch.md)
