# entity.SendDown

> 要約: `scene_event`を、自分の`component`から順に子孫へ配ります。だれが受けるかを送る側が知らなくてよいので、「ラウンドが始まった」のような知らせに向いています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

round_started_event<public> := class(scene_event):
    RoundNumber<public>:int = 1

# ゲーム全体の親に付ける
round_announcer_component<public> := class<final_super>(component):
    @editable
    RoundSeconds:float = 60.0

    OnSimulate<override>()<suspends>:void =
        # 子孫の component がそろうのを待つ
        Sleep(0.0)
        var RoundNumber:int = 1
        loop:
            Entity.SendDown(round_started_event{RoundNumber := RoundNumber})
            Sleep(RoundSeconds)
            set RoundNumber += 1

# 子孫のどこに付けてもよい
round_listener_component<public> := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Started := round_started_event[SceneEvent]):
            Print("round {Started.RoundNumber}")
        # 知らせなので消費しない
        false
```

受ける側は`OnReceive`でイベントの型を確かめて、`false`を返します。`false`は「受け取ったけれど、次にも回して」という意味です。

最初に`Sleep(0.0)`を挟んでいるのは、子孫の`component`がそろう前に送ると、最初の知らせを取りこぼすためです。

## 動きと注意点
自分と同じ`entity`の`component`にも届きます。受け取る`component`が送り主と同じ場所にいると、自分の送ったイベントを自分で受けることになります。

受け手が`true`を返すと、そこから先の`entity`には届かず、戻り値も`true`になります。宛先が1人だけの依頼なら、「引き受けた相手がいたか」の確認に使えます。全員に配りたい知らせで`true`を返す受け手が混ざると、そのあとに回るはずだった`entity`が反応しなくなります。受け手の子孫だけでなく、隣に並んだ`entity`とその子孫にも届かないことがあります（[消費の決まり](../../../uefn/02_SceneGraphDesign/SceneEventConsumption.md)）。

シーンの外にいる`component`には届きません。`player`もシーンのルートの下にいないので、ルートから送っても届きません。

`component`にも同じ名前の`SendDown`がありますが、そちらはその`component`1つだけに渡す関数です。`component`の中で`Entity.`を付けずに`SendDown(…)`と書くと、子孫には届きません。

## 宣言
```verse
# Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendDown will be invoked on each child entity.  Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic
```

## 関連
- [scene_eventの届く範囲](../../../uefn/02_SceneGraphDesign/SceneEventRouting.md)
