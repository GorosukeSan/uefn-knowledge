# tag

> 要約: entity・デバイス・プレイヤーに付ける目印の基底クラスです。`class(tag)`で自分の目印を作り、「その目印を持つ物」をまとめて探したり、状態を調べたりします。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation/Tags`

## 使いどころ
相手の参照を1つずつ持たなくても、「扉の目印が付いた物を全部開ける」のように書けます。後から扉を増やしても、目印を付けるだけで仲間に入ります。

「無敵中」「チームのリーダー」のように、プレイヤーの今の状態を表すのにも使えます。文字列の名前と違って、綴りを間違えるとコンパイルエラーになるので、気づかないまま動くことがありません。

## 使い方
仕掛け全体を表す目印と、その一種としての扉を作り、部屋の中を探すcomponentです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

gimmick_tag<public> := class(tag){}
door_tag<public> := class(gimmick_tag){}

# 扉のentityに付ける。自分に目印を付ける
room_door_component<public> := class<final_super>(component):

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Entity.AddTag(door_tag{})

    Open<public>():void =
        Print("扉が開いた")

# 部屋の親に付ける。中の扉を全部開ける
room_opener_component<public> := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        Sleep(5.0)
        for:
            Marked : Entity.FindDescendantEntitiesWithTag(door_tag)
            Door := Marked.GetComponent[room_door_component]
        do:
            Door.Open()
```

目印は、モジュールの直下に書きます。フィールドは無くて構いません。付け外しの関数は[has_tags](../has_tags/README.md)にまとめました。

## 親子の目印
目印のクラスには親子を作れます。探すときに親を渡すと、子の目印が付いた物も見つかります。逆に、子を渡しても、親の目印だけが付いた物は見つかりません。

| 付いている目印 | `gimmick_tag`で探す | `door_tag`で探す |
| --- | --- | --- |
| `door_tag` | 見つかる | 見つかる |
| `gimmick_tag` | 見つかる | 見つからない |

部屋全体のやり直しは親で、扉だけの操作は子で、と範囲を選べるように作っておくと便利です。

## 動きと注意点
- 付けるときは値（`door_tag{}`）、探すときや調べるときは型（`door_tag`）を渡します。ここを取り違えると型のエラーになります。
- 見つかる順番は決まっていないものとして書いてください。順番が大事なら、位置や番号を持たせて並べ替えます。
- 目印に数値などを持たせることもできますが、`ContainsTag[]`で分かるのは「付いているか」だけです。値を取り出したい情報は、componentのフィールドに置く方が扱いやすくなります。

## 宣言
```verse
# A base type used for tagging objects in order to hierarchically evaluate an objects classification.
tag<native><public> := class<abstract><castable>:
```

## 関連
- [has_tags（付ける・外す・調べる）](../has_tags/README.md)
- [タグとinterfaceで相手を探す](../../../uefn/02_SceneGraphDesign/TagAndInterfaceDiscovery.md)
- [learn: タグ](https://learn.gorosuke.net/component-docs/basic/tag/)
