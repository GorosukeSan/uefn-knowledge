# fort_strafe_component

> 要約: Without this component, characters rotate toward their movement direction. When enabled, a possessed character faces its owner's camera direction, or a valid TargetLock when one is set.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Without this component, characters rotate toward their movement direction. When enabled, a possessed character faces its owner's camera direction, or a valid TargetLock when one is set.
fort_strafe_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable
    # When set to an entity with a transform_component, faces that entity while strafing. Otherwise, uses the owner's camera direction if possessed.
    var<private> TargetLock<native><public>:?entity = external {}

    SetTargetLock<native><public>(NewTargetLock:?entity)<transacts>:void

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TargetLock` `@editable` | `var<private> TargetLock<native><public>:?entity = external {}` | When set to an entity with a transform_component, faces that entity while strafing. Otherwise, uses the owner's camera direction if possessed. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetTargetLock](SetTargetLock.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
（未検証）
