# race

> 要約: 何秒か待っても終わらなければ打ち切りたい、先に起きたほうで進めたい、というときの`race`を紹介します。
> 対象: UEFN v44.00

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

`race`は、2つ以上の待つ処理を並行に始めて、最初に終わった処理の値を返します。上の例は、WaitResultが指定した秒数より早く終われば結果を返し、間に合わなければ`false`になります。

結果の型は、すべての処理の結果に共通する型です。`int`と`float`や、`?int`と`false`は`comparable`になってしまうので、タイムアウトの形では`X:?int = race:`のように型を書きます。

## 残りの処理はどうなるのか

どれか1つが終わると、残りの処理は待っている所でキャンセルされ、その先は実行されません。同じtickで、終わる処理より先に再開された処理は、次に待つ所まで進みます。

後片付けは`defer`に書きます。先に終わった処理の分が最初に実行され、続いて残りの処理の分が、後に書いたものから（LIFOの順で）実行されます。すべて、raceの後の文より前に終わります。deferの中では`<suspends>`の関数を呼べません（[defer](defer.md)）。

Verse VMを使わないセッションでは、残りの処理が、`defer`と同じ関数に書いた別の`race`・`sync`・`rush`で待っていた場合、その`defer`は実行されません（v44.10）。

ただし、`race`の中で`spawn`したタスクは、別の処理が先に終わっても止まりません（[spawn](spawn.md)）。一方、`race`の中の[branch](branch.md)は止まります。

## 同時に終わったとき

同じtickに終わると、先に書いた処理の値が返ります。

また、先頭の処理が待たずに終わった場合、後の処理は始まりません。後の処理が必ず始まる前提のコード（開始の合図を送るなど）は書かないでください。すべての処理を始めたい場合は、[rush](rush.md)を使います。

## 処理の書き方
| 形 | 結果 |
|---|---|
| `X := race:`の下に待つ処理を2つ以上 | OK |
| `block:`で複数の式をまとめる | OK（最後の式がその処理の値） |
| 待つ処理の無い式（`2`）を並べる | V3538 |
| 失敗する可能性がある式（`A[0]`）を並べる | V3512 + V3538 |
| `<suspends>`でない関数の中、`if`の条件の中 | V3512 |
| `for`のように回す`race(N : A): W(N)` | V3552 |
| 処理の中の`return` | OK（関数から抜ける） |
| 処理の中の`break`（外側にloop） | V3581 |

処理の中で`return`すると、ほかの処理はキャンセルされて関数を抜けます。ループを抜けたい場合は、raceの結果を見てから`break`してください。

## 関連
- [sync](sync.md) / [rush](rush.md) / [branch](branch.md) / [suspends](suspends.md)
