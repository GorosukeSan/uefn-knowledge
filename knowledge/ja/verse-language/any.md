# any

> 要約: `any`は何でも受け取れますが、渡した後は比較も文字列化もキャストもできません。使える場面と、できないことをまとめました。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

any_demo_device := class(creative_device):
    # 中身は見ずに数だけ数える
    CountAll(Values:[]any):int =
        Values.Length

    OnBegin<override>()<suspends>:void =
        Mixed:[]any = array{1, "two", false}
        Print("count={CountAll(Mixed)}")
```

anyはすべての型の上位の型なので、数値も文字列もlogicも、まとめて1つの配列に入れられます。CountAllは中身を一切見ずに、個数だけを返しています。

このように、anyは中身を見ずにそのまま渡すだけの場所で使う型です。型を保ったまま汎用的な処理を書きたい場合は`X:t where t:type`（[where](where.md)）、比較が要る場合は[comparable](comparable.md)を使いましょう。

## 書き方
```verse
F(X:any):void
[]any
[int]any
```

## anyにした後でできないこと
一度anyに渡すと、元の型へは戻せません。classへのキャスト`c[X]`も、`castable_subtype`経由も、`int[X]`もV3509になります。`X:int = A`と代入するのも同じです。

| やりたいこと | 結果 |
|---|---|
| `=`で比べる | V3509 |
| `"{X}"`で文字列に埋め込む | V3509 |
| メンバーを読む | V3506 |
| mapのキーにする | できません（値の型としては使えます） |

## 代入できる向き
値は、狭い型から広い型へだけ、そのまま入ります。

| 元の型 | そのまま入る型 |
|---|---|
| どの型でも | `any`、`void` |
| `=`で比べられる型 | `comparable` |
| int | `rational` |
| 派生したclass | 親のclass、実装したinterface |
| 範囲を決めたint（`type{_X:int where ...}`） | int |
| `[]int`、`?int`、`[int]int` | `[]any`、`?rational`、`[int]rational`など、中身が広い型 |
| タプル | 全部の要素が入る型の配列 |
| map | `weak_map` |

逆向きと、int・float・char・string・logic・enumの間の代入はどれもエラーです。変数・`set`・引数ならV3509、関数の戻り値ならV3510になります。intとほかの型の変換の書き方は、[int](int.md)にまとめています。

## 知らないうちにanyになる
intとstringを混ぜた配列は`[]comparable`に推論されます。こちらは`[]any`の変数にも入ります。

また、ifの分岐や`or`に、共通の親を持たないclassを並べると、結果の型はanyになります。気づかずにメンバーへアクセスしてエラーになった場合は、型注釈を付けてみてください。

ちなみに、anyは定義の名前に使えません（V3514）。

## 関連
[comparable](comparable.md) ／ [void](void.md) ／ [where](where.md) ／ [subtype](subtype.md) ／ [比較・数値・文字列の落とし穴](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
