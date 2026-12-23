# entity.SendUp

> 要約: scene_event を自分の component → 親 → … の順に送る。消費されると止まり、true を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Send a scene event to this entity and then up the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendUp will be invoked on this entity's parent. Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
SendUp<native><native_callable><final><public>(SceneEvent:scene_event):logic
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `親子に受け手、消費しないイベントを子から SendUp` → `ret=false parent=1 child=1`
- 片側だけ確認（v44.00 実機）: `親・孫だけに受け手（間の子には無し）。孫から消費しない / 消費するイベントを順に SendUp し、受信数を見る` → `nonConsume ret=false parent=1 grand=1 | consume ret=true parent=1 grand=2` — 2方向目: 親子に受け手、消費しないイベントで ret=false parent=1 child=1
- 確認済み（v44.00 実機、2 方向: 戻り値と、親・孫の受信数（消費する / しない））

## 例
```verse
using { /Verse.org/SceneGraph }

ping_event := class(scene_event){}

# 親方向へ通知する。どこかが消費したら true
Notify(E:entity):logic =
    E.SendUp(ping_event{})
```
