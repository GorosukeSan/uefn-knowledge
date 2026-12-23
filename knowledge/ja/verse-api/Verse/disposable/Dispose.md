# disposable.Dispose

> 要約: その物の後始末をする（creative_prop なら消える）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Cleans up this object.
Dispose<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DefaultCreativePropAsset の prop を置き、disposable として Dispose → IsValid` → `spawned validBefore=t validAfterDispose=f`

## 例
```verse
using { /Verse.org/Simulation }

Cleanup(Target:disposable):void =
    Target.Dispose()
```
