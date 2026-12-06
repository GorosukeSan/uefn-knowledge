# player_input

> 要約: プレイヤーごとの入力管理クラス。旧モジュールのもので、代わりに `/Verse.org/Input` の `player_input` を使う。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/ControlInput`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3630}
@deprecated
# Deprecated: use 'player_input' from the '/Verse.org/Input' module instead. This is the main manager class for input-related settings and functions for a player.
(/UnrealEngine.com/ControlInput:)player_input<native><public> := class:
```

- `@available {MinUploadedAtFNVersion := 3630}`（v36.30 以降にアップロードしたプロジェクトで使える）
- `@deprecated`: 非推奨

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddInputMapping](AddInputMapping.md) |  |
| [RemoveInputMapping](RemoveInputMapping.md) |  |
| [GetInputEvents](GetInputEvents.md) |  |

## 注意点
- 非推奨: `/Verse.org/Input` の `player_input` を使う。
