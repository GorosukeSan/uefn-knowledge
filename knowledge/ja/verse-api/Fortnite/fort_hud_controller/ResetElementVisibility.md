# fort_hud_controller.ResetElementVisibility

> 要約: 指定したHUD要素の表示設定を全プレイヤー分リセットする。`ForPlayer` 関数で設定したプレイヤー別のルールは消えず、`ResetElementsForPlayer` でのみリセットできる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
ResetElementVisibility<public>(HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 画面: `HideElements(全部) → ResetElementVisibility(全部)` で HUD が戻る。ミニマップも同じ。ただし `HideElementsForPlayer` で消したミニマップは `ResetElementVisibility` では戻らず、`ResetElementsForPlayer` で戻った

## 例
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 指定したHUD要素の表示設定を全プレイヤー分リセットする。`ForPlayer` 関数で設定したプレイヤー別のルールは消えず、`ResetElementsForPlayer` でのみリセットできる。
resetelementvisibility_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        HUD.ResetElementVisibility(array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
