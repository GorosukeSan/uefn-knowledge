# set

> 要約: 変数や配列・mapの中身を書き換える`set`の書き方と、エラーになる場面を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

inventory := class:
    var Items:[]string = array{}
    var Counts:[string]int = map{}

    Put(Name:string)<transacts>:void =
        set Items += array{Name}
        Old := Counts[Name] or 0
        if (set Counts[Name] = Old + 1) {}

    # Index が範囲外なら失敗する
    Rename(Index:int, Name:string)<transacts><decides>:void =
        set Items[Index] = Name
```

持ち物の一覧と、名前ごとの個数を覚えておくclassです。`var`にした値は、`set`で書き換えます。書き換えには`=`のほか、`+=` `-=` `*=`と、floatの`/=`が使えます。classの`var`フィールドなら、インスタンス自体は不変の束縛でも大丈夫です。

`set Counts[Name] = Old + 1`が`if`の中にあるのは、配列やmapの要素の`set`が失敗する可能性があるからです。Renameの方は`<decides>`が付いているので、Indexが範囲外なら関数ごと失敗します。

## 書き方

| 対象 | 書き方 |
|---|---|
| 変数 | `set N = 1`、`set N += 1`、`set N *= 2`、floatは`set F /= 2.0` |
| 配列・map・文字列の要素 | `if (set A[0] = 2) {}`、`if (set M[K] = V) {}`、`if (set S[0] = 'x') {}` |
| 入れ子のmap | `if (set M[1][2] = 3) {}` |
| classのvarフィールド | `set O.N = 1`（Oは不変の束縛でよい） |

`set`は式なので値を持っていて、代入した値になります。`M := (set N = 5)`と書くと、Mは5です。

## 書けないもの

| 書いたもの | エラー |
|---|---|
| intの`set N /= 2`、`set N += 1.0` | V3509 |
| `set N := 1` | V3549 |
| `<computes>`の無いstructのフィールド`set S.X = 1`（配列の中のstructも） | V3509 |
| tupleの要素`set T(0) = 3`、不変のmapの要素 | V3509 |
| `set (if (C?) then A else B) = 1` | V3509 |
| 失敗コンテキストの外の`set A[0] = 2` / `set M[1] = 2` | V3512 |
| `set X =`の右辺に、失敗する可能性がある式 | V3502 |

structのフィールドを1つだけ変えたい場合は、`struct<computes>`にします。そうしないなら、丸ごと作り直して`set`してあげましょう（[struct](struct.md)）。

書き込み先を`if`で選ぶ`set (if ...) = ...`のような書き方もできません。分岐の中にそれぞれ`set`を書いてください。

## 失敗するとき

`set`自体は失敗しないので、`if (set N = 1)`とだけ書くとV3513になります。要素の`set`が失敗するのは、添字が範囲外のときや、入れ子のmapの外側のキーが無いときです。

mapの`set M[K] = V`は、無いキーなら末尾に追加します。あるキーなら、順番を変えずに中身だけ書き換えます。なお、要素の`set`は添字を先に評価して、そのあと右辺です。

## 書ける関数

`set`には`<transacts>`の効果が必要です。指定子の無い関数と`<decides>`だけの関数は、この効果が既定で含まれるので書けます。`<computes>`や`<reads>`の関数ではV3512になります。

また、失敗コンテキストの中で`set`したあとに失敗すると、書き換えは元に戻ります。一方、`for`や`loop`の本体で`set`した内容は残ります。

## コピーになるもの

配列・map・string・struct・tuple・optionは値で、classは参照です。そのため、`B := A`のあとでAの要素を変えても、Bは変わりません。

`set A[i] = v`と`set M[k] = v`は、要素数が増えても一定の時間で終わります（VerseVM）。`set X = 大きなコレクション`の方は、コピーになります。

## 右辺の関数が同じ変数を変えるとき

`set X += F()`で、FがXを書き換える場合は注意が必要です。UEFNと単体の実行環境で、結果が違いました。

次の表は、`V`が10で、`Bump()`が`V`を100にしてから1を返す場合です。

| 書き方 | UEFNのセッション | 単体の実行環境 |
|---|---|---|
| `set B.V += B.Bump()` | 11（左を先に読む） | 101 |
| `set B.V = B.V + B.Bump()` | 11 | 11 |
| `set B.V = B.Bump() + B.V` | 101 | 101 |

同じ結果にしたい場合は、`Add := B.Bump()`と先に受け取ってから、`set B.V += Add`と書いてあげましょう。

## 確認したこと
- 片側だけ確認（v44.10）: `set X += F()`でFがXを書き換える場合の、UEFNと単体の実行環境の違い。

## 関連
- [var](var.md) / [effects](effects.md) / [failure](failure.md) / [array](array.md) / [map](map.md)
