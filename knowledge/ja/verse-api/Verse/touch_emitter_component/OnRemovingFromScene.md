# touch_emitter_component.OnRemovingFromScene

> 要約: （touch_emitter_component）シーンから外れるときの後始末。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
OnRemovingFromScene<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `touch_emitter_component を足して GetRepresentedEntity → RemoveFromEntity` → `represented=self inScene=false stillOnEntity=false`

## 仕様
- 実機: `touch_emitter_component` を足して `GetRepresentedEntity` を呼び、`RemoveFromEntity` すると `inScene=false stillOnEntity=false`（component はシーンからも entity からも外れる）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onremovingfromscene_example := class(touch_emitter_component):
    OnRemovingFromScene<override>():void =
        (super:)OnRemovingFromScene()
        Print("touch emitter removed")
```
