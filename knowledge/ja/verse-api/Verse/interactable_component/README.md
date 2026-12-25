# interactable_component

> 要約: 近づいた人に操作の表示を出し、インタラクトを受け付けます。押した人が`agent`で届くので、扉のスイッチや調べられる物を作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
押したらすぐ反応すればよい物に使います。長押し、クールダウン、回数制限が欲しいなら、それを足した[basic_interactable_component](../basic_interactable_component/README.md)を選びます。触れただけで反応させたいなら、[mesh_component](../mesh_component/README.md)の`EntityEnteredEvent`です。

2つを同じ`entity`に付けることはできません。どちらも`interactable_component`の仲間で、1つの`entity`に1つだけだからです。

## 使い方
メッシュの付いた`entity`にこの`component`を付け、`SucceededEvent`を待ちます。下は、同じ`entity`に付けて明かりを切り替える例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# メッシュ・明かり・interactable_component の付いた entity に付ける
light_switch_component<public> := class<final_super>(component):
    # 押したあと、次を受け付けるまでの秒数
    @editable
    RestSeconds:float = 1.0

    OnSimulate<override>()<suspends>:void =
        if:
            Interactable := Entity.GetComponent[interactable_component]
            Light := Entity.GetComponent[light_component]
        then:
            loop:
                Interactable.SucceededEvent.Await()
                Toggle(Light)
                Rest(Interactable)
        else:
            Print("light_switch: interactable or light is missing")

    # 休んでいる間は、表示も消す。途中で終わっても、必ず受け付ける状態に戻す
    Rest(Interactable:interactable_component)<suspends>:void =
        Interactable.Disable()
        defer:
            Interactable.Enable()
        Sleep(RestSeconds)

    Toggle(Light:light_component):void =
        if (Light.IsEnabled[]):
            Light.Disable()
        else:
            Light.Enable()
```

処理は`SucceededEvent`に書きます。`StartedEvent`は始まったときの知らせで、長押しのある派生クラスに替えると、押し始めただけで動いてしまいます。

人によって使えるかどうかを変えたい場合は、継承して[CanInteract](CanInteract.md)に条件を足します。表示の文を変えるなら`InteractMessage`を`override`します。何も変えないと、使えるときは「Interact」、`Disable()`の間は「Can't Interact」が返ります（v44.00）。

## 動きと注意点
付けた直後から受け付けます。`Disable()`すると、表示が出なくなり、`CanInteract[]`と`Start[]`も失敗します。効くのは全員です。1人だけ止めたいときは`CanInteract`で断ります。

`CanceledEvent`は、この型のままでは送られません。digestによると、派生クラスが必要なときに送るために用意された物です。

`SignalStartEvent`、`SignalSucceedEvent`、`SignalCancelEvent`は、継承して独自の操作を作るときに使います（[OnStarted](OnStarted.md)）。送ったイベントだけが届きます。

v43.12以前では、始まる前に`Disable()`した物が`Enable()`しても戻らない不具合がありました。v44.00で修正が告知されています（[修正された不具合](../../../uefn/02_SceneGraphDesign/InteractableComponentFixes.md)）。

## 宣言
```verse
# Used to handle general interaction.
interactable_component<native><public> := class<final_super>(component, enableable):
    # Enable interaction with the component.
    Enable<native><override>():void

    # Disable interaction with the component. Disabled components do not provide interaction prompts.
    Disable<native><override>():void

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<native><override>()<transacts><decides>:void

    # Event fires when a successful interaction starts. Sends the interacting agent. InteractDuration at or below 0 makes this event identical to InteractSucceededEvent.
    StartedEvent<native><public>:listenable(agent) = external {}

    # Event fires when an interaction has completed successfully. Sends the formerly interacting agent. InteractDuration at or below 0 makes this event identical to InteractStartedEvent.
    SucceededEvent<native><public>:listenable(agent) = external {}

    # Event fires when an interaction has ended before completing successfully. Sends the formerly interacting agent. interactable_component cannot be canceled, this event is provided for subclasses to fire where appropriate.
    CanceledEvent<native><public>:listenable(agent) = external {}

    # Attempt to start an interaction. Fails if the agent does not pass the CanInteract function.
    Start<final><public>(Agent:agent)<transacts><decides>:void = external {}

    # Fires the StartedEvent event.
    SignalStartEvent<native><protected>(Agent:agent)<transacts>:void

    # Fires the SucceededEvent event.
    SignalSucceedEvent<native><protected>(Agent:agent)<transacts>:void

    # Fires the CanceledEvent event.
    SignalCancelEvent<native><protected>(Agent:agent)<transacts>:void

    # Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to create a custom interaction behaviour.
    OnStarted<native><native_callable><protected>(Agent:agent)<transacts><decides>:void

    # Returns whether the specified agent can interact.
    CanInteract<native><native_callable><public>(Agent:agent)<decides><reads>:void

    # Returns an appropriate message to display to players to communicate the current state of the interactable.
    InteractMessage<native><native_callable><public>(Agent:agent)<decides><reads>:message
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `StartedEvent` | 始まったときに、操作した人を渡します |
| `SucceededEvent` | 成功したときに、操作した人を渡します |
| `CanceledEvent` | 途中で終わったときに、操作していた人を渡します。送るのは派生クラスです |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 全員のインタラクトを受け付けます |
| `Disable` | 全員のインタラクトを止め、表示も出さなくします |
| `IsEnabled` | `Disable()`されていなければ成功します |
| [CanInteract](CanInteract.md) | その人が使えるなら成功します。`override`して条件を足せます |
| `InteractMessage` | 画面に出す文を返します。`override`して変えられます |
| [Start](Start.md) | コードからインタラクトを始めます |
| [OnStarted](OnStarted.md) | 始まったときの動きです。`override`して作り替えられます |
| `SignalStartEvent` | 派生クラスから`StartedEvent`を送ります |
| `SignalSucceedEvent` | 派生クラスから`SucceededEvent`を送ります |
| `SignalCancelEvent` | 派生クラスから`CanceledEvent`を送ります |

## 関連
- [鍵を取った人だけが開けられるドア](../../../uefn/06_Samples/KeyAndDoor.md)
