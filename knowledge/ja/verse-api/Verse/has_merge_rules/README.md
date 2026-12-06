# has_merge_rules

> 要約: エンティティのマージに参加するコンポーネントが実装するマージルール用インターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Merge Rules Interface. Implemented by components that want to participate in entity mergeability checks.
has_merge_rules<public> := interface<unique>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AllowMergeInto](AllowMergeInto.md) |  |
| [OnMergeInto](OnMergeInto.md) |  |
