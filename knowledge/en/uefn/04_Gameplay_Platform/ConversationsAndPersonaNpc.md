# AI NPCs and conversations (Conversations / persona_component)

> Summary: For building, from Verse, NPCs that talk to players by voice, act on instructions and answer in text using `persona_component` from `/UnrealEngine.com/Conversations`. The persona is attached on the character definition side; Verse only reads, configures and connects it. It is an experimental feature (warning 2304), so it cannot be used on an island you publish. Passing a disallowed type to `Prompt` causes a runtime error.
> Applies to: UEFN v43.00 | Confidence: Partially verified (items checked in a live session are mixed with items from the digest and official docs; each section carries its own marker)

## Problem / Background
- `persona_component` is not something you attach with Verse's `AddComponent`. **It is attached automatically when you add a Persona Modifier to a Custom-type NPC Character Definition** (one persona per definition). Putting it on an ordinary entity (not an NPC) is unsupported and does not work.
- **If the NPC definition does not specify a Verse `npc_behavior`, `GetComponent[persona_component]` cannot be obtained from the spawned NPC's agent** (it neither fails nor responds; it just looks inert). The Persona Modifier alone is not enough (Partially verified (v43.00)).
- The persona settings (personality, voice, interruption rule) cannot be touched from the editor. Set them in Verse at start.
- A player can talk to a persona only when **the player's and the NPC's agents are in the same voice_channel** and `SetConversationTarget` has been done. If any of them is missed, it stays silent without failing.
- A `string` field in the response struct of `ai_session.Prompt` cannot be used.
- Constraints (official docs): voice chat is required, replies are in English only, `@experimental` (warning 2304, the island cannot be published), the Scene Graph experimental features and LLM conversation must be enabled in project settings, and the LLM session (conversation memory) is cleared every round.
- Language model used: the v44.00 release notes announce that the default model for Conversations became `gemma-4-26b-npc-v1`. The same release notes announce that Gemini 3.1 Flash-Lite will end service on 2027-02-28. An island using a setting that specifies the model should move to the default model before then. Where the model is chosen and how reply quality differs are Unverified.

## Solution

### 1. Spawn the NPC and "read" the persona
- Spawn the NPC with `npc_spawner_device.SpawnAt(position)` (set the spawner not to spawn on its own: disabled at game start, spawn off on enable, timer off, limit 1). Find the spawner **by Verse tag**, not by an `@editable` device reference (`FindCreativeObjectsWithTag` → cast to `npc_spawner_device[]` → nearest within a radius; section 6 of [NpcSpawnerDevices](NpcSpawnerDevices.md)).
- **Do the persona retrieval and conversation wiring on the NPC behavior (`npc_behavior`) side** (the shape of the official sample). Reading `GetEntity[].GetComponent[persona_component]` inside `OnBegin` reliably gets it. Reading it from outside with `NpcAgent.GetComponent[persona_component]` from the pedestal component tends to fail depending on timing and on whether a behavior exists (Partially verified (v43.00): an NPC without a behavior cannot have any component read from outside).
- Division of roles: pedestal component = settings such as `Spawner` / `TalkRadius`, `SpawnAt` at round start, remembering the spawned agent, hooks that derived classes override (ready, approached, left). Behavior = obtaining the persona, `ApplyTo` for the pedestal entity's personality / voice / interruption components, creating the agent_group / voice_channel and `AddChatChannel`, watching TalkRadius, calling the hooks, and cleaning up when it disappears (`defer`).
- How the behavior finds the pedestal that spawned it: from `GetEntity[].GetSimulationEntity[].FindDescendantComponents(pedestal type)`, take the one whose remembered agent matches `GetAgent[]` (`Owns[agent]`). `OnBegin` can start before `SpawnAt` returns, so wait briefly in 0.1 s steps until it is found.

```verse
# fragment: skeleton of the behavior side (FindPedestal / ApplyProfile are your own functions on the pedestal component side)
persona_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if (NpcEntity := GetEntity[], NpcAgent := GetAgent[], Persona := NpcEntity.GetComponent[persona_component], Simulation := NpcEntity.GetSimulationEntity[]):
            MaybePedestal := FindPedestal(Simulation, NpcAgent)      # wait for the pedestal with Owns[NpcAgent]
            if (Pedestal := MaybePedestal?):
                ApplyProfile(Pedestal.Entity, Persona)              # apply the pedestal's personality, voice and interruption
                # create the channel from 3 → Pedestal.NotifyNpcReady → loop { watch who approaches }. Clean up with defer
```
- Spawn at round start (`fort_round_manager.SubscribeRoundStarted`), and do not respawn if the previous round's NPC is still `GetFortCharacter[].IsActive[]`. At round end (`SubscribeRoundEnded`) clean up the channel and the conversation partner (the LLM session is also cleared per round).

