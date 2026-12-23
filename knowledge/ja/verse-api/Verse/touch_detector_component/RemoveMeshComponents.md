# touch_detector_component.RemoveMeshComponents（@experimental）

> 要約: 衝突を拾う mesh_component を外す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception/touch_detector_component`

## 宣言
```verse
# /Verse.org/Perception/touch_detector_component
# Remove mesh components from the detector's collision-event sources. If the detector currently has active subscribers,
# the collision listeners are re-wired to drop the removed meshes.
RemoveMeshComponents<public>(TargetMeshes:[]mesh_component)<transacts>:void = external {}
```

## 引数・戻り値
- `TargetMeshes`: 外す mesh。`=` で一致したものを全部外す（同じ mesh が 2 回入っていれば両方外れる）。
- 戻り値なし。含まれていない mesh を渡しても何も起きない。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自分の cube の mesh を使っている detector から、その mesh を外す（2 回）` → `before=1 afterRemove=0 removeAgain=0`

## 仕様
- 戻り値は `void`。含まれていない mesh を渡してもエラーにならない（実機の `removeAgain=0`）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Unwatch(Detector:touch_detector_component, Meshes:[]mesh_component)<transacts>:void =
    Detector.RemoveMeshComponents(Meshes)
```
