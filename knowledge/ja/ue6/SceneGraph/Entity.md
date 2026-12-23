# entity のライフサイクル・親子関係・シーンイベント（UE6）

> 要約: UE6で「子を足したのに反映されない」「`SendUp`を消費したのに他の処理も動く」と困る人向けに、entityの状態の順番と、親子とイベントの扱いをまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

`entity`は、Scene Graphの節にあたるものです。持っているのは「コンポーネントの配列」と「子エンティティの配列」の2つで、保存の対象もこの2つです。木の根は`simulation_entity`で、その下にレベルごとの`level_entity`が入ります（[ActorBridge](ActorBridge.md)）。

## よく使う関数

| 関数 | すること | 注意 |
|---|---|---|
| `GetParent[]` | 親を返す | simulation_entityより上へは失敗する |
| `AddEntities` | 子を足す | 失敗してもログが出るだけで、呼んだ側には分からない |
| `RemoveFromParent` | 親から外す | 子孫も終了の通知を受ける |
| `GetEntities` | 直下の子だけ返す | 孫以下は`FindDescendantEntities` |
| `GetComponent[型]` | コンポーネントを返す | 追加・削除が保留中でも反映される |
| `AddComponents` | コンポーネントを足す | 同じキー型は1つだけ（[Component](Component.md)） |
| `SendUp` / `SendDown` | シーンイベントを送る | 下の「シーンイベント」を参照 |
| `AddTag`ほか | タグを操作する | 削除系は失敗する式 |

## 子を足せたか確かめる

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

spawner_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Child := entity{}
        Entity.AddEntities(array{Child})
        # AddEntities は失敗を返さないので、親が付いたかで確かめる
        if (Child.GetParent[]):
            Print("child added")
```

`AddEntities`も`RemoveFromParent`も戻り値が無く、失敗は画面に出ません。そこで上の例では、子に親が付いたかを`GetParent[]`で確かめています。この例は未検証です。

ライフサイクルの通知の中で呼ぶと、追加が保留されることがあります。その場合は、直後の確認が期待どおりにならないかもしれません（未検証）。

また、全部の子をたどりたい場合は注意してください。`GetEntities`で返ってくるのは直下の子だけです。

## 状態の順番

```
Created → Initializing → Initialized → AddingToScene → AddedToScene
 → BeginningSimulation → BeganSimulation → EndingSimulation → EndedSimulation
 → RemovingFromScene → RemovedFromScene → Uninitializing → Uninitialized
```

entityはこの順で状態が進みます。通知が伝わる向きは、行きと帰りで逆になります。

| 段階 | 伝わる順 |
|---|---|
| シーンへの追加、シミュレーション開始 | 自分のコンポーネント → 子（上から下） |
| シミュレーション終了、シーンからの削除 | 子 → 自分のコンポーネント（下から上） |

初期化のときには、無効なコンポーネント、同じキー型の2個目、重複した参照が取り除かれます。Verseの再コンパイルで置き換えられた古いインスタンスには、終了側の通知が走りません。

## 通知の中で追加・削除する

通知の処理中に追加や削除を呼ぶと、すぐには実行されずに保留されます。ただ、`GetComponent`は保留中の操作も結果に含めてくれます。`OnAddedToScene`の中で足した直後でも、取得できます。

## 親子の制限

自分自身を親にしたり、親子が循環したりする指定は拒否されます。

`agent`には、親を変える制限があります。制限付きのagentは、サーバーで、シーン外からsimulation_entityの直下に入るときだけ親を変えられます。

## シーンイベント

`SendUp`は自分 → 親 → … と辿って、各エンティティのコンポーネントの`OnReceive`を呼びます。`SendDown`は、子を順番に深さ優先で辿ります。

勘違いしやすいのが「消費」の意味です。どれかのコンポーネントがtrueを返しても、**同じエンティティの残りのコンポーネントは呼ばれます**。止まるのは、次のエンティティへ進む手前です。「他には届かない」と考えて書くと、同じエンティティの上で二重に処理されてしまいます。

途中で別の`simulation_entity`に入ると、そこから先の扱いはその側が決めます。起点がシーンに入っていない場合は、何も届かずfalseになります。

## 確認したこと
- 未検証: 子を足すコード例と、通知の中で呼んだ直後の確認。
- ソースで確認: 上に挙げていない内容。

## 関連

- [Component](Component.md)
- [Streaming_Registry](Streaming_Registry.md)
- [uefn: ComponentLifecycle](../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
