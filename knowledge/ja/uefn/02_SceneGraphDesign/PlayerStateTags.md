# プレイヤー状態タグ（文字列状態 ID ＋ 参照カウント）

> 要約: 「今どこにいるか／何をしているか」をプレイヤー単位の文字列状態 ID の集合で表し、入力・UI・報酬・分析の可否を Required / Disallowed で宣言的に判定する。重なる付与元は参照カウントで管理する。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

## 問題 / 背景
- Verse の `tag` は entity にしか付かず、プレイヤーに状態を付けられない。
- 機能ごとに「機能 A 中か」「機能 B 中か」を直接問い合わせると、条件分岐がキーごとに散る。
- 同じ ID を複数の Volume / 活動が付け外しすると、片方を出た瞬間に ID が外れる（状態は重複を持たない集合）。

## 解決策

### 1. 状態 ID を定数化し、条件は宣言的に
- プレイヤー管理 component が `[player][]string` を持つ。ID は定数ファイルにまとめる（`"featureA"`, `"featureB.playing"` 等）。
- 入力キー・分析・報酬ルールは `RequiredIDs`（全部必要）/ `DisallowedIDs`（1 つでもあれば不可）で条件化し、キーごとの Verse 分岐を書かない。
- メニュー可否・開いているメニューの自動クローズ・HUD 入口表示の 3 つが**同じ DisallowedIDs を読む**ようにする。

### 2. 活動ごとに専用 ID を持つ
共通 ID を複数活動で付け外しすると片方の終了で他方の制限が外れる。活動（活動 A・B・C）は参加中に自分専用の ID を持つ。退出・終了・強制リセットで必ず外す（外し忘れると毎回出口へ飛ばされる等）。

### 3. 重なる付与元は参照カウント
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# プレイヤー管理側（自作）。状態 ID の付け外しの入口
player_state_registry<public> := class:
    AddState<public>(P:player, StateID:string):void = {}
    RemoveState<public>(P:player, StateID:string):void = {}

# 付与元（例: Volume）側の component。入退場の通知を受ける側が OnEnter / OnLeave を呼ぶ
zone_state_component<public> := class<final_super>(component):
    @editable
    StateID:string = "zone"

    var InsideCount:[player]int = map{}
    Registry:player_state_registry = player_state_registry{}

    OnEnter<public>(P:player):void =
        N := InsideCount[P] or 0
        if (set InsideCount[P] = N + 1) {}
        if (N = 0) then Registry.AddState(P, StateID)     # 0→1 でだけ付与

    OnLeave<public>(P:player):void =
        N := InsideCount[P] or 0
        if (N > 0, set InsideCount[P] = N - 1) {}
        if (N = 1) then Registry.RemoveState(P, StateID)  # 1→0 でだけ除去
```
（型チェック済み・v44.00）
- 退出・最終撃破・リスポーン・強制テレポート・ラウンド終了でも Leave 扱いにする（入退場イベントが来ないケース）。
- 子 Volume は enableable にし、無効中も入退場は覚え、有効化時に中の人へ反映。
- UI 用の入力マッピングの付け外しも同じ参照カウント方式。
- 付与元ごとの所有権（参照カウントや所有者キー）が無い方式では、登録前に入場イベントが来ると状態がずれる（未検証。静的解析からの指摘）。

### 4. 階層 ID
ID component が直近の親 entity の ID component を `.` で連結して `Group.Item` のような ID を作る。間に ID component の無い entity を挟むと前置きが消える。複製した配置は必ず ID を変える。参照側は entity 参照で持つ（[EditableDesign](EditableDesign.md)）。

### 5. 変化は差分で報告する
状態更新イベントを受けた reporter が前回集合との差分を entered / exited として送る。通知を取りこぼしても次の通知で整合する。

### 6. 配信は scene_event と公開 event の二経路
タグ付き entity にキャッシュして送る scene_event は実行時生成 entity に届かないので、公開 `event(tuple(player, []string))` を併設する（[SceneEventRouting](SceneEventRouting.md)）。

### 7. 別解: enum の状態 ＋ 変更イベント
プレイヤーごとのコントローラーに `player_state` enum と `StateChangedEvent` を持たせる方式もある。同時に複数の状態を持てないが単純（[PerPlayerEntityPattern](PerPlayerEntityPattern.md)）。

## アンチパターン
- Volume ごとに状態 ID を直接付け外しする。
- 複数活動で同じ汎用 ID を共有する。
- 退出・リスポーン経路で状態 ID を外し忘れる。

## 関連
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [SceneEventRouting](SceneEventRouting.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
