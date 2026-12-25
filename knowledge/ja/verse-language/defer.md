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

`defer`の後ろには、何か処理が必要です。

| 書いた場所 | 結果 |
|---|---|
| 関数の最後の式。最後に置いた`block`、`case`、`for`、`else`のある`if`の中の最後も同じ | V3567 |
| `branch`の最後や、`race`などに並べた`block:`の最後 | V3567 |
| 途中にある`if`のthen、`block`、`loop`の本体の最後 | 通るが、そのブロックをすぐ抜けるので、その場で実行される |
| `X := defer{...}`、`and` / `or`の右、`if (A > 0, defer{...})` | V3567 |
| `if:`の下に並べた条件の1つ | 通る。条件が成功すれば、thenが終わった後に実行される |
| モジュールの直下 | V3560 |
| 中身が空の`defer:` | 警告V2001。中身のインデントを忘れたときにも出る |

また、`defer`の中で使えるのは、それより上で定義した変数だけです。後で定義する変数を使うとV3506になります。

## 失敗したときは実行されない

`<decides>`の関数や`if`の条件の中で`defer`を書き、その後ろで失敗した場合、`defer`は実行されません。失敗すると、そこまでの変更と一緒に`defer`の登録も取り消されるからです。

```verse
TryUse(Flag:busy_flag, Count:int)<transacts><decides>:void =
    set Flag.Busy = true
    defer { set Flag.Busy = false }
    Count > 0       # 失敗すると defer は動かず、Busy は元の値に戻る
```

`set`した変数はロールバックで元に戻るので、変数の後片付けはこれで足ります。

## deferの中でできないこと

| 書いたもの | 結果 |
|---|---|
| SleepやAwaitなど、待つ処理 | V3512。待ちたい場合は`spawn`してあげる |
| 失敗する可能性がある式 | V3512。`if`で囲めば書ける |
| `return` / `break` | V3566。`defer`の中に書いた`loop`を`break`で抜けるのは大丈夫 |
| `branch` | V3512。`spawn`を使う |

`spawn`や、`defer`の中の`defer`は書けます。ただし、`<transacts>`を付けた関数では、`defer`の中でも`spawn`はV3512です。

## 関連
[return](return.md) ／ [race](race.md) ／ [spawn](spawn.md) ／ [branch](branch.md) ／ [suspends](suspends.md) ／ [deferによる後片付けの一元化](../uefn/01_VerseLanguage/DeferCleanup.md)
