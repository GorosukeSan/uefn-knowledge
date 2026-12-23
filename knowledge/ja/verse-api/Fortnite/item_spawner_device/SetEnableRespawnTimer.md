# item_spawner_device.SetEnableRespawnTimer

> 要約: デバイスの*Respawn Item on Timer*オプションを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
SetEnableRespawnTimer<public>((local:)Respawn:logic):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetTimeBetweenSpawns・GetEnableRespawnTimer の既定 → SetTimeBetweenSpawns(4)・(-1) → SetEnableRespawnTimer(反転) → 読み返し → 戻す` → `time0=10.000000 set4=4.000000 setNeg=0.000000 respawn0=1 toggled=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 再スポーンのタイマーを使うかどうかを切り替える。
setenablerespawntimer_example := class(creative_device):
    @editable
    Spawner:item_spawner_device = item_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.SetEnableRespawnTimer(true)
        if (Spawner.GetEnableRespawnTimer() = true):
            Print("再スポーンのタイマーが有効")
```
