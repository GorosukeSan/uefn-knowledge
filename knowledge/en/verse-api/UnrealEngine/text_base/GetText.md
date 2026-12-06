# text_base.GetText

> Summary: Gets the text currently in the widget.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the text currently in the widget.
GetText<native><public>():string
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetText with the default / DefaultText := hello, and GetText on screen` → `default=[] defaultText=[hello] onScreen=[hello]`
