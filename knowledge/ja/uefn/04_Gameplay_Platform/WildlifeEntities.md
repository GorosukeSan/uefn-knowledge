# 野生動物を Verse から出す（wildlife_template）

> 要約: v43 で入ったイノシシ・オオカミ・ニワトリ・ラプトルの entity テンプレートを、スポナーなしで Verse から出すときに読む。付いている component、体力・移動速度の値、AI が付かないときの注意、`fort_locomotion_component` がプレイヤーには無いこと。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- v43.00 で `boar_template` / `wolf_template` / `chicken_template` / `raptor_template`（`wildlife_template` の派生）が digest に入った。v44.00 でもどれも `@experimental`（公開できない。digest（v44.00））。
- NPC スポナーを置かずに、Scene Graph の entity として出せる。
- 出したのに動かない（AI が付かない）ことがある。

## 解決策

### 1. `_template{}` を作って AddEntities する
- `boar_template{}` などを作り、親の entity に `AddEntities` して位置を書くと、AI が付いて動き出す（片側だけ確認（v43.00 実機））。オオカミは近くのプレイヤーを攻撃した。

（型チェック済み・v44.00。`@experimental` の型を使うので、公開する島では使えない）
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
- `wildlife_template[Animal]` にキャストすると、`PossessableComponent` / `ActionsComponent`（`npc_actions_component`）/ `AwarenessComponent` / `LocomotionComponent` / `HealthComponent` / `Cosmetic` をフィールドで取れる。

### 2. 出したときの中身（片側だけ確認（v43.00 実機））
| 種類 | component | 体力プール | Possessable の Agent |
|---|---|---|---|
| boar | 12 個・子 1 個 | health 120 | 有り |
| wolf | 12 個・子 1 個 | health 250 | 有り |
| chicken | 12 個・子 1 個 | health 60 | 有り |
| raptor | 11 個・子 1 個 | health 300 | 無し |
- プールは health の 1 つだけ（shield / overshield は無い）。
- `LocomotionComponent` の値は walk 100〜150、run 600〜700、sprint 700〜800、acceleration 800、air control 0.9（cm/s）。
- boar は 5 秒で約 760〜940 動いた。

### 3. AI が付かないことがある
- ラウンドが予定外に始め直された直後に出すと、4 体とも `PossessableComponent.Agent` が空で、動かなかった。
- 出した後は `PossessableComponent.Agent` を確かめ、空なら少し待ってから出し直す。raptor は通常でも Agent が無いので、Agent の有無で判定しない種類として扱う。未検証: raptor が Agent 無しでも動くか。

### 4. 体力とダメージ
- `HealthComponent` はヘルスパイプラインの `health_component`。damage_event を送ると体力が減る（→ [HealthPipeline](HealthPipeline.md)）。
- 既知の制限（v44.00 のリリースノート）: 野生動物では `AddHealthPool` / `RemoveHealthPool` が効かず、シールドがダメージを吸収しない。体力の量を変えたいときに自作プールを足す方法は使えない。
- `SendDown` で送った damage_event の consumed は当てにならない（false でも減った回、true でも減らなかった回がある）。`HealthComponent.GetHealthPools()` の `CurrentValue` の前後差で見る。

### 5. 移動 component（v44.00 で分割）
- v44.00 で `fort_locomotion_component` から `@experimental` が外れ、`enableable` と `fort_strafeable` を実装するようになった。速度は `WalkSpeed` / `JogSpeed`（新規）/ `RunSpeed`、`SetAcceleration` / `SetAirControl`、横・後ろ向きの倍率 `SidewaysSpeedModifier` / `BackwardSpeedModifier`（digest（v44.00））。
- **`SprintSpeed` / `SetSprintSpeed` は `fort_locomotion_component` から削除**され、`fort_sprint_component`（`SprintSpeed`、`SetSprintAcceleration`、`SetSprintEnergyCost` など）に移った。v43.x の `Locomotion.SetSprintSpeed(...)` は v44.00 ではビルドが通らないと考えられる（digest で削除。ビルドでは見ていない）。
- `RunSpeed` の意味も変わった: v43.12 までは「スプリントしていないときの速度」、v44.00 では「走っているときの速度。既定では前進＝ラン扱いなので前進の速度」（digest の説明）。
- 野生動物に `fort_sprint_component` が付いているかは v44.00 時点で未検証。速度を変える前に `FindDescendantComponents(fort_sprint_component)` などで有無を確かめる。未検証: 変えた値が実際の動きに反映されるか、`EnterInAirEvent` / `ExitInAirEvent` がいつ来るか。
- プレイヤー側: v43.00 では `fort_locomotion_component` はプレイヤーのキャラクター entity に無かった（片側だけ確認（v43.00 実機））。v44.00 では `fort_player_character`（自作のプレイヤーキャラクターの prefab）が `LocomotionComponent` / `SprintComponent` などを持つ（digest（v44.00）。リリースノートでは Custom Player Character は正式版）。既定のプレイヤーに付くかは v44.00 時点で未検証 → [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)。

## アンチパターン
- 出しただけで動くと決めつける（Agent が付いたか確かめない）。
- `fort_locomotion_component` の `SetSprintSpeed` を呼ぶ（v44.00 では `fort_sprint_component` へ移った）。
- 野生動物への damage_event の consumed で当たり判定をする。

## 関連
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
- [HealthPipeline](HealthPipeline.md)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)
