# hive_stash_style

> Summary: What players see inside a [hive_stash_device](../hive_stash_device/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Set it as `HiveStashStyle` to decide how the stash looks before it opens and what the interaction text says. It changes only the look, so link a spawner as well if a teammate should come out.

You can also turn it around and let an enemy out of a stash that looks like `Loot`.

## Declaration
```verse
hive_stash_style<public> := enum<open>:
    Empty
    Loot
    Trapped
```

## Values
| Value | Meaning |
| --- | --- |
| `Empty` | Shows nothing and says `Break Open`. |
| `Loot` | Shows a chest and says `Break Open`. |
| `Trapped` | Shows a floating character and says `Rescue`. |
