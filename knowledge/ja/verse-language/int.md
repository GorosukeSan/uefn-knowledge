# int

> 要約: 大きな整数を表示しようとしたら実行時エラーで止まった、というときのために、`int`の範囲と演算の決まりを紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
42    -5    0xFF       # 16 進は 0x（小文字）
```

`int`は整数型です。`0XFF`、`0b101`、`1_000`のような書き方は、v44.10時点ではV3101になります。

リテラルはint64（64ビット整数）の範囲に限られ、`9223372036854775808`や`0xFFFFFFFFFFFFFFFF`はV3555です。`-9223372036854775808`は書けます。`X:int = 1.0`や`X:int = 1e3`はV3509になります（floatを入れようとしているためです）。先頭の0は無視されるので、`007`は7です。

## 計算結果は折り返しません
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

int_demo_device := class(creative_device):
    # 文字列にする前に int64 に収まるか確かめる
    SafeText(X:int)<computes>:string =
        if (X >= -9223372036854775807 - 1, X <= 9223372036854775807):
            "{X}"
        else:
            "out of range"

    OnBegin<override>()<suspends>:void =
        Big := 9223372036854775807 + 1
        Print(SafeText(Big))
```

int64を超えたときの動きは、VerseVMとBPVMのどちらで実行しているかで変わります（[見分け方](../uefn/05_Tooling_AIWorkflow/UseVerseVmOption.md)）。

VerseVMでは、int64の最大値に1を足しても、値は折り返しません（v44.00のセッション）。`+ - *`はint64を超えても正確で、途中で超えて最後に範囲へ戻る計算も正しくなります。BPVMのintは64ビットなので、あふれた時点で実行時エラーになります（[比較・数値・文字列の落とし穴](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)の4）。

VerseVMで困るのは、超えた値を使うときです。文字列化や`Mod`、Quotient、Clampに渡すと、`Value exceeds the range of a 64 bit integer.`という実行時エラーになります。`if`の中でも失敗ではなく、そのまま停止します。

そのため上のSafeTextでは、範囲に収まるかを確かめてから文字列にしています。大きくなる可能性がある値は、こうしておくと安心です。

また、大きな値をインデックスにすると失敗しますが、mapのキーには使えます。約100万ビットを超えると、UEFNの外のVerse実行環境ではプロセスごとクラッシュします。

## 使える演算

`+ - *`、単項の`-`、Abs、比較は`<computes>`で使えます。`ToString(int)`と`"{X}"`も`<computes>`で大丈夫です。

ビット演算は関数になっていて、`BitAnd`、`BitOr`、`BitXor`、`BitNot`と、`BitShiftLeft[]`、`BitShiftRight[]`があります。シフトの2つは失敗する可能性がある式で、右シフトは算術シフトです。

`Mod[-7, 3]`は2、`Quotient[-7, 3]`は-3で、`Mod[1, 0]`は失敗します。割り算は[rational](rational.md)、floatと混ぜる場合は[arithmetic](arithmetic.md)にまとめています。

## ほかの型との変換
自動で変わるのは、`rational`・`comparable`・`any`・`void`のように、intより広い型へ入れるときだけです。ほかの型へは、次のように書きます。間違えると、変数や引数ならV3509、戻り値ならV3510になります。

| 変換 | 書き方 |
|---|---|
| int → float | `I * 1.0` |
| float → int | `Int[F]`、`Floor[F]`、`Ceil[F]`、`Round[F]`（[float](float.md)） |
| rational → int | `Floor(R)`、`Ceil(R)`（[rational](rational.md)） |
| int → string | `"{I}"`、`ToString(I)` |
| string → int | 標準の関数はありません（v44.10時点） |
| int → logic | `logic{I <> 0}` |
| logic → int | `if (L?) then 1 else 0` |
| int → `?int` | `option{I}` |
| `?int` → int | `O? or 0`、`if (I := O?)` |
| enum → int | 変換はありません。`case`で値を決めます |

範囲を決めたint（`percent := type{_X:int where 0 <= _X, _X <= 100}`）には、範囲内のリテラルならそのまま入ります。`X:percent = 300`はV3509です。変数の値は`percent[I]`で確かめてから入れます。範囲外なら失敗します。逆に、`percent`からintへはそのまま入ります（[type](type.md)）。

## 関連
[float](float.md) ／ [arithmetic](arithmetic.md) ／ [rational](rational.md) ／ [comparison](comparison.md) ／ [failure](failure.md)
