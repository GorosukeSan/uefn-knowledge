# touch_detector_component.AddMeshComponents（@experimental）

> 要約: 衝突を拾う mesh_component を足す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception/touch_detector_component`

## 宣言
```verse
# /Verse.org/Perception/touch_detector_component
# Add mesh components to the detector's collision-event sources. If the detector currently has active subscribers,
# the collision listeners are re-wired immediately to include the new meshes.
AddMeshComponents<public>(NewMeshes:[]mesh_component)<transacts>:void = external {}
```

## 引数・戻り値
- `NewMeshes`: 足す mesh。別の entity の mesh でもよい（乗り物のように複数の mesh で 1 つの検知にする用途、と digest の `Meshes` のコメント）。
- 戻り値なし。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `mesh の無い entity の detector に別の cube の mesh を足す（同じものを 2 回）` → `before=0 afterAdd=1 afterAddSame=2`

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Watch(Detector:touch_detector_component, Meshes:[]mesh_component)<transacts>:void =
    # 接触を調べるメッシュを足す
    Detector.AddMeshComponents(Meshes)
```
