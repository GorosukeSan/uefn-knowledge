# sight_emitter_component.GetRepresentedEntity

> 要約: 検出をどの entity のものとして扱うかを返す（既定は自分の entity）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Returns the entity this emitter attributes perceptions to.
# Override for dynamic attribution, e.g. a held weapon attributing to its wielder.
# Defaults to the entity this emitter is attached to.
GetRepresentedEntity<public>()<transacts>:entity_handle = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetRepresentedEntity() が自分の entity か` → `self=true`
