# InputPriorities（モジュール直下の関数・値）

> 要約: InputPriorities（モジュール直下の関数・値）
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Input/InputPriorities`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `Modal` | `Modal<public>:rational = external {}` | Highest priority, for example confirmation dialogs. |
| `Menu` | `Menu<public>:rational = external {}` | Full-screen states such as pause, inventory, or shop. |
| `HUD` | `HUD<public>:rational = external {}` | Overlays that coexist with the world, such as radial menus and quick-slots. |
| `Game` | `Game<public>:rational = external {}` | Primary gameplay interaction. Lowest predefined priority. |

## 関数

## 実機での挙動
（未検証）
