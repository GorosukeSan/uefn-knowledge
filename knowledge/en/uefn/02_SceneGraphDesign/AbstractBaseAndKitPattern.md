# Abstract base component + Kit (derived) pattern

> Summary: Put the "frame" of a feature (flow, lifecycle, cleanup) in an abstract base component, and have derived components (Kits) supply the differences as protected abstract methods. Express differences in behavior not with an enum but by which derived component is attached. This is the central pattern shared by several real projects. One hole is the guideline; with two or more differences, split components as in section 8.
> Applies to: UEFN v43.00 | Confidence: Partially verified (each section gives its own confidence)

## Problem / Background
- Switching modes with an enum or an @editable choice piles up branches in the base, and every new kind needs a Verse change.
- If each feature is written in a different way, the range that AI or people can rearrange in the editor gets narrower.

## Solution

### 1. The base is `class<abstract><final_super>(component)`; differences are abstract methods
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

loop_component<public> := class<final_super>(component){}

step_base_component<public> := class<abstract><final_super>(component):
    @editable
    Order<public>:int = 0

    # the hole that derived classes fill (template method)
    RunStep<protected>(Loop:loop_component)<suspends>:void

    # the common flow held by the base; it calls the hole
    Execute<public>(Loop:loop_component)<suspends>:void =
        RunStep(Loop)

wait_step_component<public> := class<final_super>(step_base_component):
    RunStep<override>(Loop:loop_component)<suspends>:void =
        Sleep(3.0)
