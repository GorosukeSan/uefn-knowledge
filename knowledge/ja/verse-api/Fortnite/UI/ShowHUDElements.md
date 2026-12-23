# UI.ShowHUDElements

> 要約: （player_ui の拡張）そのプレイヤーの HUD の要素を出す・隠す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().ShowElements()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ShowElements()`.
# Shows a set of HUD elements.
(PlayerUI:player_ui).ShowHUDElements<native><public>(HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `fort_playspace.GetHUDController().ShowElements()` instead."}`: 非推奨
- 拡張関数: `player_ui` の値に対して `X.ShowHUDElements(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `player_ui の HideHUDElements / ShowHUDElements / ResetHUDElementVisibility` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

showhudelements_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], PlayerUI := GetPlayerUI[Player]):
            PlayerUI.ShowHUDElements(array{creative_hud_identifier_elimination_counter{}})
```
