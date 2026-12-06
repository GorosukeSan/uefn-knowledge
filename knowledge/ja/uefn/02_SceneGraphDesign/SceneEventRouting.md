# scene_event のルーティング（SendUp / SendDown / 直接呼び出しの使い分け）

> 要約: component 間で何かを知らせるときに、scene_event を SendUp / SendDown するか、祖先を辿って直接呼ぶか、Verse の `event` を公開するかを決める。`SendUp` は祖先へ、`SendDown` は子孫へしか届かず、兄弟 entity には届かない。この「通知が来ない」不具合を防ぐ。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- `Entity.SendUp(E)` は自分の entity → 祖先へ、`Entity.SendDown(E)` は自分の entity → 子孫へだけ伝わる。**兄弟 entity・別の枝には一切届かない**。エラーも出ない。
- 失敗例: SimulationEntity 直下に置いたプレイヤー管理 component が `Entity.SendDown(撃破イベント)` しても、兄弟の機能配下に 1 件も届かず、「一人プレイで撃破されてもゲームオーバーにならない」バグになった。
- OnBeginSimulation 時にタグ検索で宛先 entity をキャッシュして送る方式は、後から実行時生成された entity（武器など）に届かない。

## 解決策

### 1. 届く範囲を前提に配置を決める
| 送り方 | 届く範囲 |
|---|---|
| `Entity.SendUp(E)` | 自分の entity の component → 親 → … → ルート |
| `Entity.SendDown(E)` | 自分の entity の component → 子孫すべて |
| 兄弟 entity | 届かない。共通の親まで SendUp するか、親の状態を読む |

- 受け手（HUD など）は**送り手の祖先**（SendUp の場合）または**子孫**（SendDown の場合）に置く。
- 兄弟の action 同士は、共通の親 component に状態を持たせて祖先探索で読み書きするか、親へ SendUp して親が SendDown し直す。

### 2. 全体通知は SimulationEntity から SendDown する
木のどこに置いても届くよう、全体向けの出来事（プレイヤー参加/退出/リスポーン/撃破、イベント開始など）は 1 つの拡張関数にまとめる。

```verse
# 断片
(InEntity:entity).BroadcastToWorld<public>(SceneEvent:scene_event):logic =
    if (SimulationEntity := InEntity.GetSimulationEntity[]):
        SimulationEntity.SendDown(SceneEvent)
    else:
        false
```
- 兄弟を探す専用 API は v43.00 時点では無い。兄弟に直接触るなら `GetParent[]` から FindDescendant* する（自分の entity も結果に入る。digest の宣言）。

### 3. 同じ entity の component には直接呼ぶ
ロジック component と見た目 component を同じ entity に並べ、見た目を差し替え可能にするときは、scene_event ではなく、同じ entity の component を集めて直接呼ぶ。

```verse
# 断片
NotifySelf():void =
    for (Component : Entity.GetComponents()):
        if (View := view_component[Component]):
            View.Refresh()
```

### 4. 手段の選び方（判断基準は「受け手が将来 2 つ以上になりうるか」）
| 状況 | 手段 |
|---|---|
| 送り手が受け手を知らない／受け手が増えうる（Volume の入退場、結果を報酬・リザルト・分析が受ける、価格変化を価格表示が受ける） | scene_event を SendUp / SendDown（受け手は消費しない） |
| 受け手が 1 つに決まり関数を呼ぶだけ | 祖先探索 / ワールド探索で辿って直接呼ぶ（[ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)） |
| 同じ親配下に同種の受け手が複数あり、特定の 1 つだけ動かしたい（Widget が 2 つある等） | 起動時に `FindDescendantComponents` で集めて直接呼ぶ（SendDown だと両方開き、2 つが別々の子 entity にあると、閉じる通知は先に受けた方が消費してしまう。同じ entity の component どうしなら消費しても両方に届いた。片側だけ確認（v43.00）） |
| 局所的な 1 対 1（Widget → 対象機能等） | 通常の `event(tuple(player, ...))` |
| 実行時生成 entity も含めて誰でも購読したい | 管理 component に公開 `event(T)` を持たせ、scene_event と**二本立て**にする |

