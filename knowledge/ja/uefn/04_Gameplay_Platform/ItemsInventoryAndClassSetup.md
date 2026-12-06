# アイテム付与・インベントリ・クラス設定・装備 VFX

> 要約: 開始アイテムの配り方と回収、クラス切り替えによる消失・二重配布の防止、Scene Graph アイテムの作り方、キャラに付ける装備 VFX、継承できない標準 component の値変更。装備の部位・排他番号の食い違いや、レアリティの設定もここ。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.12 で見たものは版を書いた。節ごとに印を付けた）

## 問題 / 背景
- クラスデザイナーの開始アイテムと Verse の付与を併用すると二重に配られる。ラウンドごとにクラスを掛け直すとインベントリが消える。
- 既存スタックにマージされると、配った分だけを回収できない。
- Verse で `particle_system_component` をキャラ entity に付けると、他人から見てカクつく既知の不具合がある。
- 武器などの標準 component は `class<internal>` / `var<private>` で継承・override できない。

## 解決策

### 1. クラスとアイテムの責務分担
- クラスの切り替えは開始時に 1 回だけ。初期武器は Verse から配る。`bGrantItemsOnRespawn=false`。
- クラスセレクターは `clearItemsOnSwitch=false`、`bRespawnPlayerOnSwitch=false` で裏方として置く。
- 付与は `CanAddItemDistribute` → コイン消費 → `AddItemDistribute`、失敗したら返金する。

### 2. 配ったものは item entity を保持して確実に回収する
- `Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)` でホットバーを探し、`AddItem(Item, ?AllowMergeItems := false)`。マージさせない。
- 回収は保持していた item entity から `GetComponent[item_component].GetParentInventory[]` → `RemoveItem(Item)`。
- 1 つ減らす: `stackable_component.StackSize > 1` なら `SetStackSize` で減らし、そうでなければインベントリから外す。持ち主は `agent[]` にキャストできるまで親をたどって探す。

### 3. Scene Graph で「拾えるもの」を作る
- 素の `entity{}` にメッシュ・`item_component`・`fort_item_pickup_interactable_component` を `AddComponents` するだけで拾えるアイテムになる。ワールドへは `item_component.Drop[transform]`。
- 拾われ判定は `ChangeInventoryEvent.Await()` の結果が Some（インベントリに入った）か None（ワールドへ）か。
- 「1 人 1 つまで」は `add_item_query_event` を受けて `Query.AddError(...)` を返す（拾い・付与の両方に効く）。単純な場合は `MaxStackSize = 1` で足りる。
- 持ち手の変化（装備/インベントリ）の検知は `race(ChangeEquippedEvent, ChangeInventoryEvent)` を待って、変わったときだけ付け外しを呼ぶ基底にまとめる。

### 4. キャラに追従する VFX は Visual Effect Powerup Device
- 自作 Niagara をソケットに付ける Visual Effect Powerup を使う。走っても追従し全員に見える。外すのは `Clear`（41.20 以降）。
- custom Effect Exclusivity Index が同じだと後から付けた方に置き換わる（既定値同士は全て排他）。部位ごとに番号を分ける。1 つの Powerup デバイスは 1 か所でしか使えない。
- Verse では Niagara は `particle_system_component`（アセットごとのサブクラス）として扱う。

### 5. 継承できない標準 component は公開 Setter を実行時に呼ぶ
- prefab に設定用 component を付け、公開の `Set〜()` で値を書き込む。表に無い項目は開始時に捕捉した既定値へ戻す。
- エンジン側モディファイア（NPC 定義のスケール・体力）と Verse の倍率は掛け算になる。どちらか一方に一本化する。

### 6. アイテムカタログの検証
- 起動時に必須 component（ID・説明・アイコン）の不備と ID 重複を全件・種類別に列挙し、重複した ID は両方とも登録から外してエラーにする（片方だけ通すと不定になる）。

### 7. Verse から作る武器・持ち物の entity（v43.00）
- v43.00 で `Items` / `Weapons` の entity クラスから `<final>` が外れ、継承できる。`class(<武器クラス>){}` を作って `AddEntities` できた（片側だけ確認（v43.00））。
  - ただし種類によっては `fort_weapon_component` / `fort_trace_weapon_component` が自身にも子にも無い（試したアサルトライフルのクラスは component 7 個で、撃つ component が無かった）。`pistol_template` には `fort_trace_weapon_component` が有る。撃たせたいなら、使う前に `GetComponent[fort_trace_weapon_component]` が取れるか確かめる。
