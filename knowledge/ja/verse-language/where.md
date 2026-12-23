# where

> 要約: どんな型でも使える関数を書くときの`where`の使い方と、型に制約を付ける方法を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 要素の型は何でもよく、結果にも引き継がれる
FirstOf(A:[]t where t:type)<decides><transacts>:t =
    A[0]

# 比較するには comparable の制約が要る
CountOf(A:[]t, V:t where t:subtype(comparable))<transacts>:int =
    Found := for (X : A, X = V):
        X
    Found.Length
```

`FirstOf`は、要素の型が何であっても先頭を返せる関数です。型は呼び出し側の引数から推論されるので、結果にもその型が引き継がれます。

`CountOf`は値を`=`で比べるため、`t:subtype(comparable)`という制約を付けています。これが無いと比較できません。comparableでない型で呼び出すとV3509になります。

## 書き方
```verse
# 断片
F(A:t, B:t where t:type):t
G(A:t, B:u where t:type, u:type):t
```

`F(X:t where t:subtype(comparable))`のように、`where`は引数の後ろに書いて、型引数とその制約を宣言します。型引数は`where t:type, u:type`のように2つ以上書けます。

要素の型に依存しない補助関数や、渡した型をそのまま返したいときに使ってあげましょう。

## エラーになる書き方

| 書いたもの | 結果 |
|---|---|
| 戻り値にだけ出る型引数 | V3503 |
| 引数の無い`F(where t:type)` | V3100 |
| `where`を書かない`X:t` | V3506 |
| 1つの型引数に制約を2つ | V3588 |
| comparableでない型で`t:subtype(comparable)`の関数を呼ぶ | V3509 |
| `list(t:type where t:subtype(comparable)) := class` | V3588（`list(t:subtype(comparable))`と書く） |
| 引数の値の条件`where X > 0` | V3624（条件付きの型[type](type.md)を使う） |

## classと組み合わせるとき

制約付きの型引数を持つclassを受け取る関数は、`where`にも同じ制約を書きます。制約が緩いとV3509になります。

`concrete_subtype(t)`を引数に取って`T{}`を返す関数は、UEFNでは書けません。型チェッカーは通りますが、ビルドでV3545になります。

## 確認したこと
- 確認済み（v44.10）: 型引数の関数とclassは、UEFNのセッションでも同じ動きだったこと。

## 関連
- [type](type.md) / [subtype](subtype.md) / [comparable](comparable.md)
- [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
