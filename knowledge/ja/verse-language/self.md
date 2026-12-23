# Self

> 要約: メソッドの中で自分自身を渡したり返したりしたいときの`Self`の使い方と、使えない場所を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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
# 断片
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
| モジュール直下の関数、拡張関数`(X:int).F()`の中 | V3548 |
| フィールドの既定値に`option{Self}` | V3502 |
| `self`（小文字）/ 定義の名前に`Self` | V3506 / V3514 |

先頭は大文字です。うっかり`self`と小文字で書くとエラーになります。

## よくある間違い

拡張関数の中で`Self`を使うことはできません。代わりに、引数の名前で参照してください。

フィールドの初期値にも使えないので、自分を使う初期化は`block:`やメソッドの中で行います。

## 関連
- [class](class.md) / [super](super.md) / [local](local.md)
