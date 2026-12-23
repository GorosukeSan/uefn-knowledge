# 野生動物を Verse から出す（wildlife_template）

> 要約: イノシシやオオカミをスポナーなしでVerseから出したい、出したのに動かない、体力や速度を変えたい、というときに読むページです。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認。v44.10 で見たのは 5 節のプレイヤー側の移動 component だけで、ほかは v44.00 まで

## はじめに

`boar_template` / `wolf_template` / `chicken_template` / `raptor_template`という、`wildlife_template`から派生したentityテンプレートがあります。NPCスポナーを置かなくても、Scene Graphのentityとして出せます。ただしv44.00の時点ではどれも`@experimental`なので、公開する島では使えません。

出したのに動かない（AIが付かない）こともあるので、順番に見ていきましょう。

### 1. `_template{}`を作ってAddEntitiesする

（型チェック済み・v44.00。`@experimental`の型を使うので、公開する島では使えない）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# 親の entity の下にオオカミを出し、位置を書く
SpawnWolf<public>(Parent:entity, Where:transform):entity =
    Wolf := wolf_template{}
    Parent.AddEntities(array{Wolf})
    Wolf.SetGlobalTransform(Where)
    Wolf

# 呼び出し側: 自分の entity の位置に出す
wolf_spawn_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Wolf := SpawnWolf(Entity, Entity.GetGlobalTransform())
        Print("オオカミを出した")
```

`boar_template{}`などを作り、親のentityに`AddEntities`して位置を書くと、AIが付いて動き出します。サンプルでは`wolf_template{}`を使っていて、オオカミは近くのプレイヤーを攻撃しました。

`wildlife_template[Animal]`にキャストすると、`PossessableComponent` / `ActionsComponent`（`npc_actions_component`）/ `AwarenessComponent` / `LocomotionComponent` / `HealthComponent` / `Cosmetic`をフィールドで取れます。

### 2. 出したときの中身

| 種類 | component | 体力プール | PossessableのAgent |
|---|---|---|---|
| boar | 12個・子1個 | health 120 | 有り |
| wolf | 12個・子1個 | health 250 | 有り |
| chicken | 12個・子1個 | health 60 | 有り |
| raptor | 11個・子1個 | health 300 | 無し |

体力のプールはhealthの1つだけで、shieldとovershieldはありません。`LocomotionComponent`の値は、walkが100〜150、runが600〜700、sprintが700〜800です。accelerationは800、air controlは0.9（単位はcm/s）でした。ちなみに、boarは5秒で約760〜940動きました。

### 3. AIが付かないことがある

ラウンドが予定外に始め直された直後に出したところ、4体とも`PossessableComponent.Agent`が空で、動きませんでした。出した後は`PossessableComponent.Agent`を確かめて、空なら少し待ってから出し直しましょう。

ただし、raptorは通常でもAgentがありません。Agentの有無では判定しない種類として扱います。Agentなしのraptorが動くかは、まだ確認していません。

### 4. 体力とダメージ

`HealthComponent`はヘルスパイプラインの`health_component`なので、damage_eventを送ると体力が減ります（→ [HealthPipeline](HealthPipeline.md)）。

野生動物では`AddHealthPool` / `RemoveHealthPool`が効かず、シールドがダメージを吸収しないという既知の制限があります。体力の量を変えたくても、自作のプールを足す方法は使えません。

また、`SendDown`で送ったdamage_eventのconsumedは当てになりません。falseでも減った回と、trueでも減らなかった回があります。`HealthComponent.GetHealthPools()`の`CurrentValue`を、前後の差で見るようにしてください。

### 5. 移動component（v44.00で分割）

`fort_locomotion_component`は`@experimental`が外れて、`enableable`と`fort_strafeable`を実装しています。速度は`WalkSpeed` / `JogSpeed` / `RunSpeed`、加速などは`SetAcceleration` / `SetAirControl`です。横向きと後ろ向きの倍率は、`SidewaysSpeedModifier` / `BackwardSpeedModifier`で指定します。

スプリント関係は`fort_sprint_component`に移りました。`SprintSpeed`、`SetSprintAcceleration`、`SetSprintEnergyCost`などはこちらにあります。`fort_locomotion_component`からは`SprintSpeed` / `SetSprintSpeed`が削除されたので、v43.xの`Locomotion.SetSprintSpeed(...)`はv44.00ではビルドが通らないと考えられます。

`RunSpeed`の意味も変わっています。v43.12までは「スプリントしていないときの速度」でした。v44.00では「走っているときの速度」で、既定では前進がラン扱いなので、前進の速度になります。

野生動物に`fort_sprint_component`が付いているかは、まだ確認していません。速度を変える前に、`FindDescendantComponents(fort_sprint_component)`などで有無を確かめましょう。変えた値が実際の動きに反映されるかと、`EnterInAirEvent` / `ExitInAirEvent`がいつ来るかも未検証です。

プレイヤー側では、遊んでいるプレイヤーのキャラクターentityにも`fort_locomotion_component`などが付いています。v43.00では付いていませんでした。v44.00では、自作のプレイヤーキャラクターのprefabである`fort_player_character`が`LocomotionComponent` / `SprintComponent`などを持ちます。Custom Player Characterは正式版になっています（→ [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)）。

## やってしまいがちなこと

出しただけで動くと決めつけず、Agentが付いたか確かめてください。v44.00では`SetSprintSpeed`が`fort_sprint_component`へ移ったので、`fort_locomotion_component`からは呼べません。野生動物への当たり判定を、damage_eventのconsumedでするのも避けましょう。

## 確認したこと
- digestで確認（v44.00）: 4種類のテンプレートが`@experimental`であること（v43.00でdigestに追加）、移動componentの分割と削除、`fort_player_character`が持つcomponent。`SetSprintSpeed`のビルドは見ていません。`RunSpeed`の意味はdigestの説明によるものです。
- 公式のリリースノート（v44.00）: 体力プールの追加と削除が効かない制限、Custom Player Characterが正式版であること。
- 片側だけ確認（v43.00実機）: AIが付いて動くこと、出したときの中身の表と速度の値、AIが付かなかった例。当時は`fort_locomotion_component`がプレイヤーのキャラクターentityにありませんでした。
- 片側だけ確認（v44.10実機）: プレイヤーのキャラクターentityに移動componentが付いていること。
- 未検証: raptorがAgentなしで動くか。野生動物の`fort_sprint_component`の有無、速度の反映、空中イベントが来るタイミング。
- v44.00時点では未検証: `fort_player_character`のcomponentが既定のプレイヤーに付くか。

## 関連
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
- [HealthPipeline](HealthPipeline.md)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)
