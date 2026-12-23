# has_tags.RemoveAllTagsExcept

> 要約: 指定した型（子クラスを含む）以外の tag をすべて外す。1 個でも外れたら成功。配列版もある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void

# Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<native_callable><public>(tag_types:[]castable_subtype(tag))<transacts><decides>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `child と a を持つ entity で RemoveAllTagsExcept[p24_parent_tag]` → `exceptParent=ok child?=t a?=f`
- 片側だけ確認（v44.00 実機）: `a と b を持つ entity で RemoveAllTagsExcept[空の配列] を 2 回` → `exceptEmpty=ok a?=f b?=f again=fail`

## 例
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

keep_tag := class(tag){}

KeepOnly(Target:has_tags)<transacts>:void =
    # keep_tag 以外をすべて外す
    if (Target.RemoveAllTagsExcept[keep_tag]):
        Print("other tags removed")
```
