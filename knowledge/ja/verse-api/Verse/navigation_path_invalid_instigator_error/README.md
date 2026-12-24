# navigation_path_invalid_instigator_error

> 要約: 経路を探す`entity`がもう無いか、シーンにいないことを表します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Navigation`

## 動きと注意点
倒された敵や、`RemoveFromParent`で外した物の経路を探し続けると、この理由に当たります。探し直しても直らないので、受け取ったら移動のループごと終わらせます。

判定の順番には注意が必要です。v44.00でナビメッシュの無いレベルでは、シーンに入れていない`entity`で呼んでも[出発点のエラー](../navigation_path_start_non_navigable_error/README.md)が返りました。シーンにいるかどうかは、`FindPath`の前に`Entity.IsInScene[]`で確かめる方が確実です。

`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# `Instigator` is gone or not in the scene.
navigation_path_invalid_instigator_error<public> := class<computes><epic_internal>(navigation_path_error):
```

## 関連
- [navigation_path_error](../navigation_path_error/README.md)
