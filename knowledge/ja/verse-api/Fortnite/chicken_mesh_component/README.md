# chicken_mesh_component

> 要約: `chicken_template`で出したニワトリの見た目のメッシュです。`Chicken`を差し替えると、マテリアルを変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
次の例は、捕まえると得点が高い金色のニワトリのように、1羽だけ見た目を変えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }

MakeGolden(Animal:entity, GoldMaterial:material):void =
    for (Mesh : Animal.FindDescendantComponents(chicken_mesh_component)):
        set Mesh.Chicken = GoldMaterial
```

メッシュは子の`entity`に付いているので、`FindDescendantComponents`で探します。出し方は[野生動物をVerseから出す](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md)にまとめています。

## 動きと注意点
`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
chicken_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var Chicken<public>:material = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Chicken` | `material` | 体のマテリアル |

## 関連
- [mesh_component](../../Verse/mesh_component/README.md)
- [boar_mesh_component](../boar_mesh_component/README.md)
- [wolf_mesh_component](../wolf_mesh_component/README.md)
- [raptor_mesh_component](../raptor_mesh_component/README.md)
