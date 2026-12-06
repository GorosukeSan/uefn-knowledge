# entity.GetTextChannels

> 要約: その entity に付いている text_channel の配列を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4240}
# Returns the `text_channel`s registered on the simulation this `entity` belongs to
(Entity:entity).GetTextChannels<native><public>()<reads>:[]text_channel(has_text_member_info)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4240}`（v42.40 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.GetTextChannels(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シミュレーション entity・新しい entity・プレイヤーの GetTextChannels().Length` → `sim=0 fresh=0 player=0`
