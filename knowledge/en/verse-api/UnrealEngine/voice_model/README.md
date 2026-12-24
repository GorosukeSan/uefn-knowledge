# voice_model

> Summary: The voice an AI character speaks with. Choose one of the ready-made voices and give it to the `persona_component`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## How to use it
This gives a shopkeeper the calm voice of a narrator.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Simulation }

UseShopkeeperVoice(Persona:persona_component):void =
    if (Persona.SetVoice[moxie_voice{}]):
        Print("Voice changed")
```

`SetVoice[]` can fail, so call it in an `if` condition.

## Voices you can use
| Voice | Character | Pitch | Texture |
| --- | --- | --- | --- |
| `terns_voice` | Narrator | Low | Warm |
| `moxie_voice` | Narrator | Medium | Warm |
| `elmira_voice`, `guild_voice` | Refined | Medium | Warm |
| `nezumi_voice` | Glamorous | Low | Natural |
| `magnus_voice` | Glamorous | Medium | Natural |
| `helsie_midnight_voice` | Glamorous | Animated | Warm |
| `aura_voice` | Tough | Low | Natural |
| `halley_voice` | Tough | Medium | Natural |
| `brute_gunner_voice` | Cinematic | Medium | Natural |
| `clover_swift_voice` | Cinematic | Medium | Warm |
| `field_commander_voice` | Comic | Medium | Natural |
| `orin_voice`, `chase_voice` | Comic | High | Natural |
| `battle_gamer_mae_voice` | Whimsical | Medium | Warm |
| `munitions_master_voice`, `lexa_hexbringer_voice`, `sunspot_voice` | Whimsical | High | Warm |

`revolt_voice` is available too, but comes with no description (v44.10).

## Behavior and notes
- Some, such as `peely_voice` and `fishstick_voice`, cannot be created from your code. Doing so gives error V3593, so pick a similar one from the table.
- To give an NPC one fixed voice, choose it in *Voice Model* on the Persona modifier of its character definition. To choose it through an `@editable` on your own `component`, make an enum and map each value to a voice with `case`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# The persona voice used when converting text-to-voice
voice_model<native><public> := class<abstract><epic_internal>:
```

## Related
- [persona_component](../persona_component/README.md)
- [AI NPCs and conversations](../../../uefn/04_Gameplay_Platform/ConversationsAndPersonaNpc.md)
