# light_component.Disable

> 要約: ライトを無効にする（消える）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Disables rendering of this light.
Disable<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Disable → 他の値が変わらないか、2 回目の Disable` → `afterDisable=off castShadows=true diffuse=1.000000 afterDisableTwice=off`

## 例
```verse
using { /Verse.org/SceneGraph }

Off(L:light_component):void =
    L.Disable()
```
