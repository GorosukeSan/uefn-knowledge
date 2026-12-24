# sidekick_reaction

> 要約: サイドキックにさせるリアクションの種類です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
[sidekick_component](../sidekick_component/README.md)の`PlayReaction[]`に渡します。サイドキックによってはできないリアクションがあり、そのときは失敗します。次の例は、踊れなければ喜ぶしぐさに替えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }

Celebrate(Sidekick:sidekick_component)<transacts><decides>:void =
    Sidekick.PlayReaction[sidekick_reaction.Dance] or Sidekick.PlayReaction[sidekick_reaction.Happy]
```

## 動きと注意点
値が増えることのある列挙型なので、`case`で分けるときは`_`の行も書きます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# The set of available reactions that can be played on the Sidekick
sidekick_reaction<native><public> := enum<open>:
    Happy
    Dance
    Emote
    Angry
    Worried
    Attack
    HitReact
    Sleeping
    Eat
```

## 値
| 値 | 意味 |
| --- | --- |
| `Happy` | 喜ぶ |
| `Dance` | 踊る |
| `Emote` | エモートをする |
| `Angry` | 怒る |
| `Worried` | 心配する |
| `Attack` | 攻撃する |
| `HitReact` | 攻撃を受けた反応をする |
| `Sleeping` | 眠る |
| `Eat` | 食べる |

## 関連
- [sidekick_component](../sidekick_component/README.md)
