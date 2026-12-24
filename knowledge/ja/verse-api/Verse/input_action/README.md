# input_action

> 要約: 「ジャンプ」「次のタブ」のような、操作1つを表す型です。自分では作れないので、用意された定数を`GetInputEvents`へ渡して使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Assets`

## 用意されている操作
| `using`する場所 | 主な定数 |
| --- | --- |
| [/Fortnite.com/Input/Character](../../Fortnite/Character/README.md) | `Jump`、`Crouch`、`Sprint`、`Interact`、`Reload`、`WeaponPrimary`、`WeaponSecondary`、`Move` |
| [/Verse.org/Input/UI](../UI/README.md) | `NextTab`、`PreviousTab`、`Back`、`Use`、`Drop`、`PointerSelect`など |

かっこの中の型は、その操作で届く値です。ほとんどは押したかどうかの`input_action(logic)`で、`Move`と`PointerSelect`などは方向や位置が入った`input_action(vector3)`です。受け取る関数の2つ目の引数も、この型に合わせます。

## 使い方
どの操作を使うかを引数にしておくと、同じ待ち方をほかの操作でも使い回せます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# 指定した操作が押されるまで待つ
AwaitPress<public>(Input:player_input, Action:input_action(logic))<suspends>:void =
    Input.GetInputEvents(Action).BeginDetectEvent.Await()

# 制限時間のうちに押されたらtrue
AwaitPressWithin<public>(Input:player_input, Action:input_action(logic), Seconds:float)<suspends>:logic =
    race:
        block:
            AwaitPress(Input, Action)
            true
        block:
            Sleep(Seconds)
            false
```

呼ぶ側は`AwaitPress(Input, Interact)`のように書きます。`Interact`の定数を使うファイルには、`using { /Fortnite.com/Input/Character }`も書いてください。

## 動きと注意点
- どのキーが割り当たっているかは、この型からは読めません。案内に出すキーの名前は、入力方法ごとに自分で用意します。
- 操作どうしを`=`で比べて振り分けるのは避けてください。同じ操作でも一致しないことがあります。操作ごとに別の関数を登録すると、比べずに済みます。
- `Move`の値は、前へ動くと`Forward`が正、右へ動くと`Left`が正になります。左右は名前と逆なので、位置の計算に使う前に`Left`の符号を反転します（v43.10）。

## 宣言
```verse
input_action<native><public>(t:type) := class<allocates><unique><computes><epic_internal>:
    (/Verse.org/Assets/input_action:)Assets_input_action_Variance<private>():tuple(t) = external {}
```

## 関連
- [player_input](../player_input/README.md)
- [input_events](../input_events/README.md)
