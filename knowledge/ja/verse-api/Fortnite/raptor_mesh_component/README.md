# raptor_mesh_component

> 要約: `raptor_template`で出したラプターの見た目のメッシュです。体と目のマテリアルを別々に変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
次の例は、怒った状態を目の色だけで見せます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }

SetEyes(Animal:entity, EyeMaterial:material):void =
    for (Mesh : Animal.FindDescendantComponents(raptor_mesh_component)):
        set Mesh.ML_JungleRaptor_Dinosaur_eye = EyeMaterial
```

メッシュは子の`entity`に付いているので、`FindDescendantComponents`で探します。出し方は[野生動物をVerseから出す](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md)にまとめています。

## 動きと注意点
`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
raptor_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var ML_JungleRaptor_Dinosaur<public>:material = external {}

    @editable
    var ML_JungleRaptor_Dinosaur_eye<public>:material = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ML_JungleRaptor_Dinosaur` | `material` | 体のマテリアル |
| `ML_JungleRaptor_Dinosaur_eye` | `material` | 目のマテリアル |

## 関連
- [mesh_component](../../Verse/mesh_component/README.md)
- [boar_mesh_component](../boar_mesh_component/README.md)
- [chicken_mesh_component](../chicken_mesh_component/README.md)
- [wolf_mesh_component](../wolf_mesh_component/README.md)
