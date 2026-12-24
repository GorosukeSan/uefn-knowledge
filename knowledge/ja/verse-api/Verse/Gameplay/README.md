# Gameplay（モジュール直下の関数・値）

> 要約: ゲーム中に使える入力マッピングのモジュールです。中にあるのは、ホットバーを操作する`HotbarMapping`だけです（v44.10）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input/Gameplay`

## 使い方
[player_input](../player_input/README.md)の`AddInputMapping`に渡すと、そのプレイヤーでマッピングの中の操作が届くようになります。使い終わったら`RemoveInputMapping`で外します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Input }
using { /Verse.org/Simulation }

EnableHotbar(Player:player):void =
    if (Input := GetPlayerInput[Player]):
        Input.AddInputMapping(Gameplay.HotbarMapping)

DisableHotbar(Player:player):void =
    if (Input := GetPlayerInput[Player]):
        Input.RemoveInputMapping(Gameplay.HotbarMapping)
```

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `HotbarMapping` | `input_mapping` | ホットバーを操作するための入力 |

## 関連
- [player_input](../player_input/README.md)
- [input_action](../input_action/README.md)
