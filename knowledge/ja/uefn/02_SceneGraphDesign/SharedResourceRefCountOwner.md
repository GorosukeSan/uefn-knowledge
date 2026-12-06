# 共有デバイス・共有設定の「持ち主」を 1 つ作る（人ごとの参照カウント）

> 要約: 付けた回数を数えない共有デバイス（1 台を複数の system が使う）や、後勝ちで上書きされる共有設定は、片方の「外す」がもう片方の分まで外す。人ごとに Acquire / Release を数える持ち主を 1 つ作り、全 system がそれ経由で付け外しする。
> 対象: UEFN v43.12 ／ 確かさ: 未検証（コード読みとログの確認まで。実機のプレイ確認は無い）

## 問題 / 背景
- 例: 三人称操作の制御デバイス（1 台）を、2 つの場所（ある機能の場所と別の場所など）が同じ 1 台として使い、片方の `RemoveFrom` でもう片方の分が外れた。v44.00 時点（確認は v43.12 のドキュメントとコード読み）では、デバイスが付けた回数を数える API も、「他の人の分まで外す RemoveFromAll」に当たる API も見当たらない（未検証）。
- 全体に効くミックスのような後勝ちの共有設定も、登録を外した側に掛け直しが走るなど、順序しだいで上書きされる（[EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md) の 3）。

## 解決策

### 1. 人ごとに数える持ち主を作り、全 system がそれ経由で付け外しする
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 持ち主（自作）。Attach / Detach は実際にデバイスへ付け外しする処理（ここでは省略）
shared_device_owner<public> := class<final>:
    var Counts:[player]int = map{}

    Attach(P:player):void = {}
    Detach(P:player):void = {}

    # 0 → 1 のときだけ実際に付ける
    Acquire<public>(P:player):void =
        N := Counts[P] or 0
        if (set Counts[P] = N + 1) {}
        if (N = 0) then Attach(P)

    # 1 → 0 のときだけ実際に外す
    Release<public>(P:player):void =
        N := Counts[P] or 0
        if (N > 0, set Counts[P] = N - 1) {}
        if (N = 1) then Detach(P)

    # 退出・リスポーンなどで強制的に 0 へ
    ForceRelease<public>(P:player):void =
        N := Counts[P] or 0
        if (set Counts[P] = 0) {}
        if (N > 0) then Detach(P)

# 使う側の system: 同じ持ち主を共有し、直接デバイスを触らず Acquire / Release だけを呼ぶ
zone_user_component<public> := class<final_super>(component):
    Owner:shared_device_owner = shared_device_owner{}   # 実際は全 system で 1 つを共有する

    OnEnter<public>(P:player):void =
        Owner.Acquire(P)

    OnLeave<public>(P:player):void =
        Owner.Release(P)
```
（型チェック済み・v44.00）
- 付ける・外すを数で管理するので、複数の system が同じデバイスを使っても、片方の解放がもう片方の分を外さない。
- 退出・リスポーンの経路では `ForceRelease` で必ず 0 に戻す。

### 2. 記録と実際の状態がずれる経路を押さえる
- リスポーンでカメラデバイスが外れると「記録は一人称・画面は三人称」になる。リスポーンのイベントで記録も戻す。
- 切り替えカメラに `OnEndSimulation` が無いと、途中停止で固定カメラが残る。
- デバイスが見つからないときは付けずに通常の状態で動かす（失敗しても動き続けるようにする）。

### 3. 入力の対応付け（Mapping）にも同じ形がある
- UI の入力対応付け（input_mapping）も、表示中だけ参照カウントで付け外すのが既定（正本は [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md) の 1・5）。付けっぱなしにすると Esc / E が UI 側に取られることをv43.12 の実機で確認した（片側だけ確認）。
- 「外さずに出すたびに付け直す」書き方は、途中参加で一度付け損ねると二度と付かない問題への対応として試された候補で、実機では確かめていない（未検証）。採るなら参照カウントのまま、キャラクター出現などのきっかけで付け直しを確かめる形にする（[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md) の 5）。

## アンチパターン
- 共有デバイスを複数の system が直接付け外しする。
- 「他の人の分も外す」操作が無いデバイスで、片方の解放処理を外す側に書く。

## 関連
- [EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md)
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
- [PlayerStateTags](PlayerStateTags.md)
