# UI（モジュール直下の関数・値）
> 要約: Fortniteの見た目の文字・ボタン・スライダーと、標準HUDの要素を指す名前が入ったモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 入っている物
- 文字は[text_block](../text_block/README.md)です。
- ボタンは`button_loud`・`button_regular`・`button_quiet`の3つで、使い方は[text_button_base](../text_button_base/README.md)にまとめました。
- 値を選ばせるなら[slider_regular](../slider_regular/README.md)です。
- HUDの体力やミニマップを隠すなら[fort_hud_controller](../fort_hud_controller/README.md)です。隠す物は[hud_element_identifier](../hud_element_identifier/README.md)の仲間で指します。

部品を並べる`canvas`や`stack_box`は、[/UnrealEngine.com/Temporary/UI](../../UnrealEngine/UI/README.md)にあります。

## 非推奨の3つの関数
モジュール直下の`HideHUDElements`・`ShowHUDElements`・`ResetHUDElementVisibility`は非推奨です。`player_ui`から呼ぶので1人にだけ効くように見えますが、**全員のHUDが変わります**。

古いコードで見かけたら、`fort_playspace.GetHUDController()`の関数へ書き直します。1人だけに効かせるつもりだったなら、名前に`ForPlayer`の付く方を選んでください。

| 古い書き方 | 全員に効かせる | 1人に効かせる |
| --- | --- | --- |
| `PlayerUI.HideHUDElements(要素)` | `HideElements(要素)` | `HideElementsForPlayer(Player, 要素)` |
| `PlayerUI.ShowHUDElements(要素)` | `ShowElements(要素)` | `ShowElementsForPlayer(Player, 要素)` |
| `PlayerUI.ResetHUDElementVisibility(要素)` | `ResetElementVisibility(要素)` | `ResetElementsForPlayer(Player, 要素)` |

## 宣言
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().HideElements()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().HideElements()`.
# Hides a set of HUD elements.
(PlayerUI:player_ui).HideHUDElements<native><public>(HUDElements:[]hud_element_identifier):void

@deprecated {Message := "Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ResetElementVisibility()`.
# Resets the visibility for a set of HUD elements.
(PlayerUI:player_ui).ResetHUDElementVisibility<native><public>(HUDElements:[]hud_element_identifier):void
```

## 関連
- [Fortnite標準HUDの表示制御](../../../uefn/03_UI_Presentation/FortniteHUDControl.md)
