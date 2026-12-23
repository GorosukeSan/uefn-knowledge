# entity.GetEntities

> 要約: 直下の子 entity の配列を返す（孫は含まない）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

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
- v44.00: `子 1・孫 1 の entity の GetEntities().Length` → `1`
- v44.00: `A, B, C の順に足したときの GetEntities() の並び` → `ABC`
- v44.00: `子 1・孫 1 で、GetEntities() の長さと再帰の子孫数、孫の GetParent[] が親か子かを比べる` → `direct=1 descAll=3 gParentIsK=t gParentIsP=f` — 2方向目: GetEntities().Length が 1（孫は含まない）

## 仕様
- 子を RemoveFromParent で外すと、次の `GetEntities()` から消える。外した子の孫は子に付いたまま（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }

# 直下の子の数
ChildCount(E:entity):int =
    E.GetEntities().Length

# 先頭の子（いなければ失敗）
FirstChild(E:entity)<decides><reads>:entity =
    E.GetEntities()[0]
```
