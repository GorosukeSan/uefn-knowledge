# item_spawner_device.GetEnableRespawnTimer

> 要約: デバイスの*Respawn Item on Timer*オプションの値を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
GetEnableRespawnTimer<public>()<transacts>:logic = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetTimeBetweenSpawns・GetEnableRespawnTimer の既定 → SetTimeBetweenSpawns(4)・(-1) → SetEnableRespawnTimer(反転) → 読み返し → 戻す` → `time0=10.000000 set4=4.000000 setNeg=0.000000 respawn0=1 toggled=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスの*Respawn Item on Timer*オプションの値を返す。
getenablerespawntimer_example := class(creative_device):
    @editable
    Target:item_spawner_device = item_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.GetEnableRespawnTimer() = true):
            Print("GetEnableRespawnTimer は true")
        else:
            Print("GetEnableRespawnTimer は false")
```
