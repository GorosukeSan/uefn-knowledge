# elimination_result
> 要約: `fort_character`の`EliminatedEvent`で届く、誰が誰を倒したかの記録です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
落下やストームで倒れたときは、`EliminatingCharacter`が`false`になります。倒した人への報酬は、必ず`if`で確かめてから渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

elimination_score := class:
    var Points:[agent]int = map{}

    # 返り値は、要らなくなったら Cancel する
    Watch(Character:fort_character):cancelable =
        Character.EliminatedEvent().Subscribe(OnEliminated)

    OnEliminated(Result:elimination_result):void =
        if:
            Winner := Result.EliminatingCharacter?
            Winner <> Result.EliminatedCharacter
            WinnerAgent := Winner.GetAgent[]
            Current := Points[WinnerAgent] or 0
            set Points[WinnerAgent] = Current + 1
```

`Winner <> Result.EliminatedCharacter`は、自分の爆発などで倒れた場合に点が入らないようにする条件です。NPCが倒した場合もキャラクターは入るので、人だけに渡したいなら`player[WinnerAgent]`も足します。

## 宣言
```verse
# Result data for `fort_character` elimination events.
elimination_result<native><public> := struct<epic_internal>:
    # The `fort_character` eliminated from the match by `EliminatingCharacter`.
    EliminatedCharacter<native><public>:fort_character

    # `fort_character` that eliminated `EliminatedCharacter` from the match. `EliminatingCharacter` will be false when `EliminatedCharacter` was eliminated through non-character actions, such as environmental damage.
    EliminatingCharacter<native><public>:?fort_character
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EliminatedCharacter` | `fort_character` | 倒されたキャラクター。 |
| `EliminatingCharacter` | `?fort_character` | 倒したキャラクター。環境で倒れたなら`false`。 |

## 関連
- [連続で倒した数を数える](../../../uefn/06_Samples/EliminationStreak.md)
- [fort_character](../fort_character/README.md)
