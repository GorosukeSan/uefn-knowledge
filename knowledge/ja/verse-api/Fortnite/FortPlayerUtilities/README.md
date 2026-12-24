# FortPlayerUtilities（モジュール直下の関数・値）

> 要約: `FortPlayerUtilities` モジュール。プレイヤー関連のユーティリティをまとめる。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/FortPlayerUtilities`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsSpectator](IsSpectator.md) | `InAgent` が体験を観戦していれば成功し、そうでなければ失敗する（`<decides>`）。 |
| [GetSpectatedAgent](GetSpectatedAgent.md) | 観戦者が観戦している `agent` を返す。観戦していない場合や `agent` を観戦していない場合は失敗する（`<decides>`）。 |
| [GetSpectators](GetSpectators.md) | `InAgent` を観戦している `agent` の配列を返す。 |
| [Respawn](Respawn.md) | `InAgent` のキャラクターを `RespawnPosition` でリスポーンし、`RespawnRotation` のヨー角を適用する。 |
| [SendToLobby](SendToLobby.md) | `InPlayer` をメインのゲームロビーに戻す。 |
| [GetPlayersSpectating](GetPlayersSpectating.md) | `InPlayer` を観戦している `player` の配列を返す。 |
