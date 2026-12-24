# prompt_binding_definition

> 要約: AIのNPCに選ばせる動作の、名前と説明です。AIはこの2つを読んで、いつ使うかを決めます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 使い方
[ai_session](../ai_session/README.md)の`RegisterAction`に渡します。次の例は、頼まれたら店を開くようにします。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Simulation }

OpenShopName<localizes>:message = "店を開く"
OpenShopDescription<localizes>:message = "商品を見たい、買いたいと言われたときに使う"

open_shop_choice := struct:
    # 品物を急いで見たがっているか
    IsHurried:logic

AllowOpenShop(Session:ai_session, OnChosen:type{_(:open_shop_choice):void}):cancelable =
    Definition := prompt_binding_definition{Name := OpenShopName, Description := OpenShopDescription}
    Session.RegisterAction(Definition, false, open_shop_choice, OnChosen)
```

`Description`には、動作の内容より、使う場面を書きます。「店を開く」だけより「商品を見たいと言われたとき」まで書いたほうが、AIが迷いません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4120}
# Describes a capability registered on a session. The Name and Description are provided to the AI in the prompt.
prompt_binding_definition<native><public> := struct:
    # Human-readable name the AI prompt sees when deciding which capability to call.
    Name<native><public>:message

    # Describes when/why the AI prompt should pick this capability.
    Description<native><public>:message
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Name` | `message` | 動作の名前 |
| `Description` | `message` | いつ、何のために使うか |

## 関連
- [ai_session](../ai_session/README.md)
