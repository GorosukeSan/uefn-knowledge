# persona_component.OnReceive

> 要約: シーンのイベントを受け取る（protected なので entity の SendDown で届ける）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `persona_component 付き entity に probe_event を SendDown` → `sendDown(probe_event)=false`

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

onreceive_example := class(persona_component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        (super:)OnReceive(SceneEvent)
```
