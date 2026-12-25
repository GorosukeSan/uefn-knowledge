# アイテム付与・インベントリ・クラス設定・装備 VFX

> 要約: アイテムが二重に配られる、クラスを設定し直すと持ち物が消える、装備のエフェクトが片方だけ外れる、というときのためのまとめです。配り方と回収、装備VFX、レアリティの設定も扱います。
> 対象: UEFN v44.10

## よくあるつまずき

クラスデザイナーの開始アイテムとVerseの付与を両方使うと、二重に配られます。ラウンドごとにクラスを設定し直すと、インベントリが消えてしまいます。

また、配ったモノが既存のスタックにマージされると、配った分だけを回収できません。

ほかにも、Verseで`particle_system_component`をキャラのentityに付けると、他の人から見てカクつく既知の不具合があります。武器などの標準componentは`class<internal>`や`var<private>`なので、継承もoverrideもできません。

## 直し方

### 1. クラスとアイテムの役割分担

クラスの切り替えは、開始時の1回だけにします。初期武器はVerseから配り、`bGrantItemsOnRespawn=false`にします。クラスセレクターは`clearItemsOnSwitch=false`と`bRespawnPlayerOnSwitch=false`にして、プレイヤーの目に触れない所に置きます。

コインで付与する場合は、次の順です。失敗したら返金します。

1. `CanAddItemDistribute`
2. コインを消費する
3. `AddItemDistribute`

### 2. 配ったものはitem entityを保持して確実に回収する

`Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)`でホットバーを探し、`AddItem(Item, ?AllowMergeItems := false)`を呼びます。マージはさせません。

回収するときは、持っておいたitem entityから`GetComponent[item_component].GetParentInventory[]`を取り、`RemoveItem(Item)`します。

1つだけ減らしたい場合は、`stackable_component.StackSize > 1`なら`SetStackSize`で減らします。そうでなければ、インベントリから外します。持ち主は、`agent[]`にキャストできるまで親をたどって探します。

### 3. Scene Graphで「拾えるもの」を作る

素の`entity{}`に、メッシュ・`item_component`・`fort_item_pickup_interactable_component`を`AddComponents`するだけで、拾えるアイテムになります。ワールドへ出すときは`item_component.Drop[transform]`です。

拾われたかどうかは、`ChangeInventoryEvent.Await()`の結果で判定します。`CurrentInventory`に値があればインベントリに入った、`false`ならワールドへ出た、ということです。

「1人1つまで」にしたい場合は、`add_item_query_event`を受けて`Query.AddError(...)`を返します。拾ったときにも付与したときにも効きます。単純な場合は`MaxStackSize = 1`でも大丈夫です。

装備とインベントリの変化を調べる処理は、継承元のクラスにまとめます。`race(ChangeEquippedEvent, ChangeInventoryEvent)`を待ち、変わったときだけ付け外しの関数を呼びます。

### 4. キャラに追従するVFXはVisual Effect Powerup Device

自作のNiagaraをソケットに付けるVisual Effect Powerupを使います。走っても追従し、全員に見えます。外すときは`Clear`です（41.20以降）。

custom Effect Exclusivity Indexが同じだと、後から付けた方に置き換わります。番号がデフォルト値のままだと、すべて同じ番号として置き換わってしまうので、部位ごとに番号を分けてください。1つのPowerupデバイスは1か所でしか使えません。

ちなみに、VerseではNiagaraを`particle_system_component`（アセットごとのサブクラス）として扱います。

### 5. 継承できない標準componentは公開Setterを実行時に呼ぶ

prefabに設定用のcomponentを付けて、公開の`Set〜()`で値を書き込みます。設定の表に無い項目は、開始時に取っておいたデフォルト値へ戻します。

エンジン側のモディファイア（NPC定義のスケール・体力）とVerseの倍率は、掛け算になります。どちらか一方にまとめてください。

### 6. アイテムカタログの検証

起動時に、必須component（ID・説明・アイコン）の不備とIDの重複を、全件・種類別に列挙します。重複したIDは、両方とも登録から外してエラーにしてください。片方だけ通すと、結果が不定になります。

### 7. Verseから作る武器・持ち物のentity（v43.00）

`Items` / `Weapons`のentityクラスは`<final>`が付いていないので、継承できます。`class(<武器クラス>){}`を作って、`AddEntities`できました。

ただし、種類によっては`fort_weapon_component`や`fort_trace_weapon_component`が自身にも子にもありません。試したアサルトライフルのクラスはcomponentが7個で、撃つcomponentがありませんでした。`pistol_template`には`fort_trace_weapon_component`があります。撃たせたい場合は、使う前に`GetComponent[fort_trace_weapon_component]`で取れるか確かめましょう。

また、**持ち主のいない武器は`BeginFire`で撃ちません**。`pistol_template`で`fort_trace_weapon_component.BeginFire()`を呼んでも、`IsFiring[]`は失敗のままでした。そのため、v43.00の時点では、置いた武器をVerseから撃たせる自動砲台は作れません。

