# scene_event のルーティング（SendUp / SendDown / 直接呼び出しの使い分け）

> 要約: イベントを送ったのに相手に届かず、エラーも出ない。そんな人向けに、`SendUp`と`SendDown`が届く範囲と、直接呼び出しや`event`との使い分けを紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 兄弟には届かない

component同士で何かを知らせたい場合、手段はいくつかあります。scene_eventを`SendUp`や`SendDown`で送る、祖先を辿って直接呼ぶ、Verseの`event`を公開する、の3つです。

ここで大事なのが、届く範囲です。`Entity.SendUp(E)`は自分のentityから祖先へ、`Entity.SendDown(E)`は自分のentityから子孫へだけ伝わります。**兄弟のentityや別の枝には一切届きません**。エラーも出ないので、気づきにくいです。

実際にあった失敗例です。SimulationEntity直下に置いたプレイヤー管理componentが、`Entity.SendDown(撃破イベント)`していました。兄弟の機能の下には1件も届かず、「一人プレイで撃破されてもゲームオーバーにならない」バグになりました。

もう一つ、OnBeginSimulationのときにタグ検索で宛先entityをキャッシュして送る方式も要注意です。後から実行時に生成されたentity（武器など）には届きません。

## 使い分け

### 1. 届く範囲を前提に配置を決める

| 送り方 | 届く範囲 |
|---|---|
| `Entity.SendUp(E)` | 自分のentityのcomponent → 親 → … → ルート |
| `Entity.SendDown(E)` | 自分のentityのcomponent → 子孫すべて |
| 兄弟entity | 届きません。共通の親までSendUpするか、親の状態を読みます |

HUDなどの受け手は、SendUpなら**送り手の祖先**、SendDownなら**子孫**に置いてください。

兄弟のaction同士でやりとりしたい場合は、共通の親componentに状態を持たせて、祖先探索で読み書きします。または、親へSendUpして、親からSendDownし直してあげます。

### 2. 全体通知はSimulationEntityからSendDownする

プレイヤーの参加、退出、リスポーン、撃破や、イベント開始のような全体向けの出来事があります。これは、木のどこに置いても届くように、1つの拡張関数にまとめましょう。

```verse
# 断片
(InEntity:entity).BroadcastToWorld<public>(SceneEvent:scene_event):logic =
    if (SimulationEntity := InEntity.GetSimulationEntity[]):
        SimulationEntity.SendDown(SceneEvent)
    else:
        false
```

どのentityから呼んでも、SimulationEntityから配ってくれます。

ちなみに、兄弟を直接探す専用のAPIは、v43.00の時点ではありません。兄弟に直接触りたい場合は、`GetParent[]`からFindDescendant*してください。自分のentityも結果に入ります。

#### 使用例: どこからでも全体に配る

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

match_started_event := class(scene_event):
    RoundNumber:int = 1

# 木のどこから呼んでも、SimulationEntity から全体に配る
(InEntity:entity).BroadcastToWorld(SceneEvent:scene_event):void =
    if (Root := InEntity.GetSimulationEntity[]):
        Root.SendDown(SceneEvent)

# 受け手はどこに置いてもよい。消費しないので、ほかの受け手にも届く
match_listener_component := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Started := match_started_event[SceneEvent]):
            Print("round {Started.RoundNumber}")
        false

# 送り手が受け手の兄弟の位置にあっても届く
match_sender_component := class<final_super>(component):
    @editable
    StartDelaySeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        Sleep(StartDelaySeconds)
        Entity.BroadcastToWorld(match_started_event{RoundNumber := 1})
```

`match_sender_component`と`match_listener_component`を、兄弟のentityに分けて付けてみてください。`Entity.SendDown`だと届かない配置でも、SimulationEntityから配るので届きます。`SendDown`はno_rollbackなので、拡張関数に`<transacts>`は付けられません。

### 3. 同じentityのcomponentには直接呼ぶ

ロジックのcomponentと見た目のcomponentを同じentityに並べて、見た目を差し替えられるようにする場合は、scene_eventを使いません。同じentityのcomponentを集めて、直接呼びます。

```verse
# 断片
NotifySelf():void =
    for (Component : Entity.GetComponents(), View := view_component[Component]):
        View.Refresh()
