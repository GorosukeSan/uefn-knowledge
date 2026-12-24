# skeletal_animation

> 要約: キャラクターなどのスケルトンを動かす、アニメーションのアセットを表す型です。実験的機能なので、公開する島では使えません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
自分で作る型ではなく、プロジェクトに入れたアニメーションを、この型の値として受け取ります。使い道は、`entity`の`PlaySkeletalAnimation[]`に渡して再生することです。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# あいさつを1回再生する。再生できなければ失敗する
PlayGreeting<public>(Actor:entity, Greeting:skeletal_animation)<transacts><decides>:void =
    Actor.PlaySkeletalAnimation[Greeting]
```

途中で止めたいときは、戻り値の[play_skeletal_animation_result](../play_skeletal_animation_result/README.md)を取っておきます。

## 動きと注意点
- `Evaluate`はスケルトンのポーズを計算する関数で、エンジンの側が使います。渡す`skeleton`をコードで作る方法は、v44.00では見つかりませんでした。自分から呼ぶ場面はありません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# A modifier of skeletons, used to animate meshes using skeletal animation
skeletal_animation<native><public> := class<castable><epic_internal>(modifier(skeleton)):
    Evaluate<native><override>(InValue:skeleton)<reads>:skeleton
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | 説明 |
| --- | --- |
| `Evaluate` | スケルトンに、このアニメーションを適用した結果を返す。 |

## 関連
- [play_skeletal_animation_result](../play_skeletal_animation_result/README.md)
