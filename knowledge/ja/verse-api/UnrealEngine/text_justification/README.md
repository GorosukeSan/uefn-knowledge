# text_justification
> 要約: 複数行の文字の、行の揃え方を選ぶ値です。`text_block`の`DefaultJustification`か`SetJustification`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 値の選び方
| 値 | 揃え方 |
| --- | --- |
| `Left` | 左揃え。右から左へ書く言語では右揃えになる。デフォルト値 |
| `Center` | 中央揃え |
| `Right` | 右揃え。右から左へ書く言語では左揃えになる |
| `InvariantLeft` | 言語に関係なく左揃え |
| `InvariantRight` | 言語に関係なく右揃え |

アラビア語のように右から読む言語では、`Left`と`Right`が自動で入れ替わります。ふつうの文章は`Left`のままにしておけば、言語に合った向きになります。数値の列のように、どの言語でも同じ側に置きたい物だけ`Invariant…`を選びます。

これは文字の中での揃え方です。部品そのものを枠の右へ寄せるには、slotの[HorizontalAlignment](../horizontal_alignment/README.md)を使います。v44.00では、幅600の枠で`Right`にしても文字は左に出たままだったので、1行の文字を右に寄せる場合もslotの側で決めてください。[canvas_slot](../canvas_slot/README.md)には`HorizontalAlignment`が無いので、`Alignment`と`Anchors`で寄せます。

`InvariantRight`を設定して`GetJustification()`で読むと、`Right`が返ります。どちらを設定したかは読み戻せません。

## 宣言
```verse
# Text justification values:
# Left: Justify the text logically to the left based on current culture.
# Center: Justify the text in the center.
# Right: Justify the text logically to the right based on current culture.
# The Left and Right value will flip when the local culture is right-to-left.
text_justification<native><public> := enum:
    Left
    Center
    Right
    InvariantLeft
    InvariantRight
```
