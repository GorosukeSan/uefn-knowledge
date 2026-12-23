# entity_prefab

> 要約: エディターで定義されたプレハブへの参照型。生成されたダイジェストコードだけが参照すべきものとされる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@predicts_compatible
# Reference type to editor defined prefab. Only generated digest code should reference this type.
entity_prefab<native><public> := class<computes><epic_internal>:
```

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }

Has(P:?entity_prefab):logic =
    if (P?) then true else false
```
