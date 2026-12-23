# prompt_binding_definition

> 要約: セッションに登録する機能を記述する構造体。`Name` と `Description` がモデルに渡される。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4120}
# Describes a capability registered on a session. The Name and Description are provided to the AI in the prompt.
prompt_binding_definition<native><public> := struct:
    # Human-readable name the AI prompt sees when deciding which capability to call.
    Name<native><public>:message

    # Describes when/why the AI prompt should pick this capability.
    Description<native><public>:message
```

- `@available {MinUploadedAtFNVersion := 4120}`（v41.20 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Name` | `Name<native><public>:message` | Human-readable name the AI prompt sees when deciding which capability to call. |
| `Description` | `Description<native><public>:message` | Describes when/why the AI prompt should pick this capability. |
