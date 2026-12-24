# healing_event

> 要約: [health_component](../health_component/README.md)を持つentityを回復させる`scene_event`です。相手の`SendUp`で送ります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
自作の的や敵など、Scene Graphで体力を持たせた物の回復に使います。プレイヤーなら[healable](../../Fortnite/healable/README.md)の`Heal`の方が短く書けます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }

# 効いた結果を返す
HealTarget(Target:entity, Amount:float):?health_adjustment_result =
    Event := healing_event:
        Context := health_adjustment_context{}
        Entries := array{health_adjustment_entry{HealthDelta := Amount}}
    Target.SendUp(Event)
    Event.Result
```

`HealthDelta`には、増やす量を正の数で入れます。返ってくる`Result`は実際に効いた結果で、相手に`health_component`が無ければ`false`のままです。

満タンのプールは飛ばされて次のプールへ進みます。書き方の細かい所は[damage_event](../damage_event/README.md)と同じです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A health adjustment delivered as healing; cast to distinguish in OnReceive.
healing_event<native><public> := class(health_adjustment_event):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [health_adjustment_event（中のフィールド）](../health_adjustment_event/README.md)
