# item_spawner_device.GetTimeBetweenSpawns

> 要約: *Respawn Item on Timer*が有効なとき、アイテムが取られてから次がスポーンするまでの*Time Between Spawns*（秒）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
GetTimeBetweenSpawns<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、代表値と負の値を読み返し（負は 0））: `GetTimeBetweenSpawns・GetEnableRespawnTimer の既定 → SetTimeBetweenSpawns(4)・(-1) → SetEnableRespawnTimer(反転) → 読み返し → 戻す` → `time0=10.000000 set4=4.000000 setNeg=0.000000 respawn0=1 toggled=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# *Respawn Item on Timer*が有効なとき、アイテムが取られてから次がスポーンするまでの*Time Between Spawns*（秒）を返す。
gettimebetweenspawns_example := class(creative_device):
    @editable
    Target:item_spawner_device = item_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetTimeBetweenSpawns()
        Print("GetTimeBetweenSpawns の値: {Value}")
```
