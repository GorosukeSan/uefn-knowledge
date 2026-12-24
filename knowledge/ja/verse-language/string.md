# string

> 要約: `string`の`Length`やインデックスがバイト単位なことなど、日本語を扱うと戸惑いやすい所と書き方を紹介します。
> 対象: UEFN v44.00

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

Greet(Name:string, N:int):string =
    "{Name} x{N} ({Name.Length} bytes)"

Run():void =
    Print(Greet("Ada", 2))
```

名前と個数を1つの文字列にまとめて表示する例です。`"{式}"`と書くと、その場所に値を埋め込めます。

`Name.Length`は文字数ではなく、バイト数です。実体は`[]char`（UTF-8のバイトの配列）の別名なので、`[]char`とはそのまま相互に使えます。

## Lengthとインデックスはバイト単位

`Length`は、`"a"`なら1、`"é"`なら2、`"あ"`なら3、`"😀"`なら4になります。`S[I]`は失敗する可能性がある式で、1バイトの`char`を返します。

もし`Length`を文字数だと思っていると、日本語で表示が崩れる原因になります。`Slice`もUTF-8の途中で切れてしまい、失敗もしません。文字単位で扱いたい場合は、[char](char.md)の`char32`を使いましょう。

## エスケープと埋め込み

使えるエスケープは`\t` `\n` `\r` `\"` `\\` `\{` `\}` `\'`です。ほかを書くとV3100になります。`\u{3042}`も使えないので、非ASCIIの文字は直接書きます。

埋め込みは`"i={X} e={X + 1}"`のように書き、中に文字列を入れ子にすることもできます。`{`を文字として書きたいときは`\{`です。空の埋め込み`"a{}b"`は無視され、`"{1; 2}"`は最後の値の`2`になります。

リテラルの中で改行はできないので、`"\n"`か`+`を使います。また、`<# ... #>`は文字列の中でもブロックコメントとして消えます。`#`が1つだけなら残ります。

## 埋め込めないもの

埋め込みは、`ToString(式)`の呼び出しと連結に変換されます。自分で定義した`ToString(P:pt):string`も使ってくれます。

`ToString`が用意されているのはint・float・string・charで、floatは小数6桁です。配列と`char32`の変数は埋め込めません（V3509）。失敗する可能性がある式を`"{A[5]}"`のように埋め込むと、V3512になります。

## 連結と比較

`+`は配列の連結なので、`"a" + 'b'`のようにcharを直接足すとV3509になります。

`=`と`<>`はバイト列の比較で、大文字と小文字を区別します。`<`は使えません（V3509）。型の違う値を`1 = "1"`のように比べると、コンパイルは通って常に失敗するので注意してください。

`string`はmapのキーにもできます。

## 分割や変換の関数

v44.00のdigestには、Split、Contains、ParseInt、ToUpperはありません。必要な場合は、`Find`（char 1つ）、`Slice`、`for`を組み合わせて作ります。

## 関連
- [char](char.md) / [array](array.md) / [comparison](comparison.md) / [message](message.md)
- API: [Slice](../verse-api/Verse/array/README.md) / [Find](../verse-api/Verse/array/README.md) / [ToString](../verse-api/Verse/Verse/ToString.md) / [Join](../verse-api/Verse/Verse/Join.md)
