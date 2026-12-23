# castable

> 要約: 「ダメージ用のメッセージだけ数える」のように型そのものを渡して判定したいときの`<castable>`と、付け忘れや付けすぎの注意点です。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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
# 断片
key := class<abstract><castable>:
F(Kind:castable_subtype(key), Value:key)<computes><decides>:key =
    Kind[Value]
```

付けられるのは、classとinterfaceです。

| 場所 | 可否 |
|---|---|
| class、interface | 付けられます |
| struct | 付けられません（V3596） |
| パラメトリックclass | 付けられません（V3678） |

## 要るとき・要らないとき
普通のダウンキャスト`derived[X]`には、`<castable>`は要りません。

必要になるのは、`castable_subtype(c)`に入れるclassです。付いていないと、UEFNのビルドでV3509になります。型チェックツールは通すことがあるので気を付けてください。

サブクラスはcastableを引き継ぐので、子の型もそのまま`castable_subtype(base)`に渡せます。`FindDescendantComponents`などのcomponentの検索にも、`castable_subtype(component)`を渡せます。

`castable_concrete_subtype(c)`は、castableかつconcreteの型です。

## 公開前に決める
公開後は付け外しできません。型を値として扱うことの無いclassにまで付けると、後から外せなくなります。

それと、`@editable`に`castable_subtype`のフィールドは置けません（UEFNのビルドでV3604）。

## 関連
[concrete](concrete.md) ／ [abstract](abstract.md) ／ [final_super](final_super.md) ／ [subtype](subtype.md) ／ [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
