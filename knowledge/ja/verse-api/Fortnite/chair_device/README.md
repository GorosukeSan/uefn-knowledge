# chair_device

> 要約: `agent` が座れる椅子を作るデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SeatedEvent` | `SeatedEvent<public>:listenable(agent) = external {}` | `agent` が Chair に座ったときに通知する。座った `agent` を渡す。 |
| `ExitedEvent` | `ExitedEvent<public>:listenable(agent) = external {}` | `agent` が Chair に座るのをやめたときに通知する。立ち上がった `Agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | チェアを有効にする。要件を満たす `agent` が操作して座れるようになる。 |
| `Disable` | チェアを無効にする。無効なチェアは操作できず、座っている `agent` は排出される。 |
| `EnableExit` | 座っている `agent` が手動でチェアから降りられるようにする。 |
| `DisableExit` | 座っている `agent` が手動で降りられないようにする。無効の間は `Eject` で強制的に降ろす。 |
| `Seat` | 要件を満たす場合に `Agent` をこのチェアに座らせる。 |
| `Eject` | チェアに座っている `agent` を排出する。`Agent` を指定するオーバーロードもある。 |
| `IsSeated` | `Agent` がチェアに座っていれば成功する（`<decides>`）。 |
| `IsOccupied` | チェアに誰かが座っていれば成功する（`<decides>`）。 |
| `GetSeatedAgent` | チェアに座っている `agent` を `?agent` で返す。 |
