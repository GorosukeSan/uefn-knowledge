# fort_slide_component

> 要約: 勢いを保つスライディングと、任意で使えるスライドキックの機能をまとめたcomponent。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a momentum-preserving slide with optional slide-kick functionality
fort_slide_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum speed the character can reach while sliding, in cm/s. At or below the minimum slide speed (400 by default), the character cannot slide.
    var<private> MaxSlideSpeed<native><public>:float = external {}

    SetMaxSlideSpeed<native><public>(NewMaxSlideSpeed:float)<transacts>:void

    @editable {}
    # If true, the character's slide impacts enemies, performing Slide Kick damage.
    var<private> SlideKick<native><public>:logic = external {}

    SetSlideKick<native><public>(NewSlideKick:logic)<transacts>:void

    EnterSlideEvent<native><public>:listenable(entity) = external {}

    ExitSlideEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MaxSlideSpeed` `@editable` | `var<private> MaxSlideSpeed<native><public>:float = external {}` | スライディング中にキャラクターが出せる最大速度（cm/s）。スライドの最低速度（標準で400）以下にすると、スライディングできなくなる。 |
| `SlideKick` `@editable` | `var<private> SlideKick<native><public>:logic = external {}` | trueの場合、キャラクターのスライディングが敵に当たり、Slide Kickのダメージを与える。 |
| `EnterSlideEvent` | `EnterSlideEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitSlideEvent` | `ExitSlideEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMaxSlideSpeed](SetMaxSlideSpeed.md) |  |
| [SetSlideKick](SetSlideKick.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |
