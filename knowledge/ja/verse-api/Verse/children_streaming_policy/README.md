# children_streaming_policy

> 要約: 子エンティティのクライアントへのストリーミングモードを表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Child entities client streaming modes
children_streaming_policy<native><public> := enum:
    # Child entities are loaded atomically with their parent.
    Atomic
    # Child entities are loaded independently from their parent.
    Discrete
```

## 例
```verse
using { /Verse.org/SceneGraph }

IsTogether(P:children_streaming_policy):logic =
    case (P):
        children_streaming_policy.Atomic => true
        children_streaming_policy.Discrete => false
```
