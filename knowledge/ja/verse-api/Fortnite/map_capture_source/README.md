# map_capture_source

> 要約: Map image rendered live from the world.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image rendered live from the world.
map_capture_source<native><public> := class<final>(map_source):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 真上からの景色がミニマップに出た。置いたデバイス・時間帯の明るさも写り、地面の無い所は黒い（目視のみ）。
