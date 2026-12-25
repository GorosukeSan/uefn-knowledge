# event.Subscribe

> 要約: `Signal`のたびに呼ばれる関数を登録します。戻り値の`cancelable`は、登録を外すための物です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 周回の記録係。いちばん速い周を覚える
lap_counter_component<public> := class<final_super>(component):
    # 1 周するたびに、周回を見張る側が Signal する
    LapCompleted<public>:event(float) = event(float){}

    var BestSeconds<private>:?float = false
    var Subscription<private>:?cancelable = false

    # 計測を始める。もう始めていれば、登録を増やさない
    StartRecording<public>():void =
        StopRecording()
        set Subscription = option{LapCompleted.Subscribe(OnLapCompleted)}

    StopRecording<public>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false

    OnEndSimulation<override>():void =
        StopRecording()
        (super:)OnEndSimulation()

    OnLapCompleted(LapSeconds:float):void =
        # まだ記録が無いか、速かったときだけ書き換える
        if (LapSeconds < (BestSeconds? or Inf)):
            set BestSeconds = option{LapSeconds}
            Print("best lap: {LapSeconds}")
```

関数の引数は、`event(int)`なら`int`が1つ、`event()`なら無しです。番号などを足して渡したい場合は、その値を持つクラスを1つ作り、メソッドを登録します（[Subscribeのcancelable管理](../../../uefn/01_VerseLanguage/SubscriptionLifecycle.md)）。

## 動きと注意点
戻り値は捨てないで、変数に入れておきます。捨てると外す方法が無くなり、ラウンドのたびに登録し直す作りでは、処理が2回、3回と重なります。

同じ関数を2回登録すると、1回の`Signal`で2回呼ばれます。`cancelable`も2つできるので、片方だけ外せば1回に戻ります。

登録した関数の中では待てません。待つ処理は、そこから`spawn`するか、[Await](Await.md)のループで受けます。

失敗する可能性がある条件の中では登録しません。`Subscribe`はロールバックできる関数なので、条件が外れると登録も無かったことになります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Registers `Callback` to be invoked each time `Signal` is called.
# Call `Cancel` on the returned `cancelable` to unregister `Callback`.
Subscribe<native><override>(Callback:type {_(:t):void})<transacts>:cancelable
```
