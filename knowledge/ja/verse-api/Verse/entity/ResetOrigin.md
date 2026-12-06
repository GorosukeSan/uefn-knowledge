# entity.ResetOrigin

> 要約: SetOrigin を取り消し、親基準に戻す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Resets the origin of this entity, which will now default to its parent
(InEntity:entity).ResetOrigin<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.ResetOrigin(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ResetOrigin の後の origin・Global・Local` → `hasOrigin=false global=(L=300.000000,U=2000.000000,F=10.000000) local=(L=300.000000,U=2000.000000,F=10.000000)`
