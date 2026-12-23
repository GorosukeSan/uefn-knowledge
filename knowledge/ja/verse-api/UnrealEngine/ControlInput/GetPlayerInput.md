# ControlInput.GetPlayerInput

> 要約: プレイヤーの入力関連のデータと設定にアクセスする。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/ControlInput`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3630}
@deprecated
# Deprecated: use 'GetPlayerInput' from the '/Verse.org/Input' module instead. Access input-related data and settings for a player.
(/UnrealEngine.com/ControlInput:)GetPlayerInput<native><public>(Player:player)<transacts><decides>:(/UnrealEngine.com/ControlInput:)player_input
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3630}`（v36.30 以降にアップロードしたプロジェクトで使える）
- `@deprecated`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーで GetPlayerInput[]` → `ok`

## 注意点
- 非推奨。代わりに `/Verse.org/Input` モジュールの `GetPlayerInput` を使う。

## 例
```verse
using { /UnrealEngine.com/ControlInput }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Bind(Player:player, Mapping:input_mapping):void =
    if (Input := GetPlayerInput[Player]):
        Input.AddInputMapping(Mapping)
```
