# stasis_args

> 要約: `fort_character.PutInStasis` に渡すパラメータの構造体。ステイシス中に旋回・落下・エモートを許可するかを指定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Parameters for `fort_character.PutInStasis` function.
stasis_args<native><public> := struct:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AllowTurning` | `AllowTurning<native><public>:logic = external {}` | Controls if `fort_character` can still turn while in stasis. |
| `AllowFalling` | `AllowFalling<native><public>:logic = external {}` | Controls if `fort_character` can still fall while in stasis. |
| `AllowEmotes` | `AllowEmotes<native><public>:logic = external {}` | Controls if `fort_character` can still perform emotes while in stasis. |
