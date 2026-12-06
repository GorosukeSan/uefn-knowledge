# MCP で Niagara を組む・撮るときの癖

> 要約: `NiagaraToolset_System` / `NiagaraToolset_Component` で Niagara システムを作り、置いて撮るときに踏んだ落とし穴と回避手順。テンプレートの中身、マテリアルの使用フラグ、入力のグレーアウト、列挙の内部名、作り直し後の再初期化、エディタが背面で止まる問題を扱う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.00。エディタで作って撮る方法の反復）

## 問題 / 背景
- MCP で作った Niagara が「何も写らない」「白い粒が混ざる」「既定のマテリアルで描かれる」「作り直したら消えた」が続き、原因が 1 つずつ別だった。
- 撮影の自動化（時刻を指定して撮る）が無いと、エディタの状態に撮影結果が左右される。

## 解決策

### 1. 作成
- `CreateNiagaraSystem` のテンプレート `/Niagara/DefaultAssets/DefaultSystem` は**空ではなく Fountain エミッタ入り**。作成直後に `GetSystemSummary` で確かめ、不要なエミッタを `RemoveEmitter` で外す。
- エミッタは `AddEmitter {templateEmitter}` でテンプレートから足す。返り値のトポロジから「モジュール名 → スクリプト名」の対応を作っておくと、`SetStackInputData` の参照が組みやすい。
- 足したあとは `GetStackIssues` の修正案（fixes）を `ApplyStackIssueFix` で当て、`GetSystemCompileState` でエラーが無いことを見てから保存する。コンパイル中は issues を取れない（「コンパイル実行中は…」）ので少し待つ。

### 2. 入力の書き方
- Niagara の bool の true は **-1**（`{"value": -1}`）。
- グレーアウトした入力（EditCondition 付き）は、対になる bool（例 `UsePositionOffset`）を先に true にすると書ける。
- 列挙の値は表示名ではなく内部名（`NewEnumeratorN`）。番号は表示順と一致しないので `NiagaraToolset_Info.UEnum_Info` で引く（例: メッシュの向き None = `NewEnumerator7`）。
- `InitialMeshOrientation` のようなモジュールを無効にすると、向きが 0 のクォータニオンになりメッシュが消えることがある。モジュールは残し、モードを None にする。
- テンプレート UpwardMeshBurst のメッシュレンダラーは**メッシュを 2 つ持ち**、InitializeParticle の `Mesh Renderer Array Visibility Mode = Random` で毎回どちらかを選ぶ。自前のメッシュだけにするなら `Meshes` 配列を 1 要素に絞る。

### 3. マテリアル
- 粒子用マテリアルは使用フラグ（`bUsedWithNiagaraSprites` / `MeshParticles` / `Ribbons`）を立てる。立てないと実行時に既定のマテリアルで描かれる（エラーは出ない）。エディタ Python では `used_with_niagara_sprites` などの名前。
- メッシュ粒子のマテリアル差し替えはレンダラーの `OverrideMaterials` + `bOverrideMaterials`。

### 4. 置いたものの再初期化
- システムを「エミッタを外して入れ直す」形で組み直すと、置いてあるコンポーネントは古い状態のまま何も出さない。`NiagaraToolset_Component.SetSystem`（`bResetExistingOverrideParameters: true`）で設定し直す。**同じシステムを設定すると拒否される**ので、いったん別のシステムを設定してから戻す。
- 置いたまま組み直したアセットで、メッシュ粒子 1 個のエミッタが描画されなくなり、原因を特定できなかった例がある。組み直しは上書きせず、**版ごとに別名のアセットを作る**方が比較・切り戻しが簡単。使用中のアセットは `Delete` が失敗する。

### 5. 撮影（時刻を指定する）
- エディタのウィンドウが前面に無いとエディタはリアルタイム更新を止め、Niagara のシミュレーションも止まる。オフスクリーン撮影（SceneCapture）では、止まった直後の数フレームが写るだけになる。
- エディタ内 Python で `NiagaraComponent.reset_system()` → `advance_simulation_by_time(秒, 1/60)` とすると、指定した年齢の状態をウィンドウの状態に関係なく撮れる。年齢を並べたコマ列にすると、時間変化の評価と「置いた直後に空（ウォームアップが要る）」の発見ができる。

```python
# 断片（`niagara_component` はレベル上の Niagara コンポーネント。呼んだあとに撮影する）
def advance_to(niagara_component, seconds):
    niagara_component.reset_system()
    niagara_component.advance_simulation_by_time(seconds, 1.0 / 60.0)
```

- エディタ内 Python は呼び出し中にエディタが落ちたことがある（v43.00、ヌル参照。再起動直後に呼んだとき）。撮影補助の Python は最小限にし、ステージ（背景板・カメラ）は保存したものから作り直せるようにしておく。

### MCP の `AddModule` は、指定したモジュールの「後ろ」に入る（片側だけ確認・v43.10）
- `moduleName` に指定したモジュールの後ろへ挿入される。順序が見た目に効く場合は、期待する位置のモジュール名を指定する。Python で Niagara のエミッターを変えるときは、変更済みの印が付かないことがあるので `modify()` してから保存する（[McpWriteVerification](McpWriteVerification.md) の 8）。

## アンチパターン
- DefaultSystem から作って、そのまま粒を追加する（Fountain の白い粒が混ざる）。
- 粒子用マテリアルの使用フラグを確かめずに「色が違う」と調整を続ける。
- 組み直したシステムを、置いたコンポーネントの再設定なしで撮る。
- 背面のエディタでリアルタイム撮影を当てにする。
- 表示名で列挙値を書く。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)（Niagara 系ツールの可否）
