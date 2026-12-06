# capture_area_device.ToggleCaptureAllowed

> 要約: 占領できる・できないを入れ替える。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Toggles between `AllowCapture` and `DisallowCapture`.
ToggleCaptureAllowed<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ToggleCaptureAllowed ごとに GiveControl(P)` → `toggle1 events=1 toggle2 events=1`

## 注意点
- ToggleCaptureAllowed のどちらの状態でも、GiveControl(P) で ControlChangeEvent が 1 回出た。
