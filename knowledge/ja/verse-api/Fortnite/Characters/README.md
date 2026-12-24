# Characters

> 要約: `agent`から、その人が操作しているキャラクターや、ダメージの「与えた人」として渡す値を取り出すモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
ボタンやトリガーのイベントで届くのは`agent`です。`agent`は「誰か」を表すだけで、位置や体力は持っていません。体力を減らす、移動させる、しゃがんでいるかを調べる、といった処理は[GetFortCharacter](GetFortCharacter.md)で`fort_character`を取ってから行います。

もう1つの`GetInstigator`は、`Damage`に「誰が与えたか」を渡すための関数です。罠や自作の武器のように、Verseから与えたダメージを、特定のプレイヤーの手柄にしたいときに使います。

## 使い方
次のデバイスは、ボタンを押した人以外の全員にダメージを与えて、押した人を「与えた人」として記録します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

shock_button_device := class(creative_device):

    @editable
    ShockButton:button_device = button_device{}

    @editable
    DamageAmount:float = 20.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ShockButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        # agentのままでは渡せないので、instigatorに変換する
        Shock := damage_args{Instigator := option{Agent.GetInstigator()}, Amount := DamageAmount}
        for:
            Player : GetPlayspace().GetPlayers()
            Player <> Agent
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
        do:
            Character.Damage(Shock)
```

`Damage(20.0)`のように量だけを渡しても体力は減りますが、与えた人の情報が残りません。`damage_args`の`Instigator`は`agent`をそのまま受け取れないので、`GetInstigator()`で変換しています。

受け取る側では、`DamagedEvent`の`damage_result`にある`Instigator`から、`GetInstigatorAgent[]`で元の`agent`へ戻せます。v44.00では、変換して戻した`agent`は元のプレイヤーと同じでした。武器や罠の種類まで伝える書き方は、[体力とダメージ](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)の8で紹介しています。

`for`の条件に`GetFortCharacter[]`と`IsActive[]`を並べたので、キャラクターがいない人や倒れている人は飛ばされます。

## 宣言
```verse
# Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
(InAgent:agent).GetFortCharacter<native><public>()<transacts><decides>:fort_character

# Returns a `game_action_instigator` interface for `InAgent`.
(InAgent:agent).GetInstigator<native><public>()<transacts>:game_action_instigator
```

## 関数
| 関数 | 説明 |
| --- | --- |
| [GetFortCharacter](GetFortCharacter.md)（拡張） | `agent`が操作しているキャラクターを返す。無ければ失敗する。 |
| `GetInstigator`（拡張） | `agent`を、ダメージなどの「与えた人」として渡せる形にする。失敗しない。 |

## 関連
- [fort_character](../fort_character/README.md)
- [game_action_instigator](../game_action_instigator/README.md)
