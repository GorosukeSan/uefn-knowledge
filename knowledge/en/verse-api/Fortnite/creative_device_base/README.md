# creative_device_base

> Summary: Base class for creative_device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for creative_device.
creative_device_base<native><public> := class<abstract><epic_internal>(creative_object):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) (extension) | Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find any |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
