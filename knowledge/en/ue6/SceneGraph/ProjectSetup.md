# A minimal playable project with a Scene Graph component (UE6 source build)

> Summary: Add a Verse plugin and a small C++ plugin for Print to the Third Person template, place a Scene Graph component and run PIE. Plugins to enable, uplugin and ini settings, rebuilding Verse, and placing entities over MCP.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Checked in the editor (exceptions are noted where they occur)

## What it does

| Part | Contents |
|---|---|
| Base | Map, character and GameMode of the Third Person template (Blueprint) |
| Verse plugin (content only) | Your component `.verse` and meshes to turn into components |
| C++ plugin | Only a handler that receives Verse `Print` |
| C++ module of the project | An empty game module and two targets |

## How to use it

### 1. Create the base

Without the new-project wizard:

1. Copy `Config/` and `Content/` from the engine's `Templates/TP_ThirdPersonBP/`.
2. Delete `Config/TemplateDefs.ini` and `Config/config.ini`.
3. Copy `Characters` / `Input` / `LevelPrototyping`, listed as shared packs in `TemplateDefs.ini`, from `Templates/TemplateResources/High/` into folders of the same names under `Content/`.
4. Give `ProjectID` in `DefaultGame.ini` a new GUID, and change `ProjectName` and `GameName` in `DefaultEngine.ini`.

### 2. Enable plugins

| Plugin | Needed | Use |
|---|---|---|
| `Solaris`, `Verse`, `VerseEngine` | Required | Verse compiler, library, engine-side API |
| `EntityFramework` | Required | Scene Graph (Beta, off by default) |
| Your Verse plugin | Required | |
| Your Print plugin | Practically required | Without it `Print` is invisible |
| `ModelContextProtocol`, `ToolsetRegistry`, `EditorToolset`, `PythonScriptPlugin` | For MCP | |
| `PlayCheck` | For automated PIE checks | |

A plugin name that does not exist in the `.uproject` stops startup with a "Missing Plugin" dialog.

### 3. The Verse plugin's .uplugin

```json
{
  "FileVersion": 3, "Version": 1, "VersionName": "0.1.0", "FriendlyName": "MyVerse",
  "Category": "Verse",
  "VersePath": "/example.com/MyVerse", "VerseScope": "PublicUser",
  "CanContainContent": true, "CanContainVerse": true,
  "EnableVerseAssetReflection": true, "EnableSceneGraph": true,
  "EnabledByDefault": false,
  "Plugins": [
    { "Name": "Verse", "Enabled": true }, { "Name": "VersePrint", "Enabled": true },
    { "Name": "Solaris", "Enabled": true }, { "Name": "EntityFramework", "Enabled": true }
  ]
}
```

- Without `EnableSceneGraph` components cannot be exposed to Scene Graph.
- `EnableVerseAssetReflection` turns meshes and other assets in the plugin into Verse types.
- To declare `<native>`, set `VerseScope` to `InternalUser` (only for plugins with C++).
- Put `.verse` files in `Content/`. Subfolders become modules.

### 4. ini settings

`DefaultEngine.ini`:

```ini
[SystemSettings]
SceneGraphEditorSubsystem.EnableToolset=1
```

`DefaultVerseEngine.ini`:

```ini
[/Script/Solaris.VerseAssetsConfig]
+AssetConfigs=(AssetType="Assets_mesh", PublicVersion=0, ParameterizedVersion=0)
+AssetConfigs=(AssetType="Assets_material", PublicVersion=0, ParameterizedVersion=0)
```

Without the second, meshes appear in Verse without material slots and materials without parameters.

### 5. Write a component

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

spin_component<public> := class<final_super>(component):
    @editable
    var DegreesPerSecond<public>:float = 90.0

    OnSimulate<override>()<suspends>:void =
        Base := Entity.GetLocalTransform()
        Start := GetSimulationElapsedTime()
        loop:
            Seconds := GetSimulationElapsedTime() - Start
            Spin := MakeRotationDegrees(vector3{Up := 1.0}, DegreesPerSecond * Seconds)
            Entity.SetLocalTransform(transform{Translation := Base.Translation, Rotation := Spin * Base.Rotation, Scale := Base.Scale})
            Sleep(0.0)
```

### 6. Turn a mesh into a component

Put a static mesh in the Verse plugin's `Content/` and rebuild Verse to get a component class. Its path is `/<Plugin>/_Verse/Assets.<Folder>-<MeshName>`. Meshes in the project's `/Game` do not appear in Verse.

### 7. Rebuild Verse

Changing `.verse` files or meshes does not recompile automatically.

- By hand: **Compile Verse** on the toolbar.
- From outside: send the following to the Verse Workflow Server (`127.0.0.1:1962`) with the same `Content-Length` framing as LSP.

```json
{"seq": 1, "type": 1, "command": "compileProject", "params": {}}
```

Skip the intermediate notifications and wait for the `compileProject` response. The port is fixed, so if UEFN or another editor is open the request goes there. MCP `BuildAll` and Python `build_all()` did not work in this setup.

### 8. Place over MCP

1. Check the class path with `ListComponentClasses` of `EntityEditor.SceneGraphEditorSubsystem`.
2. `CreateEntity` (`entityClass` = `/EntityFramework/_Verse/VNI/Entity.entity`, `transform` in engine XYZ cm). Keep the returned `entity.refPath`.
3. Call `AddComponent` for each component.
4. Save with Python `LevelEditorSubsystem.save_current_level()`.
5. Start PIE with `StartSession` of `PlayCheckToolset.PlayCheckSessionToolset` (`numClients: 1, netMode: Standalone`), then `StopSession`.

## How it works

`Print` is only forwarded to registered handlers; with none, it appears neither in the log nor on screen. In a small C++ plugin, implement `IVersePrintHandler`, register it at module startup with `IVersePrintModule::Get().RegisterPrintHandler`, and unregister at shutdown. In the handler, output with `UE_LOG` or `AddOnScreenDebugMessage`. Module dependencies are `Core`, `CoreUObject`, `Engine`, `Solaris`, `Verse`, `VerseNative`, `VersePrint` and `VerseColors` (checked that it builds; display in this setup is Unverified).

To build C++, add game and editor `Target.cs` files and an empty game module, and list it under `Modules` in the `.uproject`. Build like this:

```
Engine\Build\BatchFiles\Build.bat <Project>Editor Win64 Development -Project=<path to uproject> -WaitMutex
```

If the path contains spaces, pass the whole `-Project=...` as one argument from PowerShell.

## Pitfalls

- Example launch arguments: `-ModelContextProtocolStartServer -ModelContextProtocolPort=<a port not used elsewhere> -culture=en`.
- The first launch is very long (shader preparation and so on) and MCP calls are refused meanwhile. Wait and retry.
- Right after launch, before any log appears, an UnrealBuildTool platform check may run for minutes. It may look frozen; wait.
- Shutdown can also take long. Force-killing sometimes left a lingering process that kept the port. Stop PIE and save before quitting.
- Pass `toolset_name` and `tool_name` separately in MCP calls.

## Related

- [EditorSubsystem_MCP](EditorSubsystem_MCP.md)
- [Component](Component.md)
- [BuiltinComponents](BuiltinComponents.md)
