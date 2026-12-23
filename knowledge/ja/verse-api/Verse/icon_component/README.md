# icon_component

> 要約: エンティティのアイコンを保持するコンポーネント（`has_icon` を継承）。`Icon` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Component that holds an icon for an entity.
icon_component<native><public> := class<final_super>(component, has_icon):
    var Icon<override>:texture = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Icon` | `var Icon<override>:texture = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
