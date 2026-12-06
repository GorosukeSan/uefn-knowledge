# float_input_event

> 要約: An input_event produced by a float-valued input_action, such as an analog trigger.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# An input_event produced by a float-valued input_action, such as an analog trigger.
float_input_event<native><public> := class<epic_internal>(input_event(float)):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）
