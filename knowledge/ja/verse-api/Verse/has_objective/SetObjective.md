# has_objective.SetObjective

> 要約: 目標（`objective`）を `InObjective` に置き換える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Replaces the objective.
SetObjective<native_callable><public>(InObjective:objective)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `basic_quest を has_objective として受け、SetObjective(別の objective) → Objective が入れ替わったか → quest 側の GetProgress の元になる objective` → `3.000000 -> 7.000000 (quest 7.000000)`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ReplaceObjective(Holder:has_objective, NewObjective:objective)<transacts>:void =
    # 保持している目標を差し替える
    Holder.SetObjective(NewObjective)
```
