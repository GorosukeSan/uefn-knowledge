# MCP で Niagara を組む・撮るときの癖

> 要約: MCPで作ったNiagaraが「何も写らない」「白い粒が混ざる」「既定のマテリアルになる」というときの原因と、作り方・撮り方の手順をまとめました。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.00。エディタで作って撮る方法の反復）

`NiagaraToolset_System` / `NiagaraToolset_Component`でNiagaraシステムを作って、置いて撮るときの話です。MCPで作ったNiagaraは、「何も写らない」「作り直したら消えた」といったことが続きやすく、原因は1つずつ別でした。

また、時刻を指定して撮れる仕組みがないと、撮った結果がエディタの状態に左右されます。順番に見ていきましょう。

## 1. システムを作る

`CreateNiagaraSystem`のテンプレート`/Niagara/DefaultAssets/DefaultSystem`は、**空ではなくFountainエミッタ入りです**。作った直後に`GetSystemSummary`で確かめて、要らないエミッタは`RemoveEmitter`で外しましょう。そのまま粒を足すと、Fountainの白い粒が混ざります。

エミッタは、`AddEmitter {templateEmitter}`でテンプレートから足します。返り値のトポロジから「モジュール名 → スクリプト名」の対応を作っておくと、`SetStackInputData`の参照が組みやすいです。

足したあとは、`GetStackIssues`の修正案（fixes）を`ApplyStackIssueFix`で当てて、`GetSystemCompileState`でエラーがないのを見てから保存します。コンパイル中はissuesを取れない（「コンパイル実行中は…」と出ます）ので、少し待ってください。

## 2. 入力の書き方

Niagaraのboolは、trueが**-1**です（`{"value": -1}`）。EditCondition付きでグレーアウトしている入力は、対になる`UsePositionOffset`のようなboolを先にtrueにすると書けます。

列挙の値は、表示名ではなく内部名（`NewEnumeratorN`）で書きます。番号は表示順と一致しないので、`NiagaraToolset_Info.UEnum_Info`で調べてください。例えば、メッシュの向きのNoneは`NewEnumerator7`です。

`InitialMeshOrientation`のようなモジュールを無効にすると、向きが0のクォータニオンになって、メッシュが消えることがあります。モジュールは残して、モードをNoneにしましょう。

テンプレートのUpwardMeshBurstは、メッシュレンダラーが**メッシュを2つ持っています**。InitializeParticleの`Mesh Renderer Array Visibility Mode = Random`で、毎回どちらかが選ばれます。自前のメッシュだけを出したい場合は、`Meshes`配列を1要素に絞ります。

## 3. マテリアルの使用フラグ

粒子用のマテリアルは、使用フラグ（`bUsedWithNiagaraSprites` / `MeshParticles` / `Ribbons`）を立ててください。立てないと、エラーも出ずに、実行時に既定のマテリアルで描かれます。エディタPythonでは`used_with_niagara_sprites`のような名前です。

「色が違う」と調整を続ける前に、まずこのフラグを確かめるのがオススメです。メッシュ粒子のマテリアルを差し替えるときは、レンダラーの`OverrideMaterials`と`bOverrideMaterials`を使います。

## 4. 置いたものを再初期化する

システムをエミッタを外して入れ直す形で組み直すと、置いてあるコンポーネントは古い状態のまま何も出しません。`NiagaraToolset_Component.SetSystem`（`bResetExistingOverrideParameters: true`）で設定し直してください。**同じシステムを設定すると拒否される**ので、いったん別のシステムを設定してから戻します。

置いたまま組み直したアセットで、メッシュ粒子1個のエミッタが描画されなくなって、原因を特定できなかったこともあります。上書きせずに**版ごとに別名のアセットを作る**ほうが、比較も切り戻しも簡単です。使用中のアセットは`Delete`が失敗します。

## 5. 時刻を指定して撮る

エディタのウィンドウが前面にないと、エディタはリアルタイム更新を止めて、Niagaraのシミュレーションも止まります。そのため、SceneCaptureでのオフスクリーン撮影では、止まった直後の数フレームが写るだけになります。

そこで、エディタ内Pythonで`NiagaraComponent.reset_system()` → `advance_simulation_by_time(秒, 1/60)`と呼びます。これなら、ウィンドウの状態に関係なく、指定した年齢の状態を撮れます。

```python
# 断片（`niagara_component` はレベル上の Niagara コンポーネント。呼んだあとに撮影する）
def advance_to(niagara_component, seconds):
    niagara_component.reset_system()
    niagara_component.advance_simulation_by_time(seconds, 1.0 / 60.0)
```

`seconds`で指定した時点まで、一度リセットしてから進める関数です。年齢を並べたコマ列にすると時間の変化を評価できて、「置いた直後は空（ウォームアップが要る）」ということにも気付けます。

ちなみに、再起動直後にエディタ内Pythonを呼んだら、ヌル参照でエディタが落ちたことがあります（v43.00）。撮影を手伝うPythonは最小限にして、背景板やカメラのステージは、保存したものから作り直せるようにしておきましょう。

## AddModuleは指定したモジュールの後ろに入る

MCPの`AddModule`は、`moduleName`に指定したモジュールの後ろに挿入されます（v43.10）。順番が見た目に効く場合は、期待する位置に合わせてモジュール名を指定してください。

また、PythonでNiagaraのエミッターを変えると、変更済みの印が付かないことがあります。`modify()`してから保存しましょう（[McpWriteVerification](McpWriteVerification.md)の8）。

## 確認したこと
- 片側だけ確認（v43.00）: システムの作り方、入力とマテリアル、再初期化、時刻を指定した撮影。エディタで作って撮る方法をくり返して確かめました。
- 片側だけ確認（v43.10）: `AddModule`が指定したモジュールの後ろに入ること。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)（Niagara系ツールの可否）