```

### 4. 手段の選び方（判断基準は「受け手が将来2つ以上になりうるか」）

| 状況 | 手段 |
|---|---|
| 送り手が受け手を知らない、または受け手が増える可能性がある（Volumeの入退場、結果を報酬・リザルト・分析が受ける、価格変化を価格表示が受ける） | scene_eventをSendUp / SendDownします（受け手は消費しません） |
| 受け手が1つに決まっていて、関数を呼ぶだけ | 祖先探索やワールド探索で辿って直接呼びます（[ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)） |
| 同じ親の下に同種の受け手が複数あり、特定の1つだけ動かしたい（Widgetが2つある等） | 起動時に`FindDescendantComponents`で集めて直接呼びます（SendDownだと両方開きます。2つが別々の子entityにあると、閉じる通知は先に受けた方が消費してしまいます。同じentityのcomponent同士なら、消費しても両方に届きました） |
| 局所的な1対1（Widget → 対象機能等） | 通常の`event(tuple(player, ...))`を使います |
| 実行時生成のentityも含めて誰でも購読したい | 管理componentに公開`event(T)`を持たせて、scene_eventと**二本立て**にします |

### 5. 実行時生成entity向けには公開eventを併設する

```verse
# 断片
player_registry_component<public> := class<final_super>(component):
    StateChangedEvent<public>:event(tuple(player, []string)) = event(tuple(player, []string)){}
    # scene_event はタグ付き entity へ、event は誰でも Await できる
```

受け手は`OnSimulate`で、`loop: Payload := Registry.StateChangedEvent.Await() ...`のように待ちます。

v43からは、自前の`event(t)`も`Subscribe`できます。cancelableが返り、実行時にコールバックが呼ばれて、Cancelした後は呼ばれません。v42までは3506になってできず、Awaitで受けるしかありませんでした。

購読する場合は、cancelableを寿命ごとに管理してください（[SubscriptionAndCancelables](SubscriptionAndCancelables.md)）。

### 6. 誤受信防止に送り元を持たせる

同じイベント型を受けるRouterが子孫にもいる場合は、イベントに`SourceEntity`を持たせます。そして`Event.SourceEntity = Entity`のときだけ処理します。

### 7. イベント型の置き場所

イベント型は、機能ごとに1ファイルに集めます。各型には「方向（SendUp / SendDown）・送り手・受け手・消費してよいか」をコメントで書いておきましょう。

### 8. 子が言い換えてSendUpし直す（汎用イベント → 意味付きイベント）

ボリュームの出入りのような子entityの汎用イベントを、親では「エリアの出入り」のような意味のあるイベントに変えたいことがあります。この場合は、子のcomponentが`OnReceive`で受けて、**別の型にしてSendUpし直します**（消費はしません）。

例として、各エリアの床entityに、共有の検知component（[VolumeZoneDesign](VolumeZoneDesign.md)の3）と、「エリア名」を持つcomponentを置きます。

```verse
# 断片
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Entered := zone_entered_event[SceneEvent], Entered.Volume = Entity):
        Entity.SendUp(named_area_entered_event{Player := Entered.Player, AreaName := AreaName, Area := Entity})
    else if (Exited := zone_exited_event[SceneEvent], Exited.Volume = Entity):
        Entity.SendUp(named_area_exited_event{Player := Exited.Player, AreaName := AreaName, Area := Entity})
    false
```

自分のボリュームの`zone_entered_event`だけを、`named_area_entered_event{Player, AreaName, Area}`に言い換えてSendUpしています。全部の床を子に持つルートentityのHUD componentがこれを受けて、プレイヤーごとに右下へエリア名を出します（[03_UI_Presentation/FortniteHUDControl](../03_UI_Presentation/FortniteHUDControl.md)の3）。

受け手は「今いるエリア」をプレイヤーごとに持ちます。exitedの名前が今の名前と同じときだけ消すようにします。こうすると、隣のエリアに先に入ってから出る順番になっても、新しい名前が残ります。

床がHUDのentityの子になっていないと、SendUpは届きません（1の表を参照）。

## やりがちな失敗

ルート直下の管理componentから`Entity.SendDown`で全体に知らせても、兄弟には届きません。HUDを送り手の兄弟に置くのも同じです。

「受け手は1つ」と決めつけてscene_eventで特定の処理を起動すると、後で受け手が増えたときに二重実行や取り合いになります。宛先をタグ検索で一度だけキャッシュして、実行時生成のentityに届かないまま放置するのも避けてください。

武器などの所有者を、OnSimulateの冒頭で1回だけ解決するのも危険です。祖先を辿ってagentを探す自前ヘルパーなどは、インベントリに入る前だと失敗して、ずっと無効になります。イベントのたびに解決し直してください。

## 確認したこと
- 片側だけ確認（v43.00）: 自前の`event(t)`の`Subscribe`の動き、同じentityのcomponent同士なら消費しても両方に届くこと、8の言い換えの形。
- digestの宣言: `FindDescendant*`が自分のentityも含むこと。

## 関連
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [03_UI_Presentation/FortniteHUDControl](../03_UI_Presentation/FortniteHUDControl.md)
