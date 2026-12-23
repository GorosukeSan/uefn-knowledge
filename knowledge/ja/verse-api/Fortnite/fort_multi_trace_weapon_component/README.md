# fort_multi_trace_weapon_component

> 要約: 1発で複数のトレースを行う `trace_weapon_component` のサブタイプ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
# The multi trace specific subtype of trace_weapon_component which adds multiple traces per shot properties
fort_multi_trace_weapon_component<native><public> := class<final_super><internal>(fort_trace_weapon_component):
    @editable_number(int) {MinValue := option {1}; MaxValue := option {20}}
    # The number of bullets to fire per shot
    var<private> BulletsPerShot<native><public>:int = external {}

    SetBulletsPerShot<native><public>(Val:int):void
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BulletsPerShot` `@editable` | `var<private> BulletsPerShot<native><public>:int = external {}` | The number of bullets to fire per shot |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetBulletsPerShot](SetBulletsPerShot.md) |  |
