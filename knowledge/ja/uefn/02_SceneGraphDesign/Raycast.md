# レイキャストを飛ばす（FindSweepHitsの使い方と設定）

> 要約: 視線の先に何があるか、弾がどこに当たるかを、線を飛ばして調べる方法です。効く設定と効かない設定、相手の絞り方もまとめました。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 線を飛ばして、いちばん手前の当たりを返す。何にも当たらなければ失敗する
# MinDistance 以内の当たりと、Ignored とその子孫は除く
(Caster:entity).Raycast<public>(Start:vector3, Displacement:vector3, MinDistance:float, Ignored:[]entity)<transacts><decides>:sweep_hit =
    StartTransform := transform{Translation := Start}
    Hits := for:
        Hit : Caster.FindSweepHits(Displacement, StartTransform, collision_point{})
        Hit.SourceHitDistance > MinDistance
        Target := Hit.TargetMeshHandle.GetEntity[]
        not Target.IsPartOfAny[Ignored]
    do:
        Hit
    # 近い順に並ぶので、残った先頭がいちばん手前
    Hits[0]

# 自分か祖先のどれかが Roots に入っていれば成功する
(Target:entity).IsPartOfAny<public>(Roots:[]entity)<transacts><decides>:void =
    if (not Roots.Find[Target]):
        Parent := Target.GetParent[]
        Parent.IsPartOfAny[Roots]

# 小さい mesh を持つ entity に付ける。最初のプレイヤーが見ている場所へ動く
aim_marker_component<public> := class<final_super>(component):
    @editable
    MaxDistanceCentimeters:float = 5000.0

    @editable
    CheckSeconds:float = 0.2

    OnSimulate<override>()<suspends>:void =
        # 印そのものは、レイにも人にも当たらないようにする
        if (Marker := Entity.GetComponent[mesh_component]):
            set Marker.Queryable = false
        loop:
            if (Hit := FindAim[]):
                Print("距離: {Hit.SourceHitDistance}cm")
                MoveMarker(Hit.ContactPosition, Hit.ContactNormal)
            Sleep(CheckSeconds)

    FindAim()<transacts><decides>:sweep_hit =
        Player := Entity.GetPlayspaceForEntity[].GetPlayers()[0]
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Body := Character.GetEntity[]
        View := Character.GetGlobalViewTransform()
        Forward := View.Rotation.GetForwardAxis()
        # 視点とキャラクターの間にある物は除く
        ToBody := Body.GetGlobalTransform().Translation - View.Translation
        BodyDistance := Max(0.0, DotProduct(ToBody, Forward))
        # 手に持ったアイテムはプレイヤーの子孫なので、体とプレイヤーの両方を渡す
        Entity.Raycast[View.Translation, Forward * MaxDistanceCentimeters, BodyDistance, array{Body, Player}]

    # 面に埋まらないように、法線の向きへ少し離して置く
    MoveMarker(Position:vector3, Normal:vector3):void =
        var NewTransform:transform = Entity.GetGlobalTransform()
        set NewTransform.Translation = Position + Normal * 5.0
        Entity.SetGlobalTransform(NewTransform)
