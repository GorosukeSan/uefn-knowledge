# Online Services / EOS: v1 versus v2 and enabling EOS

> Summary: UE6 has two generations of online APIs, v1 (OnlineSubsystem, default) and v2 (Online Services). v2 and EOS must be enabled by you, with an ini switch. The encryption key must be written as `ClientEncryptionKey` or it is removed from packaged builds.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
Login, sessions, lobbies, friends, presence, achievements and so on. It covers deciding which server to connect to; replication after connecting belongs to the NetDriver and [Iris](Iris.md).

| | v1 OnlineSubsystem | v2 Online Services |
|---|---|---|
| Entry point | `IOnlineSubsystem::Get()` | `UE::Online::GetServices()` |
| Asynchrony | Register a delegate and wait | Receive the result with `Op->OnComplete(...)` |
| Lobbies | Emulated through a session setting (EOS) | Dedicated `ILobbies` |
| Attributes | Free key-value pairs | Schema defined in ini |
| Status | Enabled by default, no deprecation marks | Enable it yourself |

EOS is implemented in both. In v2, `OnlineServicesEOSGS` covers Game Services only, and `OnlineServicesEOS` also includes the Epic account features (friends, presence and so on). `EOSShared` loads the EOS SDK for all of them; P2P traffic is `UNetDriverEOS` from `SocketSubsystemEOS`.

## How to use it
### Minimal v2 + EOS setup (not run)
1. Enable `OnlineServicesEOS` (or only `OnlineServicesEOSGS` if you do not need Epic accounts). Dependencies are enabled with it.
2. Write to `DefaultEngine.ini`.

```ini
[/Script/Engine.OnlineEngineInterface]
; Switch the engine-side entry point to v2 (the -bUseOnlineServices argument also works)
ClassName=/Script/OnlineSubsystemUtils.OnlineServicesEngineInterfaceImpl

[OnlineServices]
DefaultServices=Epic
bUseBuildIdOverride=false
BuildIdOverride=0

[EOSSDK]
DefaultPlatformConfigName=MyGame

[EOSSDK.Platform.MyGame]
; Values from the EOS developer portal. Keep them out of public repositories
ProductId=
SandboxId=
DeploymentId=
ClientId=
ClientSecret=
ClientEncryptionKey=
```

3. In C++ call `GetAuthInterface()->Login`, and on success `ILobbies::CreateLobby` or `ISessions::CreateSession`.

The older style of writing IDs directly under `[OnlineServices.EOS]` works but warns.

### Login notes
- Without Epic account authentication, the EOS Connect login **requires `ExternalAuth` with an external token** (Steam and the like). Calling it with `Password` and so on returns `InvalidParams`.
- `Auto` reads launch arguments (`AUTH_TYPE` and so on), for hand-over from a launcher.
- Presence exists only on the Epic account side; EOSGS alone does not have it.

### Lobby attributes
Only attributes declared in the schema can be used. Map your attributes onto the EOS slots (`LobbyServiceAttribute1..100`).

### Using v1
Set `DefaultPlatformService=EOS` under `[OnlineSubsystem]` and enable `OnlineSubsystemEOS`. The settings also appear in Project Settings.

## How it works
With both EOS plugins enabled they register under the same `Epic` service, and `OnlineServicesEOS` wins by priority. The v2 API is C++ only and cannot be called from Blueprint, Python or Verse (an inference: there is no UFUNCTION exposure). There is no dedicated MCP toolset either.

No new 6.0 deprecations were found. Deprecations carried from 5.x include removal of the old login path and the move from `UNetDriverEOSBase` to `UNetDriverEOS`.

## Pitfalls
- **A key named `EncryptionKey` is stripped from packaged builds.** Always use `ClientEncryptionKey`.
- Without `bUseBuildIdOverride` / `BuildIdOverride` under `[OnlineServices]`, a warning appears every time.
- Enabling the switch for Epic's split services (`bShouldUseEpicModularPlugins`) stops the current EOS plugins from starting. No split plugin exists in this source, so leave it off.
- If you register an EOS NetDriver under its own definition name and use Iris, that name also needs Iris allowed (an inference).

## Related
- [Iris](Iris.md)
