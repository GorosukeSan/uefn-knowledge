# boar_mesh_component

> 要約: `boar_template`で出したイノシシの見た目のメッシュです。`Boar`を差し替えると、マテリアルを変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
次の例は、出したイノシシのマテリアルを差し替えます。ふつうのイノシシとボスを、色で見分けられるようにするときに使えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }

PaintBoar(Animal:entity, NewMaterial:material):void =
    for (Mesh : Animal.FindDescendantComponents(boar_mesh_component)):
        set Mesh.Boar = NewMaterial
```

メッシュは子の`entity`に付いているので、`FindDescendantComponents`で探します。出し方は[野生動物をVerseから出す](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md)にまとめています。

## 動きと注意点
`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
boar_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var Boar<public>:material = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Boar` | `material` | 体のマテリアル |

## 関連
- [mesh_component](../../Verse/mesh_component/README.md)
- [chicken_mesh_component](../chicken_mesh_component/README.md)
- [wolf_mesh_component](../wolf_mesh_component/README.md)
- [raptor_mesh_component](../raptor_mesh_component/README.md)
