# Niagaraの素材をVerseだけで手や頭に付ける

> 要約: エディタでプレハブやアイテムを用意せずに、走っても付いてくるエフェクトをプレイヤーの体の部位へ出したい、というときの方法です。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（出し方と実機での挙動。下のサンプルのコードそのものは型チェックまで）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 止めるまで出し続ける時間（秒）
LongTime:float = 100000.0

# 1人が今出している物
hand_particle := struct:
    Body:entity
    Effect:fort_template_ability_effect

# ボタンで右手のパーティクルを出し入れする
hand_particle_device := class(creative_device):

    @editable
    Button:button_device = button_device{}

    @editable
    Particle:?particle_system = false

    var Showing:[player]hand_particle = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Button.InteractedWithEvent.Subscribe(OnPressed)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        # 出したままの物も止める
        for (Player -> Current : Showing):
            Stop(Player)

    OnPressed(Agent:agent):void =
        if:
            Player := player[Agent]
            Asset := Particle?
            Body := Player.GetFortCharacter[].GetEntity[]
        then:
            # 復帰後の新しい体には、まだ付いていない
            if (Current := Showing[Player], Current.Body = Body):
                Stop(Player)
            else:
                Stop(Player)
                Start(Player, Body, Asset)

    Start(Player:player, Body:entity, Asset:particle_system):void =
        Element := fort_ability_particle_system_element_span:
            ParticleSystem := Asset
            ParticleAttachment := fort_ability_attach_socket.RightHand
            BeginTime := 0.0
            EndTime := LongTime
        Ability := fort_template_ability{}
        set Ability.AbilityElements = array{Element}
        Context := ability_context{}
        set Context.Instigator = option{Body}
        Used := Ability.Use(Body, Context)
        if:
            Effect := Used?
            set Showing[Player] = hand_particle{Body := Body, Effect := Effect}

    Stop(Player:player):void =
        if (Current := Showing[Player]):
            if (Current.Effect.AbilityComponent.Cancel[ability_ended{}]):
                Print("stopped")
            Remove(Player)

    Remove(Player:player):void =
        var Rest:[player]hand_particle = map{}
        for (Key -> Value : Showing, Key <> Player):
            if (set Rest[Key] = Value):
        set Showing = Rest

    OnPlayerRemoved(Player:player):void =
        Remove(Player)
```

ボタンを押すと右手にパーティクルが出て、もう一度押すと消えるdeviceです。`fort_template_ability`に`fort_ability_particle_system_element_span`を入れて、キャラクターのentityへ`Use`しています。部位は骨に付いてくるので、腕を振っても瞬間移動しても手から出ます。

時間の指定には少し注意が必要です。`EndTime := Inf`にすると、すぐに終わってしまいます。出しっぱなしにしたい場合は、サンプルのように長い時間を入れて、止めたいときに`Cancel`します。

復帰するとキャラクターのentityは別の物になります。そのため、どの体に付けたかを覚えておき、体が変わっていたら付け直しています。抜けた人の分はmapから消します。

## 置き方
1. ParticleにしたいNiagaraの素材を、プロジェクトに1つ用意します。粒の動きや色は、Verseでは作れません。
2. コードをファイルに保存して、Verseをビルドします。
3. できたhand_particle_deviceをレベルに置き、ボタンも1つ置きます。
4. deviceのButtonにボタンを、Particleに素材を指定します。

## 分かったこと

### 素材から2つの名前ができる
素材`NS_Foo`を作ってVerseをビルドすると、次の2つが自動でできます。

| 名前 | 型 | 使う所 |
|---|---|---|
| `NS_Foo` | `particle_system_component`の派生クラス | entityに付ける |
| `NS_Foo_asset` | `particle_system`の値 | アビリティの`ParticleSystem`、武器の`MuzzleFlash`など |

### 実機での挙動
| 試したこと | 結果 |
|---|---|
| 頭に付けて`EndTime := 6.0` | 頭の位置から粒が出て、6秒で消えました |
| 両手に`EndTime := 100000.0` | 2つ同時に出て、腕の動きと瞬間移動に付いてきました。`Cancel`で消えました |
| `EndTime := Inf` | すぐに終わります。ほかに0.5秒の`point`があると0.5秒で終わります |
| `Instigator`を入れない | 出ます |
| `Use`の相手をplayerのentityにする | 粒は出ますが、`BeginUseEvent`が来ません。相手はキャラクターのentityにします |
| 出ている間に撃破されて復帰 | 復帰しても終わらず、古いentityが消える約6秒後に終わります。新しい体には付きません |

イベントは、`Use`の中で`BeginUseEvent`、次のフレームで`AbilitySpanStarted`の順に来ます。終わりは`AbilitySpanStopped`、`EndUseEvent`の順です。`Cancel`の場合は、呼び出しの中で全部終わります。

## 「こうしたい」のとき

### 別の部位に付けたい
```verse
# 断片
ParticleAttachment := fort_ability_attach_socket.Head
```
部位は`Root`・`LeftHand`・`RightHand`・`Head`・`Chest`・`LeftFoot`・`RightFoot`の7つです。腰はありません（v44.10時点）。

### 数秒だけ出して自動で消したい
```verse
# 断片
EndTime := 6.0
```
時間が来ると消えるので、止める処理を呼ばなくても済みます。

### 値を変えながら出したい
アビリティには、User Parameterを渡す口がありません（v44.10時点の公開API）。値を動かしたい場合は、`NS_Foo{}`をキャラクターの子entityに付けて、クラスの`var`を書き換えます。ただし、この方法で付くのはキャラクターの根だけで、骨には付いてきません。

## 気をつけること
- 復帰のたびに、新しいキャラクターのentityへ`Use`し直します（[PlayerEntity](PlayerEntity.md)）。
- 粒の向きは部位の骨の向きになります。上へ出る素材を頭に付けると横へ飛んだので、素材の側で向きを合わせてください。
- `fort_ability_point`や`fort_ability_span`を継承する場合は、`Cancel<override>()<transacts>:void`も書かないとコンパイルが通りません（V3591）。
- `fort_item_ability_component`の`AddItemAbility`に`fort_template_ability`は渡せません（V3509）。アイテムと連動させるなら、itemの`ChangeEquippedEvent`で`Use`と`Cancel`を呼びます（[CallOrder](CallOrder.md)）。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 確認済み（v44.10実機、1人）: Verseだけで出せること、部位に付くこと、時間や`Cancel`で消えること、`EndTime := Inf`がすぐ終わること。
- 片側だけ確認: `ability`を直接継承した自作アビリティは`AddItemAbility`に渡せますが、装備しても自動では始まりませんでした。
- 未検証: ボタンと組み合わせたサンプルの動き、ほかの人の画面での見え方、走っている間、同時にたくさん出した場合、足と胸。

## 関連
- [PlayerEntity](PlayerEntity.md)
- [CallOrder](CallOrder.md)
- [fort_ability_particle_system_element_span](../../verse-api/Fortnite/fort_ability_particle_system_element_span/README.md)
