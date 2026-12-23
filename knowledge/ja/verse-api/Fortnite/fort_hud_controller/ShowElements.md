# fort_hud_controller.ShowElements

> 要約: 指定したHUD要素を全プレイヤーに表示する。プレイヤー別のルールが優先されるため、`ForPlayer` 関数のルールで上書きされることがある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Shows a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
ShowElements<public>(HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `HideElements → ShowElements → ResetElementVisibility → ForPlayer の 3 つ（建築メニューと撃破数）` → `no error`

## 例
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 指定したHUD要素を全プレイヤーに表示する。プレイヤー別のルールが優先されるため、`ForPlayer` 関数のルールで上書きされることがある。
showelements_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        HUD.ShowElements(array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
