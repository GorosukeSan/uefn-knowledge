# beacon_device.RemoveFromShowList

> 要約: 表示リストから `Agent` を外す。Team Visibility の条件を満たしていれば引き続き表示される。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the specified `agent` from the show list. The `agent` will still see the Beacon if they meet the Team Visibility check.
RemoveFromShowList<public>(Agent:agent):void = external {}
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

# 表示リストから `Agent` を外す。Team Visibility の条件を満たしていれば引き続き表示される。
removefromshowlist_example := class(creative_device):
    @editable
    Target:beacon_device = beacon_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RemoveFromShowList(Agent)
```
