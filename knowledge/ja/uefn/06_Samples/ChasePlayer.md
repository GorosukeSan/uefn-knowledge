# 一番近いプレイヤーを追いかける

> 要約: 置いた物に、一番近い人を見つけて追いかけさせたいときに使います。離れたら見失い、相手が倒れたり抜けたりしたら選び直します。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# 追いかける entity に付ける。水平にだけ動く
chase_player_component<public> := class<final_super>(component):
    # 1 秒あたりに進む距離（cm）
    @editable
    MoveSpeed:float = 300.0

    # この距離より近い人を見つける（cm）
    @editable
    FindDistance:float = 1500.0

    # この距離より離れたら見失う（cm）。FindDistance より長くする
    @editable
    LoseDistance:float = 2200.0

    # 相手の手前で止まる距離（cm）
    @editable
    StopDistance:float = 150.0

    # 相手がいない間に、探し直す間隔（秒）
    @editable
    SearchSeconds:float = 0.3

    OnSimulate<override>()<suspends>:void =
        loop:
            if (Target := FindNearest[]):
                Chase(Target)
            Sleep(Max(SearchSeconds, 0.1))

    # 追えなくなったら戻る
    Chase(Target:player)<suspends>:void =
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            DeltaSeconds := Now - LastTime
            set LastTime = Now
            if (Goal := GetPositionWithin[Target, LoseDistance]):
                StepToward(Goal, DeltaSeconds)
            else:
                break

    # FindDistance の中で一番近い人。いなければ失敗する
    FindNearest()<transacts><decides>:player =
        Playspace := Entity.GetPlayspaceForEntity[]
        var Nearest:?player = false
        var NearestGap:float = FindDistance
        for:
            Player : Playspace.GetPlayers()
            Position := GetPositionWithin[Player, NearestGap]
        do:
            set Nearest = option{Player}
            set NearestGap = GetGap(Position)
        Nearest?

    # 倒れておらず、Range より近い人の位置。それ以外は失敗する
    GetPositionWithin(Player:player, Range:float)<transacts><decides>:vector3 =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Position := Character.GetEntity[].GetGlobalTransform().Translation
        GetGap(Position) < Range
        Position

    # 高さの差を除いた距離
    GetGap(Position:vector3)<transacts>:float =
        DistanceForwardLeft(Entity.GetGlobalTransform().Translation, Position)

    StepToward(Goal:vector3, DeltaSeconds:float):void =
        Current := Entity.GetGlobalTransform()
        Gap := GetGap(Goal)
        KeepGap := Max(StopDistance, 1.0)
        if (Gap > KeepGap):
            ToGoal := Goal - Current.Translation
            Direction := vector3{Forward := ToGoal.Forward / Gap, Left := ToGoal.Left / Gap, Up := 0.0}
            MoveLength := Min(MoveSpeed * DeltaSeconds, Gap - KeepGap)
            NewTransform := transform:
                Translation := Current.Translation + Direction * MoveLength
                Rotation := MakeShortestRotationBetween(vector3{Forward := 1.0}, Direction)
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)
```

## 全体の流れ
1. `FindNearest`で、`FindDistance`の中にいる一番近い人を選びます。いなければ、少し待って探し直します。
2. 見つかったら`Chase`に入り、毎tick、相手の今の位置へ少しずつ進みます。
3. `StopDistance`まで近づいたら、その手前で止まります。
4. 相手が`LoseDistance`より離れる、倒れる、抜ける、のどれかで`Chase`を終えて、1に戻ります。

「誰を追うか」と「どう近づくか」を分けています。選ぶのは`FindNearest`だけ、動かすのは`StepToward`だけなので、選び方を変えても動きのコードは触らずに済みます。

NPCを歩かせたい場合は、スポナーと`npc_actions_component.NavigateTo`を使います（[NPCスポナーとNPCの制御](../04_Gameplay_Platform/NpcSpawnerDevices.md)）。こちらは、メッシュを付けたentityをそのまま動かしたいときの形です。

## 解説
### 1秒あたりの速さに、経った時間を掛ける
```verse
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            DeltaSeconds := Now - LastTime
            set LastTime = Now
```
`Sleep(0.0)`は次のtickまで待ちます。1回に進む距離は`MoveSpeed * DeltaSeconds`です。「1回に10cm」のように決めてしまうと、tickの間隔が変わったときに速さも変わります。経った時間を掛けておけば、`MoveSpeed`はいつも「1秒に何cm」の意味になります（[同フレームの処理順とSleepの使い分け](../01_VerseLanguage/FrameTimingAndSleep.md)）。

`LastTime`は`Chase`に入るたびに今の時刻から始まります。探していた間の時間が、最初の1歩に足されることはありません。

### 追えるかどうかの条件は1か所に並べる
```verse
    GetPositionWithin(Player:player, Range:float)<transacts><decides>:vector3 =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Position := Character.GetEntity[].GetGlobalTransform().Translation
        GetGap(Position) < Range
        Position
