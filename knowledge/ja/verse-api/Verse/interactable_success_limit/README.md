# interactable_success_limit

> 要約: [basic_interactable_component](../basic_interactable_component/README.md)を、決めた回数だけ成功したら使えなくする設定です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
「3回で空になる補給箱」のように、全員で合わせた回数を決めたいときに使います。「1人1回」は、この設定では作れません。`SucceededEvent`で届いた`agent`を、`[agent]int`のmapで数えます。

## 使い方
`basic_interactable_component`の`SuccessLimit`に入れます。`ClearSuccessfulInteractionCount()`で回数を0に戻すと、また使えます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# SuccessLimit を設定した basic_interactable_component と同じ entity に付ける
supply_stock_component<public> := class<final_super>(component):
    # 残りの回数。上限が無ければ失敗する
    GetStock<public>()<transacts><decides>:int =
        Limit := Entity.GetComponent[basic_interactable_component].SuccessLimit?
        Limit.MaxSuccessfulInteractions? - Limit.SuccessfulInteractionCount

    # ラウンドの始めに呼ぶ
    Refill<public>():void =
        if (Limit := Entity.GetComponent[basic_interactable_component].SuccessLimit?):
            Limit.ClearSuccessfulInteractionCount()
```

## 動きと注意点
- 上限に達すると、長押し中の人は取り消され、だれも使えなくなります。
- `MaxSuccessfulInteractions`のデフォルト値は`false`で、無制限です。
- コードから`Start[]`で成功させた分は回数に入らず、上限1回でも`CanInteract[]`は成功したままでした（v44.00）。上限の動作は、実際に押して確かめてください。

## 宣言
```verse
# Used to set a limit of times to interact.
interactable_success_limit<native><public> := class<concrete>:
    # The number of times the component can be successfully interacted with. A value of false is unlimited.
    # When SuccessfulInteractionCount reaches MaxSuccessfulInteractions all active interactions are canceled, and the component cannot be interacted with.
    var MaxSuccessfulInteractions<public>:?int = external {}

    # The number of times this component has had a successful interaction.
    var SuccessfulInteractionCount<public>:int = external {}

    # Resets the counter for the times this component has had a successful interaction.
    ClearSuccessfulInteractionCount<native><public>()<transacts>:void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MaxSuccessfulInteractions` | `?int` | 成功できる回数。`false`なら無制限 |
| `SuccessfulInteractionCount` | `int` | いままでに成功した回数 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `ClearSuccessfulInteractionCount` | 成功した回数を0に戻す |
