# interactable_cooldown

> 要約: [basic_interactable_component](../basic_interactable_component/README.md)に付ける、全員共通のクールダウンです。だれかが成功すると、全員がしばらく使えなくなります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
回復の泉やみんなで使うレバーのように、使うと充電が必要になる物に合います。使った本人だけを待たせたいなら[interactable_cooldown_per_agent](../interactable_cooldown_per_agent/README.md)です。

## 使い方
`basic_interactable_component`の`Cooldown`に入れます。クールダウンが終わると`ExpiredEvent`が届くので、また使えることを見た目で知らせられます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Cooldown を設定した basic_interactable_component と、明かりのある entity に付ける
fountain_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if:
            Fountain := Entity.GetComponent[basic_interactable_component]
            Cooldown := Fountain.Cooldown?
            Light := Entity.GetComponent[light_component]
        then:
            loop:
                Fountain.SucceededEvent.Await()
                # クールダウン中は明かりを消す
                Light.Disable()
                Cooldown.ExpiredEvent.Await()
                Light.Enable()
```

## 動きと注意点
- `Duration`のデフォルト値は`0.0`で、このままでは働きません。0より大きい値を入れます。
- 途中で`Duration`を変えても、進行中のクールダウンの残り時間は変わりません。進行中の分を変えたいときは`RemainingDuration`の方を書き換えます。
- クールダウンが始まると、ほかの人の長押しは取り消されます。何人も同時に長押しできる物に付けると、1人が成功した瞬間に、残りの全員がやり直しになります。
- 5秒に設定して`Start[]`が成功した直後は、`CanInteract[]`が失敗し、残りは約4.9秒でした（v44.00）。残りは[basic_interactable_component](../basic_interactable_component/README.md)の`GetRemainingCooldownDurationAffectingAgent`でも読めます。

## 宣言
```verse
# Used to set a cooldown when interacted.
interactable_cooldown<native><public> := class<concrete>:
    @editable
    # The number of seconds after a successful interaction, before being able to initiate a subsequent interaction for anyone.
    # This is only used if duration is greater than 0.0. Modifying this does not affect the RemainingDuration.
    # When a cooldown starts on the component all other interactions are canceled.
    var Duration<native><public>:float = external {}

    # The remaining cooldown, in seconds, before new interactions can be initiated on this component.
    var<public> RemainingDuration<public>:float = external {}

    # Event which fires when the shared cooldown expires.
    ExpiredEvent<native><public>:listenable(tuple()) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Duration` | `float` | クールダウンの秒数。0より大きいときだけ働く |
| `RemainingDuration` | `float` | 残り秒数 |
| `ExpiredEvent` | `listenable(tuple())` | クールダウンが終わったときに届く |
