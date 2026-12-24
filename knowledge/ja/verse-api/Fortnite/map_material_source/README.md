# map_material_source
> 要約: マテリアルを地図にします。動く地図や、色を途中で変える地図を作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
UI用のマテリアルを使います。パラメータのあるマテリアルは、Verseから`M_Map{}`のように作って渡します。色はそのまま出て、半透明にした所は後ろが透けました（v44.00）。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/Assets }
using { /Verse.org/SpatialMath }

# MapMaterial には、プロジェクトに作った UI 用のマテリアルを渡す（例: M_Map{}）
MakeMaterialView(ArenaCenter:vector3, MapMaterial:material):map_source =
    map_material_source{Center := ArenaCenter, Width := 12000.0, Material := MapMaterial}
```

絵を1枚出すだけなら[map_texture_source](../map_texture_source/README.md)で足ります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a material.
map_material_source<native><public> := class<final>(map_source):
    @available {MinUploadedAtFNVersion := 4400}
    # Material to show as the map.
    Material<native><public>:material
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Material` | `material` | 地図にするマテリアル。 |
