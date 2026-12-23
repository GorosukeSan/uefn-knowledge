# automated_turret_device.GetTarget

> 要約: 今の標的の agent を返す（いなければ false）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the `agent` currently targeted by the device.
GetTarget<public>():?agent = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetTarget()` → `none`（プレイヤーが装置から遠かった。そばへ移して取り直し）
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 今の標的の agent を返す（いなければ false）。
gettarget_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}

    OnBegin<override>()<suspends>:void =
        Maybe := Target.GetTarget()
        if (Found := Maybe?):
            Print("GetTarget: agent が取れた")
        else:
            Print("GetTarget: 該当なし")
```
