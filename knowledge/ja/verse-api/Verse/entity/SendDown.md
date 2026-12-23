# entity.SendDown

> 要約: scene_event を自分の component → 子孫の順に送る。誰かが消費（OnReceive が true）すると止まり、true を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendDown will be invoked on each child entity.  Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `親子に受け手、消費しないイベントを親から SendDown` → `ret=false parent=1 child=1`
- 片側だけ確認（v44.00 実機）: `親が消費するイベントを親から SendDown` → `ret=true parent=1 child=0`
- 片側だけ確認（v44.00 実機）: `親 > 子 2 つ > 孫（全員 component）で、消費しないイベントを親から SendDown し、各受信数を見る` → `ret=false parent=1 k1=1 k2=1 grand=1` — 2方向目: 親子に受け手、消費しないイベントで ret=false parent=1 child=1
- 確認済み（v44.00 実機、2 方向: 戻り値と、親・子・孫の受信数（消費する / しない））

## 仕様
- 消費（`OnReceive` が true）があると、フロンティアの残りは訪問しない（ループ条件 `!bConsumed`）。ただし同じ entity の残りの component には配られる（UEFN 実機の記録: 親が消費すると子には届かない）。

## 例
```verse
using { /Verse.org/SceneGraph }

ping_event := class(scene_event){}

# 子孫へ通知する。component は OnReceive で受ける
Broadcast(E:entity):logic =
    E.SendDown(ping_event{})

listener_component := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (ping_event[SceneEvent]):
            false   # 消費しない
        else:
            false
```
