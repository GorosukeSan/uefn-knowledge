# Game.GetFortRoundManager

> 要約: シミュレーションエンティティから`fort_round_manager`を返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Returns the round manager from the simulation entity.
(InEntity:entity).GetFortRoundManager<public>()<transacts><decides>:fort_round_manager = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.GetFortRoundManager(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シミュレーション entity と、作っただけの entity で GetFortRoundManager[]` → `fromSim=ok fromNew=fail`
