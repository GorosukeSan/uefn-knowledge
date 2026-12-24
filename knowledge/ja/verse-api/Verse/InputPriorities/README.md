# InputPriorities（モジュール直下の関数・値）

> 要約: InputPriorities（モジュール直下の関数・値）
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input/InputPriorities`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `Modal` | `Modal<public>:rational = external {}` | 最も高い優先度。確認ダイアログなどに使う。 |
| `Menu` | `Menu<public>:rational = external {}` | ポーズ、inventory、ショップなどの全画面の状態。 |
| `HUD` | `HUD<public>:rational = external {}` | ラジアルメニューやクイックスロットなど、ワールドと同時に表示するオーバーレイ。 |
| `Game` | `Game<public>:rational = external {}` | 主となるゲームプレイの操作。定義済みの中で最も低い優先度。 |

## 関数
