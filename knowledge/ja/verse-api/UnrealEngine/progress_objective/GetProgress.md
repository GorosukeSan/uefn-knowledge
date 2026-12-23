# progress_objective.GetProgress

> 要約: 進み具合を message で返す（例: "3 / 10" のような文字）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Returns progress in `"X / Y"` format.
GetProgress<override><native><final>()<reads>:message
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `RequiredProgress 10 の progress_objective で GetProgress（Localize して文字に）` → `initial=[0 / 10] after3=[3 / 10] fields: progress=3.000000 required=10.000000`
- 片側だけ確認（v44.00 実機）: `Progress 1 / Required 3` → `text=1 / 3`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Show(O:progress_objective)<reads>:message =
    O.GetProgress()
```
