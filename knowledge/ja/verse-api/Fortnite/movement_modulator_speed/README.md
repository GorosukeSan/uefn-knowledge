# movement_modulator_speed

> 要約: `movement_modulator_device.Speed`で、速度の効果の倍率と持続時間を設定するために使う。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used by `movement_modulator_device.Speed` to set the speed multiplier and duration of the speed effect.
movement_modulator_speed<public> := class:
    # The `SpeedMultiplier` value that is applied to the default speed of the affected agent on activation.
    # An agent under the effects of the device will not have the new value applied, if this changes.
    var SpeedMultiplier<public>:float = external {}

    # The time, in seconds, the speed effect lasts on the agent.
    var Duration<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SpeedMultiplier` | `var SpeedMultiplier<public>:float = external {}` | 起動時に、影響を受けるagentの標準の速度にかける`SpeedMultiplier`の値。この値を変えても、deviceの効果を受けている最中のagentには新しい値は適用されない。 |
| `Duration` | `var Duration<public>:float = external {}` | 速度の効果がagentに持続する時間（秒）。 |
