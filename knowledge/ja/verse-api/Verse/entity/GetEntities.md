# entity.GetEntities

> 要約: 直下の子 entity の配列を返す（孫は含まない）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns the child entities belonging to this entity which are accessible from the calling context.
# * This method only gets the direct entity children. To query multiple levels down the entity structure use
# the Find* query methods instead.
GetEntities<native><final><public>()<reads>:[]entity
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `子 1・孫 1 の entity の GetEntities().Length` → `1`
- 片側だけ確認（v44.00 実機）: `A, B, C の順に足したときの GetEntities() の並び` → `ABC`
- 片側だけ確認（v44.00 実機）: `子 1・孫 1 で、GetEntities() の長さと再帰の子孫数、孫の GetParent[] が親か子かを比べる` → `direct=1 descAll=3 gParentIsK=t gParentIsP=f` — 2方向目: GetEntities().Length が 1（孫は含まない）
