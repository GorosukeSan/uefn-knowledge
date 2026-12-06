# gameplay_camera_device.RemoveFrom

> 要約: カメラを`Agent`のカメラスタックから外す。アクティブだった場合は、スタックの次のカメラに切り替わる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one in the stack.
RemoveFrom<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
