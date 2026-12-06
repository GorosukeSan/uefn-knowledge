# fort_multi_trace_weapon_component

> 要約: 1発で複数のトレースを行う `trace_weapon_component` のサブタイプ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Armory`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The multi trace specific subtype of trace_weapon_component which adds multiple traces per shot properties
fort_multi_trace_weapon_component<native><public> := class<final_super><internal>(fort_trace_weapon_component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BulletsPerShot` `@editable` | `var<private> BulletsPerShot<native><public>:int = external {}` | The number of bullets to fire per shot |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetBulletsPerShot](SetBulletsPerShot.md) |  |
