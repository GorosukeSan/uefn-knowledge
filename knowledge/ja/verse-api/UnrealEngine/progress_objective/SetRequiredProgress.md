# progress_objective.SetRequiredProgress

> 要約: 必要な進み具合を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Sets the target progress; a negative or NaN value becomes `0`.
# Lowering it below `Progress` re-clamps `Progress` to the new target and fires `ProgressEvent`.
SetRequiredProgress<native><final><public>(InRequiredProgress:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate して進み 4 のまま SetRequiredProgress(4)` → `required=4.000000 progress=4.000000 stateAfterLoweringTo4=Complete text=[4 / 4]`
- 片側だけ確認（v44.00 実機）: `Progress 2 にしてから RequiredProgress を 1 に下げる → -5 にする` → `required=1.000000 progressAfterLower=1.000000 negRequired=0.000000`

## 注意点
- 進み具合が 4 のとき SetRequiredProgress(4) にすると、その場で State が Complete になる。

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

SetGoal(O:progress_objective)<transacts>:void =
    O.SetRequiredProgress(10.0)
```
