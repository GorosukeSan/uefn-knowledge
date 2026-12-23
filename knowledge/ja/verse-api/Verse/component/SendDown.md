# component.SendDown

> 要約: component から、同じ entity の component と子孫へ scene_event を送る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Send a scene event to this component, invoking OnReceive.  Returns true if any participant consumed the event.
SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `別の component（probe_component2）から SendDown` → `ret=false sameEntity=0 child=0`
- 片側だけ確認（v44.00 実機）: `component.SendDown を entity.SendDown と比べる（自分・子の受信数、消費したときの戻り値）` → `component ret=0 recv=10 | entity ret=0 recv=21 | consume ret=1 recv=31`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

ping := class(scene_event){}
c := class<final_super>(component):
    NotifySiblings():void =
        for (C : Entity.GetComponents()):
            C.SendDown(ping{})
```
