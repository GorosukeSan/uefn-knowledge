# vehicle_mod_box_spawner_device.GetInitialSpawnTimerLength

> 要約: 最初に箱が出るまでの秒数を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the total length of the initial spawn timer in seconds, regardless of the timer's current state.
GetInitialSpawnTimerLength<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの GetInitialSpawnTimerLength` → `0.000000`
