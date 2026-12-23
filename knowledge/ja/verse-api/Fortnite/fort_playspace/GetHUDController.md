# fort_playspace.GetHUDController

> 要約: 現在の `fort_playspace` の `fort_hud_controller` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Get the `fort_hud_controller` for the current `fort_playspace`.
(Playspace:fort_playspace).GetHUDController<native><public>():fort_hud_controller
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- 拡張関数: `fort_playspace` の値に対して `X.GetHUDController(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetPlayspace().GetHUDController()` → `no error`

## 例
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 現在の `fort_playspace` の `fort_hud_controller` を返す。
gethudcontroller_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Value := Playspace.GetHUDController()
        Print("GetHUDController を取得した")
```
