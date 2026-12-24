# interactable_duration

> 要約: [basic_interactable_component](../basic_interactable_component/README.md)を長押しにする設定です。長押しの秒数と、同時に操作できる人数を決めます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
宝箱を開ける、仲間を救助するなど、操作している間は無防備になる、という駆け引きを作りたい物に使います。秒数が`0.0`以下なら、押した瞬間に成功します。

## 使い方
`basic_interactable_component`の`InteractableDuration`に入れます。中の値はあとから変えられるので、強化で速く開くようにする、といったことができます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# InteractableDuration を設定した basic_interactable_component と同じ entity に付ける
quick_hands_component<public> := class<final_super>(component):
    # 長押しの秒数を半分にする
    Halve<public>():void =
        if (Hold := Entity.GetComponent[basic_interactable_component].InteractableDuration?):
            set Hold.InteractDuration = Hold.InteractDuration * 0.5
```

長押し中の1人だけを短くしたいなら、`SetRemainingInteractDurationForAgent`で、その人の残り秒数を設定します。

## 動きと注意点
- 長押し中に`InteractDuration`を変えると、残りは「新しい秒数 − すでに押した秒数」になります。0以下になれば、その場で成功します。
- `MaxSimultaneousInteractors`を現在の人数より少なくしても、長押し中の人は取り消されません。新しく始められなくなるだけです。`false`なら人数の制限はありません。
- `GetRemainingInteractDurationForAgent[]`は、長押し中でない人では失敗します。
- コードから呼ぶ`Start[]`は、長押しを待たずに成功まで進みます（v44.00）。3秒に設定しても0.5秒後には終わっていて、残り秒数は読めませんでした。長押しの動作は、実際にボタンを押して確かめてください。

## 宣言
```verse
# Used to set an interaction duration.
interactable_duration<native><public> := class<concrete>:
    # The number of seconds an agent must spend interacting with the object to successfully complete an interaction.
    # 0.0 or less results in an immediate successful interaction.
    # If set during an interaction, the value given will be used for the next interaction and the remaining duration will be updated subtracting the new given value with the current time elapsed.
    # If the subtraction were zero or less it will immediately conclude.
    var InteractDuration<public>:float = external {}

    # The max number of simultaneous interactors. A value of false is unlimited.  This value represents how many agents may have active interactions.
    # If this changes to a value less than the current number of active interactions, those interactions are not canceled but new interactions will not start.
    var MaxSimultaneousInteractors<public>:?int = external {}

    # Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.Returns the same value when called multiple times within a transaction.
    GetRemainingInteractDurationForAgent<final><native><public>(Agent:agent)<decides><reads>:float

    # Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.
    SetRemainingInteractDurationForAgent<final><native><public>(Agent:agent, RemainingDuration:float)<transacts>:void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `InteractDuration` | `float` | 長押しの秒数。`0.0`以下ならすぐに成功 |
| `MaxSimultaneousInteractors` | `?int` | 同時に操作できる人数。`false`なら無制限 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetRemainingInteractDurationForAgent` | 長押し中の人の残り秒数を返す。長押し中でなければ失敗する |
| `SetRemainingInteractDurationForAgent` | 長押し中の人の残り秒数を設定する |
