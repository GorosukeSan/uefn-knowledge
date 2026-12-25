# 03 UI and presentation — index

UMG, Verse-only UI and input, cameras, animation and Sequencer, audio, VFX, materials and lighting. For separating visuals from logic, start with [Decoupling logic from presentation](PresentationDecoupling.md).

## Design
- [Decoupling logic from presentation](PresentationDecoupling.md) (telling "it changed" with scene_event)
- [Synchronizing UI with game state](UIStateSynchronization.md) (missed updates, same-frame overwrites, multi-cause visibility)
- [Base Design for Per-Player Widgets](PlayerWidgetLifecycle.md) (Show, Wait, Auto-Close)
- [Layered display and visibility switching](WidgetLayeringAndVisibility.md) (menus, dialogs, interrupt displays)

## UMG (Widget Blueprints)
- [UMG Verse fields and View Binding](UMGVerseFieldBinding.md) (linking a WBP with Verse data)
- [Playing UMG animations from Verse](UMGAnimationTrigger.md) (View Binding Condition)
- [UMG button and image looks](UMGButtonAndImageTechniques.md) (transparent buttons, texture fit, 9-slice)
- [Why UMG cannot be pressed, drifts or blurs](UMGHitTestAndLayout.md)
- [Authoring a Widget Blueprint via MCP](UMGAuthoringViaMCP.md)
- [World-space widgets](WorldSpaceWidgets.md) (3D UMG, per-player display)

## Verse-only UI, text and HUD
- [UI without a WBP](VerseOnlyUI.md) (built with Verse only)
- [UI text and localization](UITextLocalization.md) (message and `<localizes>`)
- [Controlling the Standard Fortnite HUD](FortniteHUDControl.md) (fort_hud_controller)
- [Map Verse API](MapVerseApi.md) (Replacing the Minimap / Full Map with map_layer)

## Input
- [Input While a Menu Is Shown](MenuInputMapping.md) (Input Mapping Attach/Detach, Press Events, Unusable Input Actions)
- [Gamepad Focus and Directional Navigation](GamepadFocusNavigation.md)
- [Showing Key Icons with ActionWidget](ActionWidgetKeyIcons.md)
- [UI and input for touch devices](TouchInputUI.md)

## Cameras
- [Scene Graph cameras](SceneGraphCamera.md) (camera_director / perspective_camera / modifiers)
- [Camera Direction with Camera Devices](CameraDevices.md) (Fixed Point, Orbit, Third Person Controls)
- [Camera Shake](CameraShake.md) (Spawning and Removing a Prop with a CameraShakeSource)

## Animation, Sequencer and audio
- [Character Animation Playback](CharacterAnimationPlayback.md) (play_animation_controller)
- [Generating and Retargeting Animations with Python, and Editing Level Sequence Keys](AnimationAndSequencerPython.md)
- [Cinematic Sequence Device](CinematicSequenceDevice.md) (Playback Target, Late-Joiner Sync, Per-Player Playback)
- [Why sequencer cutscenes break in a session](SequencerSessionBehavior.md)
- [Audio Devices](AudioDevices.md) (Per-Player BGM, Sound Effects and Mixer)
- [Motion for appearing, disappearing and floating](PropMotionPresentation.md)

## VFX, materials and rendering
- [Niagara and Character-Following VFX](NiagaraAndCharacterVFX.md) (User Parameters, Ribbons, Following)
- [A scan wave that runs along floors and walls](DepthScanWave.md) (a depth-reading sphere film)
- [Make a pitch-dark scene lit only by a flickering flashlight](DarknessAndFlashlight.md)
- [Fit an island of scanned assets within the memory budget](ScannedEnvironmentMemoryBudgetTechniques.md) (techniques from a sample template)
- [Dress players in your own look](CustomOutfitCosmetics.md) (custom outfits)
- [Create face and body animation from captured video](MetaHumanAnimatorCapture.md) (MetaHuman Animator)
- [Writing Material Parameters from Verse](MaterialParametersFromVerse.md) (Asset Reflection and MI Concrete Classes)
- [Faking a Mesh Cut with a Material Plane Clip](MeshSlicingWithMaterialClip.md)
- [Post process and screen effects](PostProcessAndScreenEffects.md) (camera-cut flicker, silhouettes, keying parameters in a sequence)
- [Lighting, Exposure and Per-Quality Switching](LightingAndNonLumen.md) (Non-Lumen and Lumen)
- [Checklist for Things That Disappear, Get Coarse or Go Dark on Mobile](MobileRenderingChecklist.md)
