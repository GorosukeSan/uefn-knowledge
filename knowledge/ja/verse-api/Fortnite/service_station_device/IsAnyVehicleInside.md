# service_station_device.IsAnyVehicleInside

> 要約: サービスステーション内にいずれかの乗り物がいるかを調べる。いれば成功し、いなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Check if any vehicle is inside the service station.
IsAnyVehicleInside<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
