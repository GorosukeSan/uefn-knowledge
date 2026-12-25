# persistable（保存できる型）

> 要約: セーブデータを作る前に知っておきたい`<persistable>`の条件と、公開した後に変えられないことを紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
profile := class<final><persistable>:
score := struct<persistable>:
level := enum<persistable>:
```

`<persistable>`は、セーブデータに保存できる型を表す指定子です。class、struct、enumに付けます。interfaceに付けるとV3596、パラメトリックな（`box(t:type)`のように型を受け取る）classやstructに付けるとV3502になります。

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

公開した後は、フィールドの削除と型の変更ができません。classにはデフォルト値付きのフィールドを足せますが、structには足せません。セーブデータをstructで作ってしまうと、あとからフィールドを足せなくなるので注意してください。

| 公開した後の変更 | できるか |
|---|---|
| classに、デフォルト値付きのフィールドを足す | できます |
| classに、デフォルト値の無いフィールドを足す | できません |
| structにフィールドを足す（デフォルト値があっても） | できません |
| class・structのフィールドを消す | できません |
| フィールドの型を変える（`int`を`?int`や`[]int`にするのも含む） | できません（V3645） |
| open enumに値を足す / 消す | できます / できません |
| closed enum（`<open>`の無いenum）に値を足す / 消す | どちらもできません |
| 新しいpersistableな型や、保存用の`weak_map`を足す | できます |
| 保存用の`weak_map`を消す、値の型を変える | できません |

型を変えたくなったら、元のフィールドは残したまま、新しい名前のフィールドをデフォルト値付きで足しましょう。

また、保存に使っている型からは`<persistable>`を外せません（保存先の`var`がV3502、フィールドならV3662になります）。実行中だけの状態には付けないようにしましょう。

## classの条件
| 要件 | 違反したとき |
|---|---|
| classは`<final>` | V3663 |
| `<unique>`でない | V3664 |
| 親クラス・interfaceを持たない | V3665 |
| varフィールドが無い | V3662 |
| フィールドの型がpersistable | V3662（any、rational、persistableでないclass・enumは不可） |
| デフォルト値で関数を呼ばない | V3582 |

`<concrete>`、メソッド、`<private>`のフィールド、デフォルト値の無いフィールドは書いても大丈夫です。`1 + 2`のような計算もデフォルト値にできます。`?profile`のように、自分自身のoptionも持てます。

persistableなclassどうしは、`<unique>`を付けられないので`=`では比べられません（V3509）。structなら比べられます。

開発中のUE6のコンパイラでは、`<final>`の無いclassと、persistableな親を持つclassも通ります。

## 使える型

| 型 | 保存できるか |
|---|---|
| logic、int、float、char、char32、string | できます |
| 範囲を決めたintとfloat（`type{_X:int where ...}`） | できます |
| 配列、map、option、tuple | 中身が保存できる型なら |
| `<persistable>`を付けたclass、struct、enum | できます |
| `<persistable>`の無いclass、struct、enum | できません |
| rational、any、comparable | できません |
| `void` | そのままではできません。`?void`や`[]void`のように包むと通ります |
| `player`、`agent`、`entity`、`message`、interface | できません |
| 関数、型、`weak_map` | できません |

できない型をフィールドに書くとV3662です。`void`以外は、`?agent`のように包んでも同じです。intは保存時に64ビットになります。

## 関連
- [final](final.md) / [unique](unique.md) / [open_closed](open_closed.md)
- [persistable型の要件](../uefn/01_VerseLanguage/PersistableTypeRules.md)
