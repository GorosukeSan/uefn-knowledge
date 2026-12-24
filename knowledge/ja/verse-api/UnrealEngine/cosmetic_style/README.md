# cosmetic_style

> 要約: 同じアウトフィットを、遊ぶ島の種類に合わせて違う形で見せるための区分です。自分で作るときに使うのは`DefaultCosmeticStyle`だけです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 使い方
`cosmetic`の`Styles`で、prefabと結び付ける鍵として使います。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }

# エディタで作ったprefabのクラスの代わり
ranger_prefab := class(feminine_medium_outfit_template){}

ranger_outfit := class<concrete>(fort_outfit_cosmetic):
    Styles<override>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) =
        map{DefaultCosmeticStyle => ranger_prefab}
```

`DefaultCosmeticStyle`に入れたprefabは、名前とアイコンの元にもなります。必ず1つ入れておきます。

## 動きと注意点
新しいスタイルは自分では作れません。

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

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Name` | `message` | 表示名 |
| `Description` | `message` | 説明 |

## 関連
- [cosmetic](../cosmetic/README.md)
- [cosmetic_prefab](../cosmetic_prefab/README.md)
