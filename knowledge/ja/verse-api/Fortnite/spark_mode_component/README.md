# spark_mode_component

> 要約: サイドキック（Sidekick）が「宙に浮くスパーク」の姿に変わる仕組みを調べたり、固定したりするcomponentです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使いどころ
Sidekickは、通れない地形に入ったときや、周りがごちゃつくのを避けるときに、自動でスパークの姿になります。いつもスパークのままにしたい場合は`SparkModeAlwaysActive`を`true`にします。狭い迷路や、視界をふさぎたくない射撃戦に向いています。

```verse
KeepSpark(Sidekick:entity):void =
    if (Spark := Sidekick.GetComponent[spark_mode_component]):
        set Spark.SparkModeAlwaysActive = true
```

姿が変わる瞬間に演出を足すなら、2つのイベントを待ちます。自分で作って付けることはできないので、Sidekickのentityから`GetComponent`で取り出します。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SparkModeAlwaysActive` | `logic` | `true`にすると、いつもスパークの姿になります。 |
| `BeginSparkModeEvent` | `listenable(tuple())` | スパークになったときに届きます。 |
| `EndSparkModeEvent` | `listenable(tuple())` | 元の姿に戻ったときに届きます。 |

## 関連
- [sidekick_component](../sidekick_component/README.md)
