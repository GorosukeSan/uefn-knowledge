# game_action_instigator

> 要約: ダメージや回復などのゲームアクションを起こす Fortnite オブジェクト（プレイヤーやエージェントなど）が実装するインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Implemented by Fortnite objects that initiate game actions, such as damage and heal. For example, player or agents.
# Event listeners often use `game_action_instigators` to calculate player damage scores.
game_action_instigator<native><public> := interface<epic_internal>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetInstigatorAgent](GetInstigatorAgent.md)（拡張） | Returns the `agent` for `InInstigator`. Fails if `InInstigator` is not an `agent`. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
