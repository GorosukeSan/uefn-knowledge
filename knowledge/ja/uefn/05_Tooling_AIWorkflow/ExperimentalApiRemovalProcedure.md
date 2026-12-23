# experimental / 廃止 API をコードとレベルから外す手順

> 要約: experimentalやepic_internalになったAPIが使えなくなって、配置済みのcomponentを壊さずに外したいときの手順です。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認

## はじめに

experimentalの機能は、公開をブロックします。たとえば、本番の経路にScene Graphカメラがあると公開できません。v43.10では`fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier`が`epic_internal`（3593）になり、`AddModifier`の引数も`modifier(camera_state)`1つに変わりました（3509）。

だからといってクラス本体を消すと、レベルに置いたcomponentが保存時に配置から外れてしまいます（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)の1）。順番に外していきましょう。

### 1. 使用箇所はdigestから機械的に洗い出す

最新のAPI一覧（digest）から`@experimental`の宣言を抜き出して、全`.verse`と突き合わせます。同じ名前の自作変数は、誤検出なので除きます。

依頼に出てくる名前がdigestに無いときは、近い実在の名前に読み替えます。たとえば「定点カメラデバイス」は、digestでは`gameplay_camera_fixed_point_device` / `gameplay_camera_orbit_device`でした。読み替えたことは、記録に書いておきます。

### 2. クラス・`@editable`・enumは消さず、中身だけコメントアウトする

コメントアウトするのは、APIを呼ぶ部分だけです。使われなくなったときは、`Print`で「無効」と知らせます。後からgrepで戻せるように、印を付けてあげましょう。

クラス・フィールド・enumを残すのは、レベルに置いた配置が外れないようにするためです。参照切れで検証が落ちそうな場合も同じです。クラスを後で消すのは、レベルの全entityと全prefabに該当componentが0件だと確かめた、別の作業のときだけにします。確認には、MCPの`FindEntities` / `GetComponents`と、エディタPythonのクラス数えを使います。

使う側を`using`ごとコメントアウトすると、呼び出し側まで含めて直せます。実験機能を使う処理を1つの分岐に閉じ込めておけば、既定の方式の側は無傷で動きます。

### 3. MCPはオフにした機能のクラスを操作できない

experimentalをオフにすると、該当クラスの`RemoveComponent`は`excluded by the project's class filter`で拒否されます。そのため、editor Pythonで除去し、`ApplyPrefabEdits`でレベルの配置へ反映して、パッケージを保存します。

`pythonExperimental`をオフにすると、MCPのPython自体が止まるので、オンのまま残してください。

また、`.uefnproject`のexperimentalフラグを変えたあと、項目が消えて見えることがあります。オフの状態でビルドが成功するかは、別に確かめましょう。フラグを変える前の初回ビルドは、オフの状態の検証にはなりません。

### 4. prefab由来のentityはprefab本体から消す

レベルのCamera entityがprefab由来の場合は、個別に消しても戻ってきます。prefab本体から削除して、配置先へ反映してください。保存は、ロック確認 → ビルド確認 → 対象パッケージだけ保存 → 読み戻し、の順に進めます。

定点カメラは、元のCamera entityと同じ位置・角度・FOVにデバイスを移してから、Camera entityを外します。FOVはラジアンの換算も必要です。

### 5. アセット側の変更はコードの巻き戻しで戻らない

後で巻き戻して戻すつもりでも、prefabや外部アクタのようなアセットの変更は、Verseの巻き戻しでは戻りません。そこで、元のファイルをフォルダ構成のまま`_Backup/<名前>/`に保存して、`files.txt`を付けます。場所はパッケージ対象外になるContentの外です。コードの巻き戻しとアセットの復元は、両方そろえてください。

逆に、巻き戻しは「選んだ時点以降」の変更を全部消します。セーブ変数の修正やキー割り当てのような、後から入れた無関係の修正も一緒に消えます。残したい修正がある場合は、印を付けた箇所だけを戻す方式にしましょう。

飛び方の別実装やOrbit関連の多数のパッケージのような大きな削除は、`backup/<名前_日付>`に退避してから消します。方針が覆ったら旧版も退避して、変更履歴に「戻した」という項を追記します。

### 6. 関連の確認

流用した部品は、元の用途専用の設定を引き継いでいます。流用するときに、設定を洗い直してください。

ちなみに、モジュール直下の`weak_map(player, …)`は永続データになります。experimentalを外す作業のついでに見つかったもので、公開前に検出しておきましょう。

## やってしまいがちなこと

使えなくなったクラスや`@editable`を、まとめて削除しないでください。experimentalの排除と無関係な修正は、同じ巻き戻しの範囲に入れないようにします。「コードを巻き戻せば戻る」と考えて、アセットをバックアップしないのも危険です。

## 確認したこと
- 片側だけ確認: このページの手順全体です。カメラAPIの変更はv43.10のものです。

## 関連
- [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)（移行・削除の一般原則）
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)（class filter）
- [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)（43.10のカメラAPIの変更そのもの）
