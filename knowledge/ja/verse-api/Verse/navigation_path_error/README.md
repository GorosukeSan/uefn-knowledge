# navigation_path_error

> 要約: `FindPath`が経路を返せなかった理由です。理由ごとに派生した型が3つあり、キャストで見分けます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Navigation`

## 使い方
`FindPath`の結果から`GetError[]`で取り出し、`型[Error]`が成功するかを順番に試します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Navigation }

path_report_component<public> := class<final_super>(component):
    # 届かない理由をログに出す
    Report<public>(Goal:vector3):void =
        Result := Entity.FindPath(Entity.GetGlobalTransform().Translation, Goal)
        if (Error := Result.GetError[]):
            if (navigation_path_start_non_navigable_error[Error]):
                Print("出発点が歩ける場所にない")
            else if (navigation_path_destination_non_navigable_error[Error]):
                Print("目的地が歩ける場所にない")
            else if (navigation_path_invalid_instigator_error[Error]):
                Print("動かす entity がシーンにいない")
            else:
                Print("ほかの理由")
```

| 派生した型 | 公式の説明 | 見直す所 |
| --- | --- | --- |
| [navigation_path_start_non_navigable_error](../navigation_path_start_non_navigable_error/README.md) | 出発点に歩ける場所が無い | 出発点の位置、レベルのナビメッシュ |
| [navigation_path_destination_non_navigable_error](../navigation_path_destination_non_navigable_error/README.md) | 目的地に歩ける場所が無い | 目的地の位置 |
| [navigation_path_invalid_instigator_error](../navigation_path_invalid_instigator_error/README.md) | 探す`entity`がもう無いか、シーンにいない | `FindPath`を呼んだ`entity` |

## 動きと注意点
ナビメッシュが無いレベルでは、どの条件で試しても、出発点のエラーになりました（v44.00）。行き先を50m上の空中にしたときも、シーンに入れていない`entity`で呼んだときも同じです。種類だけで原因を決めず、まずナビメッシュがあるかを確かめてください。

目的地に届かないだけなら、エラーではなく、途中までの経路が返ります（[navigation_path](../navigation_path/README.md)の`CanReachDestination`）。

`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Why `FindPath` returned no path. Each subclass is one reason.
navigation_path_error<public> := class<abstract><computes><castable><epic_internal>:
```

## 関連
- [entity.FindPath](../entity/FindPath.md)
