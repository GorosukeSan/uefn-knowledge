# 03 UI and presentation — index

UMG, Verse-only UI and input, cameras, animation and Sequencer, audio, VFX, materials and lighting. For separating visuals from logic, start with [PresentationDecoupling](PresentationDecoupling.md).

## Design
- [PresentationDecoupling](PresentationDecoupling.md) — Decoupling logic from presentation (telling "it changed" with scene_event)
- [UIStateSynchronization](UIStateSynchronization.md) — Synchronizing UI with game state (missed updates, same-frame overwrites, multi-cause visibility)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md) — Base Design for Per-Player Widgets (Show, Wait, Auto-Close)
- [WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md) — Layered display and visibility switching (menus, dialogs, interrupt displays)

## UMG (Widget Blueprints)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md) — UMG Verse fields and View Binding (linking a WBP with Verse data)
- [UMGAnimationTrigger](UMGAnimationTrigger.md) — Playing UMG animations from Verse (View Binding Condition)
- [UMGButtonAndImageTechniques](UMGButtonAndImageTechniques.md) — UMG button and image looks (transparent buttons, texture fit, 9-slice)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md) — Why UMG cannot be pressed, drifts or blurs
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md) — Authoring a Widget Blueprint via MCP
- [WorldSpaceWidgets](WorldSpaceWidgets.md) — World-space widgets (3D UMG, per-player display)

## Verse-only UI, text and HUD
- [VerseOnlyUI](VerseOnlyUI.md) — UI without a WBP (built with Verse only)
- [UITextLocalization](UITextLocalization.md) — UI text and localization (message and `<localizes>`)
- [FortniteHUDControl](FortniteHUDControl.md) — Controlling the Standard Fortnite HUD (fort_hud_controller)
- [MapVerseApi](MapVerseApi.md) — Map Verse API (Replacing the Minimap / Full Map with map_layer)

## Input
- [MenuInputMapping](MenuInputMapping.md) — Input While a Menu Is Shown (Input Mapping Attach/Detach, Press Events, Unusable Input Actions)
- [GamepadFocusNavigation](GamepadFocusNavigation.md) — Gamepad Focus and Directional Navigation
- [ActionWidgetKeyIcons](ActionWidgetKeyIcons.md) — Showing Key Icons with ActionWidget
- [TouchInputUI](TouchInputUI.md) — UI and input for touch devices

## Cameras
- [SceneGraphCamera](SceneGraphCamera.md) — Scene Graph cameras (camera_director / perspective_camera / modifiers)
- [CameraDevices](CameraDevices.md) — Camera Direction with Camera Devices (Fixed Point, Orbit, Third Person Controls)
- [CameraShake](CameraShake.md) — Camera Shake (Spawning and Removing a Prop with a CameraShakeSource)

## Animation, Sequencer and audio
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md) — Character Animation Playback (play_animation_controller)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md) — Generating and Retargeting Animations with Python, and Editing Level Sequence Keys
- [CinematicSequenceDevice](CinematicSequenceDevice.md) — Cinematic Sequence Device (Playback Target, Late-Joiner Sync, Per-Player Playback)
- [SequencerSessionBehavior](SequencerSessionBehavior.md) — Why sequencer cutscenes break in a session
- [AudioDevices](AudioDevices.md) — Audio Devices (Per-Player BGM, Sound Effects and Mixer)
- [PropMotionPresentation](PropMotionPresentation.md) — Motion for appearing, disappearing and floating

## VFX, materials and rendering
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md) — Niagara and Character-Following VFX (User Parameters, Ribbons, Following)
- [DepthScanWave](DepthScanWave.md) — A scan wave that runs along floors and walls (a depth-reading sphere film)
- [DarknessAndFlashlight](DarknessAndFlashlight.md) — Make a pitch-dark scene lit only by a flickering flashlight
- [ScannedEnvironmentMemoryBudgetTechniques](ScannedEnvironmentMemoryBudgetTechniques.md) — Fit an island of scanned assets within the memory budget (techniques from a sample template)
- [CustomOutfitCosmetics](CustomOutfitCosmetics.md) — Dress players in your own look (custom outfits)
- [MetaHumanAnimatorCapture](MetaHumanAnimatorCapture.md) — Create face and body animation from captured video (MetaHuman Animator)
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md) — Writing Material Parameters from Verse (Asset Reflection and MI Concrete Classes)
- [MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md) — Faking a Mesh Cut with a Material Plane Clip
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md) — Post process and screen effects (camera-cut flicker, silhouettes, keying parameters in a sequence)
- [LightingAndNonLumen](LightingAndNonLumen.md) — Lighting, Exposure and Per-Quality Switching (Non-Lumen and Lumen)
- [MobileRenderingChecklist](MobileRenderingChecklist.md) — Checklist for Things That Disappear, Get Coarse or Go Dark on Mobile
