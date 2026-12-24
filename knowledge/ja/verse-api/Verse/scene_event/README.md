# scene_event

> 要約: entityの階層に沿って送る知らせの型です。自分のイベントを`class(scene_event)`で作り、`SendDown`・`SendUp`で送って、`OnReceive`で受け取ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
送る側が、だれが受け取るかを知らなくてよい知らせに向いています。コインは「取られた」とだけ親へ送り、点数・音・表示のどれが反応するかは、置いたcomponentで決まります。反応を増やすときに、コインのコードを直さずに済みます。

Verseには似た働きの`event`もあります。違いは「だれに届くか」が何で決まるかです。

| | `scene_event` | [event](../event/README.md) |
| --- | --- | --- |
| 届く相手 | 階層で上か下にいるcomponent全部 | そのeventを知っていて、`Await`か`Subscribe`をした相手 |
| 受け取り方 | `OnReceive`を上書きする | `Await()`で待つか、`Subscribe()`で関数を登録する |
| 途中で止める | `true`を返すと、その先の`entity`へ進まない | できない |
| 送った結果 | だれかが引き受けたかが`logic`で返る | 返らない |

相手が1つに決まっていて、その場所も分かっているなら、`event`を公開するか関数を直接呼ぶ方が追いやすくなります。

## 使い方
コインが取られたことを親へ送り、親が全部のコインへ「元に戻って」と配る例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# コイン → 親。消費しない
coin_collected_event<public> := class(scene_event):
    Points<public>:int = 1

# 親 → コイン全部。消費しない
coins_reset_event<public> := class(scene_event){}

coin_component<public> := class<final_super>(component):

    @editable
    Points:int = 1

    var IsCollected<private>:logic = false

    Collect<public>():void =
        if (not IsCollected?):
            set IsCollected = true
            Entity.SendUp(coin_collected_event{Points := Points})

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (coins_reset_event[SceneEvent]):
            set IsCollected = false
        false

coin_box_component<public> := class<final_super>(component):

    @editable
    GoalPoints:int = 10

    var TotalPoints<private>:int = 0

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Collected := coin_collected_event[SceneEvent]):
            AddPoints(Collected.Points)
        false

    AddPoints(Points:int):void =
        set TotalPoints += Points
        if (TotalPoints >= GoalPoints):
            Print("全部集まった")
            set TotalPoints = 0
            Entity.SendDown(coins_reset_event{})
```

親の`entity`に`coin_box_component`を、その子に`coin_component`を付けたコインを並べます。コインを取る判定からは`Collect()`を呼びます。

イベントのクラスには、受け手が欲しがる情報をフィールドで持たせます。伝えることが起きた事実だけなら、`coins_reset_event`のように空で構いません。

## 送り方の選び方
| 送り方 | 届く範囲 | 向いている知らせ |
| --- | --- | --- |
| [entity.SendUp](../entity/README.md) | 自分の`entity`、親、その親 … | 部品から、まとめ役への報告 |
| [entity.SendDown](../entity/SendDown.md) | 自分の`entity`と、子孫すべて | まとめ役から、部品への合図 |
| [component.SendDown](../component/README.md) | そのcomponentだけ | 相手が決まっている依頼 |

`SendDirect`という名前の関数は、v44.10のdigestにはありません。1つの相手へ直接渡したいときは、`component.SendDown`を使います。

**兄弟には、どの送り方でも届きません。** 共通の親へ`SendUp`して親から配り直すか、`GetSimulationEntity[]`で取った一番上の`entity`から`SendDown`します。

## 動きと注意点
- 送り主と同じ`entity`のcomponentにも届きます。上の例の`coin_component`は、自分が送った`coin_collected_event`も受け取っていますが、型が違うので何もしません。
- `OnReceive`にはいろいろな種類が届きます。`coins_reset_event[SceneEvent]`のように型へ変換して、合ったときだけ処理してください。
- 全員への知らせでは`false`を返します。`true`を返してよいのは、1人が引き受ければ終わる依頼だけです（[消費の決まり](../../../uefn/02_SceneGraphDesign/SceneEventConsumption.md)）。
- 受け手がいなくてもエラーは出ません。届かないときは、まず階層の上下関係を確かめます。
- `SendUp`と`SendDown`は失敗コンテキストの中では呼べません。`if`の条件ではなく、`then`の側で呼びます。

## 宣言
```verse
# An event which can be sent through the scene graph.
scene_event<native><public> := interface:
```

## 関連
- [component.OnReceive](../component/OnReceive.md)
- [scene_eventの届く範囲と使い分け](../../../uefn/02_SceneGraphDesign/SceneEventRouting.md)
