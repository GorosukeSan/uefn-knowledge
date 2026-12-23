# アコレード（XP）デバイスの設計

> 要約: `accolades_device`で島のXPを出したいけれど、何台置いて、どのくらいの頻度で鳴らせばいいのか迷ったときの目安をまとめます。
> 対象: UEFN v43.10 ／ 確かさ: 公式ドキュメント（デバイスの宣言は v43.10 の digest）

## Verseからできること

Verseから触れるのは、`Award(Agent)`・`Enable()`・`Disable()`と`TestAwardEvent`だけです。`TestAwardEvent`は、未公開の島でだけ発火するテスト用のイベントです。XPの量や条件は、デバイスの設定で決めます。

アコレードは、公開した後にEpic側でXPの量が調整されます。出しすぎたり、同じデバイスを使い回したりすると、この調整が狂ってしまいます。

## 置き方と鳴らし方

### 1. 1つの行動に1台（公式ドキュメント）

行動ごとに、別の`accolades_device`を置いてください。敵を倒したときと宝箱を開けたときであれば、2台に分けるという感じです。

デバイスはレベルに置いて、Verseから`Award(Agent)`を呼びます。`creative_device`を継承しない構成の場合は、タグで見つけます（[DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)）。

### 2. 頻度の目安（公式ドキュメント）

出すのは、1秒に1回までです。平均で2〜10分に1回が目安になります。毎秒や毎回の小さな行動ごとに`Award`するのは避けましょう。

複数を同時に出すのは、ゲーム終了時だけです。ラウンドを最後まで遊ぶ、最初の目標を達成するなど、だれでも取れるものも入れておきます。

実例だと、「お金が一定額増えるごと」に出す設計が約1分に1回になったので、閾値を上げて頻度を下げました。行動の頻度をプレイのログから見積もってから、閾値を決めるのがオススメです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 敵を倒した回数が一定数に届くごとに、専用のアコレードを出す
elimination_accolade_device := class(creative_device):
    @editable
    Manager:elimination_manager_device = elimination_manager_device{}

    # この行動だけに使う 1 台
    @editable
    Accolade:accolades_device = accolades_device{}

    # 何回ごとに出すか。プレイのログから頻度を見積もって決める
    @editable
    EliminationsPerAward:int = 3

    var Counts:[agent]int = map{}

    OnBegin<override>()<suspends>:void =
        EliminationSubscription := Manager.EliminationEvent.Subscribe(OnEliminated)
        LeaveSubscription := GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
        defer:
            EliminationSubscription.Cancel()
            LeaveSubscription.Cancel()
        Sleep(Inf)

    OnEliminated(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            var Count:int = 1
            if (Previous := Counts[Agent]):
                set Count = Previous + 1
            if (Count >= EliminationsPerAward):
                Accolade.Award(Agent)
                set Count = 0
            if (set Counts[Agent] = Count) {}

    # 抜けた人の回数は消す
    OnPlayerRemoved(Gone:player):void =
        var Kept:[agent]int = map{}
        for (Agent->Count : Counts, Agent <> Gone):
            if (set Kept[Agent] = Count) {}
        set Counts = Kept
```

撃破のたびではなく、決めた回数ごとに`Award`する例です。このアコレード装置は撃破専用にして、ほかの行動では使い回しません。回数は`@editable`なので、ログで頻度を見ながら調整できます。

### 3. 設定（公式ドキュメント）

XP Awardは、Very SmallからVery Largeまでの段階で選びます。実際のXPは公開後の調整で決まり、変える場合は再公開が必要です。

Enabled During PhaseはGameplay Onlyで、XPは本人だけに入ります。鳴らすと標準の効果音も一緒に鳴り、この音は個別に下げられません（[03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)の6）。

## 確認したこと
- 公式ドキュメントの内容: 台数の分け方、頻度の目安、設定、公開後のXP調整。
- v43.10のdigestで確認: Verseから触れる宣言。

## 関連
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
