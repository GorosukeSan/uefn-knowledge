# var

> 要約: 後から中身を書き換えたい変数やフィールドは`var`で定義します。書けない場所やエラーになる形を紹介します。
> 対象: UEFN v44.00

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

scores := class:
    var Total:int = 0
    var ByName:[string]int = map{}

    Add(Name:string, Points:int)<transacts>:void =
        set Total += Points
        Old := ByName[Name] or 0
        if (set ByName[Name] = Old + Points) {}
```

合計点と、名前ごとの点数を持つclassです。どちらも後から増えるので`var`にして、[set](set.md)で書き換えています。

共有して書き換える状態は、このようにclassのフィールドに持たせます。逆に、変わらない値には`var`を付けません。

## 書き方
```verse
X := 5
var N:int = 0
```

`var 名前:型 = 初期値`が基本の形です。`X := 式`の方は、書き換えられない変数になります。

もし書き換えるつもりで`N := 1`と書くと、同じ名前の再定義になってV3653が出ます（`N:int = 1`と型を書いた場合はV3532です）。書き換えは[set](set.md)で行います。

## エラーになる書き方

| 書いたもの | 結果 |
|---|---|
| `var`の無い変数や引数に`set` | V3509 |
| `var N := 0`（型なし） | V3515 |
| ローカルの`var N:int`（初期値なし） | V3601（classのフィールドなら書けて、作るときに`c{N := 1}`と渡します） |
| 引数に付ける`F(var N:int)` | V3502（関数の中で`var M:int = N`と受け取ります） |
| ローカルの`var<internal> N:int = 0` | V3641（書き込みの範囲を書けるのはフィールドだけ） |
| モジュール直下の`var N:int = 0` | V3502（置けるのは[weak_map](weak_map.md)だけ） |
| structの`var`フィールド | V3607 |
| `class<computes>`の`var`フィールド | V3512 |
| 外側と同じ名前の`var`を内側で定義 | V3532 |

## そのほかの性質

フィールドでは、`var<private> X<public>:int = 0`のように、読み取りと書き込みの範囲を別々に決められます（[private](private.md)）。`var`のフィールドはinterfaceにも書けます。

`var`は`if`の条件や`for`の括弧の中でも定義できます。定義には`<allocates>`、読み出しには`<reads>`のエフェクトが必要です。

配列・map・string・struct・tuple・optionは値で、classは参照です。読み出しや`.Length`、要素の読み取りではコピーは起きません（VerseVM）。

## 関連
- [set](set.md) / [class](class.md) / [struct](struct.md) / [effects](effects.md)
