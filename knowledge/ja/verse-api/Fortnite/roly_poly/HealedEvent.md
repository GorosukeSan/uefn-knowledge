# roly_poly.HealedEvent

> 要約: ローリーポリーが回復されたときに通知されるイベント。`healing_result` を送る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Signaled when healing is applied to the Roly Poly.
HealedEvent<override>():listenable(healing_result) = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 購読して待ったが、イベントは 1 回も届かなかった（Heal(30) で体力は 50 → 80 に増えた）。理由は未確認

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

healedevent_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.HealedEvent().Subscribe(OnHealed)

    OnHealed(Result:healing_result):void =
        Print("ローリーポリーが回復した")
```
