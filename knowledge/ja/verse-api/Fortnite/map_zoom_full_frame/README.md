# map_zoom_full_frame

> 要約: Zoom so the entire map fits the minimap panel.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Zoom so the entire map fits the minimap panel.
map_zoom_full_frame<native><public> := class<concrete><computes><final>(map_zoom):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 写した範囲の全体がミニマップのパネルに収まった（目視のみ）。
