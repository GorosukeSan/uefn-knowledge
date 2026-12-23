# entity の検索（Find 系）とストリーミング（UE6）

> 要約: UE6で子孫や祖先を探したら「自分自身まで返ってきた」「順番がバラバラだった」という人向けに、Find系の関数の範囲と、ストリーミングの動きをまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

木の中からentityやコンポーネントを探す仕組みがEntityRegistryで、レベルのentityをセル単位で読み込む仕組みがEntityStreamingです。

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

自分を除く子孫の数を数える例です（未検証）。ポイントは`Found <> Entity`の条件です。`FindDescendantEntities`は起点の自分自身も返すので、外してあげないと1つ多く数えてしまいます。

## 自分を含むかどうか

| 関数 | 自分を含むか | 備考 |
|---|---|---|
| `FindDescendantEntities(型)` | 含む | |
| `FindDescendantEntitiesWithComponent(型)` | 含む | |
| `FindDescendantComponents(型)` | 自分のものを含む | |
| `FindAncestorEntities(型)` | 含まない | |
| `FindAncestorEntitiesWithComponent(型)` | 含まない | |
| `FindAncestorComponents(型)` | 含まない（未検証） | |
| `FindDescendantEntitiesWithTag(タグ)` | 未検証 | タグで探す |

どれも列挙できる値を返しますが、**順序は保証されません**。先頭が「一番近い」ものや「先に足した」ものだと思わないようにしましょう。

起点が破棄済みの場合、結果は空です。祖先検索は`GetParent`を辿るので、simulation_entityの手前で止まります（未検証）。

## 検索の速さ

サーバー側では、simulation_entityごとに型別の索引が作られて、検索と`SendDown`が速くなります。クライアントには索引が作られないので、全部を辿る遅い経路になると考えられます（未検証）。

## ストリーミング

ストリーミングが有効になるのは、そのレベルのlevel_entityの下に`streaming_component`があるときだけです。コンソール変数の`Entity.Streaming.Enable`は、既定で有効になっています。

`streaming_component`は実験的でepic_internalなので、ユーザーのVerseからは使えません。設定できるのは、読み込み方（Spatial / NonSpatial / Persistent）、子の扱い（Atomic / Discrete）、距離（m）です。

クック時には専用のコンパイラがエンティティをセルに詰めて、ワールドがセルのパッケージに分かれます。実行時のセルはUnloaded → Loading → Loaded → 初期化 → Initializedと進み、時間の上限を決めて少しずつentityを足していきます。

読み込まれたentityも、`AddEntities`と同じ経路でInitialize → AddedToScene → BeginSimulationを通ります。ただ、読み込みは1フレームで終わるとは限りません。「開始時に全部そろっている」という前提にはしないでください（未検証）。

## 確認したこと
- 未検証: コード例、表で未検証と書いた2つの関数、祖先検索の止まる位置。
- 未検証: クライアントの検索の経路と、読み込みが何フレームで終わるか。
- ソースで確認: 上に挙げていない内容。

## 関連

- [Entity](Entity.md)
- [uefn: TagAndInterfaceDiscovery](../../uefn/02_SceneGraphDesign/TagAndInterfaceDiscovery.md)