- **持ち主のいない武器は `BeginFire` で撃たない**。`pistol_template` の `fort_trace_weapon_component.BeginFire()` を呼んでも `IsFiring[]` は失敗のまま（片側だけ確認（v43.00））。v43.00 時点では、置いただけの武器を Verse から撃たせる自動砲台は作れない。プレイヤーや NPC に持たせた状態なら撃つかは未検証。
- `class<concrete>(held_item_template){}` を `AddEntities` すると、`item_component` と `fort_item_owner_pose_modifier_component` を含む 10 個の component が自動で付く。持ち物のポーズの component は持ち物側に付き、プレイヤーのキャラクター entity には無い（片側だけ確認（v43.00））。持たせたときのポーズの変化は v43.00 時点で未検証。

### 8. 装備の部位・排他番号は、Verse 側と VFX パワーアップデバイス側の両方をそろえる（片側だけ確認（v43.12）: デバイス設定の読み比べ）
- 装備を表す component の部位（`Socket`）・排他番号（`ExclusivityIndex`）・追加の部位（`ExtraSockets`）・使うパワーアップデバイスは、デバイス側のカスタム Effect Socket・Exclusivity Index と一致させる。同じ番号（0〜4 の 5 つだけ）の VFX は後から付けた方で置き換わり、前のものは戻らない。割り当ての例: 0 = 中央、1 = 頭、2 = 左手、3 = 右手。
- **複数の部位を占める装備（両手のリボンなど）は `ExtraSockets` を設定する**。空だと、右手を使うことが排他判定に入らず、右手の装備と同時に着けられ、片方が黙って外れる。直しは `ExtraSockets` に右手を入れる。2 部位にまたがる装備は、追加の部位とパワーアップデバイスの両方（追加分）が要り、片方だけ空だと片手だけ付かなくなる（未保存の参照が戻る形でも起きる）。
- 確認の方法: 全装備の `Socket` / `ExclusivityIndex` をデバイス設定と突き合わせる表を、MCP で一括して作る。確認用のデバイスが中央の装備と同じ排他番号 0 になっていた例もある。
- 購入すると装備の起動（装着）まで自動で行い、外すのは持ち物メニューの「外す」だけ、という作りでは、メニューのカテゴリに入っていない装備は「着けたまま外せない」。
- 装備の外から直接 `Pickup` するもの（手に持つ小道具など）は、装備側の見た目を置き換え、しまっても戻らない。小道具の番号が右手の装備と同じ（3）で衝突した。出す前に重なる装備の見た目を外し、しまったら着け直す処理が要る。
- 従来デバイスの設定は「値と `<名前>_Override` の 2 本立て」で、`_Override` がオフのままだと値を書いても既定のまま動く（[ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)）。
- 保存データ・チーム移動・ドロップ・預かりなど、配った後の自作アイテムの扱い → [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md)。

### 9. レアリティ・見た目の設定（v43.00〜v43.12）
- `rarity_component` の値は Fortnite 側の定数で、Verse のクラスではない。digest で型を確かめ、定数を優先して読み書きする（Verse のクラスとして扱うコードが、実際の値と食い違っていた）。
- アイテム prefab のレアリティはサブオブジェクトで、既定は `RarityPrivate`。正しいクラス（エンジンのレアリティのクラス）のサブオブジェクトに差し替えると設定できた（複数の prefab に適用。片側だけ確認）。標準のレアリティ（Common）の参照は、プロジェクトのアセット参照ポリシーで拒否されることがある。
- Verse で `class<internal>` / `var<private>` の標準武器 component（`fort_trace_weapon_component` など）は継承も上書きもできず、調整は「prefab の初期値を記憶し、レアリティの変化で値を適用する専用の component」で行った（5 の延長）。

## アンチパターン
- クラスの開始アイテムと Verse 付与の併用。
- 両手など複数部位を占める装備に `ExtraSockets` を設定しない。
- ラウンドごとのクラス再適用。
- `AllowMergeItems` を既定のままにして配る。

## 関連
- [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [ApiVersionMigration](ApiVersionMigration.md)
