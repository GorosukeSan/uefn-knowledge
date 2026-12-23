# component の通知の順・キー型・Tick（UE6）

> 要約: UE6で「同じ種類のコンポーネントが足せない」「`OnSimulate`が動かない」と困る人向けに、通知の順番と、コードがどこで動くのかをまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

`component`は、entityに付ける機能の単位です。親のエンティティは`Entity`で参照します。

## いつ何が呼ばれるのか

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

clock_component<public> := class<final_super>(component):
    var Seconds<private>:int = 0

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(1.0)
            set Seconds += 1

    OnEndSimulation<override>():void =
        # この時点で OnSimulate はもう止まっている
        Print("ran {Seconds} seconds")
        (super:)OnEndSimulation()
```

1秒ごとに秒数を数えて、終了時に表示するコンポーネントです（未検証）。`OnSimulate`の中の`Sleep`より後ろは、終了時には実行されません。そのため、後始末は`OnEndSimulation`に書いています。

| overrideするもの | 呼ばれる時 | 注意 |
|---|---|---|
| `OnAddedToScene` | シーンに入った | `(super:)`を呼ぶ |
| `OnBeginSimulation` | シミュレーション開始 | 同期処理。終わると`OnSimulate`が始まる |
| `OnSimulate<suspends>` | 開始直後 | 終了時にキャンセルされる |
| `OnEndSimulation` | 終了 | `OnSimulate`のキャンセル後 |
| `OnRemovingFromScene` | シーンから外れる | |
| `OnReceive` | シーンイベント到着 | [Entity](Entity.md) |

基底の各`OnXxx`はロジックを持たない前提ですが、エンジンは`(super:)`が呼ばれたかを検査します。必ず呼んでください。`OnInitialized` / `OnUninitializing`は、ユーザーがoverrideできません。

## 同じ種類は1つだけ

`component`は`<final_super_base>`です。`component`の直下にある`<final_super>`クラスが「キー型」になり、1つのエンティティに同じキー型は1つしか付けられません。

たとえば`spot_light_component`と`rect_light_component`は、どちらも`light_component`の派生なので、一緒には付きません。同じキー型の別のクラスを追加しようとすると失敗するので、付け替える場合は外してから足してあげます。

## ユーザーコードが動く場所

`OnBeginSimulation`などのoverrideは、**ゲームワールドで、かつクライアントでないとき**に呼ばれます。

エディタでレベルを開いているだけでは動かないので、確かめるにはPIEが必要です。クライアントでは`OnSimulate`も動きません。

## 状態の問い合わせ

`IsInScene[]`と`IsSimulating[]`は、範囲の判定です。`OnRemovingFromScene`の中でも`IsInScene[]`は成功し、`OnEndSimulation`の中でも`IsSimulating[]`は成功します。「もう終わりかどうか」の判定には使えないので注意してください。

## Tickとそのほか

`TickEvents`はコンポーネントごとの登録ではなく、**ワールドで共有するイベント**を返します。公開されているのは`PrePhysics`と`PostPhysics`です。購読の扱いは[Execution_Simulation](Execution_Simulation.md)で説明しています。

`OnReceive`でtrueを返しても、同じエンティティの他のコンポーネントには届きます。また、ネット対応のコンポーネントが初期化されると、複製用のコンポーネントが自動で付きます。

## 確認したこと
- 未検証: 秒数を数えるコード例。
- ソースで確認: 上に挙げていない内容。

## 関連

- [Entity](Entity.md)
- [BuiltinComponents](BuiltinComponents.md)
- [uefn: OneComponentPerBasePerEntity](../../uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
