# ロジックと見た目の分離（状態変化イベント → 見た目 component）

> 要約: 見た目を差し替えるたびにロジックを直すことになったり、見た目を外すと効果まで止まったりしないように、ロジックと見た目のcomponentを分ける作り方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

## 見た目を直に書くと困ること

ロジックの中に見た目を直接書くと、そのライブラリをプロジェクト間で共有できなくなります。見た目を差し替えるたびに、ロジックを触ることになるためです。見た目を外したら効果まで止まる、という結びつきもできてしまいます。

そこで、ロジックのcomponentはメッシュ・マテリアル・VFXを知らないようにします。自分のentityへ「変わった」というイベントを送るだけです。描くのは、同じentityに付けた別のcomponentの仕事にします。

共有ライブラリと、プロジェクト固有の見た目を分けたいときには必須の形です。

PCGで見た目を量産する場合も考え方は同じです。ロジックはPCGの生成物に付けず、別のentityに置きます（[05_Tooling_AIWorkflow/PcgAndSceneGraph](../05_Tooling_AIWorkflow/PcgAndSceneGraph.md)）。

## 作り方

### 1. 状態をenum / 値のイベントで同じentityに通知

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

上から順番に見ていきましょう。ロジック側の`node_logic_component`は、同じentityの各componentに、状態を入れたイベントを送っているだけです。例では1秒待ってから、Succeededに変えています。

見た目側の`node_visual_component`は、そのイベントを受け取って色を切り替えます。SetColorの中身は空なので、実際はここでマテリアルなどを書き換えてあげます。見た目のcomponentは、複数併用しても大丈夫です。

### 2. 変化通知の粒度

残り寿命、目標地点、経路のような値が変わる場合は、`xxx_changed_event{Remaining, Visible}`のような形で送ります。

どのくらいの頻度で描き直すかは、受ける側で間引きます。たとえば「5%以上変わったときだけ塗り直す」「見え隠れは切り替わったときだけ」といった具合です。

### 3. 見た目で作った目印は1つのまとめ役entityの下に置く

まとめ役を作っておけば、`OnEndSimulation`でそのentityを`RemoveFromParent`するだけで、まとめて消せます。

### 4. 検証手順に「見た目を外しても効果が残る」を含める

効果のcomponentと、発光などの見た目は分けておきます。そして、見た目を外した状態でも効果が出ることを確認しましょう。

### 5. 共有層 / 固有層の二層

共有層は「変わった」を送るだけです。受けるのは、固有層の見た目component、Widget、VFX用のKitになります。参照の向きは、固有層から共有層への一方向だけにします（[SystemKitFolderConvention](SystemKitFolderConvention.md)）。

## やりがちな失敗

ロジックのcomponentが`mesh_component`やマテリアルを直接GetComponentして書き換えるのは、避けたい形です。毎フレーム無条件にマテリアルを書き換えるのも同様です。

## 確認したこと
- 未検証: このページの設計パターンは、まだ確かめていません。API名は、v43.00のdigestの宣言と照合しています。
- コードは型チェック済みです（v44.00）。

## 関連
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [05_Tooling_AIWorkflow/PcgAndSceneGraph](../05_Tooling_AIWorkflow/PcgAndSceneGraph.md)
