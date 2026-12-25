# Self

> 要約: メソッドの中で自分自身を渡したり返したりしたいときの`Self`の使い方と、使えない場所を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

registry := class:
    var Items:[]item = array{}

item := class:
    Value:int = 1

    # このインスタンスを別のオブジェクトに渡す
    AddTo(R:registry)<transacts>:void =
        set R.Items += array{Self}

    Itself()<transacts>:item =
        Self
```

`Self`は、そのメソッドを呼ばれたインスタンス自身のことです。AddToでは、自分をregistryの配列に追加しています。

Itselfは自分をそのまま返します。返ってくるのはコピーではなく同じインスタンスなので、受け取った側で書き換えると元も変わります。

## 書き方
```verse
Get():c = Self
Run():void = Register(Self)
```

自分を返すようにしておけば、呼び出しを続けて書けるようになります。なお、メソッドの中では、フィールドもメソッドも`Self.`を付けずに呼べます。

## 使える場所と使えない場所

| 書いたもの | 結果 |
|---|---|
| class・interfaceのメソッドの中の`Self` | 使える |
| `set Self.Value = ...`（varフィールド） | 書き換えられる |
| `set Self = c{}` | V3509 |
| classの`block:`の中 | 使える |
| モジュール直下の関数、拡張関数`(X:int).F()`の中 | V3548 |
| `<constructor>`の関数の中 | V3548 |
| フィールドのデフォルト値に`option{Self}` | V3502 |
| 型として`X:Self`と書く | V3547 |
| `<unique>`の無いclassで`Self = Other` | V3509 |
| `self`（小文字）/ 定義の名前に`Self` | V3506 / V3514 |

先頭は大文字です。うっかり`self`と小文字で書くとエラーになります。

## Selfの型
`Self`の型は、そのメソッドを書いたclassです。親に`Itself():item = Self`と書くと、子から呼んでも戻り値の型は`item`のままで、子の型の変数には入れられません（V3509。戻り値として返すとV3510）。

子の型で受け取りたい場合は、呼んだ側で`sword[X.Itself()]`とキャストします。親のメソッドの中で「自分が`sword`かどうか」を調べるときも、`sword[Self]`と書けます。

## 引数とフィールドの名前が同じとき
メソッドの引数にフィールドと同じ名前を付けるとV3532になります。どうしても同じにしたい場合は、引数の側に`(local:)`を付けます。

```verse
counter := class:
    var Value:int = 0

    SetValue((local:)Value:int)<transacts>:void =
        set Self.Value = (local:)Value
```

## よくある間違い

拡張関数の中で`Self`を使うことはできません。代わりに、引数の名前で参照してください。

フィールドの初期値にも使えないので、自分を使う初期化は`block:`やメソッドの中で行います。

## 関連
- [class](class.md) / [super](super.md) / [local](local.md)
