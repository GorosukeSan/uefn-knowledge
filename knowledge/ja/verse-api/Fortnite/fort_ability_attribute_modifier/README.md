# fort_ability_attribute_modifier

> 要約: 速さや体力の上限などの変え方です。足す・掛ける・置き換えるの3つから選びます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[fort_attribute_modifier](../fort_attribute_modifier/README.md)の`Modifier`に入れて、`Value`の意味を決めます。体力の上限を50増やすなら`Add`で`50.0`、足を1.5倍にするなら`Multiply`で`1.5`、いつも同じ値にそろえるなら`Override`です。

元の値を気にせず効かせたい速さや重力には、`Multiply`が扱いやすいです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute_modifier<native><public> := enum<open>:
    Add
    Multiply
    Override
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）
