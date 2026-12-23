# spawn

> 要約: 終わるのを待たずに、関数を裏で動かしたいときの`spawn`を紹介します。呼び出し元がキャンセルされても止まりません。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Concurrency }

Countdown(N:int)<suspends>:int =
    for (I := 1..N):
        Sleep(1.0)
    N

# suspends でない関数から始めて task を返す
StartCountdown():task(int) =
    spawn{ Countdown(3) }

WaitCountdown()<suspends>:int =
    T := StartCountdown()
    T.Await()
```

`spawn{F()}`と書くと、`<suspends>`の関数を別のタスクとして始めて、`task(t)`が返ります。

StartCountdownは、Countdownを別のタスクとして始めて、`task(int)`を返します。呼び出し元は終わるのを待たないので、`<suspends>`が付いていない関数からでも始められます。

あとから結果が欲しい場合は、WaitCountdownのように`Await()`します。型は`task(戻り値の型)`になります。なお、型名の`task`を書くには`using { /Verse.org/Concurrency }`が必要で、`T := spawn{...}`と受けるだけなら要りません。

## 書き方と結果

`spawn`の中に書けるのは、`<suspends>`の関数の呼び出し1つだけです。

| 書いたもの | 結果 |
|---|---|
| `spawn{W()}`、`spawn{O.Run()}`、`spawn{W(A() + 1)}` | OK |
| `spawn:`の下に呼び出し1つ | OK |
| `spawn:`に式を2つ | V3508 |
| `spawn{block{W()}}`（呼び出し以外） | V3502 |
| `spawn{G()}`（`<suspends>`でない）/ `spawn{}` | V3538 / V3539 |
| `spawn{return}` | V3551 |
| `<decides>`の呼び出し | V3512 |

処理をいくつか順番に並べたい場合は、`<suspends>`の関数にまとめてから呼び出します。

## 書ける場所

`<suspends>`でない関数でも、効果指定子が無ければ`spawn`を書けます。逆に、`<transacts>`や`<computes>`の関数の中と、`if`の条件の中ではV3512になります。

## 始まるタイミング

新しいタスクはその場で走り始め、最初の待ちまで進んでから呼び出し元に戻ります。引数には、`spawn`した時点の値が渡ります。

## 止まらないことに注意

始めたタスクは、呼び出し元とは独立しています。`race`で負けた側の中で`spawn`した場合も、そのタスクは最後まで走ります。

`task`のメンバーは`Await()<suspends>`だけです。`Cancel`はv44.00のdigestに無いので、書くとV3506になります。

もし途中で止めたい処理がある場合は、`spawn`せずに[race](race.md)の腕に入れてあげましょう。今のタスクが終わったら止まってほしいときは、[branch](branch.md)を使います。

## Awaitの使い方

`Await()`は、タスクが終わっていればすぐに値を返します。何度呼んでも、2か所から同時に呼んでも、同じ値が返ります。

また、`race`などで`Await`が負けても、止まるのは待っている側だけです。タスク本体はそのまま走り続けます。

## 個数が決まっていないとき

何個動かすかが実行時に決まる場合は、`for`で`spawn`して、taskを配列に集めます。あとは順番に`Await()`すれば、全部の終わりを待てます。

ちなみに、digestの説明では、`Sleep(0.0)`は次の更新まで待ちます。`Sleep(Inf)`はキャンセルされるまで戻らず、負の値を渡すと待たずに戻ります。

## 確認したこと
- 確認済み（v44.00、VerseVM）: UEFNのセッションでも単体の実行環境と同じく、`spawn`の直後はタスクが最初の待ちまで進んでから次の文になること。
- 確認済み（v44.00、VerseVM）: `race`で負けた腕の中で`spawn`したタスクは止まらないこと。

## 関連
- [suspends](suspends.md) / [sync](sync.md) / [race](race.md) / [rush](rush.md) / [branch](branch.md) / [effects](effects.md)
