# entity.AddTag

> 要約: tag のインスタンスを付け、外すための tag_key を返す。同じ型を何個でも付けられる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Adds a `tag` instance to this entity. Returns a `tag_key` that is uniquely associated with the added instance.
AddTag<override><native><final>(Tag:tag)<transacts>:tag_key
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `同じ型の tag を 2 回 AddTag` → `contains=true keysEqual=false`
- 片側だけ確認（v44.00 実機）: `同じ型を 2 回 AddTag し、FindDescendantEntitiesWithTag の件数と、K1 → K2 の順に RemoveTag したあとの ContainsTag を見る` → `find=1 remove1=ok contains=t remove2=ok contains=f` — 2方向目: contains=true keysEqual=false
- 確認済み（v44.00 実機、2 方向: ContainsTag と、FindDescendantEntitiesWithTag の件数）

## 注意点
- 付けた直後に FindDescendantEntitiesWithTag で見つかるのは、その entity がシーンに入っているときだけ。シーンに入れる前に付けたタグは、入れた時点から検索に出る（未検証 UEFN 実機は未確認）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# 付けたタグのキーを返す。外すときは RemoveTag[Key] を使う
Mark(E:entity):tag_key =
    E.AddTag(special_tag{})

# 基底の型で問い合わせても見つかる
IsMarked(E:entity)<decides><reads>:void =
    E.ContainsTag[marker_tag]
```
