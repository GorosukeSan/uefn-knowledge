# interactable_success_limit.ClearSuccessfulInteractionCount

> 要約: 成功回数（SuccessfulInteractionCount）を 0 に戻す。v43.12 の実機では、Verse の `Start[]` による成功では SuccessfulInteractionCount が増えず、上限 1 回でも CanInteract は成功のままだった。プレイヤーが実際にインタラクトしたときに数えられるかは未検証。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Resets the counter for the times this component has had a successful interaction.
ClearSuccessfulInteractionCount<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `上限 1 回で 1 回成功 → CanInteract → Clear → CanInteract` → `count=0 canAfterLimit=ok afterClear=0 canAfterClear=ok`
- 片側だけ確認（v44.00 実機）: `上限 1 回で 1 回成功 → CanInteract → Clear → CanInteract` → `count=0 canAfterLimit=ok afterClear=0 canAfterClear=ok`

## 仕様
- 上限 1 回で 1 回成功させたあとに呼ぶと、カウントが 0 に戻る。`CanInteract[]` は戻す前後とも成功だった（UEFN 実機の記録: `count=0 canAfterLimit=ok afterClear=0 canAfterClear=ok`。Verse の `Start[]` はカウントを増やさないため）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 使い切った component をもう一度使えるようにする
Refill(C:basic_interactable_component)<transacts>:void =
    if (S := C.SuccessLimit?):
        S.ClearSuccessfulInteractionCount()
```
