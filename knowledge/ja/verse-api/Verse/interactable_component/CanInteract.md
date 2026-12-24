# interactable_component.CanInteract

> 要約: その人が今インタラクトできるなら成功します。継承して`override`すると、「鍵を持っている人だけ」「1人1回だけ」のような条件を足せます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# interactable_component の代わりに付ける。1 人 1 回だけ受け取れる
gift_interactable_component<public> := class<final_super>(interactable_component):
    var ClaimedBy<private>:[agent]logic = map{}

    CanInteract<override>(Agent:agent)<decides><reads>:void =
        # 親の判定（無効かどうかなど）を先に通す
        (super:)CanInteract[Agent]
        not ClaimedBy[Agent]

    OnSimulate<override>()<suspends>:void =
        loop:
            Agent := SucceededEvent.Await()
            if (set ClaimedBy[Agent] = true):
                Print("gift claimed")
```

`<decides>`の関数の本体は、並べた行が全部成功したときだけ成功します。そのため、`if`で囲まずに条件を1行ずつ書き足せます。

最初の`(super:)CanInteract[Agent]`は省かないでください。`Disable()`されているか、クールダウン中かを見ているのは親の判定です。省くと、無効にしたはずの物が使えてしまいます。

## 動きと注意点
ここで断ると、インタラクトは始まりません。`SucceededEvent`を受けてから条件を調べる作りでは、操作は成功したのに何も起きないように見えます。使えない人には、始まる前に断る方が親切です。

[basic_interactable_component](../basic_interactable_component/README.md)では、全体のクールダウン中と、その人のクールダウン中にも失敗します（v44.00）。

`<reads>`なので、この中で変数を書き換えることはできません。「使った」という記録は、サンプルのように`SucceededEvent`を受けた側で付けます。

## 宣言
```verse
# Returns whether the specified agent can interact.
CanInteract<native><native_callable><public>(Agent:agent)<decides><reads>:void
```

## 関連
- [鍵を取った人だけが開けられるドア](../../../uefn/06_Samples/KeyAndDoor.md)
