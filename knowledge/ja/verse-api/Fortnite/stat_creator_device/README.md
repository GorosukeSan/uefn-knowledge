# stat_creator_device

> 要約: スコアボードに出る自作の数値（経験値、集めた宝石など）を作るデバイスです。レベルを付けることも、勝敗の条件に使うこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
撃破数やスコアとは別の数で競わせたいときに使います。点が1種類で足りるなら[score_manager_device](../score_manager_device/README.md)、目標までの進みを本人のHUDに出したいだけなら[tracker_device](../tracker_device/README.md)のほうが簡単です。

数を誰が持つかは、エディタの「対象」（*Scope*）で決めます。プレイヤーごと、チームごと、全員で1つの3つがあり、Verseで使う関数もこれに合わせて変わります。

| 数の持ち主 | 使う関数 |
| --- | --- |
| プレイヤー | `GetValue[Agent]`、`SetValue[Agent, …]` |
| チーム | `GetValue[Team]`、`SetValue[Team, …]` |
| 全員 | `GetValueForMatch[]`、`SetValueForMatch[…]` |

## 使い方
足すための関数は無いので、読んで、足して、入れます。次の例は、敵を倒すと経験値が入り、レベルが上がるとごほうびを渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

experience_device := class(creative_device):

    # 「対象」は「プレイヤー」（デフォルト）のまま、
    # 「最大値」（例: 100）と「最大レベル」（例: 10）を決めておく
    @editable
    Experience:stat_creator_device = stat_creator_device{}

    @editable
    EliminationManager:elimination_manager_device = elimination_manager_device{}

    @editable
    LevelReward:item_granter_device = item_granter_device{}

    @editable
    GainPerElimination:int = 30

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            EliminationManager.EliminationEvent.Subscribe(OnEliminated)
            Experience.LevelChangedEvent.Subscribe(OnLevelChanged)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEliminated(MaybeEliminator:?agent):void =
        if (Eliminator := MaybeEliminator?):
            Gain(Eliminator)

    Gain(Agent:agent):void =
        if (Current := Experience.GetValue[Agent], Experience.SetValue[Agent, Current + GainPerElimination]):
            Print("経験値を足しました")
        else:
            Print("足せませんでした。「対象」とチームやクラスの条件を確かめてください")

    OnLevelChanged(MaybeAgent:?agent, NewLevel:int):void =
        if (Agent := MaybeAgent?):
            LevelReward.GrantItem(Agent)
