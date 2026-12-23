# fort_mantle_component

> 要約: Component encapsulating traversal onto ledges above hurdle height
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal onto ledges above hurdle height
fort_mantle_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum ledge height the character can mantle onto, in cm.
    var<private> MinLedgeHeight<native><public>:float = external {}

    SetMinLedgeHeight<native><public>(NewMinLedgeHeight:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum ledge height the character can mantle onto while in water, in cm.
    var<private> MinLedgeHeightInWater<native><public>:float = external {}

    SetMinLedgeHeightInWater<native><public>(NewMinLedgeHeightInWater:float)<transacts>:void

    MantleEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MinLedgeHeight` `@editable` | `var<private> MinLedgeHeight<native><public>:float = external {}` | Minimum ledge height the character can mantle onto, in cm. |
| `MinLedgeHeightInWater` `@editable` | `var<private> MinLedgeHeightInWater<native><public>:float = external {}` | Minimum ledge height the character can mantle onto while in water, in cm. |
| `MantleEvent` | `MantleEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMinLedgeHeight](SetMinLedgeHeight.md) |  |
| [SetMinLedgeHeightInWater](SetMinLedgeHeightInWater.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
（未検証）
