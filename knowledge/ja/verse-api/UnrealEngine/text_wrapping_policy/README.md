# text_wrapping_policy

> 要約: 文字を折り返すときに、どこで行を分けてよいかの指定です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使い方
[text_base](../text_base/README.md)の`WrappingPolicy`に入れます。折り返し自体は、`AutoWrap`か`WrapWidth`で有効にします。次の例は、空白の入らない長いIDを、幅300で折り返します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

MakeIdLabel(IdText:message):text_block =
    text_block:
        DefaultText := IdText
        DefaultTextColor := NamedColors.White
        WrapWidth := 300.0
        WrappingPolicy := text_wrapping_policy.PerCharacter
```

ふつうの文章は`LineBreak`のままにします。`PerCharacter`にすると、英単語の途中でも行が変わります。

## 宣言
```verse
# Text wrapping policy values:
# LineBreak: Allows breaking a line only at line-break iterator for wrapping.
# PerCharacter: Allows breaking a line after any character for wrapping.
text_wrapping_policy<native><public> := enum:
    LineBreak
    PerCharacter
```

## 値
| 値 | 意味 |
| --- | --- |
| `LineBreak` | 単語の切れ目など、改行してよい場所でだけ折り返す |
| `PerCharacter` | どの文字の後ろでも折り返す |

## 関連
- [text_base](../text_base/README.md)
- [text_overflow_policy](../text_overflow_policy/README.md)
