# has_objective_contributors.AddContributor

> 要約: `Agent` を貢献者として記録する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Records `Agent` as a contributor.
AddContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `同じプレイヤーで AddContributor を 2 回 → Contributors.Length` → `after1=1 after2=2`

## 仕様（宣言）
- digest: 「`AddContributor` を呼んだ回数だけ記録する」（`Contributors` は 1 呼び出しにつき 1 件）。同じ agent を 2 回入れると 2 件になる（実機の記録は上にある）。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

RecordContributor(Holder:has_objective_contributors, Agent:agent)<transacts>:void =
    Holder.AddContributor(Agent)
```
