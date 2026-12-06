# entity_streaming_policy

> 要約: エンティティのクライアントへのストリーミングモードを表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Entity client streaming modes
entity_streaming_policy<native><public> := enum:
```

## 値
```verse
Spatial  # Entity will be spatially loaded.
NonSpatial  # Entity will be non-spatially loaded.
Persistent  # Entity will be always loaded.
```
