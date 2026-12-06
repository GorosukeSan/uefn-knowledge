# hive_stash_device.Open

> 要約: ハイブスタッシュを開く。スポナーが紐づいていればそれを作動させ、出てきた`agent`を救出する。`ShouldPlayRescuedAnimation`が`true`なら、救出時に降りるアニメーションを再生する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Open the hive stash. If a spawner is linked, trigger it and rescue the resulting `agent` from the hive stash.
# * When the `agent` is rescued, if `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get off the hive stash.
Open<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
