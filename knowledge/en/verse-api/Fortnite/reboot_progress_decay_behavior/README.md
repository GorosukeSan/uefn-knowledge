# reboot_progress_decay_behavior

> Summary: reboot_progress_decay_behavior
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
reboot_progress_decay_behavior<public> := enum<open>:
    # Set a custom multiplier on the decay rate.
    CustomDecay
    # Instantly reset progress to zero.
    InstantReset
    # Use Battle Royale's decay rate.
    BattleRoyale
```
