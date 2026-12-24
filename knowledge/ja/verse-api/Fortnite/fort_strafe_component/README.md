# fort_strafe_component

> 要約: このcomponentが無い場合、キャラクターは移動方向へ向きを変える。有効な場合、possessされたキャラクターは持ち主のカメラの向きを向き、有効なTargetLockが設定されていればその対象を向く。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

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
| `TargetLock` `@editable` | `var<private> TargetLock<native><public>:?entity = external {}` | transform_componentを持つentityを設定すると、strafe中はそのentityの方を向く。それ以外の場合、possessされていれば持ち主のカメラの向きを使う。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetTargetLock](SetTargetLock.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |
