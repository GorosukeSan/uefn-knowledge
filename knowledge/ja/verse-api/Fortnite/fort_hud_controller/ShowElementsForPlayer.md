# fort_hud_controller.ShowElementsForPlayer

> 要約: 指定したHUD要素を1人のプレイヤーに表示する。全体向けのルールを上書きし、元に戻すには `ResetElementsForPlayer` を呼ぶ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
ShowElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 画面: `HideElements(全部)` の後に体力・シールドだけを `ShowElementsForPlayer` すると、体力のバーだけ出た（数字は出なかった）

## 例
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 指定したHUD要素を1人のプレイヤーに表示する。全体向けのルールを上書きし、元に戻すには `ResetElementsForPlayer` を呼ぶ。
showelementsforplayer_example := class(creative_device):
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
            HUD.ShowElementsForPlayer(Player, array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
