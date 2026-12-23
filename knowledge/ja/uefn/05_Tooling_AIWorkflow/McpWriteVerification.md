# MCP 書き込みの検証（読み戻し・遅延再読・保存確認）

> 要約: MCPが「成功」と返したのに値が入っていない、保存したはずが戻っていた、を防ぐために、書き込みから保存の確認までのやり方を紹介します。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（節ごとの内訳は「確認したこと」。エディタ・ビルド・実機を観察した結果）

## 成功と返っても安心できない
`SetComponentProperty`などは、成功を返しても値が入っていないことがあります。書き込み先のパッケージを他の人がチェックアウト（ロック）していると、エディタが少し後（〜1.5秒）に取り消してくるんです。

このときは`Undo Set Property`や`Undo Create Entity`が走り、ダイアログで止まります。その間MCPは応答しません。取り消しは最初の読み戻しより後に起きるので、1回読んだだけでは気づけません。

ほかにも落とし穴があります。未保存の変更は、レベルの再読込・再起動・同期で消えます（多数のデバイス参照が一斉にnullに戻った事例があります）。

未ロードのアセット参照はnullとして読めるので、「未設定」と勘違いしがちです。実際に、推定値で埋めて逆の値を入れた事例があります。また、同じ値を書き込むと「変更なし」と判定されて、保存されないことがあります。

## やっておくこと

### 1. 書き込み直後と遅延後の二度読み
おすすめは、「すぐ読み戻す → 1.5〜2秒後にもう一度読み戻す → 保存する → 保存を確認する」までを1セットにする方法です。下は二度読みの例です。

```python
import time

def write_and_verify(set_fn, get_fn, expected):
    set_fn(expected)
    if get_fn() != expected:
        raise RuntimeError("書き込み失敗")
    time.sleep(1.5)
    if get_fn() != expected:
        raise RuntimeError("取り消された: 他者がチェックアウト中の可能性。ダイアログを閉じて確認")
```

このコードは、UEFNの外のMCPクライアント（普通のPython）用です。`execute_python`の中では、`time.sleep`のような同期の待ちは実行前に拒否されるので使わないでください（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)）。

同じ値を書いた場合は、取り消されても区別できません。ログに「チェックアウトできません」や「Undo ...」が出ていないかも見ましょう。

### 2. 読む前にロード
アセット参照は、`AssetTools.load_asset`でロードしてから読んでください（`get_dependencies`の依存先を先に読み込むのでもOKです）。nullを見ても、すぐ「未設定」と判断しないようにします。

### 3. 着手前にdirtyを確認
作業の前に、対象のアセットやレベルの`is_dirty`を見ます。trueならユーザーの未保存の変更があるので、先に保存してもらいます（またはその変更ごと先に保存します）。こうしておけば、巻き込んだり消したりせずに済みます。

UMGをMCPで触る前は、`is_dirty=false`を確認して、`.uasset`をリビジョン管理外のフォルダへ退避してください。

### 4. 保存とその確認
外部アクタは`SceneTools.save_actor`で1台ずつ、アセットは`save_assets`で保存します。保存できたかは、`.uasset`の更新時刻、ログの`Saving Package`、保存時のAssetCheckエラーがないこと、is_dirtyがfalseであることで見ます。

OFPA（外部アクタ）では、レベル本体のパッケージがdirtyにならないのが正常です。新しく作った外部アクタはsave_assetsが「Asset does not exist」で失敗するので、エディタで保存してもらいます。

レベルに置いたVerse entityのパッケージ（`Content/<Proj>/<entity 名>.uasset`）にも、クセがあります。v43.00の`AssetToolset.SaveAsset`では「Asset does not exist」、`LevelToolset.SaveActor`では「not valid Actor」となって保存できません。

そんなときは、エディタ内Pythonで下のコードを実行すれば保存できて、レベル本体もdirtyになりません。`PythonScriptingTools.execute_python`を使い、引数は`script: {"language": "Python", "content": …}`の形です。

  ```python
  # 断片（`entity_paths` は保存したい entity のパスの配列）
  import unreal
  pkgs = [unreal.find_object(None, path).get_outermost() for path in entity_paths]   # path は /Proj/Map.Map:PersistentLevel.LevelEntity.LevelEntity.<entity 名>
  unreal.EditorLoadingAndSavingUtils.save_packages([p for p in pkgs if p.get_name() != "/Proj/Map"], False)
  ```

`BaseEntity`には`get_external_package`がないので、保存できたかはファイルの更新時刻で確認します。

もし「変更なし」で保存されないときは、別のプロパティを同じ値で書き直して、変更扱いにしてから保存してください。

それから、保存するのは対象のパッケージだけにします。`EditorLoadingAndSavingUtils.get_dirty_map_packages()`と`get_dirty_content_packages()`の一覧から、デバッグ用の受け口のentityのような実行時にしか変わらないものを除いて、`save_packages(pkgs, True)`で保存します。

