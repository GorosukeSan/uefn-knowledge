# reboot_progress_decay_behavior

> Summary: How reboot progress drops when nobody is using the van.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Set it as `RebootProgressDecay` of a [reboot_van_device](../reboot_van_device/README.md). It decides how easily a reboot can be interrupted.

With `InstantReset`, stepping away once means starting over, which is hard on the team being attacked. To let progress drop gradually, choose `CustomDecay` and set the speed with `DecayRateMultiplier`.

```verse
# Progress drops only slowly after stepping away
set RebootVan.RebootProgressDecay = reboot_progress_decay_behavior.CustomDecay
set RebootVan.DecayRateMultiplier = option{0.5}
```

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

## Values
| Value | Meaning |
| --- | --- |
| `CustomDecay` | Drops at the speed set by `DecayRateMultiplier`. |
| `InstantReset` | Goes back to zero at once. |
| `BattleRoyale` | Drops at the Battle Royale rate. |
