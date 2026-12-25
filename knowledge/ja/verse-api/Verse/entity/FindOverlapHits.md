# entity.FindOverlapHits

> 要約: その場所で重なっている相手を、呼んだ瞬間に1回だけ調べます。「爆発の範囲に今だれがいるか」「ここに置いたら何かにぶつかるか」に答える関数です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

入ったとき・出たときの知らせが欲しいなら[mesh_component](../mesh_component/README.md)の`EntityEnteredEvent`です。動かす途中で何に当たるかを知りたいなら[FindSweepHits](FindSweepHits.md)を使います。

| 渡す物 | 何を使って調べるか |
| --- | --- |
| なし | 自分のメッシュを、今の位置で |
| `transform` | 自分のメッシュを、その位置に置いたとして（実際には動きません） |
| `transform`と`collision_volume` | 渡した形だけ。`collision_sphere`や`collision_box`など |

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 爆弾の entity に付ける。爆発した瞬間に範囲にいた人を集める
blast_component<public> := class<final_super>(component):
    @editable
    RadiusCentimeters:float = 300.0

    @editable
    FuseSeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        Sleep(FuseSeconds)
        Victims := FindVictims()
        Print("blast hit {Victims.Length} agents")
        Entity.RemoveFromParent()

    FindVictims()<transacts>:[]agent =
        Center := Entity.GetGlobalTransform()
        Area := collision_sphere{Radius := RadiusCentimeters}
        var Victims:[]agent = array{}
        for:
            Hit : Entity.FindOverlapHits(Center, Area)
            Body := Hit.TargetMeshHandle.GetEntity[]
            # 床や爆弾自身は、人の体ではないのでここで外れる
            Victim := Body.GetComponent[possessable_component].Agent?
            not Victims.Find[Victim]
        do:
            set Victims += array{Victim}
        Victims
```

結果は、重なっている形の組ごとに1件です。1つの相手から何件も返ることがあるので、サンプルでは`Find[]`で同じ人を2回数えないようにしています。

相手の`entity`は`TargetMeshHandle.GetEntity[]`で取り出します。人なら`possessable_component`から`agent`へたどります。何も無ければ空になるだけで、失敗はしません。

## 動きと注意点
**形を渡したときは、自分も結果に入ります。** この呼び方の`entity`は「どのシーンで調べるか」を示すだけだからです。自分のメッシュで調べる2つの形では、自分は返りません（v43.12）。

**自分のメッシュで調べる形は、子のメッシュを使いません。** メッシュが子に付いている作りや、メッシュを持たない`entity`では0件になります（v43.12）。キャラクターの`entity`も引数なしでは0件でした（v44.00）。人のまわりを調べるなら、形を渡します。

**床のように、いつも触れている物も1件に数えられます。** 件数で判定せず、相手の`component`やtagで絞ってください。

**`Queryable`がfalseのメッシュは見つかりません。** 当たり判定を切った物も数えたいなら、位置の距離で調べます。

**レベルに直接置いたStaticMeshのアクターは見つかりません。** 返るのはScene Graphの`entity`と`creative_prop`です（[Scene Graphの制約](../../../uefn/02_SceneGraphDesign/SceneGraphApiConstraints.md)）。

## 宣言
```verse
# /Verse.org/SceneGraph
# Find all objects in the scene that currently overlap this entity.
(Entity:entity).FindOverlapHits<public>()<transacts>:generator(overlap_hit) = external {}

# Find all objects in the scene that would overlap this entity if it were placed at GlobalTransform.
(Entity:entity).FindOverlapHits<public>(GlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:generator(overlap_hit) = external {}

# Find all objects in the scene that would overlap Volume if they were placed at GlobalTransform.
# NOTE: This entity defines the context(scene) for the query but does not otherwise take part in the sweep.
(Entity:entity).FindOverlapHits<public>(GlobalTransform:(/Verse.org/SpatialMath:)transform, Volume:collision_volume)<transacts>:generator(overlap_hit) = external {}
```

## 関連
- [当たった相手を取り出す](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
- [範囲検知の設計](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