`class<concrete>(held_item_template){}`を`AddEntities`すると、10個のcomponentが自動で付きます。`item_component`と`fort_item_owner_pose_modifier_component`も含まれます。持ち物のポーズのcomponentは持ち物側に付き、プレイヤーのキャラクターentityにはありません。

### 8. 装備の部位・排他番号は、Verse側とVFXパワーアップデバイス側の両方をそろえる

装備を表すcomponentの部位（`Socket`）・排他番号（`ExclusivityIndex`）・追加の部位（`ExtraSockets`）・使うパワーアップデバイスは、デバイス側のカスタムEffect SocketとExclusivity Indexに合わせます。

番号は0〜4の5つだけです。同じ番号のVFXは後から付けた方で置き換わり、前のモノは戻りません。

**両手など複数の部位を占める装備は、`ExtraSockets`を設定してください**。空だと右手を使うことが排他判定に入りません。右手の装備と同時に着けられて、片方がエラーも出ずに外れてしまいます。

直すには、`ExtraSockets`に右手を入れます。2部位にまたがる装備は、追加の部位と追加分のパワーアップデバイスの両方が要ります。片方だけ空だと、片手だけ付かなくなります。保存していない参照が元の値に戻ったときにも起きます。

確認するときは、全装備の`Socket`と`ExclusivityIndex`をデバイス設定と突き合わせる表を、MCPで一括して作ります。

手に持つ小道具のように、装備の外から直接`Pickup`するモノにも注意が必要です。装備側の見た目を置き換えてしまい、しまっても元に戻りません。出す前に重なる装備の見た目を外して、しまったら着け直してあげます。

クラシックデバイスの設定は、値と`<名前>_Override`の2本立てです。`_Override`がオフのままだと、値を書いてもデフォルトのまま動きます（[クラシックデバイス・クラスデザイナーの設定](ClassicDeviceSettingsAndOverride.md)）。

保存データ・チーム移動・ドロップ・預かりなど、配った後の自作アイテムの扱いは[自作アイテムの保持・預かり・ドロップ制御](CustomItemRetentionAndDrop.md)にまとめています。

### 9. レアリティ・見た目の設定（v43.00〜v43.12）

Fortniteのアイテムのレアリティは、`rarity_component`の`Rarity`に`FortniteRarities.Epic`のような値を入れて決めます。`/Verse.org/SceneGraph`の`epic_rarity{}`などのクラスより、こちらを優先してください。

アイテムprefabのレアリティはサブオブジェクトで、デフォルトは`RarityPrivate`です。エンジンのレアリティのクラスのサブオブジェクトに差し替えると、設定できました。標準のレアリティ（Common）の参照は、プロジェクトのアセット参照ポリシーで拒否されることがあります。

`fort_trace_weapon_component`などの標準の武器componentは、Verseから継承もオーバーライドもできません。そのため調整は、prefabの初期値を記憶して、レアリティの変化で値を適用する専用のcomponentで行います。5と同じ考え方です。

### 10. `AddItem`と`AddItemDistribute`、ホットバーの枠数

`inventory_component.AddItem`はそのインベントリだけに入れて、子のインベントリは見ません。`AddItemDistribute`は子も含めて、入る所を探します。プレイヤーのインベントリは、武器・建築・収集ツールなどの子インベントリに分かれています。

武器のホットバーに入るかどうかには、`item_component.Categories`が関わります。`WorldItem`カテゴリの無いアイテムは、ほかに空きが無いときだけ武器のホットバーに入ります。もし「ホットバーに出ない」場合は、カテゴリを確かめてみましょう。

ホットバーの枠数は、`fort_inventory_weapon_hotbar_component.SetMaxSlots(枠数)`で変えられます。componentは2と同じく`FindDescendantComponents`で探します（[武器ホットバーの枠を増やしたい](InventorySlots.md)）。

### 11. テンプレート能力（`fort_template_ability`）をアイテムに付ける

公式ドキュメントでは、エディタで次の順に設定します。

1. プロジェクト設定で、Scene GraphとCustom Items and Inventoryを有効にする。
2. アイテムprefabに、`item_component`（`Categories`に分類を1つ以上）と`fort_item_ability_component`を付ける。
3. `fort_item_ability_component.ItemAbilities`に`fort_template_ability`を足す。装備中だけ使えるようにする場合は`ItemEquippedAbilities`に足す。
4. `InputTrigger`（入力アクションのアセット）、`TargetQuery`（自分に掛けるなら`fort_self_ability_target_query`）、`AbilityElements`を設定する。

`AbilityElements`は、同時または時間差で掛ける効果の並びです。例えば、`fort_ability_status_effect_burn_point`は一定の間隔のダメージ、`fort_ability_status_effect_pepper_point`は移動速度アップです。各効果には`StatusEffectDuration`と`Time`を持てます。

付与するときは、プレイヤーの武器ホットバーcomponentの`AddItem`に、prefabから作ったアイテムentityを渡します。

