# fort_weighted_target_entity

> 要約: フレーミング計算で使う、重みつきのターゲットエンティティを表す構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A target entity paired with the weight it contributes to a framing calculation.
fort_weighted_target_entity<native><public> := struct<concrete>:
    @editable
    Entity<native><public>:entity = external {}

    @editable
    Weight<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Entity` `@editable` | `Entity<native><public>:entity = external {}` |  |
| `Weight` `@editable` | `Weight<native><public>:float = external {}` |  |
