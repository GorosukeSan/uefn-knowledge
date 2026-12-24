# navigation_path_start_non_navigable_error

> 要約: 経路を探す出発点に、歩ける場所が無かったことを表します。ナビメッシュの無いレベルでも、このエラーになります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Navigation`

## 動きと注意点
v44.00で、ナビメッシュの無いレベルから呼ぶと、次のどの場合もこのエラーでした。

- プレイヤーの足元から、400cm先まで
- 出発点か行き先が、50m上の空中
- 行き先が、床の外の1km先
- 呼んだ`entity`が、キャラクターではない

床の上から呼んでいるのに返ってくるなら、出発点の座標より先に、レベルのナビメッシュを疑いましょう。見分け方のコードは[navigation_path_error](../navigation_path_error/README.md)にあります。

`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# There is currently no navigable point at the start.
navigation_path_start_non_navigable_error<public> := class<computes><epic_internal>(navigation_path_error):
```
