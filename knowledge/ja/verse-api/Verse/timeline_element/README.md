# timeline_element

> 要約: タイムラインに追加できる要素の抽象クラス（`cancelable` を継承）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Timeline`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# Abstract definition of any element that can be added to a timeline.See timeline_element_point and timeline_element_span.
timeline_element<native><public> := class<abstract>(cancelable):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Order` `@editable` | `Order<native><public>:rational = external {}` | Defines how this element's behavior should be ordered along with other elements on the same timeline.Element Begin/Update functions are sorted in ascending orde |
