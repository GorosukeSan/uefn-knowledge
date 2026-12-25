# concrete

> 要約: 型を差し替えて敵などを生成したいときに使う`<concrete>`の話です。付け忘れると`concrete_subtype`に入らずエラーになります。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

enemy := class<concrete>:
    Health:int = 100

strong_enemy := class<concrete>(enemy):
    Health<override>:int = 300

spawn_table := class:
    Kind:concrete_subtype(enemy) = enemy

    # フィールドに持った型から生成する
    Make()<transacts>:enemy =
        Kind{}

concrete_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Table := spawn_table{Kind := strong_enemy}
        Spawned := Table.Make()
        Print("health={Spawned.Health}")
```

spawn_tableは「何を出すか」を型のまま持つclassです。Kindに`strong_enemy`を入れてからMakeを呼ぶと、Healthが300の敵が生成されます。

`<concrete>`は、全フィールドにデフォルト値があることを要求する指定子です。デフォルト値がそろっているので、`concrete_subtype`で型の値を持って、`T{}`で生成できるというわけです。

## 書き方
```verse
enemy := class<concrete>:
settings := struct<concrete>:
```

| 場所 | 可否 |
|---|---|
| class、struct | 付けられます |
| interface | 付けられません（V3596） |

## 守ること
デフォルト値の無いフィールドがあるとV3519です。自分で書いたフィールドだけでなく、親やinterfaceから継承したフィールドにもデフォルト値が要ります。継承したフィールドは、`X<override>:int = 0`のように値を決めれば通ります。

生成するときに必ず値を渡させたいclassには、付けないでおきましょう。なお、`enemy{Health := 50}`のように、作るときに値を渡すのは普通にできます。

## 子にも引き継がれる
`<concrete>`は子に引き継がれます。子に`<concrete>`と書いていなくても、子で足したフィールドにはデフォルト値が必要です。

```verse
# NG: V3519
enemy := class<concrete>:
    Health:int = 100

boss := class(enemy):
    Phase:int
```

| 書いたもの | 結果 |
|---|---|
| `<concrete>`の子に、デフォルト値の無いフィールドを足す | V3519 |
| `<concrete>`の子を`<abstract>`にする | V3632 |
| `<concrete>`と書いていない子を`concrete_subtype(enemy)`に渡す | 通ります |
| `<abstract>`な親から、`<concrete>`な子を作る | 通ります |
| 自分に`<abstract>`と`<concrete>`を両方付ける | V3632 |
| `box(t:type) := class<concrete>:`に`Value:t` | V3519。`Value:?t = false`なら通ります |

型を差し替えて使う基底classは、`<concrete>`ではなく`<abstract>`にしておいて、実際に生成する子にだけ`<concrete>`を付けると、この決まりに引っかかりません。

開発中のUE6のコンパイラでは、子への引き継ぎが無くなっていて、表の1行目と2行目が通ります。

## concrete_subtypeから生成するとき
`concrete_subtype(c)`の値`T`は、上のspawn_tableのようにclassのフィールドに持たせて、`T{}`で生成します。関数の引数で受けた`T`に直接書くと、UEFNのビルドでV3545になります。

`T{}`にフィールドの値は渡せません（`T{Health := 50}`はV3552）。値を変えたい場合は、作った後に`var`のフィールドを書き換えます。

また、`<concrete>`が自分にも親にも無いclassは、全フィールドにデフォルト値があっても`concrete_subtype(c)`に入りません（UEFNのビルドでV3509）。

開発中のUE6のコンパイラでは、引数の`T{}`も、`<concrete>`の無いclassも通ります。

## デバイスや@editableとの関係
`creative_device`は`<concrete>`です。そのため、自作のデバイスのフィールドには、`@editable`を付けた物も含めてデフォルト値が要ります（V3519）。`component`は`<concrete>`ではないので、`component`を継承したclassでは省けます。

`@editable`で編集するstructも`<concrete>`にしておきましょう。

## 関連
[abstract](abstract.md) ／ [castable](castable.md) ／ [editable](editable.md) ／ [subtype](subtype.md) ／ [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
