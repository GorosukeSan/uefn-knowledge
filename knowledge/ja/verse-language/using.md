# using

> 要約: モジュール名を毎回書かずに済ませる`using`の書き方と、書く場所でエラーになる所を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

settings := class:
    Delay:float = 0.5
    Count:int = 3

Wait(S:settings)<suspends>:int =
    using{S}
    # Delay と Count は S から読まれる
    Sleep(Delay)
    Count
```

先頭の`using { /Verse.org/Simulation }`で、モジュールの中の名前を、前にモジュール名を付けずに書けるようになります。ここでは`Sleep`を使うために必要です。型名の`task`を書きたい場合は、`/Verse.org/Concurrency`の方を足します。

Waitの中の`using{S}`は、関数の中でローカルの値を指定する書き方です。こうすると、`Delay`と`Count`を`S.`なしで読めます。

## 書き方
```verse
using { /Verse.org/Simulation }
using { Util }
using{Obj}
Alias := import(/Verse.org/Simulation)
```

`import`で別名を付けた場合は、`Alias.Sleep(1.0)`のように使います。`using { Alias }`と書くこともできます。

## ファイルごとに書く

`using`はファイルの先頭に書き、効くのはそのファイルだけです。ファイルを分けたら、それぞれのファイルに書いてあげましょう。別のファイルに書いた分は効きません。

1つの`using`に書けるモジュールは1つです。`using { /Verse.org/Random, /Verse.org/Colors }`のように並べると、V3544になります。

## 関数の中のusing
`using{S}`の形は、書いた行より後ろで、同じブロックの中だけ効きます。フィールドを読むほかに、`set A = 1`と書いてSの`var`フィールドを書き換えたり、メソッドを名前だけで呼んだりもできます。値はclass、interface、structのどれでも大丈夫です。

| 書いたもの | 結果 |
|---|---|
| `using{S}`より前の行で、Sのフィールドを名前だけで使う | V3506 |
| `block:`の中で`using{S}`と書いて、ブロックの外で使う | V3506 |
| `using{D.S}`のように、変数の名前以外を書く | V3669（先に`S := D.S`と受け取ります） |
| `var S`と宣言した変数を`using` | V3669（`var`の無い変数か引数だけ） |
| 同じ変数を2回`using` | V3666 |
| classのメソッドの中で、同じclassや親classの値を`using` | V3667（自分のフィールドと区別できないので） |
| 2つの値に同じ名前のフィールドがある | 使った所でV3588（`S.A`と書けば通ります） |
| 同じ名前のローカル変数を作る | V3532 |

## エラーになる書き方

| 書いたもの | 結果 |
|---|---|
| 存在しないパス / モジュール名 | V3587 / V3506 |
| classの本体の中の`using` | V3537 |
| 関数の中でパスやモジュールを指定 | V3669（ローカル変数だけ） |
| 関数の中で`Alias := import(...)` | V3502（モジュール直下に書きます） |
| `import(Util)`のように、パス以外を渡す | V3509 |
| 使わないモジュールの`using` | エラーにならない |
| 同じ名前を持つ2つのモジュール | 使う側でV3588、定義側でV3532 |
| 子モジュールの`using { C }`を、親の`using { P }`より先に書く | V3506（親を先に書くか、`using { P.C }`とまとめます） |
| 定義の名前に`using` | V3514 |

名前が衝突する場合は、無理に`using`せず、前にモジュール名を付けて書くのがオススメです。

## 関連
- [module](module.md) / [local](local.md)
- [名前解決とモジュール](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
