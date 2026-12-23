# suspends

> 要約: 途中で待つ処理を書くための`<suspends>`の呼び方と、「呼び出せない」とエラーになる場面を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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

`<suspends>`を付けた関数は、時間をまたいで実行できるようになります。CountDownは、指定した秒数だけ待ってから値を返します。

Callerのように、`<suspends>`の関数の中からならそのまま呼べます。Startのような普通の関数から始めたい場合は、`spawn{}`を使ってあげます。

## 書き方
```verse
# 断片
Name()<suspends>:int
Run(Callback()<suspends>:void)<suspends>:void
```

イベントを待つ、アニメーションの完了を待つ、といった処理に使います。待ったあとで成否を返したいときは、`logic`か`?t`を戻り値にしてあげましょう。

## 呼べない場所

失敗コンテキストでは呼べないので、`if`の条件の中で直接呼ぶとエラーになります。一度変数に受けてから、`if`で調べてください。

| 書いたもの | 結果 |
|---|---|
| `<suspends>`でない関数から直接呼ぶ | V3512 |
| `<decides>`との併用 | V3656 |
| `if`の条件で呼ぶ | V3512 |
| `spawn{F()}`を指定子の無い関数で | 通る（`<transacts>`の関数の中ではV3512） |
| `<suspends><transacts>`の関数で`Sleep` | V3512（`Sleep`はno_rollback） |
| overrideで`<suspends>`を足す | V3532 / V3523（外すのは通る） |
| `sync` / `race`などを`<suspends>`の外に書く | V3512 |

`<suspends><decides>`と並べて書くことはできないというわけです。

## 付けられる場所

| 場所 | 可否 |
|---|---|
| 関数・メソッド・interfaceのメソッド、関数の型 | 可（`<suspends>`の型の引数には、そうでない関数も渡せる） |
| `class<suspends>` | 不可（V3512） |
| 自分のコンストラクタ（`<constructor>`） | 不可（V3604） |

`<suspends>`は効果を足すだけの指定子で、他の効果は消えません。ほかに何も指定しない`<suspends>`の関数はno_rollbackのままで、`<computes><suspends>`のように並べることもできます。

## 関連
- [effects](effects.md) / [decides](decides.md) / [spawn](spawn.md) / [sync](sync.md) / [race](race.md) / [rush](rush.md) / [branch](branch.md)
- [エフェクト指定子とno_rollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
