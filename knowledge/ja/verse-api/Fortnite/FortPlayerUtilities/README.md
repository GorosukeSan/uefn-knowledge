# FortPlayerUtilities（モジュール直下の関数・値）

> 要約: `FortPlayerUtilities` モジュール。プレイヤー関連のユーティリティをまとめる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/FortPlayerUtilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsSpectator](IsSpectator.md) | Succeeds if `InAgent` is spectating the experience. Fails otherwise. |
| [GetSpectatedAgent](GetSpectatedAgent.md) | Returns the agent a spectator is currently spectating, fails if the spectator isn't spectating or isn't spectating an ag |
| [GetSpectators](GetSpectators.md) | Returns an `[]agent`s currently spectating `InAgent`. |
| [Respawn](Respawn.md) | Respawns the character for `InAgent` at the provided `RespawnPosition` and applies the yaw of `RespawnRotation`. |
| [SendToLobby](SendToLobby.md) | Sends `InPlayer` back to the main game lobby. |
| [GetPlayersSpectating](GetPlayersSpectating.md) | Returns an `[]player`s currently spectating `InPlayer`. |