```

`Raycast`は、線を飛ばしていちばん手前の当たりを返す関数です。`aim_marker_component`はそれを使って、プレイヤーが見ている場所に印を動かします。何にも当たらないときは、印は前の位置に残ります。

`Raycast`だけを使いたい場合は、中で呼んでいる`IsPartOfAny`もいっしょに写してください。entityから飛ばすときは、そのentityを`Ignored`に入れておかないと、自分に当たることがあります。

キャラクターだけ無視したい場合は「相手を絞る」、壁の手前で止めたい場合は「壁の手前で止める」を見てください。

UEFNには、レイキャスト専用の関数がありません（v44.10）。その代わりに、形を動かして当たりを調べる`FindSweepHits`へ、大きさの無い点`collision_point{}`を渡します。点が通った跡が、そのままレイになります。

返ってきた`sweep_hit`からは、次の値を読めます。

| 知りたいこと | 読む物 |
|---|---|
| 当たった相手 | `TargetMeshHandle.GetEntity[]` |
| 当たった位置（ワールド） | `ContactPosition` |
| 当たった面の外向きの法線 | `ContactNormal` |
| 始点からの距離（cm） | `SourceHitDistance` |

## 置き方
1. 小さい`sphere`などのmeshを持つentityを、レベルに置きます。
2. そのentityに`aim_marker_component`を付けます。
3. MaxDistanceCentimetersで、どこまで先を調べるかを決めます。

## 設定
チャンネルやプロファイルで相手を選ぶ、いわゆるトレースの設定は効きません。変えられるのは、線の形と向き、それに相手の`Queryable`です。

### 効く設定
| 設定 | どうなるか |
|---|---|
| 1つ目の引数（移動量） | 線の長さと向きです。行き先の座標ではなく、始点からの差（cm）を渡します |
| 2つ目の引数の`Translation` | 線の始点です |
| 3つ目の引数の形 | `collision_point{}`なら細い線、`collision_sphere{Radius := 20.0}`なら太さのあるレイになります |
| 相手のメッシュの`Queryable` | falseにすると当たらなくなります |

長さの上限は見つかりませんでした。2000m先の立方体にも当たります。

### 効かない設定
| 設定 | 試した結果 |
|---|---|
| 飛ばす形の`CollisionProfile` | `DynamicIgnoreAll`や、キャラクターのチャンネルだけを無視する自作のプロファイルを入れても、当たる相手は同じでした。半径20cmの球でも変わりません |
| 相手の`Collidable` | falseでも当たります |
| 相手の`Visible` | falseでも当たります |
| 相手の`CollisionProfile` | すべてを無視する設定でも当たります |

レイから外したい物は、`Queryable`をfalseにしてください。ただし、人もその物をすり抜けるようになり、入退場のイベントも届かなくなります（[見えない壁を作る](MeshCollision.md)）。

## 相手を絞る
「キャラクターだけ無視する」「自分だけ無視する」といった設定は無いので、結果を`for`の条件で除きます。

| 除きたい・残したい相手 | `for`に足す条件 |
|---|---|
| 自分を除く | `Target <> Entity` |
| キャラクターを除く | `not Target.GetComponent[possessable_component].Agent?` |
| キャラクターと、手に持ったアイテムを除く | `not Target.IsCharacterPart[]`（下のサンプルの関数） |
| あるtagの付いた物だけ残す | `Target.ContainsTag[wall_tag]` |
| あるcomponentの付いた物だけ残す | `Target.GetComponent[wall_component]` |

`Target`は、`Hit.TargetMeshHandle.GetEntity[]`で取り出した相手です。`wall_tag`と`wall_component`は、自分で作った型に置き換えてください。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 自分か祖先が、キャラクターかプレイヤーなら成功する。手に持ったアイテムも当てはまる
(E:entity).IsCharacterPart<public>()<transacts><decides>:void =
    if:
        not agent[E]
        not E.GetComponent[possessable_component].Agent?
    then:
        Parent := E.GetParent[]
        Parent.IsCharacterPart[]

# 正面にある、キャラクターと持ち物以外のいちばん近い物を返す
(Caster:entity).FindObstacleAhead<public>(Length:float)<transacts><decides>:sweep_hit =
    Here := Caster.GetGlobalTransform()
    Ahead := Here.Rotation.GetForwardAxis() * Length
    Obstacles := for:
        Hit : Caster.FindSweepHits(Ahead, transform{Translation := Here.Translation}, collision_point{})
        Target := Hit.TargetMeshHandle.GetEntity[]
        Target <> Caster
        not Target.IsCharacterPart[]
    do:
        Hit
    Obstacles[0]

# 正面へ Length だけ進む。さえぎる物があれば、Gap だけ手前で止まる
(Mover:entity).MoveAhead<public>(Length:float, Gap:float):void =
    var MoveLength:float = Length
    # 止まる位置より Gap だけ先まで調べる
    if (Obstacle := Mover.FindObstacleAhead[Length + Gap]):
        # もう近すぎるときは、その場から動かない
        set MoveLength = Max(0.0, Obstacle.SourceHitDistance - Gap)
    var NewTransform:transform = Mover.GetGlobalTransform()
    set NewTransform.Translation = NewTransform.Translation + NewTransform.Rotation.GetForwardAxis() * MoveLength
    Mover.SetGlobalTransform(NewTransform)
```

entityの正面へ飛ばしたい場合は、このように`Rotation.GetForwardAxis()`に長さを掛けます。

