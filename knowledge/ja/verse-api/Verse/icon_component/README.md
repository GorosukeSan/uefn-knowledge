# icon_component
> 要約: entityに絵（アイコン）を付けるcomponentです。持ち物の一覧やショップで、そのentityを表す画像になります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
アイテムの画像を、アイテム自身に持たせるために使います。一覧の画面が種類ごとの画像の表を持たなくて済み、アイテムを増やしても画面のコードは変わりません。名前と説明は[description_component](../description_component/README.md)に入れます。

## 使い方
（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/SceneGraph }

# アイテムの絵を、64×64 の部品にして返す。icon_component が無ければ失敗する
MakeIcon(Item:entity)<transacts><decides>:texture_block =
    Picture := Item.GetComponent[icon_component].Icon
    texture_block:
        DefaultImage := Picture
        DefaultDesiredSize := vector2{X := 64.0, Y := 64.0}
```

`icon_component`の付いていないアイテムでは失敗するので、呼ぶ側は`if (Icon := MakeIcon[Item])`で受けて、失敗したら文字だけを出すようにします。

## 宣言
```verse
# Component that holds an icon for an entity.
icon_component<native><public> := class<final_super>(component, has_icon):
    var Icon<override>:texture = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Icon` | `texture` | 表す画像。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnBeginSimulation`、`OnEndSimulation` | componentの始まりと終わりの処理。 |
