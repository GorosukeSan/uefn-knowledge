# unique

> 要約: 「同じインスタンスかどうか」を比べたい、mapのキーにしたい、というときに付ける`<unique>`を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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

中身の`Value`が同じでも、別に作ったインスタンスなら比較は失敗します。プレイヤーごとの状態のキーや、登録と解除など、個体を区別したい場面で使います。

## 書き方
```verse
# 断片
c := class<unique>:
i := interface<unique>:
```

付けられるのはclassとinterfaceです。structに付けるとV3596になります。`agent`、`player`、`fort_character`などには、最初から付いています。

値が同じなら同じものとして扱いたいデータは、structにする方が合っています。

## 決まり

| 書いたもの | 結果 |
|---|---|
| uniqueでないclassの`A = B`、mapのキー | V3509 |
| `<unique>`なinterfaceを実装したclass | 比較できる |
| `<persistable>`との併用 | V3664 |
| `<computes>`の関数で生成する | V3512（生成が確保になる） |

子クラスもuniqueを引き継ぎます。フィールドの既定値にuniqueなインスタンスを書いた場合も、生成したオブジェクトごとに別のインスタンスになります。

## 公開後は増やせない

公開したあとで、uniqueでないclassをuniqueに変えることはできません。逆に外すのは大丈夫です。後から比べたくなりそうなclassは、公開前に決めておきましょう。

## 確認したこと
- 確認済み（v44.10）: 実機で、同じインスタンスは`=`が成功し、中身が同じ別のインスタンスは失敗すること。`comparable`の変数やstructに入れても同じで、`Find`とmapのキーにも使えること。

## 関連
- [allocates](allocates.md) / [persistable](persistable.md) / [map](map.md) / [comparison](comparison.md)
