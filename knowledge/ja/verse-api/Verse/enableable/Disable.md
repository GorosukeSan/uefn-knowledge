# enableable.Disable

> 要約: 無効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Disable this object.
Disable<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `enableable として Disable（2 回）→ IsEnabled と CanInteract` → `afterDisable=off twice=off canInteract=false`

## 仕様
- 無効化の対象になる digest 上の型: `interactable_component` ほか SceneGraph の component 6 個、キャラクター移動 component 13 個、デバイス 17 個。

## 例
```verse
using { /Verse.org/Simulation }

TurnOff(Target:enableable):void =
    Target.Disable()
```