```

読む・入れるの両方が失敗することがある関数なので、1つの`if`に並べています。失敗するのは、「対象」が違うときと、その人がデバイスの条件（チームやクラスの絞り込み）に合わないときです。どの関数も失敗するなら、まず「対象」を見直してください。

### レベルがあるとき・無いとき
「最大値」（*Max Value*）のデフォルトは「制限なし」です。このままだと値が増え続けるだけで、レベルは上がりません。「最大レベル」（*Max Level*）もデフォルトでは1なので、一緒に変えておきます。

両方を決めると、「最大レベル」に届くまでは、値が「最大値」に届くたびにレベルが1上がり、値は0に戻ります。超えた分は次のレベルに持ち越されるので、繰り上がりの計算を自分で書く必要はありません。レベルは0ではなく1から数えます。「最大値」が100、「最大レベル」が10なら、レベル1のときに550を入れると、レベル6・値50になります（v44.10）。「最大レベル」に届いた後は、何を入れても値は0のままです。

一度にいくつもレベルが上がると、`LevelChangedEvent`は上がった数だけ届きます。渡される番号は、どれも上がりきった後のレベルです（v44.10）。

レベルが無ければ、値は0から「最大値」までに収まります。「最大値」が100なら100で止まり、`MaximumReachedEvent`が届きます（v44.10）。

`SetLevel`でレベルを直接変えると、値は0に戻ります。先にレベル、後から値、の順に入れてください。

### 変わったことを受け取る
`ValueChangedEvent`と`LevelChangedEvent`は、きっかけの人（いなければ空）と新しい数を渡します。最大に届いたときの`MaximumReachedEvent`は、勝敗の判定に使えます。レベルが無ければ「最大値」、あれば「最大レベル」に届いたときです。

## 動きと注意点
- 同じ値を入れ直しても成功しますが、`ValueChangedEvent`は届きませんでした（v44.00）。
- `SetValue`で0を入れると、値は0になりますが、`ValueChangedEvent`は届きません（v44.10）。負の数を入れて0になったときは届きます。0に戻したときに表示を変えるなら、`SetValue`の後に自分で書き換えます。
- 「最大レベル」がデフォルトの1のままだと、`SetLevel`が成功してもレベルは0のままで、イベントも届きません。「最大値」を決めてあっても同じです（v44.10）。成功したかどうかでは判断せず、`GetLevel`で読み直します。
- デフォルトの設定では、1000000もそのまま入り、負の数は0になりました（v44.00）。上限が要るなら、「最大値」を自分で決めておきます。

## 宣言
```verse
# A device that generates a scoreboard stat that can be used by the game to determine Game End and Round End conditions.
# The stat can apply to individual players, teams, or everyone in the match. It can also generate a Level that will increment by 1 each time Value reaches *Max Value*, resetting Value to 0 when Level increments.
stat_creator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the stat changes Value.
    # Sends a tuple of the instigating `agent` (or `false` if none) and the new Value. Value increases to a maximum of *Max Value*. If the stat has not yet reached *Max Level* then Value will reset to 0 and Level will increment by 1.
    ValueChangedEvent<public>:listenable(tuple(?agent, int)) = external {}

    # Signaled when the stat changes Level.
    # Sends a tuple of the instigating `agent` (or `false` if none) and the new Level.
    LevelChangedEvent<public>:listenable(tuple(?agent, int)) = external {}

    # Signaled when an `agent` reaches the maximum stat value. This occurs when the stat reaches *Max Value* if the device has no levels, or *Max Level* if that option is set.
    # Sends the `agent` that caused the stat event that changed the level and the new level as an `int` .
    MaximumReachedEvent<public>:listenable(tuple(?agent, int)) = external {}

    # Returns stat Value for `Agent`.
    # Succeeds if *Scope* is set to *Player* and `Agent` passes the requirement checks on the device.
    GetValue<public>(Agent:agent)<transacts><decides>:int = external {}

    # Returns stat Value for `Team`.
    # Succeeds if *Scope* is set to *Team* and `Team` passes the requirement checks on the device.
    GetValue<public>(Team:team)<transacts><decides>:int = external {}

    # Returns stat Value for the match.
    # Succeeds if *Scope* is set to *Match*.
    GetValueForMatch<public>()<transacts><decides>:int = external {}

    # Updates stat Value for `Agent`.
    # Succeeds if *Scope* is set to *Agent* and `Agent` passes the requirement checks on the device.
    # If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
    # If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
    # decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
    # and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
    SetValue<public>(Agent:agent, Value:int)<transacts><decides>:void = external {}

    # Updates stat Value for `Team`.
    # Succeeds if *Scope* is set to *Team* and `Team` passes the requirement checks on the device.
    # If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
    # If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
    # decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
    # and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
    SetValue<public>(Team:team, Value:int)<transacts><decides>:void = external {}

    # Updates stat Value for the match.
    # Succeeds if *Scope* is set to *Match*.
    # If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
    # If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
    # decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
    # and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
    SetValueForMatch<public>(Value:int)<transacts><decides>:void = external {}

    # Returns stat Level for `Agent`.
    # Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Player*
    # and `Agent` passes the requirement checks on the device.
    GetLevel<public>(Agent:agent)<transacts><decides>:int = external {}

    # Returns stat Level for `Team`.
    # Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Team*
    # and the `Team` passes the requirement checks on the device.
    GetLevel<public>(Team:team)<transacts><decides>:int = external {}

    # Returns stat Level for the match.
    # Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match*.
    GetLevelForMatch<public>()<transacts><decides>:int = external {}

    # Updates stat Level for `Agent`.
    # Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Agent*.
    # Altering stat Level will set `Agent`'s stat Value to 0.
    SetLevel<public>(Agent:agent, Level:int)<transacts><decides>:void = external {}

    # Updates stat Level for `Team`.
    # Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Team*.
    # Altering stat Level will set `Team`'s stat Value to 0.
    SetLevel<public>(Team:team, Level:int)<transacts><decides>:void = external {}

    # Updates stat Level for the match.
    # Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match* .
    # Altering stat Level will set the Match's stat Value to 0.
    SetLevelForMatch<public>(Level:int)<transacts><decides>:void = external {}

    # Returns the name for the stat that is generated by this Stat Creator.
    GetName<public>():string = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ValueChangedEvent` | `listenable(tuple(?agent, int))` | 値が変わったときに届く。きっかけの人（いなければ空）と、新しい値を渡す。 |
| `LevelChangedEvent` | `listenable(tuple(?agent, int))` | レベルが変わったときに届く。きっかけの人（いなければ空）と、新しいレベルを渡す。 |
| `MaximumReachedEvent` | `listenable(tuple(?agent, int))` | 最大の値（レベルがあれば最大レベル）に届いたときに届く。きっかけの人とレベルを渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetValue` | 人かチームの値を返す。「対象」や条件が合わなければ失敗する。 |
| `SetValue` | 人かチームの値を入れる。「対象」や条件が合わなければ失敗する。 |
| `GetLevel` | 人かチームのレベルを返す。 |
| `SetLevel` | 人かチームのレベルを入れる。値は0に戻る。 |
| `GetValueForMatch` | 全員で1つの値を返す。「対象」が「マッチ」でなければ失敗する。 |
| `SetValueForMatch` | 全員で1つの値を入れる。「対象」が「マッチ」でなければ失敗する。 |
| `GetLevelForMatch` | 全員で1つのレベルを返す。 |
| `SetLevelForMatch` | 全員で1つのレベルを入れる。値は0に戻る。 |
| `GetName` | このデバイスが作る数値の名前を返す。 |

## 関連
- [従来デバイスの動きのメモ（数値・進行）](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
- [目標をHUDに出すtracker_device](../tracker_device/README.md)
