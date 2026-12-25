# defer

> 要約: 処理がどこで終わっても、最後に後片付けをしてくれる`defer`の使い方を紹介します。途中で`return`したときや、`race`で別の処理が先に終わって止められたときにも動きます。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

busy_flag := class:
    var Busy:logic = false

defer_demo_device := class(creative_device):
    Flag:busy_flag = busy_flag{}

    # キャンセルされても Busy を戻す
    Work()<suspends>:void =
        set Flag.Busy = true
        defer { set Flag.Busy = false }
        Sleep(1.0)

    OnBegin<override>()<suspends>:void =
        race:
            Work()
            Sleep(0.5)
        if (not Flag.Busy?):
            Print("released")
```

Workは、始まったらBusyをtrueにして、1秒後に終わる関数です。ただ、raceのもう片方が0.5秒で先に終わるので、Workは途中で止められてしまいます。

もし`set Flag.Busy = false`をSleepの下に書いていたら、そこまで辿り着けず、Busyはtrueのまま残ります。`defer`に入れておけば、途中で止められても最後に実行されるので、ちゃんとfalseに戻ります。

「演出中はボタンを押せなくする」「移動中だけエフェクトを出す」のような、始めたら必ず元に戻したい処理にオススメです。

短く1行で書いてもかまいません。
```verse
defer { set Busy = false }
defer:
    set Busy = false
```

## いつ実行されるのか

`defer`を書いたブロックを抜けるときです。関数の一番外側に書けば関数が終わるときに、`for`や`loop`の中に書けば1回ごとに実行されます。

複数書いた場合は、後に書いたものから順番に実行されます。片付けは、出したときと逆の順番になるというわけです。

`race`で別の処理が先に終わって止められた場合も、始まっていた関数やブロックの`defer`は実行されます。ただし、Verse VMを使わないセッションでは、`defer`と同じ関数に書いた`race`・`sync`・`rush`で待っている間に止められると、実行されません（v44.10）。その場合は、`race`を別の関数に分けてください（[deferによる後片付けの一元化](../uefn/01_VerseLanguage/DeferCleanup.md)の4）。

また、`return`の値は`defer`より先に決まります。`defer`の中で変数を書き換えても、返す値は変わりません。

## 書く場所に注意

`defer`は、その行まで実行されて初めて登録されます。それより上で`return`していた場合は実行されないので、なるべく早めに書いておきましょう。

ブロックの最後に`defer`だけを置くとエラーになります（V3567）。後ろに何か処理が必要です。`if`の条件の中や（V3567）、モジュールの直下にも書けません（V3560）。

## deferの中でできないこと

| 書いたもの | 結果 |
|---|---|
| SleepやAwaitなど、待つ処理 | V3512。待ちたい場合は`spawn`してあげる |
| 失敗する可能性がある式 | V3512。`if`で囲めば書ける |
| `return` / `break` | V3566 |

`spawn`や、`defer`の中の`defer`は書けます。

## 関連
[return](return.md) ／ [race](race.md) ／ [spawn](spawn.md) ／ [branch](branch.md) ／ [suspends](suspends.md) ／ [deferによる後片付けの一元化](../uefn/01_VerseLanguage/DeferCleanup.md)
