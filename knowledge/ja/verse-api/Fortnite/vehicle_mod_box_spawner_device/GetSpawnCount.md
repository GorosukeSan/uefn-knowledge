# vehicle_mod_box_spawner_device.GetSpawnCount

> 要約: 箱を出した回数を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the number of times the device has spawned a mod box.
GetSpawnCount<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetSpawnCount → 出し直し ×2 ごとに GetSpawnCount` → `counts=7->8->9`
