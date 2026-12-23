# MetaHuman / RigLogic / Groom: plugin layout in UE6 and how to start

> Summary: The UE6 development source ships the whole MetaHuman set as plugins. Only the MetaHuman SDK is enabled by default; enable Creator and Animator yourself. The old DNA asset and face DNA apply API have been replaced.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
| Role | Plugin | Status |
|---|---|---|
| SDK (load, verify, distribute) | MetaHuman SDK | Enabled by default. RigLogic and Groom (HairStrands) come in as dependencies (an inference) |
| Creator (make and edit in the editor) | MetaHuman Creator (`MetaHumanCharacter`) | Beta, disabled by default |
| Animator (facial animation from video, depth or audio) | MetaHuman Animator (`MetaHumanAnimator`) | Not marked Beta. Enable it yourself |
| Live Link (real-time face capture) | MetaHuman Live Link | Enable if needed |

RigLogic (which evaluates the behaviour data inside DNA) moves the face at runtime. Hair is Groom, with three representations: Strands, Cards and Meshes. There are also Collections for swapping outfits and hair (Beta) and MetaHuman Crowd (Experimental). No MetaHuman, Groom or DNA API was found in Verse. Whether it is usable in UEFN cannot be told from this source (unverified).

## How to use it
### Driving Creator from Python
The entry point is `unreal.MetaHumanCharacterEditorSubsystem`. Open an edit session, change things, close it. It covers skin, eyes, makeup, body shape and face coefficients, import from DNA, and requests such as auto rigging (`RequestAutoRigging`). Auto rigging and textures appear to call an external service (an inference).

```python
# Not run: put a MetaHuman under edit and place it in the level
import unreal

subsystem = unreal.get_editor_subsystem(unreal.MetaHumanCharacterEditorSubsystem)
character = unreal.load_asset("/Game/MetaHumans/MH_Test")
if subsystem.try_add_object_to_edit(character):
    actor = subsystem.spawn_meta_human_actor(character)
    subsystem.remove_object_to_edit(character)
```

### Driving it from AI tools (MCP)
All are Experimental and disabled by default; `AllMetaHumanToolsets` enables them together.
- MetaHumanGenerator: create, begin and end an edit session, get and set body shape, skin, eyes, groom and outfit. Edits probably linger if you do not end the session (an inference).
- MetaHumanAnimatorToolset: build an Identity from footage, process a performance and export the animation.
- CaptureManagerToolset: inspect captured data.

There is no toolset specific to Groom or RigLogic.

### Working with DNA
`.dna` files import through Interchange. `UDNAImporterLibrary` attaches DNA to a Skeletal Mesh and exports it. The face is evaluated by the RigLogic node in Control Rig or in an AnimBP.

## How it works
Main changes when moving UE5-era code:
- DNA moved from `UDNAAsset` (shown as Legacy) to `UDNAAssetUserData` plus `UDNA`. Code assuming the old form misses the new DNA.
- Apply face DNA with `AlignFaceDNAWithBody` and the new `ApplyFaceDNA`. The new one does not modify the DNA.
- Get textures with `RequestTextureSources`. The call that enabled animation is no longer needed.
- The `MetaHumanRuntime` plugin is deprecated; it moved into the SDK.

## Pitfalls
- Creator has many dependencies (more than 20). Enabling it also brings in modeling, Dataflow and more, and the editor gets heavier.
- Most Animator modules are editor only. Only the Runtime ones are packaged.
- Attaching hair to another mesh needs a Groom Binding.
- No way was found to drive the MetaHuman face rig directly from Scene Graph skeletal components (unverified).

## Related
- [ModelingTools](ModelingTools.md)
- [ControlRig_IKRig](ControlRig_IKRig.md)
- [AnimNext](AnimNext.md)
