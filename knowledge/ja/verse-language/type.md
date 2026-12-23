# type（型を表す型）

> 要約: 型引数、型エイリアス、範囲を付けた型、コールバックの型など、「型そのもの」を扱う`type`の使い方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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
# 断片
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

## 条件付きの型

範囲外の定数を変数や引数に入れるとV3509、関数の戻り値にするとV3510になります。実行時の値は`pct[V]`で変換しますが、失敗する可能性がある式です。`pct(V)`と丸かっこで書くとV3509になります。

## そのほかの決まり

`type{...}`の中に書けるのは、関数の宣言と`where`だけです。`type{1 + 1}`はV3552になります。

関数型には効果も付けられるので、`type{_()<suspends>:void}`と書けます。定義の名前に`type`は使えません（V3514）。

もう1つ、何でも受けようとして`X:any`にすると、型が失われてしまいます。`X:t where t:type`を使ってあげましょう。

## 確認したこと
- ビルドで確認（v44.10）: `type{_X:int where 0 <= _X, _X < 10}`はUEFNのビルドを通り、範囲外の`12`はV3509になること。この型に`n`という名前を付けると、`n[X]`で実行時に範囲を調べられること。

## 関連
- [where](where.md) / [subtype](subtype.md) / [any](any.md) / [comparable](comparable.md)
