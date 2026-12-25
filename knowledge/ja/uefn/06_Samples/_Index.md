# 06 サンプル集 — 目次

コピーして1ファイルとして使えるVerseのサンプルです。どのページのサンプルも、v44.10の型チェックを通しています。

## プレイヤーと移動
- [触れた所から復帰する](CheckpointRespawn.md)（チェックポイント）
- [踏んだら打ち上げるジャンプ台](JumpPad.md)
- [往復する足場](MovingPlatform.md)（両端で少し止まる）
- [範囲に入っている間だけ速くする](SpeedZone.md)
- [行き来できるワープゲート](TeleportGate.md)
- [落ちたら最後に立っていた場所へ戻す](FallReset.md)

## コインとアイテム
- [触れるとコインが増えて、少し後に復活する](CoinPickup.md)
- [コインを払ってアイテムを買う](ItemShop.md)
- [鍵を取った人だけが開けられるドア](KeyAndDoor.md)
- [重みを付けてアイテムを抽選する](WeightedLoot.md)
- [1日1回だけのログインボーナス](DailyBonus.md)（日本時間）
- [ポイントを払って段階的に強化する](UpgradeStation.md)

## ゲームの流れ
- [人数がそろったらカウントダウンして開始する](CountdownStart.md)
- [敵をウェーブごとに出し、倒し切ったら次へ進む](WaveSpawner.md)
- [先に決めた点を取った人の勝ちにする](RoundScore.md)
- [範囲に居続けたチームが陣地を取る](CaptureZone.md)
- [タイムを測って自己ベストを残す](TimeAttack.md)
- [投票でステージやルールを決める](VoteSelect.md)
- [人数が均等になるようにチームへ分ける](TeamBalance.md)
- [触れたら鬼が交代する鬼ごっこ](TagGame.md)
- [倒した数の連続ボーナス](EliminationStreak.md)
- [全部集めたらゴールが開く](CollectAll.md)
- [○×クイズの床で正解した人を決める](QuizFloor.md)

## 仕掛け
- [回り続ける障害物を作る](RotatingObstacle.md)
- [スイッチを正しい順番で押すと開く扉](SwitchSequence.md)
- [全部の床に同時に乗ると開く扉](PressurePlates.md)
- [消えて戻る床](TimedPlatforms.md)
- [格子状に並べて作る](GridSpawner.md)
- [続けて同じ物を出さないランダム](NoRepeatRandom.md)
- [中にいる間、ダメージを受け続ける床](DamageZone.md)
- [その場にとどまると作動する仕掛け](HoldToActivate.md)
- [一番近いプレイヤーを追いかける](ChasePlayer.md)
- [決めた点を順番に回る](PatrolRoute.md)
- [点滅する明かりを、危険の合図に切り替える](BlinkingLight.md)

## 画面の表示
- [プレイヤーごとの得点を画面に出す](ScoreHud.md)
- [残り時間を画面の上に出す](CountdownHud.md)
- [「次へ」で読み進める会話ウィンドウ](DialogBox.md)
- [通知を1件ずつ順番に出す](ToastQueue.md)
- [選択肢のメニューを出して結果を受け取る](ChoiceMenu.md)
- [進み具合をバーで出す](ProgressBarHud.md)
- [今やることを1行で出し、終わったら次へ進む](ObjectiveHud.md)

## 使い回せる部品
- [ボタンを押した人ごとに待ち時間を付ける](CooldownPerPlayer.md)
- [続けて成功するとコンボが増え、間があくと切れる](ComboCounter.md)
- [待機・プレイ中・結果をきれいに切り替える](StateMachine.md)
- [置いた小道具を使い回して何度も出す](ObjectPool.md)
- [得点の高い順に順位表を出す](LeaderboardSort.md)
- [どこまで進んだかを次に遊ぶときまで残す](SaveProgress.md)
- [扉や足場をなめらかに動かす](TweenMove.md)
