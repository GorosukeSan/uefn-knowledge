# chair_device

> 要約: プレイヤーが座れる椅子です。誰が座っているかを調べたり、コードから座らせたり、立てないようにしたりできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
椅子取りゲームや、座って話を聞く場面、乗り物の座席の代わりに使います。座っている間はその場から動かないので、少しの間だけ足を止めてもらう演出にも向いています。

## 使い方
座った人を演出が終わるまで立てないようにして、終わったら自動で降ろす例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

theater_seat_device := class(creative_device):

    @editable
    Seat:chair_device = chair_device{}

    @editable
    Movie:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    ShowSeconds:float = 12.0

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := Seat.SeatedEvent.Await()
            Seat.DisableExit()
            Movie.Play(Agent)
            # 倒されるなどして先に席を離れたら、そこで切り上げる
            race:
                Sleep(ShowSeconds)
                Seat.ExitedEvent.Await()
            Seat.EnableExit()
            Seat.Eject(Agent)
```

`DisableExit`の間は、本人の操作では立てません。必ず後で`EnableExit`か`Eject`を呼んでください。`Eject`は、`DisableExit`のままでも降ろせます。

コードから座らせるときは`Seat(Agent)`です。条件に合わない人は座らず、成否も返らないので、座れたかは`IsSeated`で確かめます。

### 誰が座っているかを調べる
椅子取りゲームのように「音が止まった時点で座っていない人」を探すなら、人ごとに椅子を見ていきます。

```verse
# Agent がどれかの椅子に座っていれば成功する
IsOnAnyChair(Agent:agent, Chairs:[]chair_device)<transacts><decides>:void =
    SeatedChairs := for (Chair : Chairs, Chair.IsSeated[Agent]):
        Chair
    SeatedChairs.Length > 0
```

椅子が空いているかだけなら`IsOccupied`、座っている人そのものが欲しいなら`GetSeatedAgent`を使います。

## 動きと注意点
- `Disable`すると、座っていた人も降ろされます。座らせたまま新しい人だけを断る、という使い方はできません。
- `chair_device`は比べられない型なので、mapのキーにしたり、`=`で比べたりはできません。椅子を区別するなら、番号などを持つクラスで包みます（[等しさの落とし穴](../../../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)）。
- 椅子は`MoveTo`で動かせます。座った人ごと運ぶ使い方は、[移動の回避策](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)にあります。

## 宣言
```verse
# Creates a chair where `Agent`s can sit.
chair_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` sits on the Chair.
    # Sends the sitting `agent`.
    SeatedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` stops sitting on the Chair.
    # Sends the standing `Agent`.
    ExitedEvent<public>:listenable(agent) = external {}

    # Enables the Chair.
    # An enabled Chair can be interacted with and occupied
    # by any `agent` that meets the requirements.
    Enable<public>():void = external {}

    # Disables the Chair.
    # A disabled Chair cannot be interacted with
    # and any `agent` currently occupying the Chair will be ejected.
    Disable<public>():void = external {}

    # Allows any seated `agent` to leave the chair manually.
    EnableExit<public>():void = external {}

    # Prevents any seated `agent` from leaving the Chair manually.
    # While Exit is disabled, call Eject to force them out.
    DisableExit<public>():void = external {}

    # Makes `Agent` sit on this chair if they meet the requirements.
    Seat<public>(Agent:agent):void = external {}

    # Ejects any `agent` currently in the chair.
    Eject<public>():void = external {}

    # Makes `Agent` exit this chair if they are currently in the chair.
    Eject<public>(Agent:agent):void = external {}

    # Succeeds if `Agent` is currently in the chair .
    IsSeated<public>(Agent:agent)<transacts><decides>:void = external {}

    # Succeeds if the chair is currently occupied.
    IsOccupied<public>()<transacts><decides>:void = external {}

    # Returns the `agent` currently occupying the chair.
    GetSeatedAgent<public>():?agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SeatedEvent` | `listenable(agent)` | 座ったときに届く。座った人を渡す。 |
| `ExitedEvent` | `listenable(agent)` | 立ったときに届く。立った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 座れるようにする。 |
| `Disable` | 座れないようにする。座っている人も降ろされる。 |
| `EnableExit` | 自分の操作で立てるようにする。 |
| `DisableExit` | 自分の操作では立てないようにする。 |
| `Seat` | 渡した人を座らせる。条件に合わない人は座らない。 |
| `Eject` | 座っている人を降ろす。`Agent`を渡すと、その人が座っているときだけ降ろす。 |
| `IsSeated` | 渡した人が座っていれば成功する。 |
| `IsOccupied` | 誰かが座っていれば成功する。 |
| `GetSeatedAgent` | 座っている人を返す。いなければ`false`。 |

## 関連
- [椅子取りゲーム（learn.gorosuke.net）](https://learn.gorosuke.net/mini-game/party/musical-chairs/)
