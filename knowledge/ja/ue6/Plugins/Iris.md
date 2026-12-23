# Iris: 新しいレプリケーションの有効化と従来方式との違い（UE6）

> 要約: Irisを有効にする手順と、`ReplicateSubObjects`や`IsNetRelevantFor`が呼ばれなくなるなど、従来方式から直す所を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

## 何をするものか

UEの複製（サーバーからクライアントへの状態の送信）を作り直した仕組みです。値を型ごとの形に量子化して比較・差分送信します。誰に送るかはフィルタで、順番は優先度で決めます。

UPROPERTYと`GetLifetimeReplicatedProps`を使う普通のコードは、ほぼそのまま動きます。

## 使い方

### 有効にする

Irisはビルドに含まれていますが、実行時は既定で無効です。使うにはプラグインの有効化に加えて、次の2つのCVarが必要です。`net.Iris.UseIrisReplication=1`と、`net.SubObjects.DefaultUseSubObjectReplicationList=1`です。

1. `.uproject`でIrisプラグイン（Beta）を有効にします。
2. `DefaultEngine.ini`に次を足します。

```ini
[SystemSettings]
net.Iris.UseIrisReplication=1
; 無いと最初の PIE で ensure が出る
net.SubObjects.DefaultUseSubObjectReplicationList=1
; Push Model を使うなら
Net.IsPushModelEnabled=1
```

プラグインだけ、CVarだけでは有効にならないので、両方そろえてください。有効になったかは、ログの`using replication model Iris`で確認できます。

起動引数`-UseIrisReplication=1` / `=0`は、すべてに優先します。GameModeの`GameNetDriverReplicationSystem`で、マップごとに切り替えることもできます。GameNetDriverの許可は、標準の設定に入っています。

### コードで直す点

| 従来の書き方 | Irisでは |
|---|---|
| `Replicated` / `ReplicatedUsing` / `DOREPLIFETIME_CONDITION` | そのまま |
| `ReplicateSubObjects`の上書き | 使われない。`AddReplicatedSubObject`に移す |
| 構造体の`NetSerialize` | 自動では使われない。反射で足りれば`SupportsStructNetSerializerList`に追加、量子化したいなら`FNetSerializer`を書く |
| `IsNetRelevantFor`の上書き | 呼ばれない。フィルタやグループで表す |
| ReplicationGraph | 作られない |
| `FFastArraySerializer` | そのまま動く。新しく書くなら`FIrisFastArraySerializer` |
| `ForceNetUpdate` | `net.Iris.EnableForceNetUpdate`は既定false |

構造体をリストに追加する場合は、次の形です。これは試して確認していません。

```ini
[/Script/IrisCore.ReplicationStateDescriptorConfig]
+SupportsStructNetSerializerList=(StructName=MyStruct)
```

### クラスごとの調整

`[/Script/IrisCore.ObjectReplicationBridgeConfig]`で設定します。次はクラス名を例にしたもので、まだ確認していません。

```ini
[/Script/IrisCore.ObjectReplicationBridgeConfig]
+PollConfigs=(ClassName=/Script/MyGame.MyProp, PollFrequency=2, bIncludeSubclasses=true)
+FilterConfigs=(ClassName=/Script/MyGame.MyManager, DynamicFilterName=None)
+FilterConfigs=(ClassName=/Script/MyGame.MyServerOnly, DynamicFilterName=NotRouted)
+DeltaCompressionConfigs=(ClassName=/Script/MyGame.MyCharacter)
```

Pollの頻度、フィルタ、差分圧縮を、クラスごとに指定しています。フィルタの`None`は常に関連、`NotRouted`は送らないという意味です。

標準の空間フィルタは`Spatial`で、セルは20000、カリング距離の既定は15000です。差分圧縮の既定の対象は、Pawn、PlayerStateなどに限られます。

チーム専用にしたい場合は、`UReplicationSystem`でグループを作り、`AddInclusionFilterGroup`と`SetGroupFilterStatus`を使います。

## 仕組み

1つのNetDriverに、1つのReplicationSystemが対応します。処理はPoll、量子化、フィルタ、優先度、送信の順です。フィルタは、所有者と接続 → 除外グループ → 動的フィルタ → 包含グループの順にかかります。

変更は、Push Modelの印か、`NetUpdateFrequency`に応じたPollで見つけます。休眠中はPollしません。

カリング距離（`NetCullDistanceSquared`）の外へ動かすとクライアントに届かなくなり、戻すと届きます。

Scene Graphのentityは、1つが1つのルートオブジェクトになります。複製はIrisが前提ですが、entityの休眠には対応していません。Massの大量エンティティ向けには、ExperimentalのMassIrisReplicationがあります（[Mass](Mass.md)）。

## 落とし穴

サブオブジェクトは、登録済みリストに入れていないと届きません。

Push Modelの既定は実質オフです（`Net.IsPushModelEnabled`はfalse、`bWithPushModel`はエディタのみ）。宣言しておいて`MARK_PROPERTY_DIRTY`を忘れると、届かないので気をつけてください。

`bAlwaysRelevant`などのアクターの`NetPriority`を1.0未満にすると、ensureになります。配置済みで`DORM_Initial`のアクターは、Flushするまで登録されません。

TArrayは要素単位で送るので、パケットロス中は配列全体が揃わない瞬間があります。

サーバーとクライアントで、クラスの構成やファクトリ（プラグイン）の集合が違うと、オブジェクトが作られないことがあります。また、リプレイ（DemoNetDriver）はIrisを使いません。

## 確認したこと
- エディタで確認（専用サーバーとクライアント1つのPIE）: ログで有効化を確認できること、RepNotifyがそのまま動くこと、カリング距離の外と中で届き方が変わること。
- 未検証: 構造体の追加例と、クラスごとの設定例。

## 関連

- [Mass](Mass.md)
- [Mover](Mover.md)
- [Cadence](Cadence.md)
