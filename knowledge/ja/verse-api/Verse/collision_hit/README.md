# collision_hit

> 要約: 物理で物どうしがぶつかった結果です。だれとだれが、どの点で当たったかが入っています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
触覚の検出で届く[touch_data](../touch_data/README.md)の`Hit`から受け取ります。自分では作れません。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# touch_detector_component をサブスクライブして、受け取り先にした entity に付ける
bump_reporter_component<public> := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Touch := touch_detection_event[SceneEvent]
            Hit := Touch.TouchData.Hit
            Other := Hit.TargetMeshHandle.GetEntity[]
            Other.IsInScene[]
        then:
            Print("接触点: {Hit.ContactPoints.Length}")
        false
```

`Source`がイベントを出した側、`Target`が相手です。どちらも[mesh_part_handle](../mesh_part_handle/README.md)なので、`GetEntity[]`で`entity`にしてから使います。

## 動きと注意点
- キャラクターとの接触では届きませんでした（v43.12）。プレイヤーが触れたことを知りたいなら、[mesh_component](../mesh_component/README.md)の`EntityEnteredEvent`を使います。
- `@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# The result of a collision in the physics engine. See has_collision::GetCollisionEvent()
collision_hit<native><public> := struct<epic_internal>:
    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the source end of the hit
    SourceMeshHandle<public>:mesh_part_handle

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the target end of the hit
    TargetMeshHandle<public>:mesh_part_handle

    # Array of physical contact points between the two meshes/mesh_parts.
    ContactPoints<native><public>:[]contact_point
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SourceMeshHandle` | `mesh_part_handle` | イベントを出した側のメッシュ |
| `TargetMeshHandle` | `mesh_part_handle` | 相手のメッシュ |
| `ContactPoints` | `[]contact_point` | 触れた点の一覧 |

## 関連
- [contact_point](../contact_point/README.md)
- [touch_detector_component](../touch_detector_component/README.md)
