# hive_stash_device.SetLinkedSpawnerFromAgent

> 要約: `Agent`が`guard_spawner_device`または`npc_spawner_device`から生まれていれば、そのスポナーにハイブスタッシュを紐づける。既存の紐づけは上書きされる。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# If `Agent` was spawned by a `guard_spawner_device` or `npc_spawner_device`, link the hive stash to that spawner. This overrides the hive stash's existing link if one exists.
# * Fails if `Agent` is not from a `guard_spawner_device` or `npc_spawner_device`, or if `Agent` was already eliminated.
# * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
# * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
SetLinkedSpawnerFromAgent<public>(Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 注意点
- `Agent`が上記のスポナー由来でない場合、または排除済みの場合は失敗する。
