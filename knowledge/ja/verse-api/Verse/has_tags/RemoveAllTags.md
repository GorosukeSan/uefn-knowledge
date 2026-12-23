# has_tags.RemoveAllTags

> 要約: その型（子クラスを含む）の tag をすべて外す。1 個でも外れたら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTags<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `child・parent・a を持つ entity で RemoveAllTags[p24_parent_tag]` → `removeParent=ok parent?=f child?=f a?=t`
- 片側だけ確認（v44.00 実機）: `parent だけを持つ entity で RemoveAllTags[p24_child_tag]` → `removeChildOnParent=fail parent?=t`

## 例
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

Clear(Target:has_tags)<transacts>:void =
    # 1 個でも外れたら成功
    if (Target.RemoveAllTags[quest_item_tag]):
        Print("removed")
```
