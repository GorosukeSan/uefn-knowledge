# has_merge_rules.OnMergeInto

> 要約: 合流が実際に起きたときに呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自分側に has_merge_rules を付けて MergeInto → OnMergeInto の量` → `ok OnMergeInto amount=2`

## 仕様
- 自分側の component に付けた実装に合流した量が渡る（UEFN 実機の記録: `ok OnMergeInto amount=2`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

# 合流した量を数える
merge_counter := class<final_super>(component, has_merge_rules):
    var Merged:int = 0
    OnMergeInto<override>(TargetEntity:entity, MergeAmount:int)<transacts>:void =
        set Merged += MergeAmount
```
