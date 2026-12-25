# break

> 要約: `for`を途中で抜けようとして`break`を書いたらエラーになった。`break`で抜けられるのは`loop`だけ、という話です。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

break_demo_device := class(creative_device):
    # Target 以上になる最小の 2 の累乗
    NextPowerOfTwo(Target:int)<transacts>:int =
        var Power:int = 1
        loop:
            if (Power >= Target):
                break
            set Power *= 2
        Power

    OnBegin<override>()<suspends>:void =
        Print("next={NextPowerOfTwo(20)}")
```

NextPowerOfTwoは、Target以上になる最小の2の累乗を探す関数です。Powerを倍にしながら回して、条件を満たしたら`break`で`loop`を抜けています。

`break`で値は返せないので、結果は`var`に入れてから抜けて、ループの後で返します。`break 1`のように値を付けるとV3508になります。

## 書き方
```verse
loop:
    if (Done[]):
        break
```

## forでは使えない
`loop`の外や、`loop`に入っていない`for`の中で`break`を書くとV3581です。`for`が`loop`の中にあれば通りますが、抜けるのは`for`ではなく`loop`のほうです。

`for`を途中でやめたい場合は、条件を`for`の括弧に移すか、関数に分けて[return](return.md)してあげましょう。最初の1つを見つけたいだけなら、[first](for.md#最初の1つだけ欲しいとき)が使えます。

## 書く場所で変わること
入れ子のときは、内側の`loop`だけを抜けます。`case`の`=>`の右側や`block`の中の`break`は、外の`loop`を抜けます。

| 書いた場所 | 結果 |
|---|---|
| 条件そのもの（失敗コンテキスト）の中 | V3658（`if`の本体には書けます） |
| `defer`の中 | V3566 |
| `spawn`の中 | V3551 |
| `branch`の中 | V3556（`loop`の中に`branch`を書くと、それだけでV3552） |
| `race`、`sync`に並べた処理から外の`loop`を抜ける | V3581（`rush`は`loop`の中に書けないのでV3552） |
| `defer`、`branch`、`race`、`sync`、`rush`の中に書いた`loop`を、その中で抜ける | OK |

抜けるときも、その回の`defer`はちゃんと実行されます。ただし、`break`より後ろに書いた`defer`は、まだ登録されていないので実行されません。

`break`は値を返さないので、`if`のelseに書いて「取り出せなければ抜ける」という形にもできます。

```verse
loop:
    X := if (Y := Values[I]) then Y else break
    set Sum += X
    set I += 1
```

また、待つ処理も`break`も`return`も無い`loop`はV3579になります。

## 関連
[loop](loop.md) ／ [for](for.md) ／ [return](return.md) ／ [defer](defer.md) ／ [continue](continue.md)
