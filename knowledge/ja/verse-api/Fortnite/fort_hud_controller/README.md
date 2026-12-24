# fort_hud_controller

> 要約: HUD 要素の表示と非表示を切り替えられる HUD コントローラーのインターフェース。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# A HUD controller that allows for showing and hiding of HUD elements.
fort_hud_controller<native><public> := interface<epic_internal>:
    # Shows a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
    ShowElements<public>(HUDElements:[]hud_element_identifier):void

    # Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
    HideElements<public>(HUDElements:[]hud_element_identifier):void

    # Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
    ResetElementVisibility<public>(HUDElements:[]hud_element_identifier):void

    # Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
    ShowElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void

    # Hides a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
    HideElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void

    # Resets the player-specific visibility rules of a set of HUD elements for a single player. Note: This will not reset rules that have been set by means other than the 'PerPlayer' functions.
    ResetElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `ShowElements` | 指定したHUD要素を全プレイヤーに表示する。プレイヤー別のルールが優先されるため、`ForPlayer` 関数のルールで上書きされることがある。 |
| [HideElements](HideElements.md) | HUD の要素を全員に隠す（Show / Reset で戻す）。 |
| [ResetElementVisibility](ResetElementVisibility.md) | 指定したHUD要素の表示設定を全プレイヤー分リセットする。`ForPlayer` 関数で設定したプレイヤー別のルールは消えず、`ResetElementsForPlayer` でのみリセットできる。 |
| [ShowElementsForPlayer](ShowElementsForPlayer.md) | 指定したHUD要素を1人のプレイヤーに表示する。全体向けのルールを上書きし、元に戻すには `ResetElementsForPlayer` を呼ぶ。 |
| [HideElementsForPlayer](HideElementsForPlayer.md) | HUD の要素を指定したプレイヤーだけに隠す。 |
| [ResetElementsForPlayer](ResetElementsForPlayer.md) | 1人のプレイヤーについて、指定したHUD要素のプレイヤー別の表示ルールをリセットする。`PerPlayer` 関数以外で設定されたルールはリセットされない。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
