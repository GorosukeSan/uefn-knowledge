# unique

> 要約: 「同じインスタンスかどうか」を比べたい、mapのキーにしたい、というときに付ける`<unique>`を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

token := class<unique>:
    Value:int = 0

Same(A:token, B:token)<computes><decides>:void =
    A = B

# unique の class は map のキーにできる
Lookup(Table:[token]int, Key:token)<computes><decides>:int =
    Table[Key]
```

`token`に`<unique>`を付けているので、`A = B`で同じインスタンスかを調べられます。Lookupのように、mapのキーにすることもできます。

中身の`Value`が同じでも、別に作ったインスタンスなら比較は失敗します。`comparable`の変数やstructに入れても同じで、配列の`Find`でも使えます。プレイヤーごとの状態のキーや、登録と解除など、個体を区別したい場面で使います。

## 書き方
```verse
c := class<unique>:
i := interface<unique>:
```

付けられるのはclassとinterfaceです。structとenumに付けるとV3596になります。`box(t:type) := class<unique>:`のように、型を受け取るclassにも付けられます。

`agent`、`player`、`fort_character`などには、最初から付いています。`entity`と`component`も比べられます。`creative_device`には付いていないので、デバイスどうしを`=`で比べるとV3509です。

値が同じなら同じものとして扱いたいデータは、structにする方が合っています。

## 決まり

| 書いたもの | 結果 |
|---|---|
| uniqueでないclassの`A = B`、mapのキー | V3509 |
| `<unique>`なinterfaceを実装したclass | 比較できる |
| `<unique>`の無い親と、`<unique>`を付けた子 | 子の型では比較できる。親の型の変数に入れてから比べるとV3509 |
| `?token`どうしの`=` | 比較できる |
| `<persistable>`との併用 | V3664 |
| `<computes>`の関数で生成する | V3512。`<transacts>`の関数で生成します。`class<unique><allocates>`なら`<allocates>`の関数でも生成できます |
| `class<unique><computes>` | V3512。`class<unique><computes><allocates>`と書く |
| モジュール直下の定数`Main:token = token{}` | 指定子が`<unique>`だけだとV3512、`class<unique><allocates>`なら通る |

生成するたびに「ほかと区別できる物」が1つ増えるので、同じ引数なら同じ結果になる`<computes>`とは両立しない、というわけです。

子クラスもuniqueを引き継ぎます。フィールドのデフォルト値にuniqueなインスタンスを書いた場合も、生成したオブジェクトごとに別のインスタンスになります。

## 公開後は外せない

公開したあとで、`<unique>`を外すことはできません。逆に、uniqueでないclassに付け足すのは大丈夫です。比べる必要があるか迷うclassは、付けずに公開しておくと、後から選べます。

## 関連
- [allocates](allocates.md) / [persistable](persistable.md) / [map](map.md) / [comparison](comparison.md)
