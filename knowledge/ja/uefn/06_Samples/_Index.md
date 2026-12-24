# 06 サンプル集 — 目次

コピーして1ファイルとして使えるVerseのサンプルです。どのページのサンプルも、v44.10の型チェックを通しています。

## プレイヤーと移動
- [CheckpointRespawn](CheckpointRespawn.md) — 触れた所から復帰する（チェックポイント）
- [JumpPad](JumpPad.md) — 踏んだら打ち上げるジャンプ台
- [MovingPlatform](MovingPlatform.md) — 往復する足場（両端で少し止まる）
- [SpeedZone](SpeedZone.md) — 範囲に入っている間だけ速くする
- [TeleportGate](TeleportGate.md) — 行き来できるワープゲート
- [FallReset](FallReset.md) — 落ちたら最後に立っていた場所へ戻す

## コインとアイテム
- [CoinPickup](CoinPickup.md) — 触れるとコインが増えて、少し後に復活する
- [ItemShop](ItemShop.md) — コインを払ってアイテムを買う
- [KeyAndDoor](KeyAndDoor.md) — 鍵を取った人だけが開けられるドア
- [WeightedLoot](WeightedLoot.md) — 重みを付けてアイテムを抽選する
- [DailyBonus](DailyBonus.md) — 1日1回だけのログインボーナス（日本時間）
- [UpgradeStation](UpgradeStation.md) — ポイントを払って段階的に強化する

## ゲームの流れ
- [CountdownStart](CountdownStart.md) — 人数がそろったらカウントダウンして開始する
- [WaveSpawner](WaveSpawner.md) — 敵をウェーブごとに出し、倒し切ったら次へ進む
- [RoundScore](RoundScore.md) — 先に決めた点を取った人の勝ちにする
- [CaptureZone](CaptureZone.md) — 範囲に居続けたチームが陣地を取る
- [TimeAttack](TimeAttack.md) — タイムを測って自己ベストを残す
- [VoteSelect](VoteSelect.md) — 投票でステージやルールを決める
- [TeamBalance](TeamBalance.md) — 人数が均等になるようにチームへ分ける
- [TagGame](TagGame.md) — 触れたら鬼が交代する鬼ごっこ
- [EliminationStreak](EliminationStreak.md) — 倒した数の連続ボーナス
- [CollectAll](CollectAll.md) — 全部集めたらゴールが開く
- [QuizFloor](QuizFloor.md) — ○×クイズの床で正解した人を決める

## 仕掛け
- [RotatingObstacle](RotatingObstacle.md) — 回り続ける障害物を作る
- [SwitchSequence](SwitchSequence.md) — スイッチを正しい順番で押すと開く扉
- [PressurePlates](PressurePlates.md) — 全部の床に同時に乗ると開く扉
- [TimedPlatforms](TimedPlatforms.md) — 消えて戻る床
- [GridSpawner](GridSpawner.md) — 格子状に並べて作る
- [NoRepeatRandom](NoRepeatRandom.md) — 続けて同じ物を出さないランダム
- [DamageZone](DamageZone.md) — 中にいる間、ダメージを受け続ける床
- [HoldToActivate](HoldToActivate.md) — その場にとどまると作動する仕掛け
- [ChasePlayer](ChasePlayer.md) — 一番近いプレイヤーを追いかける
- [PatrolRoute](PatrolRoute.md) — 決めた点を順番に回る
- [BlinkingLight](BlinkingLight.md) — 点滅する明かりを、危険の合図に切り替える

## 画面の表示
- [ScoreHud](ScoreHud.md) — プレイヤーごとの得点を画面に出す
- [CountdownHud](CountdownHud.md) — 残り時間を画面の上に出す
- [DialogBox](DialogBox.md) — 「次へ」で読み進める会話の窓
- [ToastQueue](ToastQueue.md) — 通知を1件ずつ順番に出す
- [ChoiceMenu](ChoiceMenu.md) — 選択肢のメニューを出して結果を受け取る
- [ProgressBarHud](ProgressBarHud.md) — 進み具合をバーで出す
- [ObjectiveHud](ObjectiveHud.md) — 今やることを1行で出し、終わったら次へ進む

## 使い回せる部品
- [CooldownPerPlayer](CooldownPerPlayer.md) — ボタンを押した人ごとに待ち時間を付ける
- [ComboCounter](ComboCounter.md) — 続けて成功するとコンボが増え、間があくと切れる
- [StateMachine](StateMachine.md) — 待機・プレイ中・結果をきれいに切り替える
- [ObjectPool](ObjectPool.md) — 置いた小道具を使い回して何度も出す
- [LeaderboardSort](LeaderboardSort.md) — 得点の高い順に順位表を出す
- [SaveProgress](SaveProgress.md) — どこまで進んだかを次に遊ぶときまで残す
- [TweenMove](TweenMove.md) — 扉や足場をなめらかに動かす
