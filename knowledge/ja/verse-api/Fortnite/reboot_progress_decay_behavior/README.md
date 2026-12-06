# reboot_progress_decay_behavior

> 要約: リブートの進行が時間とともに減衰する際の挙動を表す列挙型（`enum<open>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
reboot_progress_decay_behavior<public> := enum<open>:
```

## 値
```verse
CustomDecay  # Set a custom multiplier on the decay rate.
InstantReset  # Instantly reset progress to zero.
BattleRoyale  # Use Battle Royale's decay rate.
```
