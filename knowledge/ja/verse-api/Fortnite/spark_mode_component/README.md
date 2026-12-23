# spark_mode_component

> 要約: Spark モードに対応するエンティティを管理するコンポーネント。通行不可地形に入るときや視覚的な混雑を避けるとき、エンティティを浮遊する火花に変える。常時有効化と開始・終了のイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# component to manage an entity that supports a Spark mode.
# Spark mode will transform the entity into a floating spark.
# The entity will enter `spark mode` whenever it enters impassable terrain or to reduce visual clutter.
spark_mode_component<native><public> := class<final_super><epic_internal>(component):
    # Automatic switching in and out of spark mode can be turned off, forcing spark mode always, by setting this value to true.
    var SparkModeAlwaysActive<public>:logic = external {}

    # Signaled when the Sidekick enters spark mode.
    BeginSparkModeEvent<native><public>:listenable(tuple()) = external {}

    # Signaled when the Sidekick exits spark mode
    EndSparkModeEvent<native><public>:listenable(tuple()) = external {}
```

- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SparkModeAlwaysActive` | `var SparkModeAlwaysActive<public>:logic = external {}` | Automatic switching in and out of spark mode can be turned off, forcing spark mode always, by setting this value to true. |
| `BeginSparkModeEvent` | `BeginSparkModeEvent<native><public>:listenable(tuple()) = external {}` | Signaled when the Sidekick enters spark mode. |
| `EndSparkModeEvent` | `EndSparkModeEvent<native><public>:listenable(tuple()) = external {}` | Signaled when the Sidekick exits spark mode |

## 注意点
- `<epic_internal>` のためユーザーコードからは使えない。
