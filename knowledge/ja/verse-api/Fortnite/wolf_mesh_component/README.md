# wolf_mesh_component

> 要約: `wolf_template`で出したオオカミの見た目のメッシュです。`Wolf`を差し替えると、マテリアルを変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
次の例は、弱っている間だけマテリアルを替えて、時間がたったら元に戻します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 重ねて呼ばれても戻せるように、元のマテリアルも受け取る
ShowWeakened(Animal:entity, NormalMaterial:material, WeakMaterial:material, Seconds:float)<suspends>:void =
    for (Mesh : Animal.FindDescendantComponents(wolf_mesh_component)):
        set Mesh.Wolf = WeakMaterial
        defer:
            set Mesh.Wolf = NormalMaterial
        Sleep(Seconds)
```

戻す処理を`defer`に書いておくと、途中で打ち切られたときも元のマテリアルに戻ります。メッシュは子の`entity`に付いているので、`FindDescendantComponents`で探します。出し方は[野生動物をVerseから出す](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md)にまとめています。

## 動きと注意点
`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
wolf_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var Wolf<public>:material = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Wolf` | `material` | 体のマテリアル |

## 関連
- [mesh_component](../../Verse/mesh_component/README.md)
- [boar_mesh_component](../boar_mesh_component/README.md)
- [chicken_mesh_component](../chicken_mesh_component/README.md)
- [raptor_mesh_component](../raptor_mesh_component/README.md)
