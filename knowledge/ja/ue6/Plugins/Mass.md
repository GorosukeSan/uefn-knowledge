# Mass（MassEntity / MassGameplay）: 大量のエンティティをデータ指向で動かす

> 要約: UE6でMassを使って大量のキャラや弾を動かしたい人向けです。ECS本体が`MassCore`に分かれてC++の直しが必要になったことと、設定アセットの保存忘れなどのハマりどころをまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

Massは、群衆や弾、車のような数百〜数万体を動かすための仕組みです。アクタを使わずに、「データの塊」と「毎フレームの処理」で動かします。

| 用語 | 意味 |
|---|---|
| エンティティ | ハンドル（番号と世代）だけを持つ1体 |
| フラグメント / タグ | 1体ごとのデータ / データの無い印 |
| 共有・定数共有フラグメント | 複数体で1個を共有するデータ（設定値など） |
| アーキタイプ | 同じ構成のエンティティの集まり |
| プロセッサ / クエリ | 毎フレーム走る処理 / 必要なデータを宣言して回す仕組み |
| オブザーバ | 追加・削除・作成・破棄に反応する処理 |
| トレイト / 設定アセット | フラグメントの詰め合わせ / それを並べたスポーン用の雛形 |

中身は3層に分かれています。ECS本体の`MassCore`（Engineに依存しない）、ワールドと結び付ける`MassEntity`、スポーン・LOD・表示・移動などのゲーム向け機能を持つ`MassGameplay`（Experimental）です。AIは`MassAI`、群衆は`MassCrowd`が担当します。

Scene Graphのエンティティも、シーンに入ると内部でMassエンティティを持ちます。ただ、Scene GraphがMassを使うのは、主にメッシュやライトの描画とTransformの反映です。VerseからMassを直接操作するAPIは見当たりません（推測）。

## 有効にする

`MassGameplay`は既定で無効ですが、Scene Graph側のプラグインが依存しているので、最初から有効になっていました。`MassAI`・`MassCrowd`・`MassGameplayToolset`を使う場合は、プロジェクトで有効にします。

## コードを書かずにN体出す

1. 設定アセット（`MassEntityConfigAsset`）に移動・速度・デバッグ表示のトレイトを足して**保存**します。専用のファクトリは無いので、`DataAssetFactory`で作ります。
2. ZoneGraphを使う場合は、レーンプロファイルを作ります。既定は0個で、プロジェクトの`Config/DefaultPlugins.ini`の`[/Script/ZoneGraph.ZoneGraphSettings]`に書いて再起動します。`DefaultZoneGraph.ini`に書いても読まれません。
3. `ZoneShape`を置いて、LaneProfileを設定します。
4. `MassSpawner`を置いて数と生成器を指定し、PIEを始めます。生成器が無いと何も出ません。

## C++でプロセッサを書く

```cpp
// 利用側の例（未検証）: 体力を回復し、0 以下ならタグを付ける
USTRUCT() struct FDemoHealthFragment : public FMassFragment
{
    GENERATED_BODY()
    float Value = 100.f;
};
USTRUCT() struct FDemoDeadTag : public FMassTag { GENERATED_BODY() };

UCLASS() class UDemoRegenProcessor : public UMassProcessor
{
    GENERATED_BODY()
public:
    UDemoRegenProcessor() : Query(*this) {}
protected:
    virtual void ConfigureQueries(const TSharedRef<FMassEntityManager>&) override
    {
        Query.AddRequirement<FDemoHealthFragment>(EMassFragmentAccess::ReadWrite);
        Query.AddTagRequirement<FDemoDeadTag>(EMassFragmentPresence::None);
    }
    virtual void Execute(FMassEntityManager&, FMassExecutionContext& Context) override
    {
        Query.ForEachEntityChunk(Context, [](FMassExecutionContext& Chunk)
        {
            auto Healths = Chunk.GetMutableFragmentView<FDemoHealthFragment>();
            for (auto It = Chunk.CreateEntityIterator(); It; ++It)
            {
                Healths[It].Value += 5.f * Chunk.GetDeltaTimeSeconds();
                if (Healths[It].Value <= 0.f)
                {
                    // 構造の変更は遅延させる
                    Chunk.Defer().AddTag<FDemoDeadTag>(Chunk.GetEntity(It));
                }
            }
        });
    }
    FMassEntityQuery Query;
};
```

