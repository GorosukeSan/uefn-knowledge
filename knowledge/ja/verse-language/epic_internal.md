# epic_internal

> 要約: digestにある型や関数を使ったらV3593になった、というときの原因の`<epic_internal>`について紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## digestに出てくる形
```verse
# 断片（digest に出てくる形。自分のコードには書けない）
名前<public> := class<epic_internal>(親):
```

`<epic_internal>`は、Epicのコードだけが使えるアクセス指定子です。ユーザーのコードには書けません。

digestでこの指定が付いているのを見かけたら、その操作はできないと読んでください。

## できること、できないこと
| やること | 結果 |
|---|---|
| 自分の定義に`<epic_internal>`を書く | V3593 |
| この指定の付いた関数や値を使う | V3593 |
| `class<epic_internal>`の型を引数やフィールドの型として受け取る | 通ります（`agent`など） |
| その型を`agent{}`のように生成する | V3593 |
| その型を継承する | V3593 |

## 受け取れるけれど作れない
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

epic_internal_demo_device := class(creative_device):
    # agent は受け取れるが、自分では作れない
    Forward(Who:agent)<computes>:agent =
        Who

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            Target := Forward(Player)
            Print("forwarded")
```

agentは引数で受け取って渡せますが、自分で作ることはできません。上の例では、GetPlayersで取ってきたプレイヤーをそのまま渡しています。

多くの型は、型そのものが`<public>`で、生成（コンストラクタ）だけが`<epic_internal>`になっています。

## メンバーごとに確認する

型が`<public>`でも、中の全部が使えるとは限りません。同じ型でもメンバーごとに指定が違うので、使う関数の指定を見るようにしてください。

`@experimental`、`@deprecated`、`@available`の属性もこの指定なので、ユーザーは付けられません。

## 関連
[public](public.md) ／ [internal](internal.md) ／ [private](private.md) ／ [native](native.md)
