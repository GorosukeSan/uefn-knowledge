# race

> 要約: 何秒か待っても終わらなければ打ち切りたい、先に起きたほうで進めたい、というときの`race`を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み

## 時間の上限を付ける
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

WaitResult()<suspends>:?int =
    Sleep(5.0)
    option{1}

# Seconds 秒で打ち切る。戻り値の型 ?int を書くので comparable にならない
WithTimeout(Seconds:float)<suspends>:?int =
    race:
        WaitResult()
        block:
            Sleep(Seconds)
            false
```

`race`は、2つ以上のasyncな式を並行に始めて、最初に終わった腕の値を返します。上の例は、WaitResultが指定した秒数より早く終われば結果を返し、間に合わなければ`false`になります。

結果の型は、全部の腕の型に共通する型です。`int`と`float`や、`?int`と`false`は`comparable`になってしまうので、タイムアウトの形では`X:?int = race:`のように型を書きます。

## 負けた腕はどうなるのか

負けた腕は、次の待ちの位置でキャンセルされ、その先は実行されません。同じtickで決着の前に再開された腕は、次の待ちまで進みます。

後片付けは`defer`に書きます。勝った腕の分が先に走り、続いて負けた腕の分が後に書いたものから（LIFOの順で）走ります。すべて、raceの後の文より前に終わります。deferの中では`<suspends>`の関数を呼べません（[defer](defer.md)）。

ただし、腕の中で`spawn`したタスクは、腕が負けても止まりません（[spawn](spawn.md)）。一方、腕の中の[branch](branch.md)は止まります。

## 同時に終わったとき

同じtickに終わると、先に書いた腕が勝ちます。

また、先頭の腕が待たずに終わった場合、後の腕は始まりません。後の腕の最初の処理（開始の合図など）は当てにしないでください。全部の腕を始めたい場合は、[rush](rush.md)を使います。

## 腕の書き方
| 形 | 結果 |
|---|---|
| `X := race:`の下にasyncな式を2つ以上 | OK |
| 腕を`block:`にして複数の式 | OK（最後の式が腕の値） |
| 即時の式（`2`）を腕にする | V3538 |
| `<decides>`の式（`A[0]`）を腕にする | V3512 + V3538 |
| `<suspends>`でない文脈、`if`の条件の中 | V3512 |
| 反復形`race(N : A): W(N)` | V3552 |
| 腕の中の`return` | OK（関数から抜ける） |
| 腕の中の`break`（外側にloop） | V3581 |

腕で`return`すると、他の腕はキャンセルされて関数を抜けます。ループを抜けたい場合は、raceの結果を見てから`break`してください。

## 確認したこと
UEFNのセッション（v44.00、VerseVM）でも、単体の実行環境と同じ結果でした。
- 確認済み: deferは、勝った腕の分が先で、負けた腕は後に書いたものから走ること。
- 確認済み: 同時に終わると、先に書いた腕が勝つこと。
- 確認済み: 先頭の腕が待たずに終わると、後の腕は始まらないこと。

## 関連
- [sync](sync.md) / [rush](rush.md) / [branch](branch.md) / [suspends](suspends.md)
