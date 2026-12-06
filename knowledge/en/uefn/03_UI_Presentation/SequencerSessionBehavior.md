# Why sequencer cutscenes break in a session

> Summary: A collection of causes for "correct in the editor, broken in a session" when you build a long cutscene in the Sequencer (Level Sequence) and play it with a sequence device. Covers how tracks end, spatial loading, drift between separate devices, standard prefab visibility, cleanup of objects the sequence shows and hides, and floods of `LogMovieScene` messages.
> Applies to: UEFN v43.12 | Confidence: Partially verified (marked per item; items that are only guesses are labeled Unverified)

## Problem / Background
- The client builds the picture from the playback position sent by the server and the keys in the sequence. On late joins, mid-way stops, part boundaries and outside spatially loaded areas, keys are not passed or are passed late.
- Editor playback and a session are different things (Gameplay Events, Character Device animation, visibility tracks and so on behave differently).

## Solution

### 1. Tabulate and check how tracks end (RESTORE_STATE / KEEP_STATE / FORCE_*) (Partially verified (v43.10 to v43.12, live session only; more than 10 cases))
- With the default "restore", the original state shows for an instant at the section boundary. Examples: a PP BlendWeight returns to 0 at the end of the section and the darkness vanishes for one frame; a multiply opacity returns and leftover particles show for an instant; a red sky vanishes abruptly at the end; a giant character crosses the center during the few frames where parts overlap.
- Rules:
  - (a) Make the last value of a section the same as the start of the next section.
  - (b) Use KEEP_STATE for state you do not want restored.
  - (c) For tracks designed to restore, make the value after restoring equal to the first frame of the next track.
- A part section inside a parent sequence is "keep state", so it stays shown even in another part (a closing part and so on). Tabulate the completion behavior for every track.
- The "restore state" at completion and a separate reset playback are dispatched from parent to child, so the reset can come first and the restore after. A late joiner remembers the "visible" state, so it returns to visible and stays after the closing `Stop()`. Play the reset late at the end, and play it before the main sequence at the start and at resync (Unverified: a guess identified from the code and sequence settings; not checked on real multiplayer).
- Objects that the sequence shows and hides may not return with `Stop()` alone. Stop them one player at a time, or use `ForceRestoreState`. Do not rely only on the sequence's hide key (a mid-way stop or leave never reaches the key); **also hide from Verse at the end**.

### 2. Spatially loaded actors miss keys or appear with their default look (Unverified: a reading of several cases; there is a counterexample)
- A spatially loaded (`Is Spatially Loaded`) actor is not loaded on the device while you are not nearby, and the visibility key passes in the meantime. When it is loaded later, it appears with the level default (shown / hidden). Symptoms: last lap's floor remains on the second lap; for only 1 to 2 frames right after moving to another zone, an object with a default of shown is visible; the effect does not appear for particular people; "restore" does not reach and black text remains.
- Countermeasures: (1) always load objects the cutscene shows and hides (`is_spatially_loaded=False`), (2) set the level default to "hidden in game", (3) make a sequence in which the first frame of the next part equals the last value of the previous part (5).
- **Counterexample**: turning off spatial loading for several hundred floor pieces did not fix what remained on the second lap. Do not write that it worked. If the load settings of parent and child disagree, validation fails.
- Turn off `Is Spatially Loaded` for objects referenced from Verse (Unverified).

### 3. Standard prefabs (rocks, cliffs, building props) ignore sequence visibility and materials -> Prop Manipulator (Partially verified (v43.00 to v43.10, live session only))
- For standard building props (Static), neither the Visibility track nor an `overrideMaterials` swap works during a session (they change only in the editor). To hide and show them, use the Prop Manipulator device's Hide Props / Show Props.
- Do not use zone mode (`AffectAllObjectsInAZone`), because other props in the range also disappear; register them explicitly under "additional props to manipulate".
- Operational traps: (a) Gameplay Events keys on a sequence cannot be keyed by MCP or Python (key them by hand). (b) If you start midway while debugging, the Hide key is never passed and the prop stays shown -> do not rely on keys; look at the playback position every 0.5 seconds and instruct "Hide if playing and time > threshold, otherwise Show", and re-instruct on state change and every 5 seconds. (c) A trigger placed on the path of a moving object is touched by the player and sounds -> place it underground and set it not to sound on touch.
- Even for your own placed objects that are not standard prefabs, there are cases where a visibility track works in the editor but not in a session (a visibility key on a binding directly under the sequence; keys inside a subsequence did work in a session; the reason is undetermined). Make **confirmation in a session part of the definition of done** for visibility switching.

### 4. Gameplay Event (event channel) keys (Partially verified (v43.10 to v43.12))
- Key times cannot be read or moved from Python. Read them from the name table of the `.uasset` and the EventChannel time (800 ticks = 1 frame).
- They do not fire in editor playback (nor does shaking via Camera Shake Source). As a result, a Disable keyed outside a section does not fire and some ranges stay enabled. For a range with "pin players inside range" true, it traps them; with false, they leak out and keep being flung upward.
- Deciding the progress stage by the **count** of cues is off by one (some parts have no cue, and a cue of the same name fires in two places). Refer to each stage's start trigger by name and only move forward.
- The Cut end's Can Blend (smoothly returning to the player camera) and the choice of "which value" on a Niagara value track also cannot be touched from Python. List them from the start in your ledger as "work to ask a human to do" (Partially verified (v43.12): the result of one attempt to touch them from Python).

