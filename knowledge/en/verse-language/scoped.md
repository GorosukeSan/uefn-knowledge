# scoped

> Summary: `<scoped {Module, ...}>` exposes a definition only to the named modules. It passes the type check and a UEFN build.
> Applies to: UEFN v44.10

## Syntax
```verse
X<scoped {b}>:int = 1
Y<scoped {b, c}>:int = 1
S<public> := scoped {b}
```

## Where it can be used
- Class and interface members, module-level definitions (constants, functions, types, modules).
- `class<scoped {b}>` for construction, `var<scoped {b}> X<public>` for write access.
- Not on struct fields (V3594).

## Rules
| Referencing from | Result |
|---|---|
| A named module (several allowed) | Passes |
| A child of a named module | Passes |
| The defining module | Passes |
| Any other module | V3593 |

| Code | Result |
|---|---|
| Unknown module `<scoped {nope}>` | V3506 |
| Something that is not a module `<scoped {some_class}>` | V3614 |
| Empty `<scoped {}>` | V3544 |
| `<public><scoped {b}>` together | V3543 |
| An internal module inside another module, `<scoped {b.c}>` | V3593 (`c` needs `<public>`) |
| `S := scoped {b}` inside a class | V3502 |
| On a definition inside a function | V3661 |

- You can name it first at module level, `S := scoped {b}`, then write `X<S>`. `S` is internal like any other definition, so mark it `S<public>` to use it from another module.
- It applies only to the definition it is written on. Members inside, and the modules around it, keep their own access.

```verse
# NG: V3593. Name is still internal
vault := module:
    item<scoped {auditor}> := class:
        Name:string = "key"

auditor := module:
    Read(Item:vault.item):string =
        Item.Name
```

- The v44.10 digest has no `<scoped` declarations, so the standard API offers no examples.
- Use it to show internals only to particular modules (tests or another feature).

## Observed behaviour
- A declaration `G<scoped{M}>():int` passes a UEFN build (v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

vault := module:
    # Only the auditor module can see this value
    Secret<scoped {auditor}>:int = 42

auditor := module:
    Read<public>()<computes>:int =
        vault.Secret
```

## Related
- [public](public.md) / [internal](internal.md) / [private](private.md)
- [Access specifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md)
