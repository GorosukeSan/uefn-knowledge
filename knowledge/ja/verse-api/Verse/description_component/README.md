# description_component

> 要約: エンティティの名前や説明などの詳細を保持するコンポーネント。`Name`・`Description`・`ShortDescription` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Presentation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Component that holds the details for an entity, such as name and description.
description_component<native><public> := class<final_super>(component, has_description):
    var Name<override>:message = external {}

    var Description<override>:message = external {}

    var ShortDescription<override>:message = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Name` | `var Name<override>:message = external {}` |  |
| `Description` | `var Description<override>:message = external {}` |  |
| `ShortDescription` | `var ShortDescription<override>:message = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
