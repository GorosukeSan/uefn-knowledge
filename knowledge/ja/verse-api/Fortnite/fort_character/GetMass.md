# fort_character.GetMass

> 要約: キャラクターの質量（kg）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns a ‘fort_character’s mass in kilograms.
GetMass<public>()<reads>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `GetMass()` → `91.767082`
