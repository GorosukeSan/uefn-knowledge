# tag

> Summary: A base type used for tagging objects in order to hierarchically evaluate an objects classification.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# A base type used for tagging objects in order to hierarchically evaluate an objects classification.
tag<native><public> := class<abstract><castable>:
```

## Behavior in the editor
- v44.00: `Cast an instance of a child class held as a tag to the parent class and to another class` → `castToParent=ok castToOther=fail`
