# using

> 要約: モジュール名を毎回書かずに済ませる`using`の書き方と、書く場所でエラーになる所を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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

先頭の`using { /Verse.org/Simulation }`で、モジュールの名前を修飾なしで書けるようになります。ここでは`Sleep`を使うために必要です。型名の`task`を書きたい場合は、`/Verse.org/Concurrency`の方を足します。

Waitの中の`using{S}`は、関数の中でローカルの値を指定する書き方です。こうすると、`Delay`と`Count`を`S.`なしで読めます。

## 書き方
```verse
# 断片
using { /Verse.org/Simulation }
using { Util }
using{Obj}
Alias := import(/Verse.org/Simulation)
```

`import`で別名を付けた場合は、`Alias.Sleep(1.0)`のように使います。

## ファイルごとに書く

`using`はファイルの先頭に書き、効くのはそのファイルだけです。ファイルを分けたら、それぞれのファイルに書いてあげましょう。別のファイルに書いた分は効きません。

## エラーになる書き方

| 書いたもの | 結果 |
|---|---|
| 存在しないパス / モジュール名 | V3587 / V3506 |
| classの本体の中の`using` | V3537 |
| 関数の中でパスを指定 | V3669（ローカル変数だけ） |
| 使わないモジュールの`using` | エラーにならない |
| 同じ名前を持つ2つのモジュール | 使う側でV3588、定義側でV3532 |
| 子モジュールを親より先に書く | V3506（`using { P.C }`とまとめて書いてもよい） |
| 定義の名前に`using` | V3514 |

名前が衝突する場合は、無理に`using`せず、修飾して書くのがオススメです。

## 関連
- [module](module.md) / [local](local.md)
- [名前解決とモジュール](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
