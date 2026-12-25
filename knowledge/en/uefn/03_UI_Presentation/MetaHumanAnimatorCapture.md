# Create face and body animation from captured video (MetaHuman Animator)

> Summary: In UEFN you can ask the Assistant (or an external agent over MCP) to run footage import, calibration, depth, Identity, solve and export in order. Markerless Motion Capture, which captures the body with a single camera, is experimental in v44.10 and islands using it cannot be published.
> Applies to: UEFN v44.10

## Problem / Background
- The steps on this page follow the official documentation as of v44.10. Running them by hand involves many steps, and which steps are needed depends on the footage type (stereo, single camera, audio only).
- Capturing the body with one camera is experimental in UEFN v44.10.

## Solution

### 1. The route depends on the footage type
- **One camera (mono) or audio**: import, solve, export. No calibration or depth.
- **Stereo (two cameras)**: import, calibration (needs a checkerboard shot; tell it the board dimensions), depth, Identity, solve, export. The most accurate.
- A facial performance can be solved from audio alone. The body can be solved from the same video as the face and exported together to the same character.
- Accepted input: mono video, stereo video, take archives (.zip) and Live Link Face recordings.
- The Assistant cannot fix flaws in the footage. Light the face well, keep it in focus and fully in frame, and do not cover it with hands.

### 2. Two ways to ask
- Ask the UEFN Assistant panel. Have it show a plan first, then tell it to execute.
- Ask an external agent over UEFN MCP. Start the server in Editor Preferences under Agentic Workflows > Model Context Protocol and generate the configuration for your agent. Check that the MetaHuman and Capture Manager toolsets are visible.
- Long processing (depth, solve) runs in the background. Do not restart it; ask for status. Give paths exactly.

### 3. What it can and cannot do (as of v44.10)
- Can: find and inspect takes (frame rate, timecode, stereo consistency; files are not changed), import (video is converted to an image sequence and becomes Footage Capture Data), calibrate (returns reprojection error), depth, the Identity stages, solve, export (face and body together onto a body mesh with a specified retargeter).
- Cannot: create an Identity from a mesh (create it from footage, or from a mesh in the Identity editor), sign in to AutoRigging (sign in yourself before creating an Identity that uses stereo/depth), or export a performance to a Level Sequence (it exports to an Animation Sequence; export to a Level Sequence in the MetaHuman Performance editor).
- The Assistant stops at the Animation Sequence. To play it with sound, add the character's Body track and an audio track with the take's Sound Wave to a Level Sequence. To play it on the island, connect that Level Sequence to a [Cinematic Sequence device](CinematicSequenceDevice.md).
- Solving takes several minutes. Body solve has five stages, the first being the longest. An editor notification shows the stage and a Cancel link.

### 4. Capture the body with one camera (experimental)
- Without markers, suits or a studio, it creates body animation including hands from ordinary video (phone, webcam). The body animation is on a Fortnite skeleton sized to the performer, with retargeting to MetaHuman and the Fortnite mannequin provided.
- Processing runs on your own PC. In UEFN the model is downloaded when first used.
- Requirements: UEFN 44.10 or later (in UE, 5.9 or later plus the plugin), the Live Link Hub and Capture Manager plugins, and footage of one performer from one camera.
- **Islands using experimental features cannot be published.**
- If face and body were shot with different cameras, align the solves in a Level Sequence. If the character does not exist yet, solve onto a stand-in MetaHuman first (MetaHumans share the same animation curves).

### 5. Manual steps for mono video
- **Import**: open Tools > Live Link Hub and choose Capture Manager at the top left. Under Data Devices use Add to create **Mono Video Ingest**, and set a display name and the folder with the video. Add files to the queue, then Start. A capture data asset appears in the Content Browser under All > Content > CaptureManager > Imports.
- The default conversion uses Windows Media Framework. FFmpeg supports more formats and reduces the risk of a wrong fps. Turn on **Use Third Party Encoder** in Live Link Hub under Settings > Plugins > Capture Manager and enter the path to ffmpeg.exe.
- **Solve**: in the Content Browser create MetaHuman > MetaHuman Performance and set the imported footage as Footage Capture Data. The default is face only.
  - Body only: Facial Tracking off, Body Tracking on, Head Movement Mode **Disable**.
  - Face and body: both on, and under Facial Tracking > Advanced > Models set Face Detector to **Small Face Detector** and Face Solver to **Small Face Solver** (also use these when the face is a small part of the frame).
  - Characters without a facial rig (such as UEFN custom outfits) move only the body.
- **Export**: trim the range on the timeline, Process, review, Export Animation. There are two skeleton targets. **Existing Skeleton** retargets automatically to a MetaHuman skeleton. **Performer Skeleton** creates a new skeleton with the performer's proportions (for retargeting to non-MetaHumans).
- MetaHumans are prepared on the UE side only (choose **UEFN Export** in Assembly on the MetaHuman Character asset, and close UEFN before assembling). Bring it into UEFN with Window > MetaHuman Importer.
- **Apply**: put the MetaHuman Blueprint in a Level Sequence and add tracks with Add Actor Track. Delete the ControlRig tracks on Body and Face, then add the Animation Sequence to Body (and to Face if you solved the face).
- **Players and NPCs**: player characters can receive it only inside cinematics. For NPCs, use a skeletal mesh NPC character definition. **Applying a MetaHuman Animator sequence to a Fortnite character resets the whole skeleton**, so retarget when using it on another character. Custom outfits on NPCs are experimental and cannot be published.

## Anti-patterns
- Using the experimental body capture on an island you intend to publish.
- Repeating the same request while a long process is running.

## Related
- [Character Animation Playback](CharacterAnimationPlayback.md)
- [Cinematic Sequence Device](CinematicSequenceDevice.md)
- [Generating and Retargeting Animations with Python, and Editing Level Sequence Keys](AnimationAndSequencerPython.md)
- [Dress players in your own look](CustomOutfitCosmetics.md)
- Official: [MetaHuman Animator with the assistant](https://dev.epicgames.com/documentation/fortnite/metahuman-animator-with-the-assistant-in-unreal-editor-for-fortnite), [mono video capture](https://dev.epicgames.com/documentation/fortnite/character-animation-from-mono-video-capture-in-unreal-engine-and-unreal-editor-for-fortnite)
