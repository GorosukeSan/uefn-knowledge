# entity.GetComponent

> 要約: 指定した型（またはその派生）の component を返す。無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase.
# Fails if no component of `component_type` exists or can be accessed.
GetComponent<native><final><public>(component_type:castable_subtype(component))<decides><reads><predicts>:component_type
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `probe_component を付けた entity で 3 つの型を GetComponent` → `probe=ok base=ok other=fail`
- 片側だけ確認（v44.00 実機）: `GetComponents() を回して probe_component / probe_component2 への型キャストの件数を数え、GetComponent と同じ component か比べる` → `total=2 castProbe=1 castProbe2=0 same=t` — 2方向目: probe=ok base=ok other=fail
- 確認済み（v44.00 実機、2 方向: 型ごとの成否と、GetComponents を型キャストした結果（同じ component））

## 仕様
- `GetComponents()` に型キャストを当てて回しても同じ component が見つかる（UEFN 実機の記録: `same=t`）。

## 例
```verse
using { /Verse.org/SceneGraph }

score_component := class<final_super>(component):
    var Score:int = 0

# Score を読む（component が無ければ失敗）
ReadScore(E:entity)<decides><reads>:int =
    E.GetComponent[score_component].Score
```
