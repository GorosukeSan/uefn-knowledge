# アコレード（XP）デバイスの設計

> 要約: 島で Battle Pass の XP を出す `accolades_device` を Verse から鳴らすとき。どの行動に何台置くか、頻度の目安、設定。Verse から触れるのは `Award` / `Enable` / `Disable` / `TestAwardEvent` だけ。
> 対象: UEFN v43.10 ／ 確かさ: 公式ドキュメント（デバイスの宣言は v43.10 の digest）

## 問題 / 背景
- アコレードは公開後に Epic 側で XP の量が調整される。出しすぎ・同じデバイスの使い回しは調整を狂わせる（公式ドキュメント）。
- Verse から触れるのは `Award(Agent)`・`Enable()`・`Disable()`・`TestAwardEvent`（未公開の島でだけ発火するテスト用のイベント）だけ。量や条件はデバイスの設定で決める（v43.10 の digest の宣言）。

## 解決策

### 1. 1 つの行動に 1 台（公式ドキュメント）
- 行動ごとに別の `accolades_device` を置く。別の行動から同じデバイスを鳴らさない。
- デバイスはレベルに置き、Verse から `Award(Agent)` を呼ぶ（`creative_device` を継承しない構成なら、タグで見つける。[DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)）。

### 2. 頻度の目安（公式ドキュメント）
- 1 秒に 1 回より多く出さない。平均で 2〜10 分に 1 回が目安。
- 複数を同時に出すのはゲーム終了時だけ。
- だれでも取れるもの（ラウンドを最後まで遊ぶ、最初の目標を達成する）も入れる。
- 実例: 「お金が一定額増えるごと」に出す設計が約 1 分に 1 回になったので、閾値を上げて頻度を下げた。行動の頻度をプレイのログから見積もってから閾値を決める。

### 3. 設定（公式ドキュメント）
- XP Award は段階（Very Small 〜 Very Large）で選ぶ。実際の XP は公開後の調整で決まり、変えるには再公開が要る。
- Enabled During Phase は Gameplay Only。XP は本人だけに入る。
- 鳴らすとき標準の効果音も鳴る（個別に下げられない。[03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md) の 6）。

## アンチパターン
- 1 台のデバイスを複数の行動から鳴らす。
- 毎秒・毎回の小さな行動ごとに Award する。

## 関連
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
