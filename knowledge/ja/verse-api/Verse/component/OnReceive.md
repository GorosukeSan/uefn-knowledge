# component.OnReceive

> 要約: `SendDown`や`SendUp`で送られてきた`scene_event`を受け取ります。いろいろな種類がここへ届くので、型で見分けてから処理します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 全員への知らせ
power_cut_event<public> := class(scene_event){}

# 空いている 1 台だけが引き受ければよい依頼
call_elevator_event<public> := class(scene_event):
    TargetFloor<public>:int = 1

elevator_component<public> := class<final_super>(component):
    var IsBusy<private>:logic = false
    MoveRequested<private>:event(int) = event(int){}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (power_cut_event[SceneEvent]):
            Print("elevator: stopped by a power cut")
            false
        else if (Call := call_elevator_event[SceneEvent], not IsBusy?):
            set IsBusy = true
            MoveRequested.Signal(Call.TargetFloor)
            true
        else:
            false

    OnSimulate<override>()<suspends>:void =
        loop:
            TargetFloor := MoveRequested.Await()
            Print("elevator: going to {TargetFloor}")
            Sleep(3.0)
            set IsBusy = false
```

最初の知らせは全員に向けた物なので`false`、2つ目は「だれか1人が引き受ければよい」依頼なので`true`を返しています。送った側は、戻り値が`true`かどうかで引き受け手がいたかを知れます。

## 動きと注意点
`true`で止まるのは、次の`entity`へ進むところです。同じ`entity`に付いたほかの部品には、そのあとも届きます（v43.00）。1人だけが動くようにしたいなら、受け手を別々の`entity`に置くか、受けた側で重複を防ぎます。

型を確かめずに`true`を返すと、自分に関係のないイベントまで止めてしまいます。迷ったら`false`です。

`<suspends>`ではないので、この中では待てません。時間のかかる処理は、自分の`event`を`Signal()`して`OnSimulate`側で受けます。

シーンに入っていない`component`には届きません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Respond to a scene event. Return true to consume the event and halt propagation to the next entity.
OnReceive<native_callable><protected>(SceneEvent:scene_event):logic = external {}
```

## 関連
- [消費の決まり](../../../uefn/02_SceneGraphDesign/SceneEventConsumption.md)
- [Entity.SendDown](../entity/SendDown.md)
