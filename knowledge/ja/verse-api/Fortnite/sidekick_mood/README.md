# sidekick_mood

> 要約: サイドキックの気分です。気分によって、立っているときや動くときのアニメーションが変わります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
[sidekick_component](../sidekick_component/README.md)の`MoodOverride`に入れると、その気分に固定されます。次の例は、ボス戦の間だけ戦う構えにします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }

SetBossMood(Sidekick:sidekick_component, IsBossFight:logic):void =
    if (IsBossFight?):
        set Sidekick.MoodOverride = option{sidekick_mood.Combat}
    else:
        # 自動に戻す
        set Sidekick.MoodOverride = false
```

## 動きと注意点
値が増えることのある列挙型なので、`case`で分けるときは`_`の行も書きます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Sidekicks have a mood that modifies their animations to suit that mood.
# This is the list of currently supported moods.
sidekick_mood<native><public> := enum<open>:
    Neutral
    Combat
    Worried
    Bored
```

## 値
| 値 | 意味 |
| --- | --- |
| `Neutral` | ふつう |
| `Combat` | 戦っている |
| `Worried` | 心配している |
| `Bored` | 退屈している |

## 関連
- [sidekick_component](../sidekick_component/README.md)
