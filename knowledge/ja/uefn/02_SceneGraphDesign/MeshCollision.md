# 見えない壁を作る（人が止まるかはQueryableで決まる）

> 要約: collision_boxを置いたのに人がすり抜ける、Collidableをfalseにしたのにまだぶつかる、という場合の当たり判定の話です。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（CollidableとQueryableの違い、collisionの形に乗れないこと）。サンプルコードは型チェックまでで、この形のままUEFNでは動かしていません

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# cube などの mesh を持つ entity に付ける。見えない壁が出たり消えたりする
blinking_wall_component<public> := class<final_super>(component):
    @editable
    ClosedSeconds:float = 4.0

    @editable
    OpenSeconds:float = 2.0

    OnSimulate<override>()<suspends>:void =
        if (Wall := Entity.GetComponent[mesh_component]):
            # 終わるときは元の壁に戻す
            defer:
                set Wall.Visible = true
                set Wall.Queryable = true
            set Wall.Visible = false
            loop:
                # 人を止めるかどうかは Queryable で決まる
                set Wall.Queryable = true
                Sleep(ClosedSeconds)
                set Wall.Queryable = false
                Sleep(OpenSeconds)
```

見えない壁が4秒出て、2秒消えるのを繰り返すcomponentです。人が乗る・ぶつかる・押されるのは`mesh_component`だけなので、壁もmeshで作ります。`Visible`をfalseにすれば、見えないまま当たりは残ります。

通れるようにするときは、`Queryable`をfalseにします。名前だけ見ると`Collidable`を切りたくなりますが、`Collidable`をfalseにしただけでは人はぶつかったままです。

## 分かったこと

| やりたいこと | 使うもの |
|---|---|
| 人を乗せる、止める、押す | mesh（`cube`・`sphere`・自作のメッシュ） |
| 見えない壁や床 | meshの`Visible = false` |
| 入った・出たを受け取る | meshの`EntityEnteredEvent` / `EntityExitedEvent` |
| 今その場所にだれがいるかを調べる | `FindOverlapHits`と、`collision_box`などの形 |
| 進む先に何があるかを調べる | `FindSweepHits`と、同じ形 |

### CollidableとQueryable
| Collidable | Queryable | 上から落とした人 |
|---|---|---|
| true | true | 乗ります |
| false | true | 乗ります |
| true | false | すり抜けます |
| false | false | すり抜けます |

壁を動かして人を押す場合も同じで、`Queryable`がfalseのときだけすり抜けました。`Disable()`したmeshもすり抜けます。だれにも見せない設定（`SetPresentableToPlayers(option{array{}})`）の床には乗れます。

`cube`・`sphere`・`cylinder`・`cone`・`plane`は、どれも上に落とした人が地面として乗れました。

### collisionの形は壁になりません
`collision_box`などは、当たりを調べる関数に渡すための「形」です。作って人の足元に置いても乗れず、落ちてしまいます。別の`FindOverlapHits`で探しても見つかりません。

当たりの結果から取れる`TargetVolume`を書き換えても、元の床は変わりません。調べた結果の写しだと考えてください。

## 置き方
1. `cube`のmeshを持つentityを置いて、壁の大きさに拡大します。
2. そのentityに`blinking_wall_component`を付けます。
3. ClosedSecondsとOpenSecondsで、出ている時間と消えている時間を決めます。

## 「こうしたい」のとき

### 通れるけれど、中にいるかは知りたい
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 壁にはせず、球の範囲に今いる人数だけを調べる
sphere_census_component<public> := class<final_super>(component):
    @editable
    RadiusCentimeters:float = 200.0

    @editable
    CheckSeconds:float = 0.5

    OnSimulate<override>()<suspends>:void =
        loop:
            Count := CountPeople()
            Print("範囲内: {Count}")
            Sleep(CheckSeconds)

    CountPeople()<transacts>:int =
        Here := Entity.GetGlobalTransform()
        Area := collision_sphere{Radius := RadiusCentimeters}
        People := for:
            Hit : Entity.FindOverlapHits(Here, Area)
            Body := Hit.TargetMeshHandle.GetEntity[]
            Body.GetComponent[possessable_component].Agent?
        do:
            Body
        People.Length
```

`Queryable`を切ったmeshは、`FindOverlapHits`や`EntityEnteredEvent`にも引っかからなくなります。壁を作らずに調べたいときは、球などの形を`FindOverlapHits`に渡すのが手軽です。重なり（Overlap）の当たりプロファイルを持つメッシュを使う方法もあります。

### 見た目だけのmeshにしたい
`Queryable`をfalseにします。`Collidable`だけをfalseにすると、見た目のつもりの物に人がぶつかります。

## 気をつけること
- `collision_box`を作れば見えない壁になる、というわけではありません。
- すり抜けさせたいときに、`Collidable = false`だけにしないでください。
- `Queryable = false`にすると検知も止まります。

## 確認したこと
- 確認済み（v44.10、2とおり）: `Collidable`と`Queryable`の表（床に乗る・壁で押す）、collisionの形に乗れないこと。
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: サンプルを組み立てた形のままでの動き（実行中の切り替えと、球の範囲の人数）、物理で動く物との当たり、自作メッシュで当たりのプロファイルを変えた場合。

## 関連
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [MeshPartHandle](MeshPartHandle.md)
- [mesh_component](../../verse-api/Verse/mesh_component/README.md)
- [FindOverlapHits](../../verse-api/Verse/entity/FindOverlapHits.md)
