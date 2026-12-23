# has_tags.AddTag

> 要約: tag のインスタンスを足し、その 1 個に対応する tag_key を返す。同じ型を何個でも足せる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# Adds a `tag` instance to this container. Returns a `tag_key` that is uniquely associated with the added instance.
AddTag<native_callable><public>(Tag:tag)<transacts>:tag_key
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `has_tags として entity に同じ tag インスタンスを 2 回 AddTag → 片方の key を RemoveTag` → `sameInstanceKeysEqual=false removeK1=ok stillHas=t`
- 片側だけ確認（v44.00 実機）: `creative_device（検証デバイス自身）に AddTag → ContainsTag → RemoveTag` → `deviceHas=t remove=ok after=f`
- 片側だけ確認（v44.00 実機）: `player に AddTag → ContainsTag → RemoveTag（片付け）` → `playerHas=t remove=ok after=f`

## 例
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

Mark(Target:has_tags)<transacts>:tag_key =
    # 返ってきた tag_key でこの 1 個だけを外せる
    Target.AddTag(quest_item_tag{})
```
