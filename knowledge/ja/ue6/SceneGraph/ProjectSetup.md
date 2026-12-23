# Scene Graph のコンポーネントを置いて遊べる最小プロジェクト（UE6 ソースビルド）

> 要約: UE6ソースビルドで、自作のScene Graphコンポーネントを置いてPIEで動かしたい人向けの手順です。「`Print`が見えない」「Verseが再コンパイルされない」といった所も書いています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: エディタで確認（そうでない所はその場に記載）

Third PersonテンプレートにVerse用プラグインと、`Print`用の小さなC++プラグインを足して、Scene Graphのコンポーネントを置いてPIEするまでを順番に見ていきます。

| 部分 | 中身 |
|---|---|
| 土台 | Third Personテンプレート（Blueprint版）のマップ・キャラクター・GameMode |
| Verse用プラグイン（コンテンツのみ） | 自作コンポーネントの`.verse`と、コンポーネントにするメッシュ |
| C++プラグイン | Verseの`Print`を受け取るハンドラーだけ |
| プロジェクトのC++モジュール | 空のゲームモジュールとターゲット2つ |

## 手順

### 1. 土台を作る

新規プロジェクトのウィザードを使わない場合の手順です。

1. エンジンの`Templates/TP_ThirdPersonBP/`から`Config/`と`Content/`をコピーします。
2. `Config/TemplateDefs.ini`と`Config/config.ini`は消します。
3. `TemplateDefs.ini`の共有パックに書かれた`Characters` / `Input` / `LevelPrototyping`を、`Templates/TemplateResources/High/`から`Content/`の同じ名前のフォルダへコピーします。
4. `DefaultGame.ini`の`ProjectID`を新しいGUIDにして、`ProjectName`と`DefaultEngine.ini`の`GameName`を書き換えます。

### 2. プラグインを有効にする

| プラグイン | 要否 | 用途 |
|---|---|---|
| `Solaris`、`Verse`、`VerseEngine` | 必須 | Verseのコンパイラ、ライブラリ、エンジン側API |
| `EntityFramework` | 必須 | Scene Graph本体（Beta・既定無効） |
| 自作のVerse用プラグイン | 必須 | |
| 自作のPrint用プラグイン | ほぼ必須 | 無いと`Print`が見えない |
| `ModelContextProtocol`、`ToolsetRegistry`、`EditorToolset`、`PythonScriptPlugin` | MCPを使うなら | |
| `PlayCheck` | PIEを自動で確かめるなら | |

存在しないプラグイン名を`.uproject`に書くと、起動時に「Missing Plugin」のダイアログで止まってしまいます。

### 3. Verse用プラグインの .uplugin

```json
{
  "FileVersion": 3, "Version": 1, "VersionName": "0.1.0", "FriendlyName": "MyVerse",
  "Category": "Verse",
  "VersePath": "/example.com/MyVerse", "VerseScope": "PublicUser",
  "CanContainContent": true, "CanContainVerse": true,
  "EnableVerseAssetReflection": true, "EnableSceneGraph": true,
  "EnabledByDefault": false,
  "Plugins": [
    { "Name": "Verse", "Enabled": true }, { "Name": "VersePrint", "Enabled": true },
    { "Name": "Solaris", "Enabled": true }, { "Name": "EntityFramework", "Enabled": true }
  ]
}
```

大事なのは`EnableSceneGraph`で、これが無いとコンポーネントをScene Graphに出せません。`EnableVerseAssetReflection`のほうは、プラグイン内のメッシュなどをVerseの型にしてくれます。

`<native>`を宣言する場合は`VerseScope`を`InternalUser`にします（C++を持つプラグインだけ）。`.verse`は`Content/`に置き、サブフォルダはそのままモジュールになります。

### 4. iniを設定する

`DefaultEngine.ini`には、次の内容を書きます。

```ini
[SystemSettings]
SceneGraphEditorSubsystem.EnableToolset=1
```

`DefaultVerseEngine.ini`には、こちらを書きます。

```ini
[/Script/Solaris.VerseAssetsConfig]
+AssetConfigs=(AssetType="Assets_mesh", PublicVersion=0, ParameterizedVersion=0)
+AssetConfigs=(AssetType="Assets_material", PublicVersion=0, ParameterizedVersion=0)
```

後者を忘れると、メッシュはマテリアルスロットなし、マテリアルはパラメータなしでVerseに出てきます。

### 5. コンポーネントを書く

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

