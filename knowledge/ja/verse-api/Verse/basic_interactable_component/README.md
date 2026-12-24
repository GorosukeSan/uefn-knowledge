# basic_interactable_component

> 要約: [interactable_component](../interactable_component/README.md)に、長押し、クールダウン、回数制限の設定を足した物です。使いたい設定だけを選んで付けられます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
宝箱、充電、買い物のように、押すのに時間がかかる物や、続けて使わせたくない物に使います。4つの設定はどれも、付けなければ働きません。

| 設定 | 働き |
| --- | --- |
| `InteractableDuration` | 決めた秒数だけ押し続けると成功。同時に押せる人数も決められる |
| `Cooldown` | だれかが成功すると、全員がしばらく使えない |
| `CooldownPerAgent` | 成功した本人だけが、しばらく使えない |
| `SuccessLimit` | 決めた回数だけ成功すると、使えなくなる |

## 使い方
2秒の長押しで開き、本人は10秒、ほかの人は1秒待つ宝箱を、コードで作る例です。エディタで付けて詳細パネルで設定しても、受け取る側の書き方は同じです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

OpenMessage<localizes>:message = "Open"
NotReadyMessage<localizes>:message = "Not ready"

# メッシュの付いた entity に付ける
chest_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Chest := GetOrAddInteractable()
        loop:
            Agent := Chest.SucceededEvent.Await()
            Wait := Chest.GetRemainingCooldownDurationAffectingAgent(Agent)
            Print("chest opened. next in {Wait} seconds")

    # シーンに入り直したときは、前に付けた物を使う
    GetOrAddInteractable():basic_interactable_component =
        if (Existing := Entity.GetComponent[basic_interactable_component]):
            Existing
        else:
            Added := MakeInteractable()
            Entity.AddComponents(array{Added})
            Added

    MakeInteractable():basic_interactable_component =
        basic_interactable_component:
            Entity := Entity
            CanInteractMessage := OpenMessage
            CannotInteractMessage := NotReadyMessage
            # 2 秒の長押し。同時に押せるのは 1 人
            InteractableDuration := option:
                interactable_duration{InteractDuration := 2.0, MaxSimultaneousInteractors := option{1}}
            Cooldown := option{interactable_cooldown{Duration := 1.0}}
            CooldownPerAgent := option{interactable_cooldown_per_agent{Duration := 10.0}}
```

ごほうびは`SucceededEvent`で渡します。`StartedEvent`は押し始めたときに届くので、そこで渡すと、途中で離した人にも渡ってしまいます。

中の値は、あとからでも変えられます。`Chest.InteractableDuration?.InteractDuration`を取り出して書き換えれば、強化で短くする、といったことができます。設定そのものを付けたり外したりできるのは、作るときだけです。

## 動きと注意点
`Cooldown`が始まると、ほかの人が長押ししている途中でも取り消されます。何人も同時に押せる物では、`CooldownPerAgent`の方が驚かせずに済みます。

残り秒数は`GetRemainingCooldownDurationAffectingAgent`で読めます。全体と本人のうち長い方が返り、クールダウンが無ければ0です。

`Succeed[]`と`Cancel[]`は、今まさに長押ししている人の操作を、コードから成功や取り消しにします。押していない人には失敗します。コードの[Start](../interactable_component/Start.md)では「押している途中」を作れないので、組み合わせて使うことはできません。v44.00では、`Start[]`のすぐあとに呼んでも失敗しました。

画面に出る文は、使えるかどうかで`CanInteractMessage`と`CannotInteractMessage`に切り替わります。何も入れなければ「Interact」と「Cannot Interact」です（v44.00）。「準備中」のような文を入れておくと、クールダウンに気づいてもらえます。

## 宣言
```verse
# An interactable component with a composable feature set.
basic_interactable_component<native><public> := class(interactable_component):
    # Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component.
    Cancel<native><public>(Agent:agent)<transacts><decides>:void

    # Attempt to succeed at an interaction. Success will also happen automatically after InteractDuration has elapsed after starting an interaction. Fails if the supplied agent is not currently interacting with the component.
    Succeed<native><public>(Agent:agent)<transacts><decides>:void

    # Get the remaining cooldown of the interactable for the supplied agent. This returns the duration left in seconds of either the shared or per agent cooldown, whichever is greater. Returns the same value when called multiple times within a transaction.
    GetRemainingCooldownDurationAffectingAgent<native><public>(Agent:agent):float

    # The agents which are currently interacting with this interactable.
    var<private> InteractingAgents<native><public>:[]agent = external {}

    @available {MinUploadedAtFNVersion := 4020}
    InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}

    @available {MinUploadedAtFNVersion := 4020}
    @editable
    # Message shown if CanInteract succeeds.
    var CanInteractMessage<public>:message = external {}

    @available {MinUploadedAtFNVersion := 4020}
    @editable
    # Message shown if CanInteract fails.
    var CannotInteractMessage<public>:message = external {}

    @editable
    # Cooldowns begin elapsing on successful interactions. A cooldown which applies for all attempts to interact on this component.
    Cooldown<native><public>:?interactable_cooldown = external {}

    @editable
    # Cooldowns begin elapsing on successful interactions. A cooldown which applies for future attempts to interact on this component by the agent which succeeded.
    CooldownPerAgent<native><public>:?interactable_cooldown_per_agent = external {}

    @editable
    # Success limits prevent new interactions once the component has been successfully interacted with a specified number of times.
    SuccessLimit<native><public>:?interactable_success_limit = external {}

    @editable
    # An interaction with a duration does not succeed until the duration has elapsed, and success is not guaranteed as it can be canceled while the duration is active.
    InteractableDuration<native><public>:?interactable_duration = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `InteractingAgents` | 今押している人の一覧。読むだけです |
| `CanInteractMessage` `@editable` | 使えるときに出す文 |
| `CannotInteractMessage` `@editable` | 使えないときに出す文 |
| `Cooldown` `@editable` | 全員に効くクールダウン |
| `CooldownPerAgent` `@editable` | 成功した本人だけに効くクールダウン |
| `SuccessLimit` `@editable` | 成功できる回数の上限。数え直しもできます |
| `InteractableDuration` `@editable` | 長押しの秒数と、同時に押せる人数 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Succeed` | 長押し中の人を、その場で成功にします。押していなければ失敗します |
| `Cancel` | 長押し中の人の操作を取り消します。押していなければ失敗します |
| `GetRemainingCooldownDurationAffectingAgent` | その人が次に使えるまでの秒数を返します |
| `InteractMessage` | その人に出す文を返します |

## 関連
- [鍵を取った人だけが開けられるドア](../../../uefn/06_Samples/KeyAndDoor.md)
