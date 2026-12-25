# type（型を表す型）

> 要約: 型引数、型エイリアス、範囲を付けた型、コールバックの型など、「型そのもの」を扱う`type`の使い方を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

percent := type{_X:int where 0 <= _X, _X <= 100}
on_change := type{_(:int):void}

# 範囲に収まるときだけ値を返す
ToPercent(V:int)<decides><transacts>:percent =
    percent[V]

Apply(Callback:on_change, V:int):void =
    Callback(V)

Ignore(V:int):void = {}

Run():void =
    if (P := ToPercent[40]):
        Apply(Ignore, P)
```

`percent`は0から100までのintだけを表す型で、ToPercentは範囲に収まるときだけ値を返します。`on_change`はintを受け取る関数の型です。

`Apply`のように関数型を引数にすれば、コールバックを渡せるようになります。この例では、何もしない`Ignore`を渡しています。

## 書き方
```verse
id := int
pct := type{_X:int where 0 <= _X, _X <= 100}
callback := type{_(:int):void}
```

型が違うだけの処理を1つにまとめたい場合は、型引数の`where t:type`です。値の範囲を絞りたいなら条件付きの型、コールバックなら関数型を使います。

条件付きの型は`type{_X:int where ...}`、関数型は`type{_():void}`のような形で書きます。

`var T:type = int`のように、変数やフィールドに型を入れることもできます。「cの派生の型」を値にしたい場合は、[subtype](subtype.md)を使いましょう。

## 型エイリアスは別の型ではない

`id := int`と書いても、別の型が作られるわけではありません。`id`の引数に、intをそのまま渡せてしまいます。

そのため、IDの取り違えを型エイリアスで防ぐことはできません。

型を受け取るエイリアスも書けます。長い型に名前を付けたいときに便利です。

```verse
table(v:type) := [string]v

Find(Scores:table(int), Name:string)<decides><transacts>:int =
    Scores[Name]
```

| 書いたもの | 結果 |
|---|---|
| モジュール直下の`names := ?string`、`table(v:type) := [string]v` | 通ります |
| classの中、関数の中での`names := ?string` | V3502。モジュール直下に置きます |
| `a := ?a`のように自分に戻ってくる形 | V3502 |
| `<public>`なエイリアスが、`<public>`でないclassを指す | V3593 |
| classのエイリアスを`d{}`で作る、`class(d)`で継承する | 通ります |

## 条件付きの型

範囲外の定数を変数や引数に入れるとV3509、関数の戻り値にするとV3510になります。実行時の値は`pct[V]`で変換しますが、失敗する可能性がある式です。`pct(V)`と丸かっこで書くとV3509になります。

条件に書けるのは、intかfloatの値を、数字そのものと`<`、`<=`、`>`、`>=`で比べる形だけです。

| 書いたもの | 結果 |
|---|---|
| `ratio := type{_X:float where 0.0 <= _X, _X <= 1.0}` | 通ります |
| `_X <= Max`のように定数の名前で比べる | V3502 |
| `_X <> 0`、`_X * 2 < 10` | V3502 |
| `type{_X:string where ...}` | V3502 |
| 上の`ratio`に、intを渡す`ratio[1]` | V3509。`ratio[1.0]`と書きます |
| 0〜5の型の値を、0〜10の型の引数に渡す | 通ります。逆はV3509 |
| `pct`の値`P`を、`P + 1`と計算して`pct`として返す | V3510。計算するとただのintに戻るので、`pct[P + 1]`と変換し直します |

条件付きの型の値は、元のintやfloatとしてそのまま使えます。`@editable`のフィールドの型にすることもできます。

## そのほかの決まり

`type{...}`の中に書けるのは、関数の宣言と`where`だけです。`type{1 + 1}`はV3552になります。

関数型にはエフェクト指定子も付けられるので、`type{_()<suspends>:void}`と書けます。引数と戻り値だけなら、`int -> int`という短い書き方もあります。定義の名前に`type`は使えません（V3514）。

関数型の引数に渡せるのは、次の条件に合う関数です。`cat`は`animal`の子とします。

| 渡す関数 | `type{_(:cat)<transacts>:void}`に渡せるか |
|---|---|
| エフェクトが少ない（`<computes>`） | 渡せます |
| エフェクトが多い（指定子なし、`<suspends>`など） | V3509 |
| 引数が親の型（`F(X:animal)`） | 渡せます |

型を引数で受け取る`Make(t:type):[]t = array{}`のような関数は、`Make(int)`と型を渡して呼びます。戻り値にしか型が出てこないときは、[where](where.md)ではなくこの形にします。

もう1つ、何でも受けようとして`X:any`にすると、型が失われてしまいます。`X:t where t:type`を使ってあげましょう。

## 関連
- [where](where.md) / [subtype](subtype.md) / [any](any.md) / [comparable](comparable.md)
