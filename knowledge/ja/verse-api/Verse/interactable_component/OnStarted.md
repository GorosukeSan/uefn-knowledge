# interactable_component.OnStarted

> 要約: `CanInteract`を通ったあと、インタラクトが始まるところで呼ばれます。`override`すると、始まってから成功するまでの流れを自分で作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

長押しやクールダウンが欲しいだけなら、[basic_interactable_component](../basic_interactable_component/README.md)の設定で足ります。ここを書き換えるのは、「2人が触れたら成功」のように、成功の決め方そのものを変えたいときです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 違う 2 人が触れて初めて成功する
two_person_interactable_component<public> := class<final_super>(interactable_component):
    var FirstAgent<private>:?agent = false

    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
        if (Waiting := FirstAgent?):
            # 同じ人の 2 回目なら、ここで失敗して始まらなかったことになる
            Waiting <> Agent
            set FirstAgent = false
            SignalSucceedEvent(Agent)
        else:
            set FirstAgent = option{Agent}
```

どのイベントが届くかは、ここで何を送ったかで決まります。`SignalStartEvent`しか呼ばなければ`StartedEvent`だけが届き、成功したことにはなりません。

## 動きと注意点
`<decides>`なので、途中の行が失敗すると`Start[]`も失敗します。v44.00で失敗する`OnStarted`を試すと、中で変えた変数は元に戻り、イベントは1つも届きませんでした。確かめる条件と書き換えを並べて書いても、中途半端な状態は残りません。

`basic_interactable_component`では、v43.00で`OnStarted`と`StartedEvent`の時点が変わりました。v42までは長押しが終わったとき、v43からは押し始めたときです。買い物や切り替えのように、終わってから行う処理は`SucceededEvent`で受けてください。

## 宣言
```verse
# Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to create a custom interaction behaviour.
OnStarted<native><native_callable><protected>(Agent:agent)<transacts><decides>:void
```
