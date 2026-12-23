# npc_spawner_device.SetNPCCharacterDefinition

> 要約: 使用するNPCキャラクター定義を設定する。現在の定義とキャラクターの種類が異なる場合は失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the NPC character definition to use. Fails if the character type is different from one in the current definition.
SetNPCCharacterDefinition<public>(CharacterDefinition:npc_character_definition)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->