体力を少しずつ回復して、0以下になったらタグを付けるプロセッサです。Build.csに`MassCore`と`MassEntity`（必要に応じて`MassCommon`と`MassSpawner`）を足して、`Mass/Processor.h`の形でインクルードします。このコードは未検証です。

ポイントは、タグを直接付けずに`Defer()`で後回しにしている所です。`Execute`の中でエンティティの構造を直接変えてはいけないので、必ず`Context.Defer()`を使ってあげます。

フラグメントは、トリビアルコピーできる型にする必要があります。`TArray`などを入れるとコンパイルで弾かれます。逆に、要件の宣言漏れはコンパイルエラーにならず、データ競合になるので注意してください。

イベントのように反応させたい場合は、`UMassSignalSubsystem`でシグナルを送り、`UMassSignalProcessorBase`の派生で受けます。処理されるのは送った瞬間ではなく、次の実行です。

## AIツールから設定アセットを編集する

`MassGameplayToolset`（Experimental、エディタ専用）を使うと、トレイトの取得・追加・削除、親設定の指定、不足の検証（`ValidateConfig`）ができます。

`AddTrait`は、すでに同じトレイトがあればそれを返すだけです。親から継承した分も含みます。また、**保存はしてくれません**。

`RemoveTrait`で消せるのは自分のトレイトだけで、継承分を指定すると`false`が返ります。親を外す操作はありません。PIE中は追加も削除もできないので、止めてから使いましょう。

## いつ、どの順で動くのか

実行フェーズはPrePhysics（既定）、StartPhysics、DuringPhysics、EndPhysics、PostPhysics、FrameEndです。UE6では、名前を指定して独自のフェーズも登録できます。

順番はグループと前後の指定（iniで上書き可）に加えて、クエリの読み書きの要件から決まります。同じフラグメントを書く2つのプロセッサは、並列になりません。

ネットモードごとに動かすかどうかは`ExecutionFlags`で決めます。合うアーキタイプが無いプロセッサは間引かれます。並列化のCVarは`mass.FullyParallel`、チャンク単位で並列に回すのは`ParallelForEachEntityChunk`です。UObjectや描画に触る処理は、ゲームスレッドを要求します。

## UE5のコードを移すとき

ECS本体が`MassCore`に移り、旧ヘッダは非推奨警告付きの転送ヘッダになりました。インクルードとBuild.csの更新が必要です。`FMassProcessingPhaseManager`も、多くの関数が非推奨か、何もしない空実装になっています。

動的にプロセッサを登録する場合は`RegisterDynamicProcessor`を使います。有効になるのは次のフェーズ境界からです。

サブシステムの宣言は`UE_DECLARE_MASS_SUBSYSTEM_WRAPPER`と`UE_DEFINE_MASS_SUBSYSTEM_WRAPPER`で、定義は.cppに置きます。オブザーバは`ObservedTypes`と`ObservedOperations`（`AddElement` `RemoveElement` `CreateEntity` `DestroyEntity`）で指定します。

ほかにも、スパース要素、エンティティ間のリレーション、アクタ無しの描画・物理（`MassEngine`）、Iris用の複製プラグインが追加されています。

## 動かないときに見る所

プロセッサが走らない場合は、`ExecutionFlags`、自動登録の設定、合うアーキタイプの有無、プラグインの有効化を順に確かめてみましょう。

ほかにハマりやすいのは次の4つです。

- ナビ系の固定容量フラグメントは、上限を超えた分を黙って捨てます。
- `MassEngine`の描画は、Transformを書き換えて変更シグナルを出さないと更新されません。
- テンプレートはワールドごとなので、PIE中に設定アセットを変えても反映されません。
- `MassSimpleMovementProcessor`の実行グループは、Movementではなく`Avoidance`です。

デバッグには、PIEのワールドで`mass.LogArchetypes exclude`（構成と体数）や`mass.PrintEntityFragments <番号>`が使えます。`mass.debug.PrintArchetypes`はエディタ側の大量の分も出るので、少し読みにくいです。

## 確認したこと
- エディタで確認: `MassGameplay`が最初から有効になっていたこと、コードを書かずにN体出す手順、`MassGameplayToolset`の操作。
- エディタで確認: `MassSimpleMovementProcessor`の実行グループ、`mass.debug.PrintArchetypes`の出力。
- 未検証: C++のプロセッサの例。
- ソースで確認: 上に挙げていない内容。

## 関連
- [SmartObjects](SmartObjects.md)
- [StateTree](StateTree.md)
- [Iris](Iris.md)
