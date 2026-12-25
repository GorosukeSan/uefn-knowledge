# char / char32

> 要約: 文字列を1文字ずつ回したつもりが日本語がバラバラになる、`'a'`と`'あ'`が代入し合えない、という文字の型の話です。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

char_demo_device := class(creative_device):
    # 区切り文字の数を数える
    CountSeparators(Text:string)<transacts>:int =
        Found := for (C : Text, C = ','):
            C
        Found.Length

    OnBegin<override>()<suspends>:void =
        Print("separators={CountSeparators("a,b,c")}")
```

CountSeparatorsは、文字列の中のカンマを数える関数です。`string`は`[]char`なので、`for`で回すと`char`を1つずつ取り出して比べられます（[string](string.md)）。

ただし、ここでの1回は1バイトです。`char`はUTF-8の1バイト（0〜255）なので、`é`は2回、`あ`は3回に分かれます。日本語も1文字ずつに分ける標準の関数は、v44.10時点ではありません。「1回が1文字」とは考えないでください。

## 書き方
```verse
'a'          # char
'\n'         # エスケープは文字列と同じ: \n \t \r \' \" \\ \{ \} など
'é'          # char32（非 ASCII）
0o41         # char を 16 進で（65）。0o00〜0oFF
0u3042       # char32 を 16 進で。0u10FFFF まで
```

`char32`のほうは、Unicodeのコードポイント（文字ごとに決まっている番号）1つを表します。`'a'`は`char`、`'あ'`は`char32`になって、お互いに代入できません。

## エラーになる所
| 書いたもの | 結果 |
|---|---|
| `C:char = 'あ'`、`C:char32 = 'a'` | V3509 |
| `''`、`'ab'` | V3100 |
| `0o123`（3桁）、`0u110000`（範囲外） | V3100 |
| `0O41`、`0U3042`（大文字） | V3101 |
| `0uD800`〜`0uDFFF`（サロゲート） | V3110 |
| intとの間の代入（`I:int = 'a'`、`C:char = 97`） | V3509 |
| `'a' + 'b'` | V3509 |
| `<`で大小を比べる | V3509（比較は`=`と`<>`だけで、同じ型どうしで使います） |
| `[]char32`を`string`として使う | V3509 |

`case`の対象にはできます。`=`は型が違っても書けますが、`'a' = 97`はcharとintなので失敗します。charを16進で書いた`'a' = 0o61`は成功します。

また、`"{C}"`の`C`が`char32`型の変数だとV3509です。`'あ'`を直接書く場合は通ります。

## 変換の組み込み拡張メソッド
UEFNには、文字と数値を変換する関数がまだありません（v44.10時点）。文字を数値として扱いたいときは、`case`で`'0' => 0`のように対応を書きます。charをstringにするには、`"{C}"`か`array{C}`です。

次の関数は、UE6開発版のVerseにあるものです。v44.10のdigestには宣言がなく、UEFNで呼ぶとV3506になります。

| メソッド | 変換 |
|---|---|
| `ToCodeUnit()` | char → int |
| `ToCodePoint()` | char32 → int |
| `ToChar[]` / `ToChar32[]` | intから。範囲外やサロゲートは失敗します |
| `ToAsciiChar32[]` | charの0〜127だけ成功します |
| `ToChars()` | char32 → UTF-8の`[]char` |

## 関連
[string](string.md) ／ [int](int.md) ／ [comparison](comparison.md) ／ [case](case.md) ／ [for](for.md)