### 2. Choose settings by swapping derived components
- Personality: `Persona.SetPersonality[TextMessage(string)]` (`<decides>`; Print on failure). The string is `@editable`.
- Voice: `Persona.SetVoice[voice_model]` (`<decides>`). Use the `voice_model` subclasses in the digest such as `moxie_voice{}` / `elmira_voice{}` / `orin_voice{}` / `halley_voice{}` / `terns_voice{}`.
- Interruption: `set Persona.PromptInterruptionRule = persona_interruption_rule.IgnoreUntilFinished | InterruptOnPromptStart | InterruptOnResponseStart`.
- Choose "which voice" and "which rule" not with an enum `@editable` but by attaching one subclass of the abstract `voice_profile_component` / `interrupt_profile_component` to the pedestal entity. Apply it to the NPC-side persona with `ApplyTo(Persona)` from the pedestal's component (the NPC and the pedestal are different entities, so read the pedestal side with `GetComponent` and pass it).

### 3. Creating the conversation channel (the official procedure)
```verse
# fragment: excerpt of pedestal component methods (Entity / Group / Channel / Persona / NearbyPlayers / SaySubscription are fields of the pedestal component)
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /UnrealEngine.com/Conversations }

npc_member_info := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

# When the NPC is ready (once)
Setup(NpcAgent:agent, Persona:persona_component):void =
    Group := agent_group(npc_member_info){}
    Channel := voice_channel(npc_member_info){Name := TextMessage("NPC"), Group := Group}
    NpcJoined := Group.AddMember(NpcAgent, npc_member_info{})      # make the NPC a member too
    if (Simulation := Entity.GetSimulationEntity[]):
        Added := Simulation.AddChatChannel(Channel)                # register with the simulation
    set SaySubscription = option{Persona.CommitSayEvent.Subscribe(OnSaid)}

# When a player approaches
OnPlayerNear(Player:player):void =
    Joined := Group.AddMember(Player, npc_member_info{})
    Player.SetConversationTarget(Persona, Channel)

# When they leave
OnPlayerAway(Player:player):void =
    Player.ClearConversationTarget()
    Left := Group.RemoveMember(Player)

# Round end / OnEndSimulation
Release():void =
    for (Player : NearbyPlayers):
        OnPlayerAway(Player)
    LeftNpc := Group.RemoveMember(NpcAgent)
    if (Simulation := Entity.GetSimulationEntity[]):
        Removed := Simulation.RemoveChatChannel(Channel)
```
- For approach and leaving, compare the distance between the NPC's `GetFortCharacter[].GetTransform().Translation` and each player every 0.25 s and pick up only changes with a `[player]logic` (there is no event that reports proximity). You can also put the shared detector from [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md) on the pedestal and use `PlayerEnteredEvent` / `PlayerExitedEvent`.
- The NPC's speech is `CommitSayEvent:listenable(tuple(?agent, message))`, and who spoke to it is `StartHearEvent:listenable(agent)`.
- For an NPC that only talks (does not take questions), skip `SetConversationTarget` and use `Persona.PromptToTalk[TextMessage(instruction), Channel]`. It fails (`<decides>`) if the persona is not in the channel or is blocked by the interruption rule.

The next example also uses the experimental feature. It can run in a session, but an island that contains it cannot be published (warning 2304), so keep it in a prototype project. The code is type-checked only; whether the NPC actually speaks is not verified.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/AgentGroup }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Chat }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

npc_line_member := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

NpcChannelName<localizes>:message = "NPC"

GreetInstruction<localizes>:message = "Say a short greeting"

# A talk-only NPC: create the channel and prompt it to speak once
npc_greeting_component<public> := class<final_super>(component):
    Group:agent_group(npc_line_member) = agent_group(npc_line_member){}

    var MaybeChannel:?voice_channel(npc_line_member) = false
    var MaybeNpc:?agent = false

    # Called by the NPC behavior once it has the agent and persona
    Greet(NpcAgent:agent, Persona:persona_component):void =
        # Leave no old channel behind when called again for a respawned NPC
        Release()
        Channel := voice_channel(npc_line_member){Name := NpcChannelName, Group := Group}
        # The NPC has to be a member too
        Group.AddMember(NpcAgent, npc_line_member{})
        set MaybeNpc = option{NpcAgent}
        if (Simulation := Entity.GetSimulationEntity[]):
            Simulation.AddChatChannel(Channel)
        set MaybeChannel = option{Channel}
        # Fails if the interruption rule blocks it
        if (Persona.PromptToTalk[GreetInstruction, Channel]):
            Print("[npc_greeting] started talking")
        else:
            Print("[npc_greeting] could not talk")

    OnEndSimulation<override>():void =
        Release()
        (super:)OnEndSimulation()

    Release():void =
        if (NpcAgent := MaybeNpc?):
            Group.RemoveMember(NpcAgent)
        set MaybeNpc = false
        if:
            Channel := MaybeChannel?
            Simulation := Entity.GetSimulationEntity[]
        then:
            Simulation.RemoveChatChannel(Channel)
        set MaybeChannel = false
