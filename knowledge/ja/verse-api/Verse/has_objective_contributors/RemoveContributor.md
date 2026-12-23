# has_objective_contributors.RemoveContributor

> 要約: `Agent` がもう貢献していないものとして記録する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Records that `Agent` no longer contributes.
RemoveContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空で RemoveContributor → 2 回 Add して 1 回 Remove` → `removeWhileEmpty=0 add2remove1=1`

## 仕様（宣言）
- digest: 「`Agent` がもう貢献していないことを記録する」。記録が 1 件も無い agent を外す呼び出しは何も起きず、`Contributors` は増えも減りもしない（実機の記録は上にある: `removeWhileEmpty=0`）。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

DropContributor(Holder:has_objective_contributors, Agent:agent)<transacts>:void =
    Holder.RemoveContributor(Agent)
```
