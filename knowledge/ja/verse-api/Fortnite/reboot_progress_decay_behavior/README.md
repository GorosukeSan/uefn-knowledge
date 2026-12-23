# reboot_progress_decay_behavior

> 要約: リブートの進行が時間とともに減衰する際の挙動を表す列挙型（`enum<open>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
reboot_progress_decay_behavior<public> := enum<open>:
    # Set a custom multiplier on the decay rate.
    CustomDecay
    # Instantly reset progress to zero.
    InstantReset
    # Use Battle Royale's decay rate.
    BattleRoyale
```
