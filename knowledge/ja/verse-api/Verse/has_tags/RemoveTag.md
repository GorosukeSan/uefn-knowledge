# has_tags.RemoveTag

> 要約: AddTag の tag_key でその 1 個を外す。外せたら成功、無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<native_callable><public>(Key:tag_key)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `X の AddTag の key を、同じ型の tag を持つ別の entity Y で RemoveTag` → `keyFromXonY=fail Y=t X=t`

## 例
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

MarkAndUnmark(Target:has_tags)<transacts>:void =
    Key := Target.AddTag(quest_item_tag{})
    if (Target.RemoveTag[Key]):
        Print("tag removed")
```
