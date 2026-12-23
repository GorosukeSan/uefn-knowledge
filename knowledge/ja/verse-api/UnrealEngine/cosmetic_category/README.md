# cosmetic_category

> 要約: A slot in a cosmetic loadout. Categories are unique, named, module-level instances compared by identity.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A slot in a cosmetic loadout. Categories are unique, named, module-level instances compared by identity.
cosmetic_category<native><public> := class<unique><final><allocates>:
    # The display name of this category.
    Name<public>:message

    # The full description of this category.
    Description<public>:message
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Name` | `Name<public>:message` | The display name of this category. |
| `Description` | `Description<public>:message` | The full description of this category. |

## 実機での挙動
（未検証）
