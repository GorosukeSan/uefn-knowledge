# map_rotation_mode

> 要約: Whether the minimap rotates with the player.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_rotation_mode")
# Whether the minimap rotates with the player.
map_rotation_mode<native><public> := enum<open>:
    # Leaves the rotation to the player setting.
    Default
    # The minimap rotates to match the player's facing direction.
    On
    # The minimap keeps a fixed orientation.
    Off
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: プレイヤーを yaw 90 に向けて On / Off を比べても、地図は回らず矢印だけが回った（目視のみ）。
