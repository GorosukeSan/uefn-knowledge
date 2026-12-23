# touch_emitter_component.GetRepresentedEntity（@experimental）

> 要約: touch_emitter_component.GetRepresentedEntity（@experimental）
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception/touch_emitter_component（v43.10）`

## 宣言
```verse
# /Verse.org/Perception/touch_emitter_component（v43.10）
GetRepresentedEntity<public>()<transacts>:entity = external {}
```

## 引数・戻り値
- 引数なし。戻り値: v43.10 は `entity`（既定で `Entity`）。

## 上書き（v43.12）
```verse
represented_touch_emitter := class(touch_emitter_component):
    var Represented:?entity = false
    GetRepresentedEntity<override>()<transacts>:entity =
        if (E := Represented?) then E else Entity
```
- 乗り物の部品に emitter を付け、検知は乗り物本体（または運転者）のものとして扱う、といった用途。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Owner(Emitter:touch_emitter_component)<transacts>:?entity =
    # 知覚の持ち主になるエンティティ
    Handle := Emitter.GetRepresentedEntity()
    if (E := Handle.GetEntity[]):
        option{E}
    else:
        false
```
