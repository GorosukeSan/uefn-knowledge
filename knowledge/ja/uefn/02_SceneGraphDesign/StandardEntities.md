# 最初から用意されているentityを使う

> 要約: アイテムや武器やNPCをVerseから出したいのに作り方が分からない、simulation entityの下を探してもplayerが見つからない、という場合のまとめです。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（simulation entityの段）。ほかの表は片側だけ確認。サンプルコードは型チェックまでで、この形のままUEFNでは動かしていません

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# シーンに置いた entity に付ける。全員にピストルを 1 丁ずつ配る
starter_pistol_component<public> := class<final_super>(component):
    @editable
    StartDelaySeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        # キャラクターと持ち物がそろうのを少し待つ
        Sleep(StartDelaySeconds)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                Given := GivePistol(Player)
                if (Given?):
                    Print("配りました")
                else:
                    Print("入れられるインベントリがありません")

    # player の下のインベントリを順に試し、入った所で終える
    GivePistol(Player:player)<transacts>:logic =
        for (Inventory : Player.FindDescendantComponents(inventory_component)):
            Pistol := pistol_template{}
            Added := Inventory.AddItem(Pistol)
            if (Added.GetSuccess[]):
                return true
        false
```

ゲームが始まって少し待ってから、全員のインベントリにピストルを1丁ずつ入れるcomponentです。`pistol_template`はUEFNに用意されているentityの型で、`{}`で作って`AddItem`するだけで使えます。素材を自分で用意しなくていいので、まず武器を持たせて試したいときにオススメです。

playerの下には、持ち物のentityが何段かあります。どのインベントリが受け取るかはアイテムで変わるので、順に試して成功した所で終えています。`AddItem`は失敗することがあるので、結果は`GetSuccess[]`で必ず見てください。

## 分かったこと

### simulation entityは3段あります
```
SimulationEntity（一番上）
├ player（agent）… 参加者
└ GameLifetimeSimulationEntity
   └ RoundLifetimeSimulationEntity … 仕掛け・配置物・キャラクターから取れるのはここ
      ├ level_entity … エディタで置いたentity（全部この下）
      ├ キャラクターのentity
      ├ 仕掛けやエフェクトのアクターに付くentity
      └ VerseでAddEntitiesしたentity
```

| 取り方 | 着く段 |
|---|---|
| 仕掛け（`creative_device`）の`GetSimulationEntity[]` | ラウンドの段 |
| キャラクターのentityの`GetSimulationEntity[]` | ラウンドの段 |
| playerの`GetSimulationEntity[]` | 一番上の段 |
| simulation entity自身の`GetSimulationEntity[]` | 自分 |
| まだ入れていない`entity{}` | 失敗します |

仕掛けから取ったsimulation entityの下を`FindDescendantEntities(player)`で探しても、0件です。playerは`GetPlayspace().GetPlayers()`で取りましょう。どの段も`GetParent[]`は失敗するので、下の段から上へはたどれません。

### 配置した物のentity
| 種類 | 中身 |
|---|---|
| エディタで置いたentity | `transform_component`と、付けたcomponent |
| 仕掛け・エフェクトなどのアクター | `transform_component`と`replication_component`だけ。場所は読めても、meshや中身は見えません |
| Verseで作った空の`entity{}` | componentは0個 |

### アイテム・武器・弾のひな形
| 型 | 中身 |
|---|---|
| `pistol_template`・`assault_rifle_template`・`sub_machine_gun_template`・`shotgun_template` | 拾う操作、武器、見た目、アイテムの情報 |
| `held_item_template` | 拾う操作、持ち方、武器、見た目、アイテムの情報 |
| `projectile_template` | `fort_projectile_component`。シーンに置くだけでは飛びません |
| `guard_template`や`boar_template`などのNPC・動物 | 体力や移動など一式。`@experimental`です |

`/Fortnite.com/Items`のアイテムや`/Fortnite.com/Weapons`の武器は、調べた3つではmeshも`transform_component`も付いていませんでした。地面に置く物ではなく、インベントリに入れる物の形です。`pistol_template`は置けますが、空中に置くとそのまま浮いて、落ちません。

## 置き方
1. entityを1つシーンに置きます。見た目は要りません。
2. そのentityに`starter_pistol_component`を付けます。
3. すぐ配られてしまう場合は、StartDelaySecondsを大きくしてください。

## 「こうしたい」のとき

### 警備員を出して歩かせたい
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 付けた entity の場所に警備員を出し、ゴールまで歩かせる
guard_walk_component<public> := class<final_super>(component):
    @editable
    Goal:vector3 = vector3{Forward := 500.0, Left := 0.0, Up := 0.0}

    @editable
    ReadyDelaySeconds:float = 1.0

    var SpawnedGuard:?entity = false

    OnSimulate<override>()<suspends>:void =
        if (Root := Entity.GetSimulationEntity[]):
            Start := Entity.GetGlobalTransform()
            Guard := guard_template{}
            # 場所はシーンに入れる前に決める
            Guard.AddComponents(array{transform_component{Entity := Guard}})
            Guard.SetLocalTransform(Start)
            Root.AddEntities(array{Guard})
            set SpawnedGuard = option{Guard}
            # 体の準備を待つ
            Sleep(ReadyDelaySeconds)
            if (Actions := Guard.GetComponent[npc_actions_component]):
                GoalPosition := Start.Translation + Goal
                Result := Actions.NavigateTo(MakeNavigationTarget(GoalPosition))
                if (Result.GetSuccess[]):
                    Print("到着しました")

    OnEndSimulation<override>():void =
        if (Guard := SpawnedGuard?):
            Guard.RemoveFromParent()
        set SpawnedGuard = false
        (super:)OnEndSimulation()
```

`guard_template`は、シーンに入れる前に`SetLocalTransform`で場所を決めます。入れた直後に`SetGlobalTransform`しても効かず、原点の近くに出ました。Goalは出した場所からのずれ（cm）です。

NPCのひな形は`@experimental`なので、これを使った島はv44.10の時点では公開できません。

### 性能の値を見たい
武器のひな形のDamageやFireRateは、Verseの`var`として読めます。書き換えたときに効くかどうかは、まだ確認していません。

## 気をつけること
- 仕掛けから取ったsimulation entityの下にplayerはいません。playerのentityに、componentと子entityは付きません（tagは付きます）。くわしくは[PlayerEntity](PlayerEntity.md)を見てください。
- NPCは、入れた直後には体の準備ができていません。少し待ってから動かします。
- NPCの体力と撃破、武器を実際に撃つこと、弾を飛ばす手順は、まだ確認していません。

## 確認したこと
- 確認済み（v44.10、2とおり）: simulation entityが3段あること。
- 片側だけ確認（1人で1回）: 配置物の中身、ひな形の中身、`pistol_template`をplayerのインベントリへ入れること、警備員を出して歩かせること。
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: サンプルを組み立てた形のままでの動き、ラウンドが変わったときの作り直し、2人以上。

## 関連
- [PlayerEntity](PlayerEntity.md)
- [CallOrder](CallOrder.md)
- [NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [guard_template](../../verse-api/Fortnite/guard_template/README.md)
- [AddItem](../../verse-api/UnrealEngine/inventory_component/AddItem.md)