手に持ったアイテムは、キャラクターとは別のentityとして当たります。親をたどると、着くのはキャラクターではなくプレイヤーのentityです。特定の人を持ち物ごと除きたいときは、最初のサンプルのように、キャラクターとプレイヤーの両方を`IsPartOfAny`に渡します。

### 壁の手前で止める
自分で動かすentityを壁の手前で止めたい場合は、上のサンプルの`MoveAhead`を使います。動かす前に行く手を調べて、`SourceHitDistance`から`Gap`を引いた分だけ動かす関数です。キャラクターは除いているので、人の手前では止まりません。

レイはentityの原点から飛ぶので、`Gap`には原点から前の面までの長さより少し大きい値を渡します。1辺100cmの立方体なら60.0くらいです。

- 子にもメッシュがある場合は、`Target <> Caster`を、最初のサンプルの関数を使った`not Target.IsPartOfAny[array{Caster}]`に替えます。
- 線は細いので、体の端だけが壁にかかるときは見つかりません。幅のある物は、`collision_sphere`に替えて調べます。このとき`SourceHitDistance`は半径の分だけ短くなるので、`Gap`からも半径を引きます。1辺100cmの立方体で半径40cmの球なら、20.0くらいです。球が床に触れないように、半径は原点から床までの高さより小さくしてください。
- entityの原点が、検知用のメッシュなど何かの中にあると、距離0で当たるので`MoveAhead`は動きません。無視して進ませたい場合は、`FindObstacleAhead`の`for`に`Hit.SourceHitDistance > 0.0`を足します。

## 気をつけること
- **結果には、道のりで当たった物がすべて入ります。** 最初の壁では止まりません。始点に近い順に並ぶので、手前の1つだけが欲しいときは、条件で絞ってから先頭を取ります。
- **始点が物の中にあると、その物は距離0で返ります。** このときの`ContactNormal`は面の向きではなく、飛ばした向きの逆です。サンプルの`Raycast`は、`MinDistance`に0.0を渡せば距離0の物を除きます。始点が壁に埋まっているときに「さえぎられた」としたいなら、`MinDistance`に-1.0を渡してください。
- **レベルに直接置いたスタティックメッシュは素通りします**（v43.10）。壁や床に当てたい場合は、entityかcreative_propで作ります。島に最初から置いてあるグリッドの床にも当たりませんでした（v44.10）。置き換えられないときの方法は、[Scene Graph標準component / APIの制約と回避](SceneGraphApiConstraints.md)の12にあります。
- **重さは、飛ばす本数と、当たる件数で変わります。** 編集セッションに1人で入って約20mの線を飛ばすと、当たりが1件の線は、1フレームに300本でもフレームの間隔がほぼ変わりませんでした（33.4→34.7ミリ秒）。8件当たる線では、100本で約43ミリ秒に延びました（v44.10。数字はPCの速さで変わります）。
- **形を渡さない`FindSweepHits(移動量)`は、別の動きをします。** 自分のメッシュを動かして、最初に止められる相手までを返します。奥の物まで調べたいときは、必ず形を渡してください。
- **キャラクターは、見た目の形ではなく縦長のカプセルとして当たります。** 半径は約32cm、カプセルの中心から上下に約75cmでした（v44.00）。頭の先や、横に広げた腕をねらった線は当たりません。少し外れても当てたい場合は、`collision_sphere`で太さを付けます。なお、キャラクターのentityの位置は、島の設定によってカプセルの中心か足元になります。
- 球を渡したときの`SourceHitDistance`は、球の中心が進んだ距離です。正面から当たった場合は、面までの距離より半径の分だけ短くなります。

## 関連
- [FindSweepHits](../../verse-api/Verse/entity/FindSweepHits.md)
- [sweep_hit](../../verse-api/Verse/sweep_hit/README.md)
- [collision_point](../../verse-api/Verse/collision_point/README.md)
- [collision_profile](../../verse-api/Verse/collision_profile/README.md)
- [見えない壁を作る](MeshCollision.md)
- [当たった相手が誰かをhandleから調べる](MeshPartHandle.md)
- [npc_behaviorを使わないNPCの目・耳・足・頭脳](CustomNpcPerception.md)
- [Scene Graph標準component / APIの制約と回避](SceneGraphApiConstraints.md)
