# fort_playspace.PlayerRemovedEvent

> 要約: プレイヤーが島から抜けたときに知らせます。その人のために動かしていた処理を止める、記録から外す、といった後始末に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that left the `fort_playspace`.
PlayerRemovedEvent<public>():listenable(player)
```

## 使い方
続いている処理を退出で止めたいときは、`race`の片側に「その人が抜けるまで待つ」関数を置きます。次の例では、挑戦者が抜けると残り時間を待たずに部屋が開きます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 1 人ずつの挑戦。時間切れか、本人が抜けたときに終わる
solo_challenge_device := class(creative_device):
    @editable
    StartButton:button_device = button_device{}

    @editable
    RoomBarrier:barrier_device = barrier_device{}

    @editable
    TimeLimit:float = 60.0

    OnBegin<override>()<suspends>:void =
        RoomBarrier.Disable()
        loop:
            Challenger := StartButton.InteractedWithEvent.Await()
            RunChallenge(Challenger)

    RunChallenge(Challenger:agent)<suspends>:void =
        RoomBarrier.Enable()
        # どう終わっても、部屋を開け直す
        defer:
            RoomBarrier.Disable()
        race:
            Sleep(TimeLimit)
            AwaitLeave(GetPlayspace(), Challenger)

    AwaitLeave(Playspace:fort_playspace, Target:agent)<suspends>:void =
        loop:
            Playspace.PlayerRemovedEvent().Await()
            if (not Playspace.GetPlayers().Find[Target]):
                break
```

イベントは誰が抜けても届くので、待っている相手が`GetPlayers()`の一覧からいなくなったかを毎回調べます。後始末を`defer`に書いておくと、時間切れでも退出でも同じ所を通ります。

## まだいる人の分が届いた場合
公式ドキュメントには、セッションの開始時に、まだいる人の分が届くことがあると書かれています。届いただけで記録を消すと、遊んでいる人の状態まで消えてしまいます。`not Playspace.GetPlayers().Find[Player]`で、一覧に入っていないことを確かめてから片付けましょう。

## 届いた時点の状態
抜けた人は、もう`GetPlayers()`の一覧から外れています。渡された`player`は、`map`のキーとしてそのまま使えます。

一方、`Player.IsActive[]`はまだ成功します（v44.10）。片付けを`not Player.IsActive[]`で分けると、抜けた人の分が残ったままになります。

## 抜けた人に対してしてはいけないこと
抜けた後のプレイヤーのセーブデータには書き込めません。退出時にまとめて保存するのではなく、点数が変わった時点で保存しておきます。画面に出したUIは、`RemoveWidget`で外さなくても構いません。部品を覚えているmapから、その人の分を外します。

## 関連
- [退出の後始末](../../../uefn/04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [セーブデータの扱い](../../../uefn/04_Gameplay_Platform/SaveDataOperations.md)
