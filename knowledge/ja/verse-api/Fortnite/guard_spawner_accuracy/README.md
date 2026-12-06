# guard_spawner_accuracy

> 要約: `guard_spawner_device.Accuracy` で、NPC が標的を撃つときの精度を決める列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used with `guard_spawner_device.Accuracy` to define how accurate the NPC is when it fires at targets.
guard_spawner_accuracy<public> := enum<open>:
```

## 値
```verse
Low  # Not accurate, missing most shots fired.
Moderate  # Somewhat accurate, hitting targets occasionally.
High  # Fairly accurate, hitting targets consistently.
VeryHigh  # Very accurate, hitting most shots fired.
```
