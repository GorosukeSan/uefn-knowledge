# UI（モジュール直下の関数・値）

> 要約: Verse のモジュール `UI`。直下の関数は 3 個（`HideHUDElements`・`ResetHUDElementVisibility`・`ShowHUDElements`）。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `ShowHUDElements` | 非推奨。HUDの部分を表示する。`player_ui`から呼ぶが、全員に効く。代わりは`fort_playspace.GetHUDController().ShowElements()`。 |
| [HideHUDElements](HideHUDElements.md) | HUD 要素の集合を非表示にする。全プレイヤーに影響する。 |
| [ResetHUDElementVisibility](ResetHUDElementVisibility.md) | HUD 要素の集合の表示状態をリセットする。全プレイヤーに影響する。 |
