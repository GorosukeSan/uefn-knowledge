# spawn_prop_result

> 要約: `SpawnProp` の結果を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Results for `SpawnProp`.
spawn_prop_result<native><public> := enum:
    # Success.
    Ok
    # An unknown error occurred. If this happens frequently, contact Epic support.
    UnknownError
    # The spawn point contains NaN or Inf.
    InvalidSpawnPoint
    # The spawn point is outside the island's boundaries.
    SpawnPointOutOfBounds
    # The asset is not a valid `creative_prop`.
    InvalidAsset
    # More props have been spawned than are permitted by the island's rules (currently 100 per script device and 200 total per island).
    TooManyProps
```
