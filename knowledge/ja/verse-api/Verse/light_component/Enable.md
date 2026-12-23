# light_component.Enable

> 要約: ライトを有効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Enables rendering of this light.
Enable<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `有効なまま Enable、Disable → Enable` → `enableWhileOn=on afterDisableEnable=on`

## 例
```verse
using { /Verse.org/SceneGraph }

Switch(L:light_component, On:logic):void =
    if (On?):
        L.Enable()
    else:
        L.Disable()
```
