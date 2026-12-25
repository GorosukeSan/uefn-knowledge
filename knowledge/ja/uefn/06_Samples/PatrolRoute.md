# 決めた点を順番に回る

> 要約: 見回りの敵や足場を、置いた点の順に動かしたいときに使います。点はいくつでもよく、端で折り返すか、輪にして回るかを選べます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# 最後の点に着いたあとの回り方
patrol_end_mode<public> := enum:
    # 来た道を戻る
    TurnBack
    # 最初の点へ向かい、輪にする
    Circle

# 通る点の entity に付ける目印
patrol_point_component<public> := class<final_super>(component):
    # 小さい順に通る
    @editable
    Order<public>:int = 0

# 親の entity に付ける。動く物と点は、この entity の直下に置く
patrol_route_component<public> := class<final_super>(component):
    @editable
    EndMode:patrol_end_mode = patrol_end_mode.TurnBack

    # 1 秒あたりに進む距離（cm）
    @editable
    MoveSpeed:float = 200.0

    # 点ごとに止まる秒数
    @editable
    WaitSeconds:float = 1.0

    OnSimulate<override>()<suspends>:void =
        Points := GetPoints()
        if (Mover := FindMover[], Points.Length > 0):
            # 動く物を置いた場所が、1 つ目の点になる
            Start := Mover.Entity.GetLocalTransform().Translation
            Stops := array{Start} + Points
            Mover.SetKeyframes(MakeKeyframes(MakeLap(Stops)), loop_keyframed_movement_playback_mode{})
            Mover.Play()
        else:
            Print("patrol_route: 直下に、動く物か点がありません")

    # 直下の子から、動く物を 1 つ探す
    FindMover()<transacts><decides>:keyframed_movement_component =
        Movers := for (Child : Entity.GetEntities(), Mover := Child.GetComponent[keyframed_movement_component]):
            Mover
        Movers[0]

    # 直下の点の位置を、Order の小さい順に並べる
    GetPoints()<transacts>:[]vector3 =
        Points := for (Child : Entity.GetEntities(), Point := Child.GetComponent[patrol_point_component]):
            Point
        for (Point : SortBy(Points, IsEarlier)):
            Point.Entity.GetLocalTransform().Translation

    IsEarlier(Left:patrol_point_component, Right:patrol_point_component)<computes><decides>:void =
        Left.Order < Right.Order

    # 1 周で通る点の列。最後の次は先頭へ戻る
    MakeLap(Stops:[]vector3):[]vector3 =
        case (EndMode):
            patrol_end_mode.Circle => Stops
            patrol_end_mode.TurnBack => Stops + MakeWayBack(Stops)

    # 両端を除いて、逆の順に並べる
    MakeWayBack(Stops:[]vector3):[]vector3 =
        for (Step := 1..Stops.Length - 2, Stop := Stops[Stops.Length - 1 - Step]):
            Stop

    MakeKeyframes(Lap:[]vector3):[]keyframed_movement_delta =
        Speed := Max(MoveSpeed, 1.0)
        Pairs := for (Index -> From : Lap, To := Lap[Index + 1] or Lap[0]):
            array:
                MakeStep(To - From, Distance(From, To) / Speed)
                MakeStep(vector3{}, Max(WaitSeconds, 0.0))
        Concatenate(Pairs)

    MakeStep(Move:vector3, Seconds:float):keyframed_movement_delta =
        # Scale は「増える分」なので 0 にする
        Delta := transform:
            Translation := Move
            Scale := vector3{}
        keyframed_movement_delta{Transform := Delta, Duration := Seconds}
```

## 全体の流れ
1. 親の`patrol_route_component`が、直下の子から動く物と点を集めます。
2. 動く物の置き場所を1つ目として、`Order`の順に点を並べます。
3. `EndMode`に合わせて、1周で通る点の列を作ります。
4. 点と点の差を移動量に直し、待ちを挟んだキーフレームにして、繰り返し再生します。

[往復する足場](MovingPlatform.md)は、移動量を1つ入れるだけの2点の往復です。こちらは点がいくつでもよく、点の場所をエディターで見ながら決められます。2点で足りるならMovingPlatform、曲がり角があるならこちらを選んでください。

## 解説
### 点は、動く物の子ではなく隣に置く
```
Route (patrol_route_component)
├─ Mover (mesh_component, keyframed_movement_component)
├─ Point (patrol_point_component)  Order = 1
├─ Point (patrol_point_component)  Order = 2
└─ Point (patrol_point_component)  Order = 3
```
点を動く物の子にすると、動く物と一緒に点も動いてしまいます。同じ親の直下に並べれば、点はその場に残ります。`GetLocalTransform()`はどちらも親から見た位置なので、そのまま引き算できます。

点を配列の`@editable`ではなく子entityにしているのは、エディターで動かしたり複製したりするだけで道順を直せるからです（[子entityを設定データとして使う](../02_SceneGraphDesign/ChildEntitiesAsData.md)）。

### 順番はOrderで決める
```verse
        for (Point : SortBy(Points, IsEarlier)):
            Point.Entity.GetLocalTransform().Translation
