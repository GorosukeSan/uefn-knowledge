# entity

> 要約: シーンに置く物の土台です。`entity`そのものは入れ物で、見た目や動きは`component`を付けて足し、`entity`どうしを親子につないで大きな物を組み立てます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
Scene Graphでは、明かり、扉、コイン、ゾーンのどれも`entity`です。コードから触る場面は、ほかの物を**探す**、実行中に**組み立てる・片付ける**、**動かす**、**イベントを送る**の4つに分けて考えると、使う関数が決まります。

`entity`を継承したクラスはプレハブと呼ばれ、普通はエディタで作ります。digestは、継承したクラスにコードを直接書かず、処理もデータも`component`に置くことを勧めています。あとからプレハブの構成を組み替えても、クラスを大きく直さずに済むためです。

人に何かを付けたい場合は、`player`ではなくキャラクターの`entity`が相手になります（[人に物をくっつける](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)）。

## 使い方
印の付いた置き場所を探して、空いている所に物を出し、時間がたったら片付ける例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 物を出してよい場所に付ける印
spawn_point_tag<public> := class(tag){}

# 出した物に付ける。時間がたったら自分の entity をシーンから外す
short_lived_component<public> := class<final_super>(component):
    LifeSeconds<public>:float = 10.0

    OnSimulate<override>()<suspends>:void =
        Sleep(LifeSeconds)
        Entity.RemoveFromParent()

# 置き場所をまとめる親 entity に付ける
spawner_component<public> := class<final_super>(component):
    @editable
    IntervalSeconds:float = 15.0

    @editable
    HeightCentimeters:float = 50.0

    OnSimulate<override>()<suspends>:void =
        loop:
            FillEmptyPoints()
            Sleep(IntervalSeconds)

    FillEmptyPoints():void =
        # 子がいない置き場所だけを選ぶ
        EmptyPoints := for (Point : Entity.FindDescendantEntitiesWithTag(spawn_point_tag), Point.GetEntities().Length = 0):
            Point
        for (Point : EmptyPoints):
            SpawnAt(Point)

    SpawnAt(Point:entity):void =
        Spawned := entity{}
        Spawned.AddComponents(array{short_lived_component{Entity := Spawned}})
        # ここでシーンに入り、component が動き出す
        Point.AddEntities(array{Spawned})
        Offset := transform{Translation := vector3{Up := HeightCentimeters}}
        Spawned.SetLocalTransform(Offset)
