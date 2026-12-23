# tick_events

> 要約: フレーム更新の離散的なフェーズを表すクラス。`PrePhysics`・`PostPhysics` などを購読できる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Describes discrete phases of a frame update. Subscribe to members of the tick_events object to run code before or after the physics system has updated your object, allowing you to affect or react to these updates.
tick_events<native><public> := class<epic_internal>:
    # Listen `PrePhysics` to run your code before the physics system has updated your object this frame.
    PrePhysics<native><public>:execution_listenable = external {}

    # Listen `PostPhysics` to run your code after the physics system has updated your object this frame.
    PostPhysics<native><public>:execution_listenable = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PrePhysics` | `PrePhysics<native><public>:execution_listenable = external {}` | Listen `PrePhysics` to run your code before the physics system has updated your object this frame. |
| `PostPhysics` | `PostPhysics<native><public>:execution_listenable = external {}` | Listen `PostPhysics` to run your code after the physics system has updated your object this frame. |

## 仕様
- UEFN 実機: 1 秒間の購読で `PrePhysics` と `PostPhysics` がそれぞれ 30 回。

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