```
`GetEntities()`が返す順番は、digestに何も書かれていません。並び順に頼らず、`Order`の小さい順に並べ直しています。`for`は本体の値を集めた配列を返すので、並べ替えた結果がそのまま位置の配列になります。

### 折り返しは「帰り道の点」を足すだけ
```verse
        case (EndMode):
            patrol_end_mode.Circle => Stops
            patrol_end_mode.TurnBack => Stops + MakeWayBack(Stops)
```
どちらも「最後まで行ったら先頭へ戻る列」に直してから、同じ`MakeKeyframes`へ渡します。違いは列の中身だけです。点がA・B・C・Dなら、次のようになります。

| `EndMode` | 1周で通る点 |
|---|---|
| `Circle` | A → B → C → D →（Aへ） |
| `TurnBack` | A → B → C → D → C → B →（Aへ） |

`MakeWayBack`が両端を除くのは、同じ点を2回続けて並べないためです。入れてしまうと、端でだけ2倍の時間止まります。点が2つなら帰り道の列は空になり、AとBの往復になります。

`pingpong_keyframed_movement_playback_mode`を使わないのも、待ちの置き方をそろえるためです。「移動、待ち」の列を逆向きに再生すると、最後の点では待ちが2回続き、最初の点では待たずに出発します。

### 速さから、区間ごとの秒数を出す
```verse
        Pairs := for (Index -> From : Lap, To := Lap[Index + 1] or Lap[0]):
            array:
                MakeStep(To - From, Distance(From, To) / Speed)
                MakeStep(vector3{}, Max(WaitSeconds, 0.0))
        Concatenate(Pairs)
```
点の間隔はばらばらなので、秒数を固定すると、遠い区間だけ速くなります。距離を`Speed`で割れば、どの区間も同じ速さです。`Lap[Index + 1]`は最後の点で失敗するため、`or Lap[0]`で先頭につないでいます。

1つの点から「移動」と「待ち」の2つができるので、`for`の結果は配列の配列になります。`Concatenate`でそれを1本につなぎます。全部の移動量を足すと0になるため、周回しても出発点からずれない組み立てです。

`Speed`の下限は、`MoveSpeed`に0が入ったときに0で割らないためのものです。

### 差分のScaleは0にする
キーフレームの`Scale`は「増える分」です。`transform`のデフォルト値は1なので、省くと区間ごとに大きくなります。書く所を`MakeStep`の1か所にまとめています（[Scene Graph標準component / APIの制約と回避](../02_SceneGraphDesign/SceneGraphApiConstraints.md)の6）。

## 置き方
1. 空のentityを作り（名前は`Route`など）、`patrol_route_component`を付けます。向きは回してもかまいません。拡大は1のままにします。2倍にすると、進む速さも2倍になります。
2. その直下に動かしたいentityを置き、`mesh_component`と`keyframed_movement_component`を付けます。ここが1つ目の点です。
3. 同じく直下に、2つ目からの点になる空のentityを置き、`patrol_point_component`を付けます。
4. 点の`Order`に、通る順の数を入れます。後で間に点を足すなら、10、20、30のように空けておくと楽です。
5. `EndMode`、`MoveSpeed`、`WaitSeconds`を決めます。

## 「こうしたい」のとき
### 点の手前でゆっくりにしたい
`MakeStep`の最後の行に`Easing`を足します。区間の始めと終わりがゆっくりになり、かかる秒数は変わりません。

```verse
        keyframed_movement_delta{Transform := Delta, Duration := Seconds, Easing := ease_in_out_cubic_bezier_easing_function{}}
```

### ほかの仕掛けから止めたい
`patrol_route_component`に足して、外から呼びます。`Pause()`のあとの`Play()`は、止めた所からの再開です。

```verse
    SetMoving<public>(Moving:logic):void =
        if (Mover := FindMover[]):
            if (Moving?):
                Mover.Play()
            else:
                Mover.Pause()
```
内側の`if`を分けているのは、`else`を「止める」の意味だけにするためです。1つにまとめると、動く物が見つからないときにも`else`へ進みます。

### プレイヤーを見つけたら追わせたい
追いかける動きは[一番近いプレイヤーを追いかける](ChasePlayer.md)の形です。`keyframed_movement_component`の再生と`SetGlobalTransform`を同じentityに同時に使わず、どちらが動かすかを切り替えてください。

## 気をつけること
- 止まる位置は、点から最大で30分の1秒に進む距離くらいずれます（`MoveSpeed`が600なら約20cm）。
- 点を読むのは始めの1回だけです。遊んでいる途中で点を動かしても、道順は変わりません。
- 動く物は、直下で最初に見つかった1つだけです。2つ動かしたい場合は、`Route`ごと複製します。
- 移動は点と点を結ぶ直線で、向きは変わりません。間に壁があっても避けないので、曲がり角にも点を置きます。
- 人ごとの記録は持っていないので、途中参加や退出、復帰のための処理は要りません。
- v43.10 / v44.00では、keyframeで動かしたentityは衝突イベントを出しません（[Perception API](../02_SceneGraphDesign/PerceptionApi.md)）。

## 関連
- [往復する足場](MovingPlatform.md)
- [子entityを設定データとして使う](../02_SceneGraphDesign/ChildEntitiesAsData.md)
- [keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md)
- [一番近いプレイヤーを追いかける](ChasePlayer.md)