```

`FindDescendantEntitiesWithTag`で見つけた置き場所は、いったん配列に受けています。子を足して階層を変えるのは、探し終わってからにするためです。見た目を付けるときは、`AddComponents`に渡す配列へメッシュの`component`を足します。

### 探す
同じ`entity`に付いた物は`GetComponent[型]`、1つ上は`GetParent[]`、直下の子は`GetEntities()`です。何段も先を探すなら`Find`で始まる関数を使います。

`Find`の関数は「どちらへ」と「何を手がかりに」の組み合わせです。`FindDescendant…`は下、`FindAncestor…`は上へ向かい、`entity`の型、`component`の型、tagのどれかで絞ります。**下へ探すと自分も候補に入り、上へ探すと入りません。** 子だけが欲しいときは、条件に`Found <> Entity`を足してください。

返る順番は決まっていません。「最初の1つがいちばん近い」とは考えず、近さが大事なら`GetParent[]`で1段ずつたどります。

### 組み立てる・片付ける
`entity{}`で作り、[AddComponents](AddComponents.md)で中身を付け、[AddEntities](AddEntities.md)でシーンにいる`entity`の子にすると動き出します。外すのは[RemoveFromParent](RemoveFromParent.md)です。シーンのルートに付けたいなら、`GetSimulationEntity[]`で取れます。

参照を持ち続けている`entity`がまだシーンにいるかは、`IsInScene[]`で確かめます。親ごと外されたときも失敗するので、`GetParent[]`が成功するかを見るより確実です。

### 動かす
行き先がワールドの座標で分かっているなら[SetGlobalTransform](SetGlobalTransform.md)、親からのずれで考えるなら`SetLocalTransform`です。親を動かすと子も付いてきて、子のLocalの値は変わりません。親子にしないまま別の物に付いてこさせたいときは[SetOrigin](SetOrigin.md)を使います。

### イベントを送る
`scene_event`を[SendDown](SendDown.md)で下へ、`SendUp`で上へ送り、各`component`が`OnReceive`で受けます。どちらも自分の`component`から始まり、だれかが`true`を返すと、その先の`entity`には届きません。

下の仕掛け全部に「始まったよ」と知らせるなら`SendDown`、部品が親の`component`に「押されたよ」と伝えるなら`SendUp`が合います。どちらも戻り値で、だれかが引き受けたかを確かめられます。

### 印を付ける
`AddTag`で付けて、`ContainsTag[型]`で調べます。派生したtagは基底の型でも見つかるので、「罠全部」と「トゲだけ」を1つの仕組みで分けられます。

`AddTag`が返す`tag_key`は、その1個だけを`RemoveTag`で外すための値です。ほかの仕組みが付けた同じ型のtagを巻き込みたくないときは、`tag_key`を持っておいて外します。種類ごとまとめて外してよいなら`RemoveAllTags`で足ります。

## 動きと注意点
- `GetParent[]`は、シーンのルートと、まだどこにも足していない`entity`で失敗します。上へたどるループは、この失敗で終わらせられます。
- `entity{}`で作っただけの物には`component`が1つも無く、位置を読むと原点が返ります。位置を書いた時点で`transform_component`が自動で付きます（v44.00）。
- 同じ型のtagは何個でも付きます。2回付けたら、片方を外しても`ContainsTag[]`は成功したままです。使い終わった`tag_key`や、別の`entity`の`tag_key`を渡すと`RemoveTag[]`は失敗します。
- 空の配列では、`ContainsAllTags`は成功し、`ContainsAnyTag`は失敗します。条件の一覧を`@editable`で受けるときは、未設定の場合の結果がここで分かれます。
- `RemoveAllTags`と`RemoveAllTagsExcept`は、1つも外す物が無いと失敗します。残っていなければよいだけなら、`if`で受けて何もしなくて大丈夫です。
- チャットのチャンネルは、`entity`ごとではなくシミュレーションに登録されます。`AddChatChannel`は、グループの人数が上限（ボイス80人、テキスト100人）を超えているとエラーの`result`を返します（[テキストチャット・ボイスチャットのチャンネルをVerseから作る](../../../uefn/04_Gameplay_Platform/ChatChannels.md)）。

## 宣言
```verse
# Entities are the base object in the SceneGraph.
# * Objects in experiences are constructed of one or more entities.
# * Entities are hierarchical. You can query your parent using `GetParent` and add child entities using `AddEntities`.
# * Behavior is added to entities through `component`s. You can add new components using `AddComponents`.
# * The structure and content of entities is dynamic and be changed at any time through your experience
# .
# ==============================================================================
# Deriving from entity
# 
# In the SceneGraph system a class that derives from `entity` is also known as a prefab. Prefabs are useful when you
# want to spawn/re-use a collection of entities and components many times within your game. Primarily prefabs are
# authored through the editor, with their Verse classes generated as part of the build into the projects
# Assets.digest.verse file.
# 
# While you can create base prefabs for common game object types like a vehicle or character, we highly recommended
# that you do not add code directly to the entity class, and instead keep logic in components. Keeping logic and data in
# components allows you to restructure your prefabs throughout production of your experience, without needing to massively
# refactor your class structure.
entity<native><public> := class<concrete><unique><transacts><castable>(has_tags, @available {MinUploadedAtFNVersion := 4400} origin):
    # Returns the parent entity of this entity.
    #   * The parent entity controls the lifetime of its child entities and components. When an entity
    #     is removed from the scene, all its child entities and components will be removed as well.
    #   * Method fails if there is currently no parent entity.
    GetParent<native><final><public>()<decides><reads>:entity

    # Removes this entity from its parent. This is used to remove entities from the scene.
    #   * Components on this entity and its children will run through `OnEndSimulation` -> `OnRemovingFromScene`.
    #   * Entity can be added back later by using `NewParent.AddEntities`.
    RemoveFromParent<native><final><public>():void

    # Adds the provided entities as children of this entity.
    #   * If child entity already has a parent, removes the entity from its current parent and adds it to the new one.
    #   * Added child entities will move through their lifetime methods until they match the state of the new parent.
    AddEntities<native><final><public>(NewChildEntities:[]entity):void

    # Returns the child entities belonging to this entity which are accessible from the calling context.
    #   * This method only gets the direct entity children. To query multiple levels down the entity structure use
    #     the Find* query methods instead.
    GetEntities<native><final><public>()<reads>:[]entity

    # Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context.
    #   Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase.
    #   Fails if no component of `component_type` exists or can be accessed.
    GetComponent<native><final><public>(component_type:castable_subtype(component))<decides><reads><predicts>:component_type

    # Returns the child components belonging to this entity which are accessible from the calling context.
    GetComponents<native><final><public>()<reads><predicts>:[]component

    # Adds the provided components to the entity.
    #   * A component should only be added to the entity it was constructed with. Adding it to a different entity is not supported and should not be relied upon.
    #   * If a component is not allowed to be added to this entity it is skipped.
    #   Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the added component has achieved the corresponding phase.
    #   * Components are added following these rules:
    #       1. All components are added to the entity child list.
    #       2. All components have `OnAddedToScene` called (if this entity is in the scene).
    #       3. All components have `OnBeginSimulation` called (if this entity is simulating).
    AddComponents<native><final><public>(Components:[]component):void

    @available {MinUploadedAtFNVersion := 4400}
    # Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transform_component`.
    GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Send a scene event to this entity and then up the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendUp will be invoked on this entity's parent. Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
    SendUp<native><native_callable><final><public>(SceneEvent:scene_event):logic

    # Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendDown will be invoked on each child entity.  Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
    SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic

    # Adds a `tag` instance to this entity. Returns a `tag_key` that is uniquely associated with the added instance.
    AddTag<override><native><final>(Tag:tag)<transacts>:tag_key

    # Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
    RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void

    # Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void

    # Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
    ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void

    # Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    # Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| [GetComponent](GetComponent.md) | 指定した型（派生も含む）の`component`を返します。無ければ失敗します |
