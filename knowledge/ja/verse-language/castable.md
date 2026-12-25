# castable

> 要約: 「ダメージ用のメッセージだけ数える」のように型を渡して判定したいときの`<castable>`と、付けるとパラメトリックなclass（`class_name(t:type)`の形）にできなくなる制約をまとめました。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

message_key := class<abstract><castable>:

damage_key := class<concrete>(message_key):

heal_key := class<concrete>(message_key):

castable_demo_device := class(creative_device):
    # 型そのものをフィルタにする
    Count(Kind:castable_subtype(message_key), Messages:[]message_key):int =
        Found := for (Item : Messages, Match := Kind[Item]):
            Match
        Found.Length

    OnBegin<override>()<suspends>:void =
        Messages:[]message_key = array{damage_key{}, heal_key{}, damage_key{}}
        Print("damage={Count(damage_key, Messages)}")
```

Countは、渡した型に当てはまるメッセージの数を返す関数です。`damage_key`という型そのものをKindに渡して、`Kind[Item]`で1つずつ判定しています。

このように、`<castable>`を付けたclassやinterfaceは、型を値（`castable_subtype(t)`）として持って、実行時の型判定`T[X]`に使えます。文字列のIDで種類を分けるのと違って、型をキーにすれば綴り間違いはコンパイルエラーになります。

## 書き方
```verse
key := class<abstract><castable>:
F(Kind:castable_subtype(key), Value:key)<computes><decides>:key =
    Kind[Value]
```

付けられるのは、classとinterfaceです。

| 場所 | 可否 |
|---|---|
| `key := class<castable>:` | 付けられます |
| `key := interface<castable>:` | 付けられます |
| `box(t:type) := class<castable>:` | 付けられません（V3678）。interfaceも同じです |
| struct、enum | 付けられません（V3596） |
| 変数、関数、module | 付けられません（V3596。`module<castable>`はV3604） |

## パラメトリックなclassにはできない
`<castable>`を付けると、そのclassは`class_name(t:type)`のように型を受け取る形にできなくなります。

```verse
# NG: V3678
box(t:type) := class<castable>:
    Value:t
```

`box(int)`と`box(string)`は、コードの上では別の型です。でも、実行時の値には`t`が何だったかの情報が残っていません。型を調べても区別できないので、型判定に使う`<castable>`とは両立しません。`box(int)[X]`のように、パラメトリックな型へ直接キャストできないのも同じ理由です（V3502）。

気を付けたいのは、**継承した側も同じ制約を受ける**ことです。`component`・`entity`・`tag`には最初から`<castable>`が付いているので、次のように書いてもV3678になります。

```verse
# NG: V3678。componentの<castable>を引き継ぐ
store_component(t:type) := class<final_super>(component):
    var Items:[]t = array{}
```

| 書き方 | 結果 |
|---|---|
| パラメトリックなclassに`<castable>`を付ける | V3678 |
| `<castable>`の付いたclassやinterfaceを、パラメトリックなclassで継承する | V3678 |
| パラメトリックなclassを、型を決めて継承してから`<castable>`を付ける | 通ります |
| `<castable>`の付いたclassのフィールドに、パラメトリックなclassを持つ | 通ります |

`creative_device`には`<castable>`が付いていないので、`my_device(t:type) := class(creative_device):`はこのエラーになりません。

開発中のUE6のコンパイラでは、2行目の継承だけは通るように変わっています。1行目はUE6でもV3678のままです。

### 型を受け取りたいとき
回避する方法は2つあります。どちらも、型を受け取る部分と`<castable>`の部分を分けています。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 型を受け取る部分。<castable>は付けない
store(t:type) := class:
    var Items:[]t = array{}

    Add(Item:t):void =
        set Items += array{Item}

# 方法1: 型を決めて継承し、そこに<castable>を付ける
score_store := class<castable>(store(int)){}

# 方法2: componentのフィールドに持つ
score_component := class<final_super>(component):
    Scores:store(int) = store(int){}

    OnSimulate<override>()<suspends>:void =
        Scores.Add(10)
```

方法1の`score_store`は、もう`t`を受け取らない普通のclassなので、`castable_subtype(store(int))`に渡せます。方法2は、処理をパラメトリックなclassにまとめておいて、componentはそれを持つだけの形です。型ごとにcomponentを1つずつ書くことになりますが、中の処理は1か所で済みます。

## 要るとき・要らないとき
普通のダウンキャスト`derived[X]`には、`<castable>`は要りません。

必要になるのは、`castable_subtype(c)`に渡すclassです。付いていないと、UEFNのビルドでV3509になります。

| 引数の型 | `T[X]`での型判定 | 渡せる型 |
|---|---|---|
| `castable_subtype(c)` | できます | `c`の派生で、`<castable>`の付いた型 |
| `subtype(c)` | できます | `c`の派生なら何でも |
| `castable_subtype(int)` | — | 書けません（V3509）。classかinterfaceだけです |

開発中のUE6のコンパイラでは、この扱いが変わっています。`<castable>`の有無に関係なく、パラメトリックでないclassなら`castable_subtype(c)`に渡せます。その代わり、`subtype(c)`で受けた型での`T[X]`はV3678です。型判定をする関数の引数は、`subtype`より`castable_subtype`にしておくのがオススメです。

サブクラスはcastableを引き継ぐので、子の型もそのまま`castable_subtype(base)`に渡せます。`FindDescendantComponents`などのcomponentの検索にも、`castable_subtype(component)`を渡せます。

`castable_concrete_subtype(c)`は、castableかつconcreteの型です。

## 公開前に決める
公開後は付け外しできません。付けると、自分も派生もパラメトリックにできなくなります。型を値として扱うことの無いclassには付けないでおきましょう。

それと、`@editable`に`castable_subtype`のフィールドは置けません（UEFNのビルドでV3604）。

## 関連
[concrete](concrete.md) ／ [abstract](abstract.md) ／ [final_super](final_super.md) ／ [subtype](subtype.md) ／ [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
