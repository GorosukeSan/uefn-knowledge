# chair_device.DisableExit

> 要約: 座っている `agent` が手動で降りられないようにする。無効の間は `Eject` で強制的に降ろす。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Prevents any seated `agent` from leaving the Chair manually.
# While Exit is disabled, call Eject to force them out.
DisableExit<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
