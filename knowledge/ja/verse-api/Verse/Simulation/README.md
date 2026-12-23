# Simulation（モジュール直下の関数・値）

> 要約: Verse のモジュール `Simulation`。直下の関数は 3 個（`GetSession`・`GetSimulationElapsedTime`・`Sleep`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetSession](GetSession.md) | Returns the `session` corresponding to the current round.  The result can be used with `weak_map` to implement global va |
| [Sleep](Sleep.md) | Waits specified number of seconds and then resumes. If `Seconds` = 0.0 then it waits until next tick/frame/update. If `S |
| [GetSimulationElapsedTime](GetSimulationElapsedTime.md) | Get the seconds that have elapsed since the world began simulating |
| MakeLocalizableValue |  |
