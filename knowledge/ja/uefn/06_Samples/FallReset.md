# 落ちたら最後に立っていた場所へ戻す

> 要約: 足場から落ちた人を、倒さずにすぐ元の場所へ戻したいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# この entity の高さより下へ落ちた人を、最後に立っていた場所へ戻す
fall_reset_component<public> := class<final_super>(component):
    # 位置を調べる間隔（秒）
    @editable
    CheckSeconds:float = 0.2

    # 人ごとの、最後に地面に立っていた場所
    var SafeSpots:[player]transform = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set SafeSpots = map{}
        (super:)OnEndSimulation()

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(CheckSeconds)
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                for (Player : Playspace.GetPlayers()):
                    Check(Player)

    Check(Player:player):void =
        if:
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
            Body := Character.GetEntity[]
        then:
            Current := Body.GetGlobalTransform()
            FallLine := Entity.GetGlobalTransform().Translation.Up
            if (Current.Translation.Up < FallLine):
                if (Spot := SafeSpots[Player], Character.TeleportTo[Spot.Translation, Spot.Rotation]) {}
            else if (Character.IsOnGround[]):
                if (set SafeSpots[Player] = Current) {}

    Forget(Player:player):void =
        var Kept:[player]transform = map{}
        for (Key -> Value : SafeSpots, Key <> Player):
            if (set Kept[Key] = Value) {}
        set SafeSpots = Kept
```

## 全体の流れ
1. `OnSimulate`で、一定の間隔ごとにプレイヤー全員を`Check`します。
2. 落下の境目より下なら、覚えた場所へ`TeleportTo`します。
3. 境目より上で地面に立っていれば、その場所を覚え直します。
4. 抜けた人の記録は、退出の通知で消します。

落下ダメージや奈落で倒れてから復帰させると、待ち時間が入り、持ち物の扱いも気にすることになります。そこで、倒れる前に位置を見て戻します。覚えるのも戻すのも`Check`の1か所なので、「どこまでが安全な場所か」の決まりがまとまります。

## 解説
### 動ける体が取れた人だけを調べる
```verse
# 断片
        if:
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
            Body := Character.GetEntity[]
        then:
```
3つとも、そろわなければ位置を読む意味がありません。どれが外れても同じく何もしないので、段にせず1つの`if:`に並べます。後ろの行は前で束縛した`Character`を使っています。

`IsActive[]`を入れるのは、倒れている間の古い体を調べないためです。`GetFortCharacter[]`と`GetEntity[]`は、その間も成功することがあります（[PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)）。

### 落ちた処理と覚える処理は、分けて書く
```verse
# 断片
            if (Current.Translation.Up < FallLine):
                if (Spot := SafeSpots[Player], Character.TeleportTo[Spot.Translation, Spot.Rotation]) {}
            else if (Character.IsOnGround[]):
                if (set SafeSpots[Player] = Current) {}
```
外側の条件は「境目より下か」だけです。内側の「覚えた場所があるか」までまとめると、下にいてまだ場所を覚えていない人が`else if`へ流れ、境目の下の地面を安全な場所として覚えてしまいます。外れた理由で扱いが変わるので、ネストします。

内側は逆に、場所を引くことと移すことをまとめています。どちらが失敗しても、次の確認でやり直すだけだからです（[if](../../verse-language/if.md)）。

### 覚える場所は、地面にいるときだけ更新する
`IsOnGround[]`を条件にしているので、跳んでいる間や落ちている途中の位置は記録されません。向きも含めた`transform`を丸ごと覚えるため、戻したときの向きもそのまま使えます。

`SafeSpots`の鍵は`player`です。倒れて復帰すると体は別の物になりますが、覚えた場所は引き続き使えます。抜けた人の分は`Forget`で、残す物を新しいmapに入れ直して消します（[map](../../verse-language/map.md)）。

### 参加者は毎回取り直す
`OnSimulate`の`loop`は、回るたびに`GetPlayers()`を呼びます。途中参加の人も次の回から対象になり、参加の通知を購読する必要がありません。`loop`を`OnSimulate`に直接書いているので、componentが終わるときに一緒に止まります。`CheckSeconds`を短くすると早く戻せるぶん、調べる回数が増えます。

## 置き方

1. 落下の境目にしたい高さにentityを置き、`fall_reset_component`を付けます。
2. いちばん低い足場より下で、落ちた先の地面より上になる高さにしてください。地面のほうが境目より高いと、落ちて立った場所が覚えられてしまい、元の足場へ戻りません。
3. 調べる間隔を変える場合は`CheckSeconds`を入れます。

## 「こうしたい」のとき

### いつも同じ場所へ戻したい

このcomponentのentityに目印の子entityを1つ置き、覚えた場所の代わりにその位置を使います。

```verse
# 断片
if (Marker := Entity.GetEntities()[0]):
    Goal := Marker.GetGlobalTransform()
    if (Character.TeleportTo[Goal.Translation, Goal.Rotation]) {}
```

### 落ちた回数を数えたい

戻すことに成功したときだけ数えます。`[player]int`の`Falls`を足して、抜けた人の分は`Forget`で一緒に消してください。数える`set`を移動の条件に並べず内側に置くのは、数えられなくても移動は残したいからです。

```verse
# 断片
if (Spot := SafeSpots[Player], Character.TeleportTo[Spot.Translation, Spot.Rotation]):
    if (set Falls[Player] = (Falls[Player] or 0) + 1) {}
```

### 区間ごとの決まった場所へ戻したい

倒れたあとの復帰は[CheckpointRespawn](CheckpointRespawn.md)の形が向いています。

## 気をつけること

- 覚えるのは「最後に地面にいた場所」なので、足場の端ぎりぎりや、動く足場の上が残ることがあります。戻った直後にまた落ちる場合は、決まった場所へ戻す形にしてください。
- 落ちている勢いが残ると、戻した先で流されることがあります。[TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md)の2の短いスタシスで止められます。
- `TeleportTo`は失敗することがあります。失敗した人は、次の確認でもう一度戻します。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動き。

## 関連
[TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md) ／ [CheckpointRespawn](CheckpointRespawn.md) ／ [MovingPlatform](MovingPlatform.md)
