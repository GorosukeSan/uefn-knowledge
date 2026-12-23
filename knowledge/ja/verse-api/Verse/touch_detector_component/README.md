# touch_detector_component

> 要約: Marks an entity as something that perceives touch. Sources collision events from its Meshes. The detector defers subscribing to those mesh events until it has at least one subscriber, and tears the subscriptions down when the last subscriber cancels.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that perceives touch. Sources collision events from its Meshes. The detector defers subscribing to those mesh events until it has at least one subscriber, and tears the subscriptions down when the last subscriber cancels.
touch_detector_component<public> := class<final_super>(component):
    @editable
    # Mesh components whose collision events feed this detector. Multiple meshes suit entities like vehicles with many collision-participating meshes but one touch listener. Left empty, the detector uses a mesh_component on its own entity at simulation start.
    var<private> Meshes<public>:[]mesh_component = external {}

    OnBeginSimulation<override>():void = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    # Subscribe Receiver to touch events from this detector. Filter runs against each event; deciding delivers to Receiver.OnReceive (via SendDown). Cancel the returned cancelable to unsubscribe. On the first subscriber the detector wires up its mesh collision listeners.
    Subscribe<public>(Receiver:entity, Filter:touch_filter)<transacts>:cancelable = external {}

    # Add mesh components to the detector's collision-event sources. If the detector currently has active subscribers, the collision listeners are re-wired immediately to include the new meshes.
    AddMeshComponents<public>(NewMeshes:[]mesh_component)<transacts>:void = external {}

    # Remove mesh components from the detector's collision-event sources. If the detector currently has active subscribers, the collision listeners are re-wired to drop the removed meshes.
    RemoveMeshComponents<public>(TargetMeshes:[]mesh_component)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Meshes` `@editable` | `var<private> Meshes<public>:[]mesh_component = external {}` | Mesh components whose collision events feed this detector. Multiple meshes suit entities like vehicles with many collision-participating meshes but one touch li |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnSimulate](OnSimulate.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [Subscribe](Subscribe.md) | Subscribe Receiver to touch events from this detector. Filter runs against each event; deciding delivers to Receiver.OnR |
| [AddMeshComponents](AddMeshComponents.md) | Add mesh components to the detector's collision-event sources. If the detector currently has active subscribers, the col |
| [RemoveMeshComponents](RemoveMeshComponents.md) | Remove mesh components from the detector's collision-event sources. If the detector currently has active subscribers, th |

## 宣言
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that perceives touch. Sources collision events from its Meshes. The detector defers subscribing to those
# mesh events until it has at least one subscriber, and tears the subscriptions down when the last subscriber cancels.
touch_detector_component<public> := class<final_super>(component):
    @editable
    var<private> Meshes<public>:[]mesh_component = external {}
    OnBeginSimulation<override>():void = external {}
    OnSimulate<override>()<suspends>:void = external {}
    OnEndSimulation<override>():void = external {}
    Subscribe<public>(Receiver:entity, Filter:touch_filter)<transacts>:cancelable = external {}
    AddMeshComponents<public>(NewMeshes:[]mesh_component)<transacts>:void = external {}
    RemoveMeshComponents<public>(TargetMeshes:[]mesh_component)<transacts>:void = external {}
    GetCurrentTouchData<public>(Emitter:touch_emitter_component)<transacts><decides>:touch_data = external {}
```

## 関数
| 関数 | 内容 |
|---|---|
| [Subscribe](Subscribe.md) | 受け手の entity とフィルタを登録。イベントは受け手の `OnReceive` に `SendDown` で届く |
| [AddMeshComponents](AddMeshComponents.md) | 衝突の源にする mesh を足す |
| [RemoveMeshComponents](RemoveMeshComponents.md) | 衝突の源から mesh を外す |
| [GetCurrentTouchData](GetCurrentTouchData.md) | 今触れている emitter の最新の `touch_data` |

## 実機での挙動（v43.12）
| 場合 | 配置 | 結果 |
|---|---|---|
| キャラクター | 床（cube を 4×0.2×4 に拡大）に detector と受け手。キャラクターの entity に emitter を `AddComponents`（`IsInScene` は成功）。キャラクターを床の上へ `TeleportTo` → 3 秒待つ → 降ろす | イベント 0 件。立っている間の `GetCurrentTouchData` も失敗 |
| — | 地面に立つ壁（6×6×0.5）に detector。キャラクターを壁の前へ置き、`SetLinearVelocity` で押す | イベント 0 件。キャラクターの `SetLinearVelocity` は効かなかった（速度 0 のまま） |
- 物理の衝突イベントが要るので、キャラクターの移動（物理シミュレーションではない）や Verse での位置の書き換えでは起きない可能性が高い。未検証（物理で動く物どうしでは試していない。v43.10 の Scene Graph の mesh を Verse から物理シミュレーションさせる public API は、v44.00 時点では見当たらない）。
- コンパイルは通る: `Subscribe(Entity, 関数)`、`touch_detection_event[SceneEvent]` へのキャスト、component の `OnReceive<override>` での受け取り。

## 注意点
- `@experimental`。公開する島では使えない。
- 受け手は entity。イベントはその entity の component の `OnReceive` に届く（`SendDown` なので子へも伝わる）。受け手の component で `touch_detection_event[E]` にキャストして読む。

## 関連
- [touch_emitter_component](../touch_emitter_component/README.md) / [touch_detection_event](../touch_detection_event/README.md) / [touch_data](../touch_data/README.md) / [touch_filter](../touch_filter/README.md)
- [collision_hit](../collision_hit/README.md) / `MeshPartHandle`
