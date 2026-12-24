# skeleton

> 要約: キャラクターなどの骨組み（スケルトン）を表す型です。ボーンの集まりで、[skeletal_animation](../skeletal_animation/README.md)が動かす対象になります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
自分のコードで直接扱う場面はありません。作ることも継承もできず、ボーンを読み書きする関数も公開されていません（v44.10）。

アニメーションを流すだけなら、`entity`に対して`PlaySkeletalAnimation[]`を呼びます。骨組みを自分で触る必要はありません。使い方は[skeletal_animation](../skeletal_animation/README.md)にあります。

## 動きと注意点
`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Skeletons are collections of bones & sets/chains
skeleton<native><public> := class<epic_internal>:
```
