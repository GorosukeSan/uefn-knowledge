# Sequencer / Movie Render: build and export with Python and MCP, and call Verse

> Summary: Sequencer exposes many scripting MCP tools, and Python can go from creating a sequence to rendering it. The Movie Render plugin is disabled by default. Frame numbers are mostly in Display Rate, and Verse event tracks fire only on the server.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
- **Sequencer**: timeline editing. The asset is a Level Sequence.
- **Movie Render Queue (MRQ)**: a queue that renders image sequences or video.
- **Movie Render Graph (MRG)**: render settings written as a node graph.
- **EntitySequencer**: binds Scene Graph entities and adds a track that calls Verse functions.

What Sequencer drives comes in three kinds: Possessable (borrowed from the level), Spawnable (exists only during playback) and Custom Binding (you decide how it binds).

## How to use it
### MCP and Python
The `SequencerScripting.*` and `LevelSequenceEditor.*` toolsets cover tracks, sections, keys, cameras, playback, value evaluation and sequence validation (`Checked in the editor`).

```python
import unreal

LSB = unreal.LevelSequenceEditorBlueprintLibrary
Sections = unreal.MovieSceneSectionExtensions

sequence = LSB.create_level_sequence("/Game/Cine", "FlyThrough")  # raises if the name exists
sequence.set_display_rate(unreal.FrameRate(30, 1))
sequence.set_playback_range(0, 300)        # end is exclusive (0 to 299)
LSB.open_level_sequence(sequence)          # subsystems act on the open sequence

subsystem = unreal.get_editor_subsystem(unreal.LevelSequenceEditorSubsystem)
subsystem.add_actors_by_name(["Cube"])     # a Transform track is added automatically
cube = sequence.find_binding_by_name("Cube")
section = cube.find_tracks_by_type(unreal.MovieScene3DTransformTrack)[0].get_sections()[0]
channels = {str(c.channel_name): c for c in Sections.get_numeric_channels(section)}
Sections.add_double_key(channels["Rotation.Z"], unreal.FrameNumber(0), 0.0)
Sections.add_double_key(channels["Rotation.Z"], unreal.FrameNumber(299), 360.0,
                        interpolation=unreal.MovieSceneKeyInterpolation.LINEAR)
unreal.EditorAssetLibrary.save_loaded_asset(sequence)
```
(Unverified as a whole script; the individual calls are `Checked in the editor`.)

- `add_actors` on a CineCamera also adds a Camera Cut track.
- Pass `set_camera_cut_binding` the binding returned by `find_binding_by_name`. Passing an ID is a type error.

### Rendering (MRQ / MRG)
Enable MovieRenderPipeline and restart. New jobs default to the reduced **Basic** configuration (`Checked in the editor`).
1. `create_job_from_sequence` on the queue of `MoviePipelineQueueSubsystem`.
2. Call `apply_default_configuration_type_to_job`, then on `get_basic_config()` set the `override_*` flags to True before the output directory, resolution and so on.
3. `render_queue_with_executor(unreal.MoviePipelinePIEExecutor)`. Ten 640x360 PNG frames were rendered (`Checked in the editor`).

For a graph use `set_graph_preset`. There are nodes for the path tracer, temporal sample count, warm-up, CVars and per-layer overrides. The path tracer node class is `MovieGraphPathTracerRenderPassNode` (some descriptions use an old name).

MovieRenderPipelineToolset (Experimental, disabled by default) provides instructions rather than tools, so call the API through a Python execution tool.

### Calling Verse from a sequence
1. Write a method with no arguments and no return value on an entity or component.
2. Bind the entity in Sequencer and add a Verse event track.
3. Choose the target on a key (with MCP, check candidates with `GetVerseEndpoints` then `AddVerseEventKey`).

It is called **on the server only**, not while scrubbing in the editor (`Source-read`). If the bound object is of a different class it is silently skipped; set the `LogEntitySequencer` log to Verbose to investigate.

## How it works
The data runs Level Sequence, MovieScene, binding, track, section, channel, key. Frame numbers are stored in Tick Resolution (24000 fps by default) and handled in the UI in Display Rate (30 fps by default) (`Checked in the editor`).

## Pitfalls
- **Mixed units**: ranges and keys use Display Rate, pre-roll and post-roll use Tick.
- The end of a range is exclusive.
- Open the sequence before using subsystem operations.
- Vector tracks made from Python have zero channels. Call `SetNumChannelsUsed` first.
- In MRG set `override_*` before the value (Python names drop the bool `b`).
- MRG actor type queries match the exact class only, not subclasses, and matching nothing is not an error.
- The return value of `add_labeled_edge` is not success; it says whether an existing connection was broken.
- The MRQ queue is transient. To keep it, copy into another asset and save.
- Do not `time.sleep` while waiting for a render; poll `is_rendering()` with short calls.
- Verse event keys are addressed by time-ordered index, so adding or removing shifts them.

## Related
- [MetaSound](MetaSound.md)
- [Niagara](Niagara.md)
