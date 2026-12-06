# creative_object_interface

> Summary: creative_object_interface
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
creative_object_interface<native><public> := interface<epic_internal>(positional, @available {MinUploadedAtFNVersion := 4300} has_tags):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetTags](GetTags.md) (extension) | Returns a queryable `tag_view` which can be used to query the tags on `CreativeObject`. |
| [GetPlayspace](GetPlayspace.md) (extension) | Returns the `fort_playspace` that `CreativeObject` belongs to. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
