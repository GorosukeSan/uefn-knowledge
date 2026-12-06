# ロジックと見た目の分離（状態変化イベント → 見た目 component）

> 要約: ロジック component はメッシュ・マテリアル・VFX を知らず、自分の entity へ「変わった」イベントを送るだけにする。見た目は同じ entity に付けた別 component が受けて描く。共有ライブラリとプロジェクト固有の見た目を分けるときに必須。PCG で見た目を量産する場合も同じ考え方で、ロジックは PCG の生成物に付けず別の entity に置く（[05_Tooling_AIWorkflow/PcgAndSceneGraph](../05_Tooling_AIWorkflow/PcgAndSceneGraph.md)）。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

## 問題 / 背景
- ロジックに見た目を直書きすると、ライブラリをプロジェクト間で共有できず、見た目差し替えのたびにロジックを触る。
- 見た目を外したら効果も止まる、という結合が起きる。

## 解決策

### 1. 状態を enum / 値のイベントで同じ entity に通知
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

node_state<public> := enum{Unreached, Succeeded, Failed}

node_state_event<public> := class<concrete>(scene_event):
    State<public>:node_state = node_state.Unreached

# ロジック側: 見た目を知らず、同じ entity の各 component に状態を送るだけ
node_logic_component<public> := class<final_super>(component):
    SetState(State:node_state):void =
        for (Component : Entity.GetComponents()):
            Component.SendDown(node_state_event{State := State})

    # 呼ぶ側の例: 何かの条件が満たされたあとに状態を変える
    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        SetState(node_state.Succeeded)

# 見た目側（同じ entity に付ける。複数併用可）
node_visual_component<public> := class<final_super>(component):
    SetColor(Name:string):void = {}   # 実際はマテリアルなどを書き換える

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (E := node_state_event[SceneEvent]):
            case (E.State):
                node_state.Succeeded => SetColor("green")
                node_state.Failed => SetColor("red")
                _ => SetColor("gray")
        false
```
（型チェック済み・v44.00）

### 2. 変化通知の粒度
- 値の変化（残り寿命、目標地点、経路）を `xxx_changed_event{Remaining, Visible}` のように送る。
- 見た目側は「5%以上変わったときだけ塗り直す」「見え隠れは切り替わったときだけ」など、受け側で間引く。

### 3. 見た目で作った目印は 1 つのまとめ役 entity の下に置く
`OnEndSimulation` でまとめ役を `RemoveFromParent` すれば一括削除できる。

### 4. 検証手順に「見た目を外しても効果が残る」を含める
効果 component と見た目（発光など）を分け、見た目を外した状態でも効果が出ることを確認する。

### 5. 共有層 / 固有層の二層
共有層は「変わった」を送るだけ、固有層の見た目 component / Widget / VFX 用 Kit が受ける。参照の向きは固有層 → 共有層のみ（[SystemKitFolderConvention](SystemKitFolderConvention.md)）。

## アンチパターン
- ロジック component が `mesh_component` やマテリアルを直接 GetComponent して書き換える。
- 毎フレーム無条件にマテリアルを書き換える。

## 関連
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [05_Tooling_AIWorkflow/PcgAndSceneGraph](../05_Tooling_AIWorkflow/PcgAndSceneGraph.md)
