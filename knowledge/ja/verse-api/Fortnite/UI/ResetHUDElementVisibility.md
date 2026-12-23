# UI.ResetHUDElementVisibility

> 要約: HUD 要素の集合の表示状態をリセットする。全プレイヤーに影響する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ResetElementVisibility()`.
# Resets the visibility for a set of HUD elements.
(PlayerUI:player_ui).ResetHUDElementVisibility<native><public>(HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead."}`: 非推奨
- 拡張関数: `player_ui` の値に対して `X.ResetHUDElementVisibility(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 画面: `player_ui.HideHUDElements(ミニマップ)` で消えたミニマップが `ResetHUDElementVisibility` で戻った

## 注意点
- 非推奨。代わりに `fort_playspace.GetHUDController().ResetElementVisibility()` を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

resethudelementvisibility_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], PlayerUI := GetPlayerUI[Player]):
            PlayerUI.ResetHUDElementVisibility(array{creative_hud_identifier_elimination_counter{}})
```
