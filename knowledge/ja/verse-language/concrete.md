# concrete

> 要約: 型を差し替えて敵などを生成したいときに使う`<concrete>`の話です。付け忘れると`concrete_subtype`に入らずエラーになります。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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

`<concrete>`は、全フィールドに既定値があることを要求する指定子です。既定値がそろっているので、`concrete_subtype`で型の値を持って、`T{}`で生成できるというわけです。

## 書き方
```verse
# 断片
enemy := class<concrete>:
settings := struct<concrete>:
```

| 場所 | 可否 |
|---|---|
| class、struct | 付けられます |
| interface | 付けられません（V3596） |

## 守ること
既定値の無いフィールドがあるとV3519です。interfaceから継承したフィールドにも既定値が要ります。なお、子classはconcreteでなくても大丈夫です。`<abstract>`と一緒に付けるとV3632になります。

生成するときに必ず値を渡させたいclassには、付けないでおきましょう。

## concrete_subtypeから生成するとき
`concrete_subtype(c)`の値`T`から`T{}`で作れるのは、`T`がclassのフィールドにあるときです。関数の引数で受けた`T`は、UEFNのビルドでV3545になります。

また、`<concrete>`の無いclassは、全フィールドに既定値があっても`concrete_subtype(c)`に入りません（UEFNのビルドでV3509）。型チェックツールは、この2つを通すことがあるので気を付けてください。

## デバイスや@editableとの関係
`creative_device`は`<concrete>`なので、派生classのフィールドにも既定値が要ります。`@editable`で編集するstructも`<concrete>`にしておきましょう。

## 確認したこと
- 確認済み（v44.10）: フィールドに持った型から、`T{}`で生成できること。

## 関連
[abstract](abstract.md) ／ [castable](castable.md) ／ [editable](editable.md) ／ [subtype](subtype.md) ／ [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
