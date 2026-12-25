# string

> 要約: `string`の`Length`やインデックスがバイト単位なことなど、日本語を扱うと戸惑いやすい所と書き方を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

Greet(Name:string, N:int):string =
    "{Name} x{N} ({Name.Length} bytes)"

Run():void =
    Print(Greet("Ada", 2))
```

名前と個数を1つの文字列にまとめて表示する例です。`"{式}"`と書くと、その場所に値を埋め込めます。

`Name.Length`は文字数ではなく、バイト数です。`string`は`[]char`（UTF-8のバイトの配列）の別名なので、お互いにそのまま使えます。

## Lengthとインデックスはバイト単位

`Length`は、`"a"`なら1、`"é"`なら2、`"あ"`なら3、`"😀"`なら4になります。`S[I]`は失敗する可能性がある式で、1バイトの`char`を返します。

`Length`を文字数だと思って使うと、日本語で表示が崩れる原因になります。`Slice`も1文字の途中で切れてしまうことがあり、そのときも失敗しません。stringを1文字ずつに分ける標準の関数は、v44.10時点ではありません（[char](char.md)）。

## エスケープと埋め込み

使えるエスケープは`\t` `\n` `\r` `\"` `\\` `\{` `\}` `\'`と、`\#` `\&` `\<` `\>` `\~`です。`\0`や`\/`のように、ほかを書くとV3100になります。`\u{3042}`も使えないので、非ASCIIの文字は直接書きます。

埋め込みは`"i={X} e={X + 1}"`のように書き、中に文字列を入れ子にすることもできます。`{`と`}`を文字として書きたいときは、`\{`、`\}`です。`}`だけでもそのままではV3100になります。空の埋め込み`"a{}b"`は無視され、`"{1; 2}"`は最後の値の`2`になります。

リテラルの中で改行はできないので、`"\n"`か`+`を使います。長い文をコードの上でだけ折り返したいときは、空の埋め込みの中で改行できます。文字列に改行は入りません。

```verse
Text:string = "長い説明の前半{
    }と後半"
```

`<# ... #>`は文字列の中でもブロックコメントとして消えます。`#`が1つだけなら残ります。

## 埋め込めないもの

埋め込みは、`ToString(式)`の呼び出しと連結に変換されます。自分で定義した`ToString(P:pt):string`も使ってくれます。

| 埋め込む値 | 結果 |
|---|---|
| int、string、char | そのまま埋め込めます |
| float | 小数6桁になります。`<computes>`の関数ではV3512です |
| `/Verse.org/SpatialMath`の`vector3`・`rotation`・`transform` | `using`を書けば埋め込めます。`<computes>`の関数ではV3512です |
| `/UnrealEngine.com/Temporary/SpatialMath`の`vector2`・`vector3`・`rotation` | 同じく、`using`を書けば埋め込めます。`<computes>`の関数ではV3512です |
| logic、enum、option、rational | V3509 |
| 配列、map、タプル、struct、class、`agent`、`message`、`any` | V3509 |
| `char32`の変数 | V3509（`'あ'`を直接書く場合は通ります） |
| `"{A[5]}"`のように、失敗する可能性がある式 | 失敗コンテキストの外ではV3512 |

V3509になる型は、先に文字列にしてあげます。logicなら`if (Flag?) then "on" else "off"`、optionなら`Opt? or 0`、`message`なら`Localize(Text)`です。enumやstructは、`ToString(X:my_enum):string`を自分で定義しておくと、そのまま埋め込めるようになります。

失敗する可能性がある式は、`if (S := "{A[5]}"):`のように`if`の条件の中に書くか、関数に`<transacts><decides>`を付けると埋め込めます。要素がなければ、文字列は作られずに失敗します。

`"{2, 3}"`のようにカンマで並べると、`ToString(2, 3)`の呼び出しになります。引数が2つの`ToString`を定義していなければV3509です。

## 連結と比較

`+`は配列の連結なので、`"a" + 'b'`のようにcharを直接足すとV3509になります。`"a{'b'}"`か`"a" + array{'b'}`と書いてください。1バイトだけの書き換えは、`var`のstringなら`set S[0] = 'z'`でできます（失敗コンテキストの中）。

`=`と`<>`はバイト列の比較で、大文字と小文字を区別します。`<`は使えません（V3509）。型の違う値を`1 = "1"`のように比べると、コンパイルは通って常に失敗するので注意してください。

`string`はmapのキーや、`case`の対象にもできます。

## 分割や変換の関数

v44.10のdigestには、文字列用のSplit、Contains、ParseInt、ToUpperはありません。`"12"`をintに変える関数もありません。必要な場合は、`Find`（char 1つ）、`Slice`、`for`を組み合わせて作ります。

`Find`で探せるのは、`S.Find['l']`のようなchar 1つだけです。文字列の中から別の文字列を探す使い方はできません。`S.Find["ll"]`と書いてもコンパイルは通るので、エラーでは気づけません。注意してください。

文字列の置き換えは、`S.ReplaceAll(",", " / ")`でできます。`<transacts>`なので、`<computes>`の関数ではV3512になります。

## 関連
- [char](char.md) / [array](array.md) / [comparison](comparison.md) / [message](message.md)
- API: [Slice](../verse-api/Verse/array/README.md) / [Find](../verse-api/Verse/array/README.md) / [ReplaceAll](../verse-api/Verse/array/README.md) / [ToString](../verse-api/Verse/Verse/ToString.md) / [Join](../verse-api/Verse/Verse/Join.md)
