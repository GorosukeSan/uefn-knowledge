# has_objective_contributors
> 要約: 目標の側に「だれが進めているか」を記録させるためのinterfaceです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
自分の目標にこれを実装して`basic_quest`に入れると、クエストに参加した人が自動で加わります。加わるのは、[quest_participant_info](../quest_participant_info/README.md)の`Contribute`が`true`のプレイヤーです。

目標の中から「参加者が全員ゾーンにいるか」のように調べたいときに使います。

## 使い方
参加者全員が報告したら終わる目標です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

roll_call_objective := class(objective, has_objective_contributors):
    var Reported:[agent]logic = map{}

    Report(Player:agent)<transacts>:void =
        if (set Reported[Player] = true) {}
        CheckDone()

    # クエストを抜けた人に呼ぶ。報告の記録も消す
    Leave(Player:agent)<transacts>:void =
        RemoveContributor(Player)
        var Rest:[agent]logic = map{}
        for (Other -> HasReported : Reported, Other <> Player):
            if (set Rest[Other] = HasReported) {}
        set Reported = Rest
        CheckDone()

    CheckDone()<transacts>:void =
        Waiting := for (Contributor : Contributors, not Reported[Contributor]):
            Contributor

        if:
            State <> objective_state.Complete
            Contributors.Length > 0
            Waiting.Length = 0
        then:
            Complete(succeed_objective_reason{})
```

だれかがクエストを抜けたら、`Leave`を呼びます。digestの説明では`basic_quest`の`OnAbandon`も貢献者から外しますが、もう登録の無い人に`RemoveContributor`を呼んでも何も起きないので（v44.00）、自分でも呼んでおきます。

## 動きと注意点
`Contributors`は、`AddContributor`を呼んだ回数だけ項目が増えます。同じ人を2回加えると2件になり、`RemoveContributor`で減るのは1件ずつです（v44.00）。人数を数えるときは、重なりに気を付けます。

## 宣言
```verse
# Implement on an objective type that tracks contributing agents.
has_objective_contributors<native><public> := interface:
    # Records `Agent` as a contributor.
    AddContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}

    # Records that `Agent` no longer contributes.
    RemoveContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}

    # Contributing agents, one record per `AddContributor` call.
    # Write them through `AddContributor` / `RemoveContributor`.
    var<protected> Contributors<native><public>:[]agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Contributors` | `[]agent` | 進めている人の一覧。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddContributor` | 進める人として加える。 |
| `RemoveContributor` | 進める人から外す。 |

## 関連
- [objective](../objective/README.md)
- [quest_participant_info](../quest_participant_info/README.md)
- [basic_quest](../../UnrealEngine/basic_quest/README.md)
