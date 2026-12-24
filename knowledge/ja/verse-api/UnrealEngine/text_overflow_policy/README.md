# text_overflow_policy

> 要約: 文字が枠に入りきらないときに、はみ出した分を切るか、「…」にするかの指定です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使い方
[text_base](../text_base/README.md)を継承した部品に、作るときは`DefaultOverflowPolicy`、あとからは`SetOverflowPolicy`で入れます。次の例は、長い名前の終わりを「…」にする文字です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

MakeNameLabel(Name:message):text_block =
    text_block:
        DefaultText := Name
        DefaultTextColor := NamedColors.White
        DefaultOverflowPolicy := text_overflow_policy.Ellipsis
```

## 動きと注意点
- 何も指定しなければ`Clip`です。
- 幅200の枠に入れて`Ellipsis`にしても、「…」にならずにはみ出すことがありました（v44.00）。名前のように長さが決まらない文字は、文字のほうを短くするか、`AutoWrap`で折り返すほうが確実です。

## 宣言
```verse
# Text overflow policy values:
# Clip: Overflowing text will be clipped.
# Ellipsis: Overflowing text will be replaced with an ellipsis.
text_overflow_policy<native><public> := enum:
    Clip
    Ellipsis
```

## 値
| 値 | 意味 |
| --- | --- |
| `Clip` | はみ出した分を切る |
| `Ellipsis` | はみ出した分を「…」にする |

## 関連
- [text_base](../text_base/README.md)
- [text_wrapping_policy](../text_wrapping_policy/README.md)
