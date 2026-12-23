# branch

> 要約: 点滅のような処理を裏で動かしながら、待たずに次へ進みたいときの`branch`の使い方です。いつ止まるのかも紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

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

このタスクが終わるかキャンセルされると、点滅も一緒に止まります。「ラウンド中だけ光らせる」「受付中だけ案内を出す」のような場面で使えます。

## 書き方
```verse
# 断片
branch:
    Blink()            # <suspends> の呼び出し。複数の文も書ける
```

`<suspends>`の関数の中で書けます。ただし、`<transacts><suspends>`の関数では書けません（V3512）。

| 書いたもの | 結果 |
|---|---|
| `<suspends>`の呼び出し1つ、またはasyncな式を含む複数の文 | 通ります |
| `X := branch: ...` | 通ります（型は`any`で、値は受け取れません） |
| 即時の式だけ | V3538 |
| `for`・`loop`の中の`branch` | V3552 |
| 中で`return` | V3556 |
| `<suspends>`でない関数の中 | V3512 |

ループの中には書けないので、そうしたい場合は`<suspends>`の関数に分けるか、1回だけ`branch`して中でループします。

中身では、失敗は許されません。

## いつ止まるのか
中身はその場で最初の待ちまで実行されて、それから次の文に進みます。

間違えやすいのが、止まる条件です。`branch`を書いた関数が普通に戻っても、同じタスクが続く限り中身は動き続けます。止まるのは、タスクが終わったり、`race`で負けたりして止められたときです。このとき、中の`defer`も実行されます。

`OnBegin`などのタスクが終わったときに止まるかは、まだ確認していません。

## spawnとの違い
[spawn](spawn.md)は呼び出し元がキャンセルされても止まらず、書けるのは呼び出し1つだけです。`branch`は今のタスクの子で、ブロックを書けます。

もし結果が必要な場合は、`spawn`して`Await()`するか、[sync](sync.md)を使いましょう。

## 確認したこと
- 確認済み（v44.00）: 関数が戻った後も中身が最後まで走ること。`spawn`したタスクの中の`branch`は、そのタスクの終了でキャンセルされて`defer`が走ること。`race`で負けると中身もキャンセルされること。
- ソースで確認: 中身で失敗が許されないこと。
- 未検証: `OnBegin`などのタスクが終わったときの停止。

## 関連
[spawn](spawn.md) ／ [race](race.md) ／ [rush](rush.md) ／ [sync](sync.md) ／ [suspends](suspends.md) ／ [defer](defer.md) ／ [RaceSyncBranch](../uefn/01_VerseLanguage/RaceSyncBranch.md)
