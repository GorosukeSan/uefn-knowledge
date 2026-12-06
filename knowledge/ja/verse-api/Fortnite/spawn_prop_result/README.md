# spawn_prop_result

> 要約: `SpawnProp` の結果を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Results for `SpawnProp`.
spawn_prop_result<native><public> := enum:
```

## 値
```verse
Ok  # Success.
UnknownError  # An unknown error occurred. If this happens frequently, contact Epic support.
InvalidSpawnPoint  # The spawn point contains NaN or Inf.
SpawnPointOutOfBounds  # The spawn point is outside the island's boundaries.
InvalidAsset  # The asset is not a valid `creative_prop`.
TooManyProps  # More props have been spawned than are permitted by the island's rules (currently 100 per script device and 200 total per island).
```