| `GetComponents` | 付いている`component`を全部返します |
| `GetParent` | 親を返します。親がいなければ失敗します |
| `GetEntities` | 直下の子を返します。孫は入りません。v44.00では足した順に並んでいました |
| `GetSimulationEntity`（拡張） | シーンのルートを返します。シーンにいない`entity`では失敗します |
| `FindDescendantEntities`（拡張） | 自分と子孫から、指定した`entity`の型を探します |
| `FindDescendantEntitiesWithComponent`（拡張） | 自分と子孫から、指定した`component`を持つ`entity`を探します |
| [FindDescendantEntitiesWithTag](FindDescendantEntitiesWithTag.md)（拡張） | 自分と子孫から、指定したtagの付いた`entity`を探します |
| [FindDescendantComponents](FindDescendantComponents.md)（拡張） | 自分と子孫に付いている、指定した型の`component`を集めます |
| `FindAncestorEntities`（拡張） | 祖先から、指定した`entity`の型を探します。`entity`で探すとルートまで入ります |
| `FindAncestorEntitiesWithComponent`（拡張） | 祖先から、指定した`component`を持つ`entity`を探します |
| `FindAncestorEntitiesWithTag`（拡張） | 祖先から、指定したtagの付いた`entity`を探します |
| `FindAncestorComponents`（拡張） | 祖先に付いている、指定した型の`component`を集めます |
| [FindOverlapHits](FindOverlapHits.md)（拡張） | その場所で重なる相手を調べます |
| [FindSweepHits](FindSweepHits.md)（拡張） | 動かしたら当たる相手を、近い順に調べます。[レイキャスト](../../../uefn/02_SceneGraphDesign/Raycast.md)にも使います |
| [FindPath](FindPath.md)（拡張） | 2点の間を歩く経路を探します（`@experimental`） |
| [AddComponents](AddComponents.md) | `component`を付けます。シーンにいれば、すぐに動き出します |
| [AddEntities](AddEntities.md) | 子を足します。別の親がいる子は付け替えます |
| [RemoveFromParent](RemoveFromParent.md) | 親から外して、シーンから取り除きます |
| `IsInScene`（拡張） | シーンにいれば成功します（v44.00から） |
| `GetGlobalTransform`（拡張） | ワールドでの位置・回転・大きさを返します |
| [SetGlobalTransform](SetGlobalTransform.md)（拡張） | ワールドでの位置・回転・大きさを設定します |
| `GetLocalTransform`（拡張） | 親（`SetOrigin`した場合はその相手）から見たtransformを返します |
| `SetLocalTransform`（拡張） | 親（`SetOrigin`した場合はその相手）から見たtransformを設定します |
| `GetTransform` | `GetGlobalTransform`と同じ値です。`entity`を`SetOrigin`の相手に使うための関数です（v44.00から） |
| [SetOrigin](SetOrigin.md)（拡張） | 位置の基準を、親から別の相手に替えます |
| `GetOrigin`（拡張） | `SetOrigin`した相手を返します。設定していなければ失敗します |
| `ResetOrigin`（拡張） | 位置の基準を親に戻します |
| [SendDown](SendDown.md) | `scene_event`を、自分の`component`から子孫へ送ります |
| `SendUp` | `scene_event`を、自分の`component`から祖先へ送ります |
| `AddTag` | tagを1つ付けて、外すための`tag_key`を返します |
| `RemoveTag` | `tag_key`が指す1個を外します。無ければ失敗します |
| `RemoveAllTags` | 指定した型（派生も含む）のtagを全部外します |
| `RemoveAllTagsExcept` | 指定した型のtagだけを残して、ほかを外します。型は配列でも渡せます |
| `ContainsTag` | 指定した型（派生も含む）のtagがあれば成功します |
| `ContainsAllTags` | 配列の型が全部そろっていれば成功します |
| `ContainsAnyTag` | 配列の型のどれかがあれば成功します |
| [SetPresentableToPlayers](SetPresentableToPlayers.md)（拡張） | 見せる相手を、指定したプレイヤーだけに絞ります |
| `GetPresentableToPlayers`（拡張） | 見せる相手の設定を読みます。`false`は全員です |
| `PlaySkeletalAnimation`（拡張） | スケルタルアニメーションを再生します（`@experimental`。公開する島では使えません） |
| `GetVoiceChannels`（拡張） | シミュレーションに登録されたボイスチャンネルを返します |
| `GetTextChannels`（拡張） | シミュレーションに登録されたテキストチャンネルを返します |
| `AddChatChannel`（拡張） | チャットのチャンネルをシミュレーションに登録します |
| `RemoveChatChannel`（拡張） | チャットのチャンネルの登録を外します |

## 関連
- [component](../component/README.md)
- [実行時にentityを作る](../../../uefn/02_SceneGraphDesign/RuntimeEntityConstruction.md)
- [tagとinterfaceで相手を探す](../../../uefn/02_SceneGraphDesign/TagAndInterfaceDiscovery.md)
- [scene_eventの届く範囲](../../../uefn/02_SceneGraphDesign/SceneEventRouting.md)
