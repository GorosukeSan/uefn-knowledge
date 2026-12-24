# progress_objective

> 要約: 必要な閾値に向かう数値の進捗を追跡し、`Progress >= RequiredProgress` で完了する `objective`。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Tracks numeric progress toward a required threshold; complete when `Progress >= RequiredProgress`.
# A commanded `Complete()` succeeds at any progress and does not advance it.
progress_objective<native><public> := class((/Verse.org:)Progression.objective):
    # Returns progress in `"X / Y"` format.
    GetProgress<override><native><final>()<reads>:message

    # Sets current progress, clamped to `[0, RequiredProgress]`.
    SetProgress<native><final><public>(InProgress:float)<transacts>:void

    # Sets the target progress; a negative or NaN value becomes `0`.
    # Lowering it below `Progress` re-clamps `Progress` to the new target and fires `ProgressEvent`.
    SetRequiredProgress<native><final><public>(InRequiredProgress:float)<transacts>:void

    # Current progress toward `RequiredProgress`; an authored value is clamped to `[0, RequiredProgress]` at activation.
    # Write it with `SetProgress`.
    var<private> Progress<native><public>:float = external {}

    # Target progress for completion; an authored value is not clamped, and `0` reads complete from activation.
    # Write it with `SetRequiredProgress`.
    var<private> RequiredProgress<native><public>:float
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Progress` | `var<private> Progress<native><public>:float = external {}` | `RequiredProgress` に向けた現在の進捗。エディタで設定した値は有効化時に `[0, RequiredProgress]` に丸められる。`SetProgress` で書き換える。 |
| `RequiredProgress` | `var<private> RequiredProgress<native><public>:float` | 達成に必要な進捗の目標値。エディタで設定した値は丸められず、`0` なら有効化した時点で達成扱いになる。`SetRequiredProgress` で書き換える。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetProgress](GetProgress.md) | 進み具合を message で返す（例: "3 / 10" のような文字）。 |
| [SetProgress](SetProgress.md) | 進み具合を設定する。値は 0〜RequiredProgress に丸められる。Activate 前は、必要量に届かない値なら State は Inactive のまま（必要量以上を設定すると Complete になる）。Activate 後も、必要量に届くと Complete になり、そこから下げると Active に戻る。 |
| [SetRequiredProgress](SetRequiredProgress.md) | 必要な進み具合を設定する。 |
