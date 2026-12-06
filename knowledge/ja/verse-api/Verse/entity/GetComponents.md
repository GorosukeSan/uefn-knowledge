# entity.GetComponents

> 要約: 付いている全 component の配列を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns the child components belonging to this entity which are accessible from the calling context.
GetComponents<native><final><public>()<reads>:[]component
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `entity{} の GetComponents().Length` → `0`
- 片側だけ確認（v44.00 実機）: `SetGlobalTransform しただけの entity の GetComponents` → `2 transform=true`
- 片側だけ確認（v44.00 実機）: `何もしない → GetGlobalTransform（読むだけ）→ SetLocalTransform の順に GetComponents().Length を読む` → `initial=0 afterGet=0 afterSetLocal=2 transform=t globalBefore=(L=0.000000,U=0.000000,F=0.000000)` — 2方向目: SetGlobalTransform しただけで 2（transform あり）