### 5. 実行時生成 entity 向けには公開 event を併設する
```verse
# 断片
player_registry_component<public> := class<final_super>(component):
    StateChangedEvent<public>:event(tuple(player, []string)) = event(tuple(player, []string)){}
    # scene_event はタグ付き entity へ、event は誰でも Await できる
```
受け手は `OnSimulate` で `loop: Payload := Registry.StateChangedEvent.Await() ...` とする。v43 から自前の `event(t)` も `Subscribe` できる（cancelable が返る。実行時にコールバックが呼ばれ、Cancel 後は呼ばれない。片側だけ確認（v43.00））。v42 まではできず（3506）、Await で受けるしかなかった。購読する場合は cancelable を寿命ごとに管理する（[SubscriptionAndCancelables](SubscriptionAndCancelables.md)）。

### 6. 誤受信防止に送り元を持たせる
同じイベント型を受ける Router が子孫にもいる場合、イベントに `SourceEntity` を持たせ、`Event.SourceEntity = Entity` のときだけ処理する。

### 7. イベント型の置き場所
機能ごとに 1 ファイルに集め、各型に「方向（SendUp / SendDown）・送り手・受け手・消費してよいか」をコメントで書く。

### 8. 子が言い換えて SendUp し直す（汎用イベント → 意味付きイベント）
子 entity の汎用的なイベント（ボリュームの出入り）を、親で意味のあるイベント（エリアの出入り）に変えたいとき、子の component が `OnReceive` で受けて**別の型にして SendUp し直す**（消費しない）。例: 各エリアの床 entity に共有の検知 component（[VolumeZoneDesign](VolumeZoneDesign.md) の 3）と「エリア名」を持つ component を置き、`zone_entered_event`（自分のボリュームのものだけ）を `named_area_entered_event{Player, AreaName, Area}` に言い換えて SendUp。全床を子に持つルート entity の HUD component がそれを受け、プレイヤーごとに右下へエリア名を出す（[03_UI_Presentation/FortniteHUDControl](../03_UI_Presentation/FortniteHUDControl.md) の 3）。片側だけ確認（v43.00）。

```verse
# 断片
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Entered := zone_entered_event[SceneEvent], Entered.Volume = Entity):
        Entity.SendUp(named_area_entered_event{Player := Entered.Player, AreaName := AreaName, Area := Entity})
    else if (Exited := zone_exited_event[SceneEvent], Exited.Volume = Entity):
        Entity.SendUp(named_area_exited_event{Player := Exited.Player, AreaName := AreaName, Area := Entity})
    false
```
- 受け手は「今いるエリア」をプレイヤーごとに持ち、exited の名前が今の名前と同じときだけ消す（隣のエリアに先に入ってから出る順になっても新しい名前が残る）。
- 床は HUD の entity の子でないと SendUp が届かない（1 の表）。

### 9. 入退場の知らせごとに全員へ送ると、人数の 2 乗で増える（未検証。コード読みからの見積もりで、実負荷は未測定）
- 例: 再開の判断をする前に全員へ `Stop` を送り、退出の知らせのたびに呼ぶ作りだと、N 人が出る終演では、N が大きいとき 1 フレームに `Stop` が約 N²/2 回、同じ装置へ飛ぶ（例: 20 人で約 230 回）。
- 時計が毎秒 `SendDown` でシーン全体の entity をたどって各 component の `OnReceive` を呼んでいたが、実際に受け取るのは数種類だけだった（送り先が決まる前の「迷ったら SendUp/SendDown」の名残）。受け手が決まったら、直接リスナーにする。

## アンチパターン
- ルート直下の管理 component から `Entity.SendDown` で全体通知する（兄弟に届かない）。
- HUD を送り手の兄弟に置く。
- 「受け手が 1 つ」と決めつけて scene_event で特定処理を起動し、後で受け手が増えて二重実行／取り合いになる。
- 宛先をタグ検索で一度だけキャッシュし、実行時生成 entity に届かないまま放置する。
- 武器などの所有者（祖先をたどって agent を探す自前ヘルパー等）を OnSimulate 冒頭で 1 回だけ解決する（インベントリに入る前だと失敗して永久に無効）。イベントのたびに解決し直す。

## 関連
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [03_UI_Presentation/FortniteHUDControl](../03_UI_Presentation/FortniteHUDControl.md)
