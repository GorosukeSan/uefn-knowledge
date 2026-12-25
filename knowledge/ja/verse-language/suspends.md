# suspends

> 要約: 途中で待つ処理を書くための`<suspends>`の呼び方と、「呼び出せない」とエラーになる場面を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 少し待ってから値を返す
CountDown(Seconds:float)<suspends>:int =
    Sleep(Seconds)
    1

Caller()<suspends>:void =
    Result := CountDown(1.0)
    if (Result > 0):
        Print("done")

# 普通の関数からは spawn で始める
Start():void =
    spawn{ Caller() }
```

`<suspends>`を付けた関数は、途中で待ってから続きを実行できるようになります。CountDownは、指定した秒数だけ待ってから値を返します。

`<suspends>`の関数は、呼んだその場で走り始めて、最初に待つ所まで進みます。中で一度も待たなければ、普通の関数と同じようにすぐ戻ってきます。`spawn{}`で始めた場合も、最初に待つ所まで進んでから、`spawn{}`の次の行に移ります。

Callerのように、`<suspends>`の関数の中からならそのまま呼べます。Startのような普通の関数から始めたい場合は、`spawn{}`を使ってあげます。

## 書き方
```verse
Name()<suspends>:int
Run(Callback()<suspends>:void)<suspends>:void
```

イベントを待つ、アニメーションの完了を待つ、といった処理に使います。待ったあとで成否を返したいときは、`logic`か`?t`を戻り値にしてあげましょう。

## 呼べない場所

[失敗コンテキスト](failure.md)では呼べないので、`if`の条件の中で直接呼ぶとエラーになります。一度変数に受けてから、`if`で調べてください。

| 書いたもの | 結果 |
|---|---|
| `<suspends>`でない関数から直接呼ぶ | V3512 |
| `<decides>`との併用 | V3656 |
| `if`の条件で呼ぶ | V3512 |
| `spawn{F()}`を指定子の無い関数で | 通る（`<transacts>`の関数の中ではV3512） |
| `<suspends><transacts>`の関数で`Sleep`、eventの`Await`、`branch` | V3512（どれも、失敗しても元に戻せないno_rollbackです） |
| overrideで`<suspends>`を足す | V3532 / V3523（外すのは通る） |
| `sync` / `race`などを`<suspends>`の外に書く | V3512 |

`<suspends>`の関数の中でも、呼べる場所と呼べない場所があります。

| 場所 | `<suspends>`の関数の呼び出し |
|---|---|
| `if`の`then` / `else`、`for`の本体、`loop`の本体 | 呼べます |
| `A[0] or W()`の右側 | 呼べます |
| `if`の条件、`for (...)`の括弧、`or`の左側、`not`、`logic{}`、`option{}` | V3512 |
| `defer`の本体、`profile`の本体 | V3512 |

`for (X : W())`のように、待って取った配列を直接回すことはできません。`Items := W()`と先に受けてから`for (X : Items)`にします。

## 付けられる場所

| 場所 | 可否 |
|---|---|
| 関数・メソッド・interfaceのメソッド、関数の型 | 可（`<suspends>`の型の引数には、そうでない関数も渡せる） |
| `class<suspends>` | 不可（V3512） |
| 自分のコンストラクタ（`<constructor>`） | 不可（V3604） |

`<suspends>`は「待てる」というエフェクトを足すだけの指定子で、ほかのエフェクトは消えません。ほかに何も指定しない`<suspends>`の関数はno_rollbackのままで、`<computes><suspends>`のように並べることもできます。

## 関連
- [effects](effects.md) / [decides](decides.md) / [spawn](spawn.md) / [sync](sync.md) / [race](race.md) / [rush](rush.md) / [branch](branch.md)
- [エフェクト指定子とno_rollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
