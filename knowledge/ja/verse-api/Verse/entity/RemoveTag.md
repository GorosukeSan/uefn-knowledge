# entity.RemoveTag

> 要約: AddTag の tag_key で、その 1 個を外す。外せたら成功、無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `K1 を 2 回 RemoveTag（K2 は残す）` → `first=ok again=fail stillContains=true`
- 片側だけ確認（v44.00 実機）: `別の entity の tag_key を渡す（Y.RemoveTag[X の key]）境界入力と、その後の持ち主での RemoveTag` → `Y.RemoveTag(KX)=fail yHas=t xHas=t X.RemoveTag(KX)=ok Y.RemoveTag(KY)=ok` — 2方向目: K1 を 2 回 RemoveTag で first=ok again=fail
- 確認済み（v44.00 実機、2 方向: RemoveTag の成否と、残りの tag の ContainsTag）

## 仕様
- 消すのはキーが指す 1 件だけ。タグの型は見ないので、同じ型の別のタグ（別のキー）はそのまま残る（UEFN 実機の記録と合う）。
- キーは GUID 由来で entity をまたいで重ならない。別の entity のキーを渡すと、その entity の `tag_component` に無いので失敗する（UEFN 実機の記録と合う）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# 付けたときのキーで 1 件だけ外す
Unmark(E:entity, Key:tag_key):logic =
    if (E.RemoveTag[Key]):
        true
    else:
        false
```
