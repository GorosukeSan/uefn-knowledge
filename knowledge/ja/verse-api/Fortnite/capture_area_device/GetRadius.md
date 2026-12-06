# capture_area_device.GetRadius

> 要約: 占領エリアの半径（m）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the *Capture Radius* (in meters) of the capture area.
GetRadius<public>()<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの GetRadius` → `0.250000`