### 5. A camera on a separate sequence device drifts a few frames from the main sequence -> boundary copy sequences (Unverified: the mechanism of the drift is a guess; the look after creating them was not checked)
- The cut camera and the main sequence run on separate devices. If the camera crosses the boundary first, the camera shows the next zone while the main sequence is still on the last frame of the previous part, so a place with nothing placed shows for one frame. In the opposite direction, objects that had returned to the value left at the end of the previous part were shown.
- Countermeasure: overlap the first few frames of the next part as "a copy of the next part's first-frame values" and the last few frames of the previous part as "a copy of the final-frame values". Generation is three Python steps: "read the boundary value differences -> create -> verify". Recreate them if you change the original boundary values.
- For the preliminary value reading, if another sequence is open in the Sequencer you read its preview values. Close the Sequencer before saving too ([AnimationAndSequencerPython](AnimationAndSequencerPython.md)).
- To play a separate camera sequence only for participants, use visibility (Instigator's Team) and `ForceRestoreState`. The camera of a player elsewhere does not change, but it drifts from the time on the cutscene side (1 in [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)). `ForceRestoreState` can also return objects shown only during the cutscene (background characters and so on) to their original hidden state at the end.

### 6. Positions and Niagara values written every frame from Verse become steps. Keep smoothness on the client side (the position item is Unverified: a reading from the mechanism; the Niagara item is Partially verified (v43.10, live session only))
- When several hundred floor boards were moved from sequence placements to Verse (server side) and their positions written every frame, each client received them only at the network interval with no interpolation, so a short movement (rising in 2 frames) looked jerky. Return position movement to the Sequencer (interpolated on each client) and keep Verse to discrete operations such as turning visibility on and off.
- There are also reports that a glowing variant whose visibility toggles for only 10 frames does not glow red, and that a motion of "scale 0.01x to original over 0.01 seconds" does not appear. A very short visibility toggle may not reach the screen.
- Niagara User values behave the same (7 in [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)).

### 7. Changing the parent makes world-space keys read as relative and jump (Partially verified (v43.10, editor only))
- After moving a pillar under a different parent, the world coordinates in the sequence's Transform keys were read as relative and it jumped far away. For measuring, "measure relative to the parent in the Sequencer".
- Even with no keys, the initial value of a Transform track can decide the position. Do not write "same position with no keys"; check where the position comes from (key / initial value) for each part.
- Attachments on a socket (a microphone and so on) do not disappear when the parent's visibility is turned off. In a sequence that shows the parent, put the same key on the attachment. For an attachment that is not attached (with its own Transform key), re-enter the same key when you change the parent's position key.

### 8. Cutscenes that show and hide many actors (Partially verified (v43.10 to v43.12))
- For a setup that shows several hundred floor tiles and their glowing variants all at once with visibility keys, bind at folder level and prepare a reset key (everything hidden at frame 0) that restores them even on interruption (leaving midway, Stop).
- Values changed in bulk from Python may not be marked dirty and may not be saved (6 in [AnimationAndSequencerPython](AnimationAndSequencerPython.md)).

### 9. Building a long countdown cutscene into the main sequence (Unverified: implemented and built only)
- For a request to play narration from more than a minute before the start, shift the main sequence's subsequences back by the lead amount and put the narration at the head. Do not fix the Verse that looks at elapsed time; make the cutscene position "elapsed + LeadSeconds".
- Provide an entry for the lead, `PreRoll(SequenceTime)` (plays the cutscene and music, not the camera), and when the start notice arrives do not replay if the position difference is within 1 second. Frames on the Sequencer are larger than frames in Verse, logs and debugging by the lead amount, so write the correspondence in your notes. The "cutscene playing" flag also goes up early, so watch other features that look at it (such as switching to first person).

### 10. Starting a dance in sync with the main sequence's clock (Unverified: only the formula; the final sync in game was not checked)
- In a method that plays the animation directly on the pressing player's character, deciding the start position with `GetPlaybackTime` of a subsequence (which just runs from 0 at the start of its section) drifts. Use the playback seconds of the main sequence (whose position jumps at every late join and resync) as the basis, with the start position `(current seconds of the main sequence - sync anchor seconds) mod loop seconds`. The anchor is the frame at which that dance starts in the main sequence, converted to seconds.
- A puppet method (moving a separate object with the sequence) joins midway on each player's own screen, so everyone lines up.
- How to choose against the "record the elapsed time at section start" method in 9 of [CharacterAnimationPlayback](CharacterAnimationPlayback.md): the former if the main sequence's playback seconds are trustworthy, the latter if you do not use the main sequence.

### 11. Client log that keeps growing after the cutscene ends (Unverified: cause not identified)
- After the cutscene ends, `LogMovieScene: Refusing to update an unobservable sequence!` kept appearing every frame in the client log (thousands of lines in 10 seconds, growing with every playback). The camera stop, the order of stopping the music, the late-join door's sequence and the test board were not the cause. The remaining candidates are a sequence set to play for everyone and keep its state after finishing, and a missing stop at the end when bindings were moved to Verse.
- It is useful to grep the client log after a session for frequently repeated errors.

### 12. A trigger with "triggered by player" on also fires outside the sequence (Unverified: the cause is a guess)
- A trigger that shows and hides a background character on a signal from the sequence had been placed on the floor at the center of the zone. Because "triggered by player / by vehicle / by water" are on by default, when a player returned to the center the character that should have been hidden appeared again. For a trigger driven only by sequence signals, turn off the three triggers (the sequence's signals still work).
- There is also an example where a mechanism that showed a light's parent mount "only while its children are shown" disagreed with the "restore" at the end of a sequence track, leaving only the mount visible.

## Anti-patterns
- Leaving how tracks end at the default and not looking at the boundary values.
- Telling someone "it disappears in a session too" because it disappeared in the editor.
- Turning off spatial loading as a universal fix without verifying.
- Trying to make smooth motion by writing positions every frame.

## Related
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
