# entity の検索（Find 系）とストリーミング（UE6）

> 要約: UE6で子孫や祖先を探したら「自分自身まで返ってきた」「順番がバラバラだった」という人向けに、Find系の関数の範囲と、ストリーミングの動きをまとめています。
> 対象: UE6 開発版（main、2026-11）

ツリーの中からentityやコンポーネントを探す仕組みがEntityRegistryで、レベルのentityをセル単位で読み込む仕組みがEntityStreamingです。

## 子孫を数える

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

child_counter_component<public> := class<final_super>(component):
    CountChildren()<transacts>:int =
        var Count:int = 0
        for (Found : Entity.FindDescendantEntities(entity), Found <> Entity):
            set Count += 1
        Count

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("descendants: {CountChildren()}")
```

自分を除く子孫の数を数える例です。ポイントは`Found <> Entity`の条件です。`FindDescendantEntities`は起点の自分自身も返すので、外してあげないと1つ多く数えてしまいます。

## 自分を含むかどうか

| 関数 | 自分を含むか | 備考 |
|---|---|---|
| `FindDescendantEntities(型)` | 含む | |
| `FindDescendantEntitiesWithComponent(型)` | 含む | |
| `FindDescendantComponents(型)` | 自分のものを含む | |
| `FindAncestorEntities(型)` | 含まない | |
| `FindAncestorEntitiesWithComponent(型)` | 含まない | |
| `FindAncestorComponents(型)` | 含まない | |
| `FindDescendantEntitiesWithTag(タグ)` | 含む | タグで探す。起点がsimulation_entityのときは、起点自身を含まない |

どれも列挙できる値を返しますが、**順序は保証されません**。先頭が「一番近い」ものや「先に足した」ものだと思わないようにしましょう。

起点が破棄済みの場合、結果は空です。祖先検索は親を順に辿って、simulation_entityまでを対象にします。その上へは進みません。

## 検索の速さ

サーバー側では、simulation_entityごとに型別のインデックスが作られて、検索と`SendDown`が速くなります。クライアントにはインデックスが作られず、ツリーを順にすべて辿る作りになっています。

## ストリーミング

ストリーミングが有効になるのは、そのレベルのlevel_entityの下に`streaming_component`があるときだけです。コンソール変数の`Entity.Streaming.Enable`は、デフォルトで有効になっています。

`streaming_component`は実験的でepic_internalなので、ユーザーのVerseからは使えません。設定できるのは、読み込み方（Spatial / NonSpatial / Persistent）、子の扱い（Atomic / Discrete）、距離（m）です。

クック時には専用のコンパイラがエンティティをセルに振り分けて、ワールドがセルのパッケージに分かれます。実行時のセルはUnloaded → Loading → Loaded → 初期化 → Initializedと進み、時間の上限を決めて少しずつentityを足していきます。

読み込まれたentityも、`AddEntities`と同じ経路でInitialize → AddedToScene → BeginSimulationを通ります。ただ、セルの追加は時間の上限で区切って進むので、複数のフレームに分かれることがあります。「開始時に全部そろっている」という前提にはしないでください。

## 関連

- [Entity](Entity.md)
- [uefn: TagAndInterfaceDiscovery](../../uefn/02_SceneGraphDesign/TagAndInterfaceDiscovery.md)