```
(type-checked, v44.00)
- Typical holes: build a view / build a widget / return the input mode / return the footprint of a spawned object / create and place a spawned object / decide the holder / run while equipped / run a step / wait for failure / decide the target / assemble the body / move / handle a player entering.
- `<final_super>` on the derived side may or may not be added. At runtime in v43.00, two derived components of the same base were attached to one entity regardless of it (Partially verified (v43.00)). "One derived component per entity" is not guaranteed by the type, so protect it with a comment on the base and with how the level is assembled (section 2b of [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)).
- Define a **contract** for each hole: "waiting for failure does not return until it fails", "a move does not return until it arrives", "if target selection fails, there is no target". The contract keeps the central loop simple.

### 2. Express differences by swapping components and by the shape of the entity tree, not by an enum
- The difference between "triggered by an item" and "always active" is whether you attach the item Kit's component or the player Kit's component.
- To change behavior by condition, place components with different settings on each node.
- To add a mode, just add the mode's entity, node and transition; no Verse is rewritten.
- If you build through MCP / Python, this component-swapping approach is easier to automate than an editor-only "instance of an inherited class as @editable" (section 7 of [EditableDesign](EditableDesign.md)).

### 3. Combine with a two-axis Kit
The central component knows nothing about the contents and delegates to abstract components on the same entity.
| Center | Axis 1 (one) | Axis 2 |
|---|---|---|
| Aiming | How to aim (`FindAim<decides>`) | Reactions (several allowed: damage, color, ...) |
| Path | Appearance (`BuildBody`) | Way of moving (`Travel<suspends>`) |

Make cooperation between different features work just by attaching components (for example, attach a marker component to a path's body and the aiming feature follows it).

### 4. Add actions by composition with child components
Create one "origin" for interact, purchase, schedule and similar, and have the actual work call the descendants' action base components. A new action is added just by adding a child component ([EventHubAndActionPlugins](EventHubAndActionPlugins.md)).

### 5. Add kinds with an interface and a factory (when not using components)
When you want to separate kinds with runtime objects rather than components, define `Show(P)` / `AwaitFinished(P)<suspends>` and so on in an `interface`, and return the implementation from a `case` in `Create...(Type)`. State in a comment that "a new kind is added by adding a class that implements this interface".

### 6. Make the body of the behavior a `class<unique>` runner instead of a component
When the same behavior (such as one player's operation) is used from two components, an "item version" and an "always-on version", move the contents into a `class<unique>` runner (it takes the settings / a Listener interface / a Host entity / an Agent and does `Run()<suspends>`). Stopping is done by the caller's `race` and `defer`.

### 7. Choosing access specifiers
| Target | Specifier |
|---|---|
| Helper extension functions inside a feature | `<internal>` (also visible from the Kit submodules of the same System) |
| Holes that derived classes implement | `<protected>` (abstract) |
| State | `<private>` (to expose read only, `var<private> X<public>`) |
| Editor-exposed settings | `<public>` + `@editable` |
| Components | `<final_super>` by default |
| Classes created only at runtime | `class<unique><internal>` (only the constructor is internal, the type stays public; see section 6 of [01_VerseLanguage/AccessSpecifiers](../01_VerseLanguage/AccessSpecifiers.md)) |

### 8. Inheritance only one level deep. Split "what" from "when / for whom" into separate components (composition) (Unverified)
The one level abstract base to concrete is used in section 1. Avoid more levels (abstract to abstract to concrete), and avoid putting the flow in the base and making derived classes fill several protected hooks; replace them with the following. The type checker accepts this design, but it was not checked in the editor.
- **Behavior component + grant component**: for abilities, the ability component's derived class holds only `RunFor(Agent:agent)<suspends>:void`. "To everyone at start", "to the item's holder" and "while a condition holds" are each decided by a grant component placed on the same entity. The behavior component does not know how it is granted. Do not split modes by inheriting an "item base" or an "input base".
- **A per-player view is a field, not a base class**: a component that creates a view entity per player does not inherit an abstract attachment base; it holds a part that manages views as a field and creates ordinary-component views under the slot (see [PerPlayerEntityPattern](PerPlayerEntityPattern.md) approach C).
- **Do not make receivers implement a listener interface**: pass a callback (a function value) or a `listenable` rather than having the receiver implement an interface and register. For public events use "a private `event` + a public `MakeProxyListenable`" (see section 3 of [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)).
- The runner in section 6 follows the same idea: move the contents out of the component and call them from a component that can be attached and detached.
- The abstract base in section 1 is only for when you make people write exactly one piece of content. If there are two or more differences, split components per axis (the two-axis Kit of section 3).

### 9. A component that must be told a place or kind becomes "abstract + one derived class per place" (Partially verified (v43.10; checked in game after swapping the placement))
- A generic component that lets you pick a place with something like `@editable Area` causes forgotten settings and hard-coding. Example: a component hard-coded "return to zone A" on closing, so instances placed in zone B were also sent back to zone A when closed.
- Make it an abstract class holding only the mechanism, and declare the function that returns the place without a body. What you place is a derived class per place (for zone A, for zone B), and the derived class also returns the destination.
- By the same idea, list "things called in pairs (attach then detach)", "empty string = unset", "hand-typed string IDs" and "missing cases after adding an enum value", and prioritize by "size of damage x ease of forgetting".
- Migrate in two stages. First half: add the derived classes (the base can still be placed), then swap placements via MCP. Second half: make the base `<abstract>` and remove `@editable`. For the steps see section 6 of [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md).

### 10. The base holds only the common flow and does not branch on the kind of derived class (Build-verified (v43.10))
- Examples of fixes: a base that branched by casting to tell derived kinds apart became a hook that derived classes override. A base that asked at runtime for "a value the derived class fixes with `<final>`" and branched on it (a check like "is this a screen you can operate") moved to an intermediate derived class that manages ordering, leaving the base with an empty hook and the common processing only. A base body that every derived class had overridden became a declaration only.
- Automatic detection (the base knows derived names / branching on a value the derived class decides / a member used by only one derived class / overridden by all derived classes / an `@editable` nobody reads) only gives leads. Even if all derived classes override it, the body is alive if they call `(super:)`. A setting "nobody reads" may be read by the owner side. Two fields that looked duplicated were sometimes both used for different purposes (judge by reading the placed values via MCP).

### 11. Make state-specific subclasses so the mode-switch setting disappears (Build-verified (v43.10))
- Rather than "one component that switches modes by a setting", line up "subclasses where the component itself represents the state" (for example, one derived class per way of hiding a HUD). No `@editable` is needed, and misplacement drops. You may keep one `@editable` version for places where you want to change settings (flexible version / fixed version).

## Anti-patterns
- Putting an enum `Mode` in the base and writing every kind in a `case`.
- Stacking inheritance two or more levels deep, such as abstract to abstract to concrete. Adding protected hooks to the base flow and making derived classes fill them (subscribe to an event, or split into another component on the same entity).
- Passing values between abstract hooks through `var Pending...` and depending on the order in which the base calls the hooks (it breaks easily when the base flow changes). Pass values between hooks by arguments and return values. Unverified (the fragility is an inference).
- Writing `<private>` meaning to override, which mismatches the base's `<public>` and becomes a different method (no error, and it is never called).

## Related
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [EditableDesign](EditableDesign.md)
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [01_VerseLanguage/AccessSpecifiers](../01_VerseLanguage/AccessSpecifiers.md)
- [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
