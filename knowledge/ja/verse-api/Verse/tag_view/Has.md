# tag_view.Has

> 要約: 古い tag API。その tag（または子クラス）が入っていれば成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# Determine if TagToCheck is present in this container, also checking against parent tags {"A.1"}.Has("A") will return True, {"A"}.Has("A.1") will return False If TagToCheck is not Valid it will always return False.
Has<public>(TagToCheck:tag)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `検証デバイスの GetTags().Has[a] を、AddTag（新しい API）の前後で` → `device GetTags().Has before=f afterAddTag=t`
- 片側だけ確認（v44.00 実機）: `デバイスに子クラスの tag を AddTag → GetTags().Has[親] / Has[子]` → `afterAddChild: hasParent=t hasChild=t`

## 例
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

HasQuestTag(View:tag_view, Tag:quest_item_tag)<reads><decides>:void =
    View.Has[Tag]
```
