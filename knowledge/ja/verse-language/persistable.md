# persistable（保存できる型）

> 要約: セーブデータを作る前に知っておきたい`<persistable>`の条件と、公開した後に変えられないことを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
profile := class<final><persistable>:
score := struct<persistable>:
level := enum<persistable>:
```

`<persistable>`は、セーブデータに保存できる型を表す指定子です。class、struct、enumに付けます。interfaceはV3596、パラメトリックなclassやstructはV3502で付けられません。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

rank := enum<open><persistable>:
    Beginner
    Expert

profile_data := class<final><persistable>:
    Version:int = 1
    Coins:int = 0
    Rank:rank = rank.Beginner
    Owned:[]string = array{}
```

プレイヤーのコインやランクを持つセーブデータです。UEFNでは、persistableなclassに`<final>`が必要で、varフィールドは持てません。

保存先は、モジュール直下の`var`の`weak_map(player, t)`です（[weak_map](weak_map.md)）。

## 公開後に変えられないこと

公開した後は、フィールドの削除と型の変更ができません。classには既定値付きのフィールドを足せますが、structには足せません。セーブデータをstructで作ってしまうと、あとからフィールドを足せなくなるので注意してください。

`enum<open><persistable>`には値を足せますが、closedには足せません。

また、`<persistable>`は公開後に外せません。実行中だけの状態には付けないようにしましょう。

## classの条件
| 要件 | 違反したとき |
|---|---|
| classは`<final>` | V3663 |
| `<unique>`でない | V3664 |
| 親クラス・interfaceを持たない | V3665 |
| varフィールドが無い | V3662 |
| フィールドの型がpersistable | V3662（any、rational、persistableでないclass・enumは不可） |

## 使える型

使える型は、logic、int、float、string、char、配列、map、option、tuple、persistableなclass / struct / enumです。intは保存時に64ビットになります。

## 確認したこと
- ビルドで確認（v44.10）: classが`<final>`でないと、UEFNのビルドでV3663になること。

## 関連
- [final](final.md) / [unique](unique.md) / [open_closed](open_closed.md)
- [persistable型の要件](../uefn/01_VerseLanguage/PersistableTypeRules.md)
