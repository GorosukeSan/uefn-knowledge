# map_rotation_mode

> 要約: Whether the minimap rotates with the player.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_rotation_mode")
# Whether the minimap rotates with the player.
map_rotation_mode<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Default  # Leaves the rotation to the player setting.
On  # The minimap rotates to match the player's facing direction.
Off  # The minimap keeps a fixed orientation.
```

## 実機での挙動
（未検証）