Verseの`AddItemAbility`に`fort_template_ability`を渡すと、型が合わずV3509になります。Verseだけで作るなら、装備の変化に合わせて`Use`と`Cancel`を呼びます（[fort_item_ability_component](../../verse-api/Fortnite/fort_item_ability_component/README.md)に例があります）。

ちなみに、アイテムもエディタの設定も使わず、Verseだけでパーティクルを体の部位に付ける方法もあります。`fort_template_ability`に`fort_ability_particle_system_element_span`を入れて、キャラクターのentityへ`Use`します。

### 12. Star Warsのフォース パワー

公式ドキュメントによると、1つのパワーには、2種類のentityがあります。

| entity | 内容 |
|---|---|
| `ForcePower<名前>_Weapon` | 拾ってホットバーに入れる武器です |
| `ForcePower<名前>_LightsaberAugment` | ライトセーバー装備中だけ使えます。Verseからのみ付与できます |

どちらも`force_power_item_component`（`item_component`の派生）と`force_power_<名前>_component`を持ちます。

パワーは、lightning / push / pull / throw / shield / heal / training / awareness / distraction / saber_throwです。trainingはパッシブの能力で、二段ジャンプと速いダッシュが使えます。アイテムはありません。値は`Damage`、`BuildingDamage`、`Duration`、`Cooldown`などです。シールドとヒールは`Energy` / `DrainRate` / `RechargeRate` / `RechargeDelay`などになります。

拡張（augment）は、同時に1つだけ装備するのが公式の推奨です。ヒールは敵味方を問わず、全キャラクターを回復します。

公式ドキュメントには、v44.10時点の既知の問題があります。awarenessの拡張は1回しか発動せず、ライトセーバーを持ち直す必要があります。saber_throwは設定したクールダウンの値どおりに動きません。Verseで付与したhealとshieldの拡張は、エネルギー0から始まります。

使えるのはStar Wars用のプロジェクトだけです。

### 13. 持ち物の構えを変える`fort_item_owner_pose_modifier_component`

装備したときに、持ち主のキャラクターを別の構えにするcomponentです（公式ドキュメント）。`held_item_template`にだけ付いていて、`EquippedPose`のデフォルトはたいまつです。他のentityに付けると検証エラーになり、Verseから付け外しもできません。

設定はDetailsの`Equipped Pose`で、実行時は`SetEquippedPose`です。しまうと元の構えに戻ります。

構えは`fort_character_pose_modifier`の派生で、`_fire_torch`、`_flashlight`、`_map`、`_consumable_small`、`_consumable_large`の5つです。

### 14. Verseで配るアイテムは、ラウンドが始まってから配る

（型チェック済み・v44.00）

```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Game }
using { /Fortnite.com/Itemization }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

starting_item := class<concrete>(held_item_template){}

# 置き場所: レベルのシーンにある entity に 1 つ付ける
starting_item_component<public> := class<final_super>(component):

    var RoundSubscriptions : []cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (RoundManager := Entity.GetFortRoundManager[]):
            set RoundSubscriptions = array{RoundManager.SubscribeRoundStarted(OnRoundStarted)}

    OnEndSimulation<override>():void =
        for (Subscription : RoundSubscriptions):
            Subscription.Cancel()
        set RoundSubscriptions = array{}
        (super:)OnEndSimulation()

    OnRoundStarted()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                Give(Player)

    Give(Player:player):void =
        for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Added := Hotbar.AddItem(starting_item{})
            if (not Added.GetSuccess[]):
                Print("配れなかった")
```

ラウンドの開始で全員に配る例です。途中参加の処理は省略しています。

ここで気をつけたいのは、ラウンドの開始で持ち物がリセットされることです。`OnSimulate`や`PlayerAddedEvent`ですぐ配ると、`AddItem`は成功と返り、ホットバーを調べても入っています。ところが、ラウンドが始まると消えてしまいます。

そのため、`Entity.GetFortRoundManager[]`の`SubscribeRoundStarted`に渡した関数の中で配ります。ラウンドが既に始まっていれば、すぐに呼ばれます。途中から入った人には`PlayerAddedEvent`で（ラウンド中のときだけ）配り、「配った人」の記録はラウンドの開始で空にします。

また、held item（`held_item_template`）は、上の例のように武器のホットバーを探して`AddItem`してあげます。

## やってしまいがちなこと

クラスの開始アイテムとVerseの付与は併用しないでください。ラウンドごとのクラスの再適用も避けます。

両手など複数の部位を占める装備には`ExtraSockets`を設定し、配るときは`AllowMergeItems`をデフォルトのままにしないようにしましょう。

## 関連
- [自作アイテムの保持・預かり・ドロップ制御](CustomItemRetentionAndDrop.md)
- [クラシックデバイス・クラスデザイナーの設定](ClassicDeviceSettingsAndOverride.md)
- [UEFNバージョン更新時のAPI移行](ApiVersionMigration.md)
