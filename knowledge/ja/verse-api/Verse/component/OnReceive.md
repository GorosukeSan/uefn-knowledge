# component.OnReceive

> 要約: SendDown / SendUp で届いた scene_event を受け取る。true を返すと消費して、それ以上先へ送られない。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Respond to a scene event. Return true to consume the event and halt propagation to the next entity.
OnReceive<native_callable><protected>(SceneEvent:scene_event):logic = external {}
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `受け手 1 つの entity に普通のイベント・消費するイベントを SendDown` → `normal ret=false received=1 | consume ret=true received=2`
- 片側だけ確認（v44.00 実機）: `シーン外の entity に付けた component へ SendDown` → `notInScene ret=false received=0`

## 仕様
- `true` を返すと、イベントは次の entity（`SendDown` なら子孫、`SendUp` なら祖先）へ進まない。同じ entity の残りの component には届く（確認済み（v43.00 実機））。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

ping := class<castable>(scene_event){}
c := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (P := ping[SceneEvent]):
            Print("ping")
        false   # 消費しない
```
