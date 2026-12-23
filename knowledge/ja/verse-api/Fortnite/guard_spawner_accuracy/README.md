# guard_spawner_accuracy

> 要約: `guard_spawner_device.Accuracy` で、NPC が標的を撃つときの精度を決める列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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
