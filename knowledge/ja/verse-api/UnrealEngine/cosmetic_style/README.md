# cosmetic_style

> 要約: A style a cosmetic can be presented in, such as Fortnite or LEGO. Styles are unique, named, module-level instances compared by identity.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# A style a cosmetic can be presented in, such as Fortnite or LEGO. Styles are unique, named, module-level instances compared by identity.
cosmetic_style<native><public> := class<unique><final><allocates><epic_internal>:
    # The display name of this style.
    Name<public>:message

    # The full description of this style.
    Description<public>:message
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Name` | `Name<public>:message` | The display name of this style. |
| `Description` | `Description<public>:message` | The full description of this style. |

## 実機での挙動
（未検証）