spin_component<public> := class<final_super>(component):
    @editable
    var DegreesPerSecond<public>:float = 90.0

    OnSimulate<override>()<suspends>:void =
        Base := Entity.GetLocalTransform()
        Start := GetSimulationElapsedTime()
        loop:
            Seconds := GetSimulationElapsedTime() - Start
            Spin := MakeRotationDegrees(vector3{Up := 1.0}, DegreesPerSecond * Seconds)
            Entity.SetLocalTransform(transform{Translation := Base.Translation, Rotation := Spin * Base.Rotation, Scale := Base.Scale})
            Sleep(0.0)
```

エンティティを回し続けるコンポーネントです。開始時の向きと時刻を覚えておき、経過秒から毎フレーム回転を計算しています。`DegreesPerSecond`は`@editable`なので、置いた後に速さを変えられます。

### 6. メッシュをコンポーネントにする

Verse用プラグインの`Content/`にスタティックメッシュを置いて、Verseを再ビルドすると、コンポーネントのクラスができます。クラスのパスは`/<プラグイン>/_Verse/Assets.<フォルダ>-<メッシュ名>`です。

注意として、プロジェクトの`/Game`に置いたメッシュはVerseに出てきません。

### 7. Verseを再ビルドする

`.verse`やメッシュを変えても、自動では再コンパイルされません。手で行う場合は、ツールバーの**Compile Verse**を押します。

外から実行したい場合は、Verse Workflow Server（`127.0.0.1:1962`）へ、LSPと同じ`Content-Length`形式の枠で次の内容を送ります。

```json
{"seq": 1, "type": 1, "command": "compileProject", "params": {}}
```

途中の通知は読み飛ばして、`compileProject`の応答まで待ちます。ポートは固定なので、UEFNや別のエディタが開いていると、そちらに届いてしまいます。ちなみに、MCPの`BuildAll`とPythonの`build_all()`は、この構成では動きませんでした。

### 8. MCPで置く

1. `EntityEditor.SceneGraphEditorSubsystem`の`ListComponentClasses`でクラスのパスを確かめます。
2. `CreateEntity`を呼びます。`entityClass`は`/EntityFramework/_Verse/VNI/Entity.entity`、`transform`はエンジンのXYZ・cmです。戻り値の`entity.refPath`は控えておきます。
3. `AddComponent`をコンポーネントごとに呼びます。
4. Pythonの`LevelEditorSubsystem.save_current_level()`で保存します。
5. `PlayCheckToolset.PlayCheckSessionToolset`の`StartSession`（`numClients: 1, netMode: Standalone`）でPIEして、終わったら`StopSession`します。

## Printを画面に出す

`Print`は、登録されたハンドラーに渡されるだけです。ハンドラーが無いと、ログにも画面にも出ません。

そこで、C++の小さなプラグインで`IVersePrintHandler`を実装します。モジュールの開始時に`IVersePrintModule::Get().RegisterPrintHandler`で登録して、終了時に解除してあげます。ハンドラーの中では、`UE_LOG`や`AddOnScreenDebugMessage`に出します。

モジュールの依存は`Core`、`CoreUObject`、`Engine`、`Solaris`、`Verse`、`VerseNative`、`VersePrint`、`VerseColors`です。ビルドが通ることは確認していますが、この構成で実際に表示されるかは未検証です。

## C++をビルドする

C++をビルドするには、ゲーム用とエディタ用の`Target.cs`と空のゲームモジュールを置いて、`.uproject`の`Modules`に書きます。ビルドは次の形です。

```
Engine\Build\BatchFiles\Build.bat <Project>Editor Win64 Development -Project=<uproject のパス> -WaitMutex
```

パスに空白がある場合は、PowerShellから`-Project=...`全体を1つの引数として渡してください。

## 起動と終了で引っかかる所

MCPを使う場合の起動引数の例は、`-ModelContextProtocolStartServer -ModelContextProtocolPort=<他と重ならない番号> -culture=en`です。MCPの呼び出しでは、`toolset_name`と`tool_name`を分けて渡します。

初回の起動はシェーダーなどの準備で非常に長く、その間のMCP呼び出しは断られます。待ってから再試行しましょう。起動直後、ログが出る前にUnrealBuildToolのプラットフォーム確認が数分走ることもあるので、固まったように見えても待ってみてください。

終了にも長くかかることがあります。強制終了するとプロセスが残って、ポートを握ったままになることがありました。終了前にPIEを止めて保存しておくのがオススメです。

## 確認したこと
- エディタで確認: 上の手順全体（下に挙げるものを除く）。
- ビルドが通ることまで確認: Print用のC++プラグイン。表示は未検証です。

## 関連

- [EditorSubsystem_MCP](EditorSubsystem_MCP.md)
- [Component](Component.md)
- [BuiltinComponents](BuiltinComponents.md)
