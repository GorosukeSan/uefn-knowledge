# guard_spawner_device.GetSpawnLimit

> 要約: デバイスの設定にある出現数の上限値を返す。Spawn を重ねてもこの値で止まらない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the spawn limit of the device.
GetSpawnLimit<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの GetSpawnLimit` → `1`
<!-- CHK:BEGIN -->

## 注意点
- 引数なしの Spawn() を 3 回続けると、GetAgents は 1・2・3 と増え、SpawnedEvent も 3 回出た。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスの設定にある出現数の上限値を返す。Spawn を重ねてもこの値で止まらない。
getspawnlimit_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetSpawnLimit()
        Print("GetSpawnLimit の値: {Value}")
```
