# interactable_component.Start

> 要約: コードから、その人のインタラクトを始めます。別のボタンを押したときに扉も開く、のように、本人がキーを押さなくても同じ流れを通したいときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 離れた場所のボタン。押すと Target も同じ人で動かす
remote_button_component<public> := class<final_super>(component):
    @editable
    Target<public>:?interactable_component = false

    OnSimulate<override>()<suspends>:void =
        if:
            Button := Entity.GetComponent[interactable_component]
            RemoteTarget := Target?
        then:
            loop:
                Agent := Button.SucceededEvent.Await()
                if (RemoteTarget.Start[Agent]):
                    Print("remote: started")
                else:
                    Print("remote: this person cannot use it now")
```

`CanInteract`を通らない人と、`Disable()`中は失敗します。使えるかどうかを先に調べる必要はなく、`Start[]`の失敗で分けられます。

## 動きと注意点
長押しを設定した[basic_interactable_component](../basic_interactable_component/README.md)でも、コードから呼ぶと長押しを待ちません。v44.00では、2秒の長押しを設定していても、その場で`StartedEvent`と`SucceededEvent`の両方が届きました。

長押しの演出を見せたい場面には使えない、ということです。その場合は、プレイヤー本人に操作してもらいます。

`<transacts>`なので、同じ条件の中のあとの行が失敗すると、始めたことも取り消されます。

## 宣言
```verse
# Attempt to start an interaction. Fails if the agent does not pass the CanInteract function.
Start<final><public>(Agent:agent)<transacts><decides>:void = external {}
```
