# BasicShapes（/UnrealEngine.com/BasicShapes）

> 要約: アセットなしで使える組み込みのメッシュ component（cube / sphere / plane / cone / cylinder）。実行時に entity を組み立てて当たり判定を試すときに便利。
> 対象: UEFN v44.10 ／ モジュール:

## 宣言
```verse
# Module import path: /UnrealEngine.com/BasicShapes
BasicShapes<public> := module:
    using {/Verse.org/SceneGraph}
    cube<public> := class<final><public>(mesh_component):
    sphere<public> := class<final><public>(mesh_component):
    plane<public> := class<final><public>(mesh_component):
    cone<public> := class<final><public>(mesh_component):
    cylinder<public> := class<final><public>(mesh_component):
```

## 使い方（v43.12）
```verse
using { /UnrealEngine.com/BasicShapes }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

SpawnCube(Parent:entity, At:transform):tuple(entity, cube) =
    E := entity{}
    M := cube{Entity := E}
    E.AddComponents(array{M})
    Parent.AddEntities(array{E})
    E.SetGlobalTransform(At)
    (E, M)
```
- `cube` は scale 1 で 1 辺 100cm（中心から ±50）。Sweep の距離・接触点がその寸法どおりに出た。
- 何もしなければ `Collidable` / `Queryable` / `Visible` は有効。Overlap / Sweep にすぐ当たる（生成後に `Sleep(0.0)` を挟んでから問い合わせた）。
- scale を変えると当たりも一緒に変わる（4×0.2×4 の床、6×6×0.5 の壁として使えた）。
- creative_device の `GetSimulationEntity[]` を親にして出せる。
- `<final>` なので継承はできない。
