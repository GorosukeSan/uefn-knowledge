# client

> Summary: client
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/WebAPI`

## Declaration
```verse
client<native><public> := class<final><computes><internal>:
    Get<native><public>(Path:string)<suspends>:response
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Get](Get.md) |  |

## Notes
- Cannot be used from user code because of `<internal>`.
