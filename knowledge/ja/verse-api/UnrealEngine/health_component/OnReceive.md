# health_component.OnReceive

> 要約: damage_event / healing_event を受けてプールを増減し、OnDamaged などを出す（protected なので entity の SendUp で届ける）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# Adjustments arrive as scene events (senders build them and SendUp to
# the target). A processed event is consumed to stop it climbing past the
# first health component; unhandled events keep traversing.
OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `100/100 のプールに damage 30 → heal 10 → damage 500 を SendUp` → `damage30: consumed=true hp=70.000000 results=1[30.000000;] excess=0 | heal10: consumed=true hp=80.000000 | damage500: hp=0.000000 results=1[80.000000;] excess=1 alive=no | events damaged=2 healed=1 died=1`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onreceive_example := class(health_component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        # 既定の処理（ダメージ・回復の適用）に任せる
        (super:)OnReceive(SceneEvent)
```
