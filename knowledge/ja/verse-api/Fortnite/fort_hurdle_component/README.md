# fort_hurdle_component

> 要約: 低い障害物を、前進の全速力のまま乗り越える動きをまとめたcomponent。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal over low obstacles at full forward speed
fort_hurdle_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable {}
    # Whether the character automatically hurdles.
    var<private> AutoHurdle<native><public>:logic = external {}

    SetAutoHurdle<native><public>(NewAutoHurdle:logic)<transacts>:void

    @editable {}
    # Whether the character can hurdle over low obstacles when they can be jumped over.
    var<private> HurdleOverJumpableObjects<native><public>:logic = external {}

    SetHurdleOverJumpableObjects<native><public>(NewHurdleOverJumpableObjects:logic)<transacts>:void

    HurdleEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AutoHurdle` `@editable` | `var<private> AutoHurdle<native><public>:logic = external {}` | キャラクターが自動で障害物を飛び越える（hurdle）かどうか。 |
| `HurdleOverJumpableObjects` `@editable` | `var<private> HurdleOverJumpableObjects<native><public>:logic = external {}` | ジャンプで越えられる低い障害物を、キャラクターがhurdleで越えられるかどうか。 |
| `HurdleEvent` | `HurdleEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetAutoHurdle](SetAutoHurdle.md) |  |
| [SetHurdleOverJumpableObjects](SetHurdleOverJumpableObjects.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |
