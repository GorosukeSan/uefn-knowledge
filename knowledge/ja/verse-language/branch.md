# branch

> 要約: 点滅のような処理を裏で動かしながら、待たずに次へ進みたいときの`branch`の使い方です。`spawn`との使い分けと、「Verse VMを使用」の設定で変わる止まり方も紹介します。
> 対象: UEFN v44.00

## 使い分け
関数の中だけで並べたい処理は`branch`、関数の終わりより長く続けたい処理は[spawn](spawn.md)で始めます。

`branch`が関数の終わりで止まるかどうかは、セッション オプションの「Verse VMを使用」で変わります（[いつ止まるのか](#いつ止まるのか)）。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

blink_demo_device := class(creative_device):
    Blink()<suspends>:void =
        loop:
            Print("blink")
            Sleep(0.5)

    # このタスクが止まれば点滅も止まる
    RunRound()<suspends>:void =
        branch:
            Blink()
        Sleep(10.0)
        Print("round over")

    OnBegin<override>()<suspends>:void =
        RunRound()
```

RunRoundは、点滅を始めてから10秒待って「round over」を出す関数です。`branch:`の中身は、呼び出し元と並行に動く子タスクになります。Blinkは終わらないloopですが、待たされずに次のSleepへ進めます。

RunRoundを呼んだタスクが終わるかキャンセルされると、点滅も一緒に止まります。この例では、RunRoundが終わるとOnBeginもすぐに終わるので、「Verse VMを使用」がオンでもオフでも、点滅は10秒で止まります。

もしRunRoundの後にも処理が続く場合は、[race](race.md)で点滅と待ち時間を並べます。10秒経つと、どちらの設定でも点滅がキャンセルされます。

```verse
RunRound()<suspends>:void =
    race:
        Blink()
        Sleep(10.0)
    Print("round over")
```

## 書き方
```verse
branch:
    Blink()            # <suspends> の呼び出し。複数の文も書ける
```

`<suspends>`の関数の中で書けます。ただし、`<transacts><suspends>`の関数では書けません（V3512）。

| 書いたもの | 結果 |
|---|---|
| `<suspends>`の呼び出し1つ、または待つ処理を含む複数の文 | 通ります |
| `X := branch: ...` | 通ります（型は`any`で、値は受け取れません） |
| 待つ処理の無い式だけ | V3538 |
| 中身が空 | V3539 |
| `for`・`loop`の中の`branch` | V3552。間に`block`や`race`を挟んでも同じ |
| 中で`return`、中に書いたloopの外で`break` | V3556 |
| 中に書いた`loop`を`break`で抜ける | 通ります |
| `<suspends>`でない関数の中 | V3512 |

ループの中には書けないので、そうしたい場合は`<suspends>`の関数に分けるか、1回だけ`branch`して中でループします。

中身には、失敗する可能性がある式をそのままは書けません。たとえば`A[3]`を直接書くとV3512です。`if (X := A[3]):`のように、`if`の条件に入れれば書けます。

## いつ止まるのか
中身はその場で、最初に待つ所まで実行されて、それから次の文に進みます。

間違えやすいのが、止まる条件です。`branch`を書いた関数が先に終わったときの動きは、「Verse VMを使用」で変わります（v44.10）。

| 場面 | オフ | オン |
|---|---|---|
| `branch`を書いた関数が終わった | 止まる | 呼び出し元のタスクが続く間は動き続ける |
| 呼び出し元のタスクが終わった | 止まる | 止まる |
| 呼び出し元が`race`の中にあり、別の処理が先に終わった | 止まる | 止まる |
| `branch`の代わりに`spawn`で始めた | 最後まで続く | 最後まで続く |

止まるときは、どちらの設定でも中の`defer`が実行されます。

どちらでも同じに動くように、関数の終わりで止まる前提にも、その後も続く前提にも頼らないようにしましょう。続けたい処理は`spawn`で始め、決まったところで止めたい処理は`race`に入れます。

## spawnとの違い
[spawn](spawn.md)は、呼び出し元の関数が終わってもキャンセルされても止まらず、書けるのは呼び出し1つだけです。`branch`は今のタスクの子で、ブロックを書けます。

もし結果が必要な場合は、`spawn`して`Await()`するか、[sync](sync.md)を使いましょう。

## 関連
[spawn](spawn.md) ／ [race](race.md) ／ [rush](rush.md) ／ [sync](sync.md) ／ [suspends](suspends.md) ／ [defer](defer.md) ／ [race / sync / branchの使い方とハマりどころ](../uefn/01_VerseLanguage/RaceSyncBranch.md)
