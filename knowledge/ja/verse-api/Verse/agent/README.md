# agent

> 要約: ゲームに参加している者を表します。人（[player](../player/README.md)）もNPCも`agent`です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使いどころ
イベントが「だれがしたか」を渡すときの型です。人でもNPCでも同じ扱いでよい処理は、`agent`のまま受け渡しします。点数や状態を人ごとに持つなら、`[agent]int`のようにキーに使えます。

人だけにしたい処理では、`player[Agent]`で変換します。

`agent`は「だれか」を表すだけで、体は別の`entity`です。立っている場所を知りたいときは、操作している体をたどります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# interactable_component と同じ entity に付ける。押した人までの距離を出す
distance_checker_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Interactable := Entity.GetComponent[interactable_component]):
            loop:
                Agent := Interactable.SucceededEvent.Await()
                if (Position := GetBodyPosition[Agent]):
                    Meters := Distance(Position, Entity.GetGlobalTransform().Translation) / 100.0
                    Print("{Meters} m away")

    # 体が無ければ失敗する
    GetBodyPosition(Agent:agent)<decides><transacts>:vector3 =
        Body := Agent.GetPossessedEntities()[0].Entity
        Body.GetGlobalTransform().Translation
```

## 動きと注意点
`agent`自身の`GetGlobalTransform()`を読んでも、`player`ではいつも原点が返ります（v44.10）。場所は、サンプルのように体から読みます。

`GetPossessedEntities()`は、プレイヤーでは1つ返りました（v44.00）。体が出ていない間は空になることも考えて、`[0]`が失敗した場合も書いておきます。

逆に、体の`entity`からだれなのかを知るには、`possessable_component`の`Agent?`を読みます。メッシュに触れた相手を調べるときの書き方です（[mesh_component](../mesh_component/README.md)）。

## 宣言
```verse
agent<native><public> := class<unique><epic_internal>(entity):
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetPossessedEntities`（拡張） | 操作している体の`possessable_component`を全部返します |
| `IsEntityPossessed`（拡張） | その体を操作していれば成功します |

## 関連
- [人に物をくっつける](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)
