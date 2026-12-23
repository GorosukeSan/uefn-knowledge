# 06 Samples — index

Verse samples you can copy as one file. The main sample on each page passes the type check, but none has been run in UEFN yet. Try it on a test island before you use it.

## Players and movement
- [CheckpointRespawn](CheckpointRespawn.md) — Respawn where you got to (checkpoints)
- [JumpPad](JumpPad.md) — A jump pad that launches players
- [MovingPlatform](MovingPlatform.md) — A platform that moves back and forth
- [SpeedZone](SpeedZone.md) — Run faster only while inside an area
- [TeleportGate](TeleportGate.md) — A two-way warp gate
- [FallReset](FallReset.md) — Return to the last standing spot after falling

## Coins and items
- [CoinPickup](CoinPickup.md) — Collect coins on touch and respawn them
- [ItemShop](ItemShop.md) — Buy an item with coins
- [KeyAndDoor](KeyAndDoor.md) — A door only key holders can open
- [WeightedLoot](WeightedLoot.md) — Weighted loot lottery
- [DailyBonus](DailyBonus.md) — Once-a-day login bonus (Japan time)
- [UpgradeStation](UpgradeStation.md) — Staged upgrades paid with points

## Game flow
- [CountdownStart](CountdownStart.md) — Start with a countdown once enough players have joined
- [WaveSpawner](WaveSpawner.md) — Spawn enemies in waves and advance when a wave is cleared
- [RoundScore](RoundScore.md) — First player to reach the target score wins
- [CaptureZone](CaptureZone.md) — Capture a zone by staying inside it
- [TimeAttack](TimeAttack.md) — Time a run and keep each player's personal best
- [VoteSelect](VoteSelect.md) — Let players vote on the stage or rules

## Gimmicks
- [RotatingObstacle](RotatingObstacle.md) — Make an obstacle that keeps spinning
- [SwitchSequence](SwitchSequence.md) — A door that opens when switches are pressed in order
- [PressurePlates](PressurePlates.md) — A door that opens when every plate is stood on
- [TimedPlatforms](TimedPlatforms.md) — A floor that vanishes and comes back
- [GridSpawner](GridSpawner.md) — Spawn entities in a grid
- [NoRepeatRandom](NoRepeatRandom.md) — Random picks that never repeat back to back

## On-screen UI
- [ScoreHud](ScoreHud.md) — Show each player their score on screen
- [CountdownHud](CountdownHud.md) — Show the remaining time at the top of the screen
- [DialogBox](DialogBox.md) — A dialog window you advance with Next
- [ToastQueue](ToastQueue.md) — Show notifications one at a time
- [ChoiceMenu](ChoiceMenu.md) — Show a choice menu and receive the result
- [ProgressBarHud](ProgressBarHud.md) — Show progress as a bar

## Reusable parts
- [CooldownPerPlayer](CooldownPerPlayer.md) — Give each player their own cooldown on a button
- [StateMachine](StateMachine.md) — Switch cleanly between waiting, playing and result
- [ObjectPool](ObjectPool.md) — Reuse placed props instead of creating new ones
- [LeaderboardSort](LeaderboardSort.md) — Show a leaderboard ordered by score
- [SaveProgress](SaveProgress.md) — Keep how far a player got until next time
- [TweenMove](TweenMove.md) — Move doors and platforms smoothly
