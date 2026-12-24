# ai_description_attribute

> Summary: An attribute that explains a struct field to the AI that fills it in. In code you write `@ai_description("…")`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## How to use it
Use it in a struct you pass to `Prompt` on an [ai_session](../ai_session/README.md), for conditions that the field name alone does not convey.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Simulation }

quest_offer := struct:
    @ai_description("Title of the job, at most five words")
    Title:message

    @ai_description("From 1 to 5. Higher is harder")
    Difficulty:int
```

## Behavior and notes
It goes on fields. Putting it on the struct itself gives error V3596.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@attribscope_data
@customattribhandler
ai_description_attribute<public> := class<computes><internal>(attribute):
    Description<public>:string
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Description` | `string` | The explanation shown to the AI |

## Related
- [ai_session](../ai_session/README.md)
