# children_streaming_policy

> 要約: 子エンティティのクライアントへのストリーミングモードを表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Child entities client streaming modes
children_streaming_policy<native><public> := enum:
```

## 値
```verse
Atomic  # Child entities are loaded atomically with their parent.
Discrete  # Child entities are loaded independently from their parent.
```
