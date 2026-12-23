# fort_outfit_cosmetic_prefab

> 要約: The entity prefab for a Fortnite outfit: a fort_cosmetic_prefab whose cosmetic component is a fort_outfit_cosmetic_component.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# The entity prefab for a Fortnite outfit: a fort_cosmetic_prefab whose cosmetic component is a fort_outfit_cosmetic_component.
fort_outfit_cosmetic_prefab<native><public> := class<concrete><epic_internal>(fort_cosmetic_prefab):
    MeshComponent<native><public>:mesh_component = external {}

    CosmeticComponent<override>:fort_outfit_cosmetic_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MeshComponent` | `MeshComponent<native><public>:mesh_component = external {}` |  |
| `CosmeticComponent` | `CosmeticComponent<override>:fort_outfit_cosmetic_component = external {}` |  |

## 実機での挙動
（未検証）
