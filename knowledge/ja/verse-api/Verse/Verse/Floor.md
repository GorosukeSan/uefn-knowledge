# Verse.Floor

> 要約: 小数点以下を切り捨てて、`float`を`int`にします。負の数では、0から遠い方になります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
経験値からレベルを出すように、「何回分たまったか」を数えるときに使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 経験値 100 ごとに 1 レベル上がる
GetLevel(Experience:float)<transacts>:int =
    if (Steps := Floor[Experience / 100.0]):
        Steps + 1
    else:
        1

# float を使わずに、int のまま切り捨てる
GetPageIndex(ItemIndex:int, ItemsPerPage:int)<computes><decides>:int =
    Floor(ItemIndex / ItemsPerPage)
```

`int`どうしの割り算にも使えます。こちらは`Floor(A / B)`と丸かっこで書きます。失敗するのは`/`の方で、`B`が0のときです。

## 動きと注意点
- `Floor[-1.2]`は`-2`です。0に近づけたいなら[Int](Int.md)を使います。
- 誤差で整数よりわずかに小さくなった値は、1つ下になります。整数になるはずの値には[Round](Round.md)を使います。
- `NaN`と`Inf`では失敗します。`int`に入りきらない大きな値では、失敗ではなく実行時エラーになります。範囲の調べ方は[Int](Int.md)にあります。

## 宣言
```verse
# Returns the largest `int` that is less than or equal to `Val`.
# Fails if `not IsFinite(Val)`.
Floor<native><public>(Val:float)<decides><reads><predicts>:int
```

## 関連
- [Round](Round.md)
- [Mod](Mod.md)
