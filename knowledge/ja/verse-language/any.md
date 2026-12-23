# any

> 要約: 何でも受け取れる`any`は便利そうですが、渡した後は比較も文字列化もキャストもできないので、使う所を知っておきましょう。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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

このように、anyは中身を見ずに受け流す場所で使うモノです。型を保ったまま汎用的な処理を書きたい場合は`X:t where t:type`（[where](where.md)）、比較が要る場合は[comparable](comparable.md)を使いましょう。

## 書き方
```verse
# 断片
F(X:any):void
[]any
[int]any
```

## anyにした後でできないこと
一度anyに渡すと、元の型へは戻せません。classへのキャスト`c[X]`も、`castable_subtype`経由も、`int[X]`もV3509になります。

| やりたいこと | 結果 |
|---|---|
| `=`で比べる | V3509 |
| `"{X}"`で文字列に埋め込む | V3509 |
| メンバーを読む | V3506 |
| mapのキーにする | できません（値の型としては使えます） |

## 知らないうちにanyになる
intとstringを混ぜた配列は`[]comparable`に推論されます。こちらは`[]any`の変数にも入ります。

また、ifの分岐や`or`で型が無関係だと、anyに広がることがあります。気づかずにメンバーへアクセスしてエラーになった場合は、型注釈を付けてみてください。

ちなみに、anyは定義の名前に使えません（V3514）。

## 関連
[comparable](comparable.md) ／ [void](void.md) ／ [where](where.md) ／ [subtype](subtype.md) ／ [EqualityAndNumericPitfalls](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
