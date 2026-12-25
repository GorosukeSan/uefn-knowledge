# loop（繰り返し）

> 要約: `loop`がコンパイルエラーになる、`break`で抜けられない、というときのために、繰り返しの決まりを紹介します。
> 対象: UEFN v44.00

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

CountTo3()<transacts>:int =
    var I:int = 0
    loop:
        set I += 1
        if (I >= 3) then break
    I
```

`loop`は本体を繰り返す式で、`break`か`return`で抜けます。上の例は、Iを1ずつ増やして、3になったら抜けています。

`break`や`return`も、待つ処理（suspendする式）も無いloopは、コンパイルエラーのV3579になります。

## 毎フレーム処理したいとき
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

ticker := class:
    var Ticks:int = 0

    Run()<suspends>:void =
        loop:
            set Ticks += 1
            if (Ticks >= 100) then break
            # 次の更新まで待つ
            Sleep(0.0)

    Start():void =
        spawn{ Run() }
```

毎フレームの処理は、`loop:`の中に`Sleep(0.0)`を置いて書きます。次の更新まで待ってから、また先頭に戻ります。

Sleepを呼ぶので、Runには`<suspends>`が必要です。loop自体には要りません。

## 書き方と結果
| 形 | 結果 |
|---|---|
| `loop:` + インデントした本体、`loop { break }` | OK |
| loopの外の`break` | V3581 |
| `break 1`（値つき） | V3508 |
| `break`や`return`も、待つ処理も無いloop | V3579 |
| `loop:` + `Sleep(1.0)`だけ（`<suspends>`の関数の中） | OK（breakが無くても通ります） |
| `loop:` + `E.Await()`だけ | OK |
| `loop:` + `spawn{G()}`だけ | V3579（spawnは待つ処理に数えません） |
| `if (break) then {}` | V3658（失敗コンテキストでは使えません） |
| loopの中の`defer { break }` | V3566 |
| loopの中の`branch`、`rush` | V3552（`race`と`sync`は書けます） |
| 内側のloopにだけ`break`がある、外側のloop | V3579（外側にも`break`か待つ処理が要ります） |
| `race`の処理の中の`break` | V3581（外のloopは抜けられません） |

`break`や`return`が書いてあるかどうかしか調べないので、条件が成り立たない`break`だけのloopはコンパイルが通り、実行すると止まりません。待つ処理も同じで、`if`の中にだけ`Sleep`があると、条件が外れた回は待たずに次の回へ進みます。

## 抜けるときの決まり

`break`は一番内側のloopだけを抜けます。`if`、`case`の`=>`の右側、`for`の本体からも使えて、`for`の中の`break`は外側のloopを抜けます。`return`はloopごと関数を抜けます。

loopの値は`void`です（`X := loop { break }`は通ります）。値を持ち出したいときは、外の`var`に`set`してから`break`します。`:int`の関数の最後が`break`で抜けるloopだと、返す値が無いのでV3510です。loopの後ろに値を書いてください。

`return`でしか抜けないloopなら、後ろの値は要りません。書いても実行されないので、警告V2000が出ます。

## 本体の注意

本体は失敗コンテキストではありません。`<decides>`の関数の中でも、本体に`A[I]`を直接書くとV3512なので、`if`の条件に書きましょう。

本体の`defer`は、毎回その回の終わりに実行されます。`race`で別の処理が先に終わると、待っているloopはキャンセルされます。このとき、途中で止められた回の`defer`も実行されます。

## 関連
- [for](for.md) / [break](break.md) / [continue](continue.md) / [race](race.md) / [defer](defer.md) / [failure](failure.md)