```python
import unreal

# dirty なパッケージから、保存したくないもの（実行時にしか変わらない デバッグ用の受け口など）を除いて保存する
dirty = list(unreal.EditorLoadingAndSavingUtils.get_dirty_map_packages()) + \
        list(unreal.EditorLoadingAndSavingUtils.get_dirty_content_packages())
exclude_names = {"/Proj/MyDebugEntity"}  # 自分の除外対象に置き換える
to_save = [p for p in dirty if p.get_name() not in exclude_names]
unreal.EditorLoadingAndSavingUtils.save_packages(to_save, True)
```

MCPの変更でdirtyの印が付かず、「未保存の一覧が空」になることもあります。ディスクに書かれたかは、リビジョン管理の状態確認やファイル履歴で確かめてください（このときは、自動バックアップのリビジョンに入っていました）。

保存しなかった場合は、作業記録に「未保存 / 保存済み / 読み戻し済み」をはっきり書いて、レベルの保存を人の作業として残します。

### 5. 配置の全数照合
何かを配置したら、Transform・設定値・参照の結線を全部読み戻します。不一致が0件になったのを確認してから完了です。座標は、`SceneTools.trace_world`や撮影など、別の方法でも確かめましょう（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)）。

### 6. 削除前の参照確認
参照元が残っているアセットを`AssetTools.delete`すると、モーダルで止まります。全部保存して、`get_referencers`が空になったのを見てから削除してください。

### 7. まとめて戻すときにエディタのUNDOを使わない
調べるために変えた値を、`TRANSACTION UNDO`でまとめて戻したことがあります。すると取り消しの位置がずれて、関係のないたくさんのpropの物理がFalseになりました。保存前だったので、dirtyを外してパッケージを読み込み直して戻しています。

まとめて戻すときは、変える前の値を記録して書き戻すか、保存せずにレベルを開き直しましょう。

もう1つ、止めたエージェントの未保存の変更が、知らないうちに保存されていたこともありました。作業を止めた後は、未保存の一覧と、どれが保存済みかを確かめてから片付けてください。

### 8. 「保存した」「書いた」が成功を返しても反映されていない例
Pythonの一括変更は、dirtyの印が付かず保存されないことがあります。多数のアセットを変えたつもりが、既存の一部は保存されず（保存件数が変更件数より少ない状態でした）、開き直すと元に戻っていました。

Niagaraの`SetEmitterData`も変更済みの印を付けないので、Pythonで`modify()`してから保存します。保存件数と変更件数の突き合わせ、それからファイルの更新時刻の確認は、毎回入れておきましょう。

逆に、失敗した書き込みでもパッケージがdirtyになります。保存ダイアログが出るとMCPが止まるので、BuildAllの前に未保存の一覧が空なのを確かめてください。

Verseを作り直した後は、ロック中のentityの保存済み部品が、「今は存在しない古いクラスのインスタンス」の警告と一緒に未保存になることがあります。止まった場合は、UEFNを保存せずに再起動します（起動時のコンパイルで未保存分が自動保存される運用にしていました）。ログに`Rollback failed`が出たら、BuildAllを重ねずに再起動してください。

prefabの保存が読み取り専用（他の人のロック）だと、変更は黙って元に戻ります。複数のprefabを置換したら、一部が元の形に戻っていました。MCPの保存は成功を返していて、原因はファイルのチェックアウト状態でした。

保存の成功応答だけで済ませず、保存後は必ず読み直してください。ロックが解けてから再実行すると保存できました。

MCPの接続が切れて書き込みだけ落ち、部品の追加が抜けた例もあります。書いた後は、部品の数と値を読み戻して突き合わせましょう。

他の人がロック中のアセットには、書かないでください。変更内容は記録（ロック待ちの節）に控えておきます。ロックが解けて状態がクリーンになったのを確認してから、書く → 読み戻し → 保存の順に進めます。

スクリプトで実行時間のキー（フレーム・tick）を入れたときも、保存の前に読み戻して数値で比べてください（[SequencerAndAnimationPython](SequencerAndAnimationPython.md)）。

エディタの操作では、1回の起動で重い処理（多数の撮影、マテリアル再構築の繰り返しなど）を繰り返すと落ちることがあります。`D3D12BindlessDescriptors.cpp: Hit D3D12 device limits on descriptors`が出て、2回再現しました。途中でエディタを再起動しましょう。

## やりがちな失敗
- 「成功」の戻り値だけで、完了を報告する。
- 読み戻しを、書き込み直後の1回だけで済ませる。
- 未保存のまま作業を終えて、記録にも書かない。
- ユーザーの未保存の変更がある状態で、BuildAllや変更をする。

## 確認したこと
このページはUEFN v43.12が対象で、エディタ・ビルド・実機の観察がもとです。

- 片側だけ確認（v43.00）: レベルに置いたVerse entityのパッケージを、エディタ内Pythonで保存する方法。
- 片側だけ確認（v43.10）: 対象のパッケージだけを保存する方法と、エディタのUNDOで値がずれた件。
- 片側だけ確認（v43.10〜v43.12）: 8の、成功を返しても反映されていなかった例。

## 関連
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)、[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)、[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)