```
抜けた人と倒れた人は`Character.IsActive[]`、離れた人は距離の行で失敗します。追う側にとってはどれも「もう追えない」で同じ扱いなので、1つの関数に並べました。選ぶときも追うときも同じ関数を使うので、違うのは渡す距離だけです。条件を足すときも、片方だけ直し忘れることがありません。

覚えておくのはキャラクターではなく`player`です。体のentityは復帰すると別の物になるため、位置は毎回`GetFortCharacter[]`からたどり直します（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。

### 一番近い人は、範囲を狭めながら探す
```verse
        for:
            Player : Playspace.GetPlayers()
            Position := GetPositionWithin[Player, NearestGap]
        do:
            set Nearest = option{Player}
            set NearestGap = GetGap(Position)
        Nearest?
```
`NearestGap`は`FindDistance`から始まり、近い人が見つかるたびに縮みます。次の人はその距離より近くないと条件を通らないので、最後に残るのが一番近い人です。条件は要素ごとに調べ直されるため、本体で縮めた値が次の人の判定に使われます。

外れた人には何もしないので、判定は`for`の条件に、書き換えは本体に置いています。誰もいなければ`Nearest?`が失敗し、呼んだ側の`if`の中へは進みません。

### 見つける距離より、見失う距離を長くする
2つが同じ距離だと、境目を出入りする人に対して、見つけると見失うを何度も繰り返します。`LoseDistance`を長くしておくと、少し離れたくらいでは諦めません。

### 行き過ぎないように、残りの距離で止める
```verse
        if (Gap > KeepGap):
            ToGoal := Goal - Current.Translation
            Direction := vector3{Forward := ToGoal.Forward / Gap, Left := ToGoal.Left / Gap, Up := 0.0}
            MoveLength := Min(MoveSpeed * DeltaSeconds, Gap - KeepGap)
```
`Min`で残りの距離を上限にしているので、速さを上げても、止まる位置を通り越して行ったり来たりしません。

`KeepGap`は、`StopDistance`に0が入っていても1cm以上になります。向きを出すのに`Gap`で割っているので、真上に重なって0で割るのを避けるためです。

### 位置だけでなく、大きさも引き継ぐ
`transform`を新しく作ると、書かなかった`Scale`はデフォルト値の1になります。拡大して置いた物が動き出したとたんに元の大きさへ戻らないように、`Current.Scale`を渡しています。`Rotation`は、`Forward`を相手の方へ向ける回転です。置いたときの傾きは引き継ぎません。

## 置き方
1. 追いかけさせたいentityを置いて、`mesh_component`を付けます。
2. 同じentityに`chase_player_component`を付けます。
3. メッシュの正面が`Forward`を向くようにします。違う場合は、メッシュを子entityに移して、子の回転で合わせます。
4. `MoveSpeed`、`FindDistance`、`LoseDistance`、`StopDistance`を決めます。単位はcmです。`StopDistance`は、メッシュの中心から面までの長さに50cmほど足した値より大きくします。小さいと、コリジョンのあるメッシュは相手を押しながら進みます。

## 「こうしたい」のとき
### もっと近い人が来たら、相手を替えたい
`SwitchMargin`という`@editable`の`float`（例えば300.0）を足します。

```verse
    # 今の相手より SwitchMargin 以上近い人がいれば成功する
    HasBetterTarget(Target:player)<transacts><decides>:void =
        Nearer := FindNearest[]
        Nearer <> Target
        NearerGap := GetGap(GetPositionWithin[Nearer, LoseDistance])
        TargetGap := GetGap(GetPositionWithin[Target, LoseDistance])
        NearerGap + SwitchMargin < TargetGap
```

`Chase`の条件に並べると、替えた方がよいときも`Chase`が終わり、選び直しに戻ります。差を付けているのは、同じくらいの距離に2人いるときに、相手が何度も入れ替わらないようにするためです。

```verse
            if (Goal := GetPositionWithin[Target, LoseDistance], not HasBetterTarget[Target]):
```

### 見失ったら、元の場所へ戻したい
```verse
    OnSimulate<override>()<suspends>:void =
        Home := Entity.GetGlobalTransform()
        loop:
            if (Target := FindNearest[]):
                Chase(Target)
                Entity.SetGlobalTransform(Home)
            Sleep(Max(SearchSeconds, 0.1))
```
動き出す前の`transform`を覚えておき、`Chase`から戻ったところで元に戻します。この書き方では一瞬で戻ります。

## 気をつけること
- 壁や段差は調べていません。障害物を避けさせたい場合は、[Scene Graph標準component / APIの制約と回避](../02_SceneGraphDesign/SceneGraphApiConstraints.md)の4の`FindSweepHits`で先に何かに当たるかを調べます。経路を求める[FindPath](../02_SceneGraphDesign/NavigationFindPath.md)もありますが、v44.00では`@experimental`です。
- 高さは追いません。距離も高さを除いて測るので、真上や真下の階にいる人も「近い人」になります。
- 途中参加の人は、次に探すときから候補に入ります。`GetPlayers()`を毎回呼んでいるので、参加の通知をサブスクライブする必要はありません。
- `loop`は`OnSimulate`から呼ばれているため、componentのシミュレーションが終わると一緒に止まります。
- 追いついたときに何かを起こす処理は入っていません。

## 関連
- [同フレームの処理順とSleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)
- [決めた点を順番に回る](PatrolRoute.md)
- [落ちたら最後に立っていた場所へ戻す](FallReset.md)
