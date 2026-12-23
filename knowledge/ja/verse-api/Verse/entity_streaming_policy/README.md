# entity_streaming_policy

> 要約: エンティティのクライアントへのストリーミングモードを表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Entity client streaming modes
entity_streaming_policy<native><public> := enum:
    # Entity will be spatially loaded.
    Spatial
    # Entity will be non-spatially loaded.
    NonSpatial
    # Entity will be always loaded.
    Persistent
```

## 例
```verse
using { /Verse.org/SceneGraph }

Describe(P:entity_streaming_policy):string =
    case (P):
        entity_streaming_policy.Spatial => "spatial"
        entity_streaming_policy.NonSpatial => "non-spatial"
        entity_streaming_policy.Persistent => "persistent"
```
