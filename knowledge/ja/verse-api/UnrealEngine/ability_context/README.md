# ability_context

> 要約: アビリティの起動時に渡されるデータ。誰が発動したか（`Instigator`）、誰が協力したか（`Participants`）、何に当たったか（`Targets`）を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Data passed on activation of an ability. Holds who fired, who helped, and what got hit.
# Subclass to provide specific context for custom ability effects
ability_context<native><public> := class<concrete>:
    var Instigator<native><public>:?entity = external {}

    var Participants<native><public>:[]entity = external {}

    var Targets<native><public>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Instigator` | `var Instigator<native><public>:?entity = external {}` |  |
| `Participants` | `var Participants<native><public>:[]entity = external {}` |  |
| `Targets` | `var Targets<native><public>:[]entity = external {}` |  |
