# break

> 要約: `for`を途中で抜けようとして`break`を書いたらエラーになった。`break`で抜けられるのは`loop`だけ、という話です。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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
# 断片
loop:
    if (Done[]):
        break
```

## forでは使えない
`loop`の外や、`loop`に入っていない`for`の中で`break`を書くとV3581です。`for`が`loop`の中にあれば通りますが、抜けるのは`for`ではなく`loop`のほうです。

`for`を途中でやめたい場合は、条件を`for`の括弧に移すか、関数に分けて[return](return.md)してあげましょう。

## 書く場所で変わること
入れ子のときは、内側の`loop`だけを抜けます。`case`の腕や`block`の中の`break`は、外の`loop`を抜けます。

| 書いた場所 | 結果 |
|---|---|
| 条件そのもの（失敗コンテキスト）の中 | V3658（`if`の本体には書けます） |
| `defer`の中 | V3566 |
| `spawn`の中 | V3551 |
| `race`の腕から外の`loop`を抜ける | V3581 |

抜けるときも、その周の`defer`はちゃんと実行されます。

また、待ちも`break`も`return`も無い`loop`はV3579になります。`break`は定義の名前にも使えません（V3514）。

## 確認したこと
- 確認済み（v44.10）: 入れ子の内側だけを抜けることと、`defer`が走ること。
- ビルドで確認（v44.10）: `for`の中の`break`がV3581になること。

## 関連
[loop](loop.md) ／ [for](for.md) ／ [return](return.md) ／ [defer](defer.md) ／ [continue](continue.md)
