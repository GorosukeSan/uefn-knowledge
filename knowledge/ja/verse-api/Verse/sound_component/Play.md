# sound_component.Play

> 要約: 音の再生を始める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Play the sound asset
Play<native><public>()<predicts>:void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Stop → Play の後の IsEnabled・AutoPlay` → `none in level`

## 例
```verse
using { /Verse.org/SceneGraph }

Ding(S:sound_component):void =
    S.Play()
```
