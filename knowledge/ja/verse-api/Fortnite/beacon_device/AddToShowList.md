# beacon_device.AddToShowList

> 要約: Beacon を表示する `agent` のリストに `Agent` を追加する。このリストは Team Visibility の設定とは別に管理される。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the specified `agent` to a list of `agent`s that the Beacon will be shown to. This list of `agent`s is maintained separately from the Team Visibility set of `agent`s.
AddToShowList<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddToShowList(P) → RemoveFromShowList(P) → AddToShowList → RemoveAllFromShowList → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `beacon・map_indicator・hud_controller・barrier・radio・signal_remote の Enable / Disable を 2 回ずつ、一覧に入れる・外すを続けて呼ぶ（実行時エラーが出ないか）` → `all called`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Beacon を表示する `agent` のリストに `Agent` を追加する。
addtoshowlist_example := class(creative_device):
    @editable
    Target:beacon_device = beacon_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddToShowList(Agent)
```
