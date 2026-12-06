# spawn_prop_result

> Summary: Results for `SpawnProp`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Results for `SpawnProp`.
spawn_prop_result<native><public> := enum:
```

## Values
```verse
Ok  # Success.
UnknownError  # An unknown error occurred. If this happens frequently, contact Epic support.
InvalidSpawnPoint  # The spawn point contains NaN or Inf.
SpawnPointOutOfBounds  # The spawn point is outside the island's boundaries.
InvalidAsset  # The asset is not a valid `creative_prop`.
TooManyProps  # More props have been spawned than are permitted by the island's rules (currently 100 per script device and 200 total per island).
```
