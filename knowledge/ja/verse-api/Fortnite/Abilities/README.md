# Abilities（モジュール直下の値）

> 要約: 非推奨です。代わりに`fort_self_ability_target_query`を使います。「使った本人」を能力の対象にする型の、古い名前`self_ability_target_query`だけが残っています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
新しく使う場面はありません。`self_ability_target_query`は`fort_self_ability_target_query`の別名なので、名前を置き換えるだけで同じ意味になります。

宣言の`DiscontinuedAtFNVersion := 4400`は、v44.00から廃止という意味です。v44.10では、名前を書いただけでコンパイルエラーになります（V3695）。能力の作り方は[fort_template_ability](../fort_template_ability/README.md)にまとめています。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
@deprecated {Message := "Use `fort_self_ability_target_query` instead."; DiscontinuedAtFNVersion := 4400}
self_ability_target_query<public> := fort_self_ability_target_query
```
