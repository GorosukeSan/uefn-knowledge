# game_action_causer

> 要約: ダメージや回復などのゲームアクションイベントに渡せる Fortnite オブジェクト（プレイヤー・乗り物など）が実装するインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Implemented by Fortnite objects that can be passed through game action events, such as damage and heal.
# For example: player, vehicle, or weapon.
# 
# Event Listeners often use `game_action_causer` to pass along additional information about what weapon caused the damage.
# Systems will then use that information for completing quests or processing game specific event logic.
game_action_causer<native><public> := interface:
```
