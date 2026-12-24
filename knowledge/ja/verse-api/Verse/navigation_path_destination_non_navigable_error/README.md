# navigation_path_destination_non_navigable_error

> 要約: 経路の目的地に、歩ける場所が無かったことを表します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Navigation`

## 動きと注意点
空中や壁の中のように、立てない場所を目的地にしたときの理由です。クリックした場所や乱数で決めた場所へ向かわせるなら、このエラーのときだけ、行き先を選び直すとよいでしょう。

ただし出発点の判定が先に落ちると、こちらは返りません。v44.00でナビメッシュの無いレベルから50m上の空中を目指すと、返ったのは[出発点のエラー](../navigation_path_start_non_navigable_error/README.md)でした。

`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# There is currently no navigable point at the destination.
navigation_path_destination_non_navigable_error<public> := class<computes><epic_internal>(navigation_path_error):
```

## 関連
- [navigation_path_error](../navigation_path_error/README.md)
