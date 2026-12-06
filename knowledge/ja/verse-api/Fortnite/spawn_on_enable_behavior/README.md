# spawn_on_enable_behavior

> 要約: スポナーが有効化されたときにスポーンするかどうかを決める列挙型（`enum<open>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Enum for determining if a spawner should spawn when it becomes enabled
spawn_on_enable_behavior<public> := enum<open>:
```

## 値
```verse
Always
Never
IfNone
```