```

For a talk-only NPC, this is a whole component. It registers the channel, calls `PromptToTalk`, and removes the channel and the member in `OnEndSimulation`. Call `Greet` from the behavior side.

### 4. Connecting speech to gameplay (RegisterAction)
```verse
# fragment: Persona is an already obtained persona_component, OnFollow is your own handler
order := struct:
    Accepted:logic = true          # the content is not used; being "selected" is what matters

Session := Persona.GetAISession()
Binding := prompt_binding_definition{Name := TextMessage("follow"), Description := TextMessage("Use when asked to follow")}
Subscription := Session.RegisterAction(Binding, false, order, OnFollow)   # cancelable. Cancel in OnEndSimulation
```
- The callback of the action the AI chose from the utterance is called. Make the speaker remembered via `StartHearEvent` the one to follow.
- Movement uses `npc_actions_component.NavigateTo(MakeNavigationTarget(Agent), ?ReachRadius := 250.0)` / `StopNavigation()`, common to all NPCs. Jump and emote are `guard_actions_component.Jump()` / `PlayRandomEmote()` (guard type only; they do not work on Custom types).
- Write the movement loop as `race { StopSignal.Await() / loop { NavigateTo … } }`, and on "stop" do `StopSignal.Signal()` → `StopNavigation()`.

### 5. Getting answers as text (pass a type to Prompt)
```verse
# fragment: Persona is an already obtained persona_component, Question is the question string
EmptyText<localizes>:message = ""
answer := struct:
    Answer:message = EmptyText     # string is not allowed

Result := Persona.GetAISession().Prompt(TextMessage(Question), answer)
if (Reply := Result.GetSuccess[]):
    Print(Reply.Answer)
else if (Error := Result.GetError[]):
    Print("The AI could not answer")
```
- The types allowed in the response struct are **only numbers, `message`, `logic`, enums, `agent`, and structs / arrays of those** (`string` is not allowed). The same applies to the output type of `RegisterAction`.
- **Passing any other type still passes the type check.** At the call it becomes an unrecoverable runtime error (`ErrRuntime_Internal … Structured data request failed - Disallowed type`) and all Verse in the session stops. It happened when passing `string` to `Prompt` and an ordinary class to `RegisterAction` (Partially verified (v43.12): once each. We have not yet confirmed that allowed types work).
- `Prompt` is suspends. `spawn` it from the handler and avoid asking twice with an in-progress flag plus `defer`.

### 6. Summary of limits (v43.00)
| Item | Content |
|---|---|
| Publishing | `@experimental` → an island that uses it cannot be published (warning 2304). Works in sessions and while editing |
| Prerequisite settings | Enable the Scene Graph experimental features and LLM conversation (Conversations) |
| Audio | Voice chat is required. Replies are in English only |
| Memory | The LLM session is cleared every round |
| Number of personas | One persona per character definition. Cannot be added in Verse |
| Settings | Personality, voice and interruption cannot be touched from the editor. Set them in Verse |

### 7. Models, voice, parental controls and reporting (official docs; not observed in a live session)
- Response text is produced by `gemma-4-26b-npc-v1` hosted by Epic (Google's Gemma 4 26B A4B tuned for NPC conversation), and Eleven v4 Turbo turns it into voice. The official page announces that from 2027-03-01 every island using conversations will be on this model.
- A safety layer and filters sit on top of the model so that it follows Fortnite's developer rules. Responses are English only.
- To talk with the AI feature, a player needs AI features (voice and text) allowed in parental controls, either from the parental controls in the main menu or from the child's Epic account settings. For a child with a Cabined Account, the parent must finish the account setup first. Design the island flow assuming players without permission cannot talk.
- Players can report what an AI character said from the sidebar → Report → Submit a Report → Conversational AI.
- Voice audio is sent securely to the language model and used for the response. Epic does not store player audio, and transcripts are not stored or used for training unless reported. Only when reported is the text log of the exchange passed to Epic to improve safety measures.

## Anti-patterns
- Attaching `persona_component` to an entity that is not an NPC (unsupported; does not work).
- Not specifying a behavior (`npc_behavior`) on the NPC definition (Verse cannot read any component of the NPC, and the persona is judged to be "missing").
- Putting a `string` field in the response struct of `Prompt` (use `message`).
- Forgetting to put the NPC's agent into the `agent_group` (adding only the player does not make the NPC a conversation partner). Do not forget `AddChatChannel` either.
- Holding the NPC spawner as an `@editable` device reference (there are cases where it cannot be set from MCP or is not saved; find it by tag).
- Carrying approached players across rounds without `ClearConversationTarget` / `RemoveMember`.
- Making "which voice" an enum or string `@editable` (it does not map directly to the digest's `voice_model` subclasses; choose with a derived component).

## Related
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
- [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [ApiVersionMigration](ApiVersionMigration.md)
