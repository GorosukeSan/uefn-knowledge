# Attach a Niagara effect to hands or head with Verse only

> Summary: How to show an effect on a player's body part that follows their movement, without preparing prefabs or items in the editor.
> Applies to: UEFN v44.10 | Confidence: Verified (the technique and the in-game behavior; the sample below itself is type-checked only)

## Problem / Background
You have one Niagara asset and want it on a player's hand or head. Spawning a component on the character only places it at the root, so it does not follow the bones.

## Solution
Put a `fort_ability_particle_system_element_span` into a `fort_template_ability` and `Use` it on the character entity.

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# How long the effect keeps running unless cancelled, in seconds
LongTime:float = 100000.0

# What one player is showing right now
hand_particle := struct:
    Body:entity
    Effect:fort_template_ability_effect

# The button turns a particle on the right hand on and off
hand_particle_device := class(creative_device):

    @editable
    Button:button_device = button_device{}

    @editable
    Particle:?particle_system = false

    var Showing:[player]hand_particle = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Button.InteractedWithEvent.Subscribe(OnPressed)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        # Stop the effects that are still running
        for (Player -> Current : Showing):
            Stop(Player)

    OnPressed(Agent:agent):void =
        if:
            Player := player[Agent]
            Asset := Particle?
            Body := Player.GetFortCharacter[].GetEntity[]
        then:
            # A new body after respawn does not have the effect yet
            if (Current := Showing[Player], Current.Body = Body):
                Stop(Player)
            else:
                Stop(Player)
                Start(Player, Body, Asset)

    Start(Player:player, Body:entity, Asset:particle_system):void =
        Element := fort_ability_particle_system_element_span:
            ParticleSystem := Asset
            ParticleAttachment := fort_ability_attach_socket.RightHand
            BeginTime := 0.0
            EndTime := LongTime
        Ability := fort_template_ability{}
        set Ability.AbilityElements = array{Element}
        Context := ability_context{}
        set Context.Instigator = option{Body}
        Used := Ability.Use(Body, Context)
        if:
            Effect := Used?
            set Showing[Player] = hand_particle{Body := Body, Effect := Effect}

    Stop(Player:player):void =
        if (Current := Showing[Player]):
            if (Current.Effect.AbilityComponent.Cancel[ability_ended{}]):
                Print("stopped")
            Remove(Player)

    Remove(Player:player):void =
        var Rest:[player]hand_particle = map{}
        for (Key -> Value : Showing, Key <> Player):
            if (set Rest[Key] = Value):
        set Showing = Rest

    OnPlayerRemoved(Player:player):void =
        Remove(Player)
```

Pressing the button shows a particle on the right hand, and pressing it again removes it. The effect follows the bone, so it stays on the hand while the arm moves and after a teleport.

Do not use `EndTime := Inf`: the effect ends at once. To keep it running, pass a long time and `Cancel` it when you want it gone. The character entity is replaced on respawn, so the device remembers which body it used and applies the effect again when the body changed.

### How to place it
1. Prepare one Niagara asset in the project. Verse cannot create the particle motion or colors.
2. Save the code to a file and build Verse.
3. Place hand_particle_device and one button in the level.
4. Set the button on Button and the asset on Particle.

### What was found
Building Verse after creating `NS_Foo` generates two names.

| Name | Type | Where to use it |
|---|---|---|
| `NS_Foo` | class derived from `particle_system_component` | add it to an entity |
| `NS_Foo_asset` | a `particle_system` value | the ability's `ParticleSystem`, a weapon's `MuzzleFlash`, and so on |

| Tried | Result |
|---|---|
| Head, `EndTime := 6.0` | Particles came from the head and disappeared after 6 seconds |
| Both hands, `EndTime := 100000.0` | Both appeared and followed arm motion and teleport; `Cancel` removed them |
| `EndTime := Inf` | Ends at once. With another 0.5 second `point`, it ends after 0.5 seconds |
| No `Instigator` | Still appears |
| `Use` on the player entity | Particles appear but `BeginUseEvent` never arrives. Use the character entity |
| Eliminated and respawned while active | Does not end at respawn; ends about 6 seconds later when the old entity is removed. The new body has no effect |

`BeginUseEvent` fires inside `Use`, then `AbilitySpanStarted` on the next frame. At the end come `AbilitySpanStopped` and `EndUseEvent`. With `Cancel`, all of this completes inside the call.

### Variations

#### Another body part
```verse
# fragment
ParticleAttachment := fort_ability_attach_socket.Head
```
There are seven: `Root`, `LeftHand`, `RightHand`, `Head`, `Chest`, `LeftFoot`, `RightFoot`. There is no waist (as of v44.10).

#### Disappear after a few seconds
```verse
# fragment
EndTime := 6.0
```
It ends by itself, so you do not have to stop it.

#### Change parameters while it runs
The ability has no way to pass User Parameters (public API as of v44.10). Add `NS_Foo{}` to a child entity of the character and write to the class's `var` instead. That version only attaches at the character root.

## Anti-patterns
- Not calling `Use` again on the new character entity after respawn ([PlayerEntity](PlayerEntity.md)).
- Particle direction follows the bone. An effect that goes up flew sideways when put on the head, so adjust the direction in the asset.
- A subclass of `fort_ability_point` or `fort_ability_span` also needs `Cancel<override>()<transacts>:void`, or it fails to compile (V3591).
- `fort_template_ability` cannot be passed to `AddItemAbility` of `fort_item_ability_component` (V3509). To tie it to an item, call `Use` and `Cancel` from the item's `ChangeEquippedEvent` ([CallOrder](CallOrder.md)).

## What was checked
- Type-checked (v44.10): the sample code.
- Verified in game (v44.10, one player): it works from Verse only, attaches to body parts, ends by time or `Cancel`, and `EndTime := Inf` ends at once.
- Checked one way only: a custom ability that derives from `ability` can be passed to `AddItemAbility`, but it did not start by itself on equip.
- Unverified: the button sample at runtime, how others see it, while sprinting, many at once, feet and chest.

## Related
- [PlayerEntity](PlayerEntity.md)
- [CallOrder](CallOrder.md)
- [fort_ability_particle_system_element_span](../../verse-api/Fortnite/fort_ability_particle_system_element_span/README.md)
