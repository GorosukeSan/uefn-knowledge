# timer

> 要約: ReferenceClock を基準に進む秒数計（clock かつ playable）。PlayRate・StartSeconds・EndSeconds を持つ。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
timer<public> := class(clock, playable):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ReferenceClock` `@editable` | `ReferenceClock<public>:clock` |  |
| `PlayRate` `@editable` | `var PlayRate<public>:float = external {}` |  |
| `StartSeconds` `@editable` | `var StartSeconds<public>:float = external {}` |  |
| `EndSeconds` `@editable` | `var EndSeconds<public>:float = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetSeconds](SetSeconds.md) |  |
| [GetSeconds](GetSeconds.md) |  |
| [Play](Play.md) |  |
| [Pause](Pause.md) |  |
| [Resume](Resume.md) |  |
| [Stop](Stop.md) |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `作っただけの timer の状態と既定値` → `seconds=0.000000 playing=false paused=false rate=1.000000 start=0.000000 end=Inf`
