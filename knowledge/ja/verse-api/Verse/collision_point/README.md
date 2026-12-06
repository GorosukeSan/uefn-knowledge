# collision_point

> 要約: 点の体積。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A collision point.
collision_point<native><public> := class<concrete>(collision_element):
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `B の中と外に collision_point を置いて FindOverlapHits` → `inside=hits=10 hitOther=true withSourceComponent=0 outside=hits=0 hitOther=false withSourceComponent=0`
