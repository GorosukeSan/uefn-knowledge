# mesh_part_handle

> 要約: 当たり判定の結果に入っている、「どのメッシュが当たったか」を指す参照です。`GetEntity[]`で`entity`、`GetComponent[]`でメッシュを取り出します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
[overlap_hit](../overlap_hit/README.md)、[sweep_hit](../sweep_hit/README.md)、[collision_hit](../collision_hit/README.md)の`SourceMeshHandle`（自分側）と`TargetMeshHandle`（相手側）として届きます。「だれに当たったか」なら`GetEntity[]`、「どのメッシュに当たったか」なら`GetComponent[]`です。名前に`part`とありますが、部位を取り出す関数はまだ使えません。

## 使い方
前へ動かしたと仮定して、最初に当たる物の種類を調べる例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# メッシュの付いた entity に付ける
bumper_component<public> := class<final_super>(component):
    @editable
    ReachCentimeters:float = 300.0

    CheckAhead<public>():void =
        Ahead := Entity.GetGlobalTransform().Rotation.GetForwardAxis() * ReachCentimeters
        # 近い順に並ぶので、自分以外の先頭が最初に当たる相手
        Targets := for:
            Hit : Entity.FindSweepHits(Ahead)
            Other := Hit.TargetMeshHandle.GetEntity[]
            Other <> Entity
        do:
            Hit.TargetMeshHandle
        if (First := Targets[0]):
            if (First.GetComponent[]):
                Print("箱や床などのメッシュに当たる")
            else:
                Print("人に当たる")
```

`GetComponent[]`の失敗を、エラーではなく「メッシュではない相手」という答えとして使っています。人に当たったときは`GetEntity[]`だけが成功し、キャラクターの`entity`が取れます。

## 動きと注意点
- 人に当たったとき、返る参照は1回の判定で1つだけです。頭や胴のようには分かれません（v44.00）。
- 手に持ったアイテムは、人とは別の参照になります。こちらは`GetComponent[]`も成功し、アイテムのメッシュが取れます（v44.00）。
- 形（`collision_sphere`など）を渡した判定では、自分側の`GetComponent[]`は失敗し、`GetEntity[]`は呼んだ`entity`ではなくシミュレーションの`entity`を返します（v43.12）。自分側が要るなら、形を渡さずに呼びます。
- 相手をシーンから外したあとも、参照からは取り出せます（v43.12）。取っておいて後で使うなら、`IsInScene[]`で確かめてください。
- 直接作ることはできません（エラーV3593）。`=`での比較とmapのキーにもできません（エラーV3509）。相手を覚えておくなら、取り出した`entity`の方をキーにします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to the mesh_component and optional mesh_part at one end of a sweep_hit, overlap_hit or collision_hit, without granting access to them.
mesh_part_handle<public> := class<computes><final><epic_internal>(component_handle(mesh_component)):
```

## 関数
| 関数 | 説明 |
| --- | --- |
| [GetEntity](../entity_handle/GetEntity.md) | 当たった側の`entity`を返す |
| [GetComponent](../component_handle/GetComponent.md) | 当たった側の`mesh_component`を返す。メッシュでなければ失敗する |

## 関連
- [当たった相手が誰かをhandleから調べる](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
