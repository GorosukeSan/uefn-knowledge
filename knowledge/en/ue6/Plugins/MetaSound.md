# MetaSound: build sounds as node graphs (Builder, MCP and Verse sound_component)

> Summary: MetaSound builds audio as DSP graphs and is enabled by default in UE6. A one-shot keeps its voice unless OnFinished is wired, a second connection into an input pin silently replaces the first, and calling Enable on a Verse sound_component that is still enabled after Stop does not play it.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
| Kind | Role |
|---|---|
| MetaSound Source | A playable sound, usable with AudioComponent or Play Sound |
| MetaSound Patch | A part placed inside other graphs; does not play alone |
| Preset | Inherits the parent's structure; only input defaults can change |

The graph runs block by block (100 Hz by default; the sample rate follows the device, otherwise 48000). Music nodes are in [Harmonix](Harmonix.md).

**Whether a sound is a one-shot is decided only by the `UE.Source.OneShot` interface.** It does not stop by length; it stops when `OnFinished` fires. Remove the interface from looping sounds.

## How to use it
### Sending values in
A graph input's name is the parameter name. Send with AudioComponent's `Set Float Parameter`, `Set Parameters`, `Execute Trigger Parameter` and so on.

- A parameter with a wrong name or type is silently dropped. `au.MetaSound.Parameter.EnableWarningOnIgnoredParameter 1` makes it warn (`Checked in the editor`).
- Constructor inputs are read once when the sound is created; changing them during playback does nothing.
- Defaults for later plays can be overridden from ini or console (`au.MetaSound.AddDefaultOverride <asset> <input> <value>`). For the currently playing sound only, use `au.MetaSound.SetInputParameter`.

### Common setups (unverified)
- **Random one-shot**: `OnPlay` to `Random (Float)` to the Wave Player's `Pitch Shift`; Wave Player `On Finished` to `OnFinished`.
- **Synth beep**: multiply `Sine` by `AD Envelope` to the output; `On Done` to `OnFinished`.
- **Muffle by distance**: run `Distance` from the `UE.Attenuation` interface through `Map Range` into a low-pass cutoff.
- **Follow tempo**: `BPM To Seconds` into `Trigger Repeat`'s `Period`. To start on a bar, use Quartz `PlayQuantized` (in UE6 on `AudioMixerBlueprintLibrary`; `unreal.AudioMixerLibrary` in Python).

### Building from Python (Checked in the editor)
```python
import unreal

builders = unreal.get_engine_subsystem(unreal.MetaSoundBuilderSubsystem)
# Many functions return a (value, result) tuple. False means a looping sound (no OneShot)
builder, on_play, on_finished, audio_outs, result = builders.create_source_builder(
    "MyTone", unreal.MetaSoundOutputAudioFormat.MONO, False)

class_name = unreal.MetasoundFrontendClassName()
class_name.set_editor_property("namespace", "UE")
class_name.set_editor_property("name", "Sine")
class_name.set_editor_property("variant", "Audio")
sine, _ = builder.add_node_by_class_name(class_name)

audio, _ = builder.find_node_output_by_name(sine, "Audio")
builder.connect_nodes(audio, audio_outs[0])

editor = unreal.get_editor_subsystem(unreal.MetaSoundEditorSubsystem)
asset, _ = editor.build_to_asset(builder, "me", "MS_Tone", "/Game/Audio")
# build_to_asset does not save
unreal.EditorAssetLibrary.save_loaded_asset(asset)
```

### Building with AI tools (MCP)
`MetaSoundToolset` (Experimental, editor only, disabled by default) searches node classes, creates and edits graphs and writes assets (`Checked in the editor`).
- Do not guess pin names; read them with `DescribeNodeClass`.
- A batched `Connect` validates everything first; one wrong name applies nothing.
- **`BuildToAsset` on a builder attached to an open asset creates a duplicate.** To modify it, use `CommitBuilderToAsset`.
- Preset builders cannot change structure, only defaults.

### Verse sound_component
Picking a sound and a preset source in the editor creates a MetaSound preset and attaches it as a class derived from `sound_component`. From Verse, call `Play()`, `Stop()`, `Enable()` and `Disable()`.

Behaviour read from the source (`Source-read`):

| Operation | Behaviour |
|---|---|
| Simulation begins | Plays if enabled and AutoPlay is true |
| `Play()` | Does nothing when disabled |
| `Enable()` | Does nothing if already enabled. Going from disabled to enabled, it plays when AutoPlay is true |
| `Disable()` | Stops |

So to replay a sound you `Stop()`ped while it stayed enabled, use `Play()`. With `AutoPlay=false`, `Disable()` then `Enable()` does not play. A dedicated server plays nothing (clients do).

## Pitfalls
- A one-shot without `OnFinished` wired keeps its voice. Leaving OneShot on a loop leaks when there is no AudioComponent.
- **An input pin takes one connection.** A second one gives no error and replaces the first (`Checked in the editor`). Merge several triggers with `Trigger Any` and the like.
- A cycle can be connected but fails at build time. Break it with Delayed Get.
- Time and float cannot be connected directly (a conversion node is needed).
- MCP `Connect` checks direction only by type, so a reversed connection may pass.
- `Trigger Repeat` with `Num Repeats` 0 repeats forever.
- The Print Log node is not stripped in Shipping.
- With the AudioComponent volume at 0 the graph did not run (`Checked in the editor`). To test silently, use `au.MuteAudio 1`.

For performance, Wave Player decoding is the expensive part, so stop sounds that cannot be heard. Unconnected nodes still execute, so delete them. `UMetasoundGeneratorHandle` can measure CPU.

When porting UE5-era C++ nodes, replace `FAudioBuffer`'s `GetData()` / `Num()` with `GetView()` / `GetOrCreateView()` (deprecated in 6.0), and the graph Controller APIs with the Builder API (5.8).

## Related
- [Harmonix](Harmonix.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
