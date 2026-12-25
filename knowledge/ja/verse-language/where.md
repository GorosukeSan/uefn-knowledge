# where

> 要約: どんな型でも使える関数を書くときの`where`の使い方と、型に制約を付ける方法を紹介します。
> 対象: UEFN v44.10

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
F(A:t, B:t where t:type):t
G(A:t, B:u where t:type, u:type):t
```

`F(X:t where t:subtype(comparable))`のように、`where`は引数の後ろに書いて、型引数とその制約を宣言します。型引数は`where t:type, u:type`のように2つ以上書けます。

要素の型に依存しない補助関数や、渡した型をそのまま返したいときに使ってあげましょう。

## 書ける制約

| 制約 | 渡せる型 | 関数の中でできること |
|---|---|---|
| `t:type` | 何でも | 受け取る、入れる、返す |
| `t:subtype(comparable)` | 比べられる型 | `=`、`<>`、mapのキー`[t]v` |
| `t:subtype(base)` | `base`とその派生 | `base`のフィールドやメソッドを使う |
| `t:subtype(iface)` | interfaceを実装した型 | interfaceのメソッドを呼ぶ |
| `t:subtype(int)` | int、条件付きのint | 計算する。結果はintになります |
| `t:castable_subtype(base)`、`t:concrete_subtype(base)` | [subtype](subtype.md)の表と同じ | `t:subtype(base)`と同じ |
| `u:subtype(t)` | 先に決まった`t`の派生 | `u`の値を`t`として返す |

`t:subtype(base)`にしておくと、戻り値が渡した型のままになるのが便利な所です。`F(X:base):base`だと、`cat`を渡しても`base`で返ってきてしまいます。

`t:comparable`や`t:int`、`t:base`のように、値の型をそのまま書くことはできません（V3502）。`subtype(...)`で囲みます。

制約は1つしか付けられないので、interfaceを2つ求めたい場合は、`both := interface(iface_a, iface_b){}`とまとめたinterfaceを作って、`t:subtype(both)`と書きます。実装する側も`class(both)`にしてください。`class(iface_a, iface_b)`と別々に実装したclassを渡すとV3509です。

型引数は、`?t`、`[]t`、`[k]v`のような形の中からも推論されます。関数型の`type{_(:t):u}`から推論できるのは、戻り値の`u`だけです。`t`は、`Map(F:type{_(:t):u}, A:[]t where t:type, u:type):[]u`の`A:[]t`のように、ほかの引数にも出てこないとV3503になります。

同じ`t`の引数に違う型を渡した場合は、両方を受けられる型になるので、`F(1, "a")`もエラーにはなりません。

## エラーになる書き方

| 書いたもの | 結果 |
|---|---|
| 戻り値か、関数型の引数の側にだけ出る型引数 | V3503。戻り値だけなら、`Make(t:type):[]t`と、型を普通の引数で受け取る |
| 引数の無い`F(where t:type)` | V3100。上と同じ |
| `where`を書かない`X:t` | V3506 |
| 1つの型引数に制約を2つ | V3588 |
| comparableでない型で`t:subtype(comparable)`の関数を呼ぶ | V3509 |
| `t:type`のまま`[t]int`と書く、`X + X`と計算する | V3509 |
| `t{}`で値を作る | V3545 |
| `list(t:type where t:subtype(comparable)) := class` | V3588（`list(t:subtype(comparable))`と書く） |
| 引数の値の条件`where X > 0` | V3624（条件付きの型[type](type.md)を使う） |

## classと組み合わせるとき

制約付きの型引数を持つclassを受け取る関数は、`where`にも同じ制約を書きます。制約がそれより緩いとV3509になります。

もう1つ気を付けたいのが、`t`を使った`var`のフィールドです。`var Value:t`を持つclassは、`where`の関数では受け取れません。

```verse
# NG: V3552
box(t:type) := class:
    var Value:t

Read(Box:box(t) where t:type):t =
    Box.Value
```

`Box:box(int)`のように型を決めれば受け取れます。どの型でも使いたい場合は、次のどれかにします。

- 型を先に引数で受け取る: `Read(t:type, Box:box(t)):t = Box.Value`。呼ぶときは`Read(int, Box)`です。
- 処理を`box`のメソッドにする。
- `var`の無いinterfaceを通す: `reader(t:type) := interface:`に`Get()<reads>:t`を書き、`box`で実装して、関数は`Reader:reader(t) where t:type`で受け取ります。

`concrete_subtype(t)`を引数に取って`T{}`を返す関数は書けません（V3545）。`T:concrete_subtype(base)`のように、型を決めたclassのフィールドに持たせて作ります（[subtype](subtype.md)）。

## 関連
- [type](type.md) / [subtype](subtype.md) / [comparable](comparable.md)
- [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
