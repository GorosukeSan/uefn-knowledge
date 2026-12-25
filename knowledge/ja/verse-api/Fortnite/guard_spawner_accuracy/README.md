# guard_spawner_accuracy

> 要約: ガードの射撃がどれくらい当たるかを選ぶ値です。`guard_spawner_device`の`Accuracy`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 値の意味
| 値 | 当たり方 |
| --- | --- |
| `Low` | ほとんど外す |
| `Moderate` | たまに当たる |
| `High` | 安定して当たる |
| `VeryHigh` | ほとんど当たる |

詳細パネルの「命中率」（*Accuracy*）と同じ設定で、デフォルトは`Moderate`にあたる「中」です。

## 使い方
体力を変えずに難しさを調整できるので、人数や進み具合に合わせて切り替えるのに向いています。効くのは次に出るガードからで、もう出ているガードの腕前は変わりません。必ず出す前に入れます。

```verse
# 参加人数に合わせて、次に出るガードの当たりやすさを決める
SetGuardAccuracy(Spawner:guard_spawner_device, PlayerCount:int):void =
    set Spawner.Accuracy =
        if (PlayerCount <= 1):
            guard_spawner_accuracy.Low
        else if (PlayerCount <= 4):
            guard_spawner_accuracy.Moderate
        else:
            guard_spawner_accuracy.High
```

後から値が増える可能性のある`enum<open>`なので、`case`で分けるときは`_ =>`の場合も書きます。

ガードを出して追いかけさせるサンプルの全体は、[guard_spawner_device](../guard_spawner_device/README.md)にあります。

## 宣言
```verse
# Used with `guard_spawner_device.Accuracy` to define how accurate the NPC is when it fires at targets.
guard_spawner_accuracy<public> := enum<open>:
    # Not accurate, missing most shots fired.
    Low
    # Somewhat accurate, hitting targets occasionally.
    Moderate
    # Fairly accurate, hitting targets consistently.
    High
    # Very accurate, hitting most shots fired.
    VeryHigh
```

## 関連
- [guard_spawner_device](../guard_spawner_device/README.md)
- [guard_spawner_visibility_range_restriction](../guard_spawner_visibility_range_restriction/README.md)
