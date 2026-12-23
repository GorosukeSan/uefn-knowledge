# char / char32

> 要約: 文字列を1文字ずつ回したつもりが日本語がバラバラになる、`'a'`と`'あ'`が代入し合えない、という文字の型の話です。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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

ただし、ここでの1回は1バイトです。`char`はUTF-8の1バイト（0〜255）なので、`é`は2回、`あ`は3回に分かれます。コードポイント単位で分解する関数は、v44.10時点ではありません。「1回が1文字」とは考えないでください。

## 書き方
```verse
# 断片
'a'          # char
'\n'         # エスケープ: \n \t \' \\ \{ \}
'é'          # char32（非 ASCII）
0o41         # char を 16 進で（65）
0u3042       # char32 を 16 進で
```

`char32`のほうは、Unicodeのコードポイント1つです。`'a'`は`char`、`'あ'`は`char32`になって、お互いに代入できません。

## エラーになる所
| 書いたもの | 結果 |
|---|---|
| `C:char = 'あ'`、`C:char32 = 'a'` | V3509 |
| `''`、`'ab'` | V3100 |
| `'a' + 'b'` | V3509 |
| `<`で大小を比べる | V3509（比較は`=`と`<>`だけで、同じ型どうしで使います） |
| `[]char32`を`string`として使う | V3509 |

`case`の対象にはできます。

intの`0x10FFFF`の直後に`.`を付けるとV3100になるので、丸かっこで包んであげましょう。

また、`"{C}"`の`C`が`char32`型の変数だとV3509です。`'あ'`を直接書く場合は通ります。

## 変換の組み込み拡張メソッド
| メソッド | 変換 |
|---|---|
| `ToCodeUnit()` | char → int |
| `ToCodePoint()` | char32 → int |
| `ToChar[]` / `ToChar32[]` | intから。範囲外やサロゲートは失敗します |
| `ToAsciiChar32[]` | charの0〜127だけ成功します |
| `ToChars()` | char32 → UTF-8の`[]char` |

これらは型チェッカーと単体の実行環境では動きます。ただ、v44.10のdigestには宣言が無いので、UEFNで使えるかはまだ確認していません。

## 確認したこと
- 確認済み（v44.10）: `'a' = "a"`は失敗、`'a' = "a"[0]`は成功、`'a' = 97`は失敗、`'a' = 0o61`は成功すること。
- 未検証: 変換の拡張メソッドがUEFNで使えるかどうか。

## 関連
[string](string.md) ／ [int](int.md) ／ [comparison](comparison.md) ／ [case](case.md) ／ [for](for.md)
