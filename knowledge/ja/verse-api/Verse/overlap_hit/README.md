# overlap_hit

> 要約: [FindOverlapHits](../entity/FindOverlapHits.md)が返す、「今ここで重なっている相手」の1件分です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
相手が誰かと、相手のどの`component`かが分かります。触れた点や面の向きは入っていません。それが要るなら、[sweep_hit](../sweep_hit/README.md)を返す`FindSweepHits`を使います。

## 使い方
結果は`entity`ごとに届くので、「どこに当たったか」で処理を変えられます。ボスの弱点を子の`entity`として作り、当たった中に弱点があればダメージを増やす例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 弱点のメッシュを持つ子のentityに付ける、目印
weak_point_component<public> := class<final_super>(component) {}

# 剣を持つentityに付ける
sword_component<public> := class<final_super>(component):

    @editable
    ReachCentimeters:float = 120.0

    @editable
    Damage:float = 20.0

    @editable
    WeakPointRate:float = 3.0

    # 振った瞬間に呼ぶ。Bossに当たらなければ失敗する
    DamageTo<public>(Boss:entity)<transacts><decides>:float =
        HitParts := for:
            Hit : Entity.FindOverlapHits(Entity.GetGlobalTransform(), collision_sphere{Radius := ReachCentimeters})
            Part := Hit.TargetMeshHandle.GetEntity[]
            BelongsTo[Part, Boss]
        do:
            Part
        HitParts.Length > 0
        WeakParts := for (Part : HitParts, Part.GetComponent[weak_point_component]):
            Part
        if (WeakParts.Length > 0) then Damage * WeakPointRate else Damage

    BelongsTo(Part:entity, Boss:entity)<transacts><decides>:void =
        Part = Boss or Part.GetParent[] = Boss
```

## 動きと注意点
- 一つの相手から何件も届くことがあります。件数を人数として数えず、`entity`や`agent`でまとめてから数えます。
- 一つの`entity`に二つのメッシュを付けて重ねても、届いたのは1件だけでした（v43.00）。部位を分けたいときは、上の例のように`entity`を分けます。
- `TargetVolume`は、調べた結果のコピーです。書き換えても、相手の当たり判定は変わりません。プレイヤーの場合は、球や箱などの形として取り出すこともできませんでした（v44.00）。
- 自分では作れません。テストで仮の結果を渡したいときは、`entity`を受け取る関数に分けておくと、そこだけを試せます。

## 宣言
```verse
# The results of an overlap query. See entity.FindOverlapHits(). We will get one overlap_hit for each intersection of any volume in SourceVolumes with any other volume.
overlap_hit<native><public> := struct<epic_internal>:
    # The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceTransform is the transform of SourceVolume used for the overlap test. For single volume inputs like a sphere, the Source volume and transform are just the inputs to the overlap test, and the component is false.
    SourceComponent<native><public>:?component

    # The source volume (query input)
    SourceVolume<native><public>:collision_volume

    # The source volume transform
    SourceGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform

    # The component that was hit by SourceVolume
    TargetComponent<native><public>:component

    # The volume that was hit by SourceVolume
    TargetVolume<native><public>:collision_element

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the source end of the hit
    SourceMeshHandle<public>:mesh_part_handle

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the target end of the hit
    TargetMeshHandle<public>:mesh_part_handle
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TargetMeshHandle` | `mesh_part_handle` | 重なった相手のメッシュ。`GetEntity[]`で相手を取り出す。 |
| `TargetComponent` | `component` | 重なった相手の`component`。 |
| `TargetVolume` | `collision_element` | 重なった相手の形。 |
| `SourceVolume` | `collision_volume` | 調べるのに使った形。 |
| `SourceGlobalTransform` | `transform` | 調べた位置。 |
| `SourceComponent` | `?component` | 調べた側の`component`。形を渡したときは`false`。 |
| `SourceMeshHandle` | `mesh_part_handle` | 調べた側のメッシュ。 |

## 関連
- [当たった相手を取り出す](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
- [範囲検知の設計](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
