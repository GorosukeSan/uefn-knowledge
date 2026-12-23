# fort_ability_timeline_element_span

> 要約: アビリティのタイムラインで、区間にわたる要素の基底クラス。`Timeline` の要素を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_timeline_element_span<native><public> := class<concrete>((/Verse.org:)Timeline.timeline_element_span):
    @editable_number(float) {MinValue := option {0.000000}}
    var BeginTime<override>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    var EndTime<override>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BeginTime` `@editable` | `var BeginTime<override>:float = external {}` |  |
| `EndTime` `@editable` | `var EndTime<override>:float = external {}` |  |
