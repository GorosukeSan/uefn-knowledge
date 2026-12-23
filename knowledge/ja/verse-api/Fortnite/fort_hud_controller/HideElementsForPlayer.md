# fort_hud_controller.HideElementsForPlayer

> 要約: HUD の要素を指定したプレイヤーだけに隠す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Hides a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
HideElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `player_hud_identifier_all を HideElementsForPlayer → ResetElementsForPlayer` → `no error`
- 片側だけ確認（v44.00 実機）: 画面: ミニマップで確かめ、指定どおりに消えた / 戻った（プレイヤー別の設定は `ResetElementsForPlayer` で戻る）

## 例
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# HUD の要素を指定したプレイヤーだけに隠す。
hideelementsforplayer_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        if:
            Player := player[Agent]
        then:
            HUD.HideElementsForPlayer(Player, array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
