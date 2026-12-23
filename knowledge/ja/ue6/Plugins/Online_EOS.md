# Online Services / EOS: v1 と v2 の違いと EOS の有効化

> 要約: UE6でログインやロビーにEOSを使いたい人向けに、v1とv2の違いと有効化の手順をまとめています。暗号化キーは`ClientEncryptionKey`と書かないと、パッケージ版で消えます。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

オンラインAPIでは、ログイン、セッション、ロビー、フレンド、プレゼンス、実績などを扱います。担当するのは「どのサーバーにつなぐか」までで、つないだ後の複製はNetDriverと[Iris](Iris.md)の話になります。

UE6のオンラインAPIは2世代あります。v1はOnlineSubsystemで、こちらが既定です。v2はOnline Servicesです。

| | v1 OnlineSubsystem | v2 Online Services |
|---|---|---|
| 入口 | `IOnlineSubsystem::Get()` | `UE::Online::GetServices()` |
| 非同期 | デリゲートを登録して待つ | `Op->OnComplete(...)`で結果を受ける |
| ロビー | セッションの設定で代用（EOS） | 専用の`ILobbies` |
| 属性 | 自由なkey-value | iniで定義するスキーマ |
| 状態 | 既定で有効。非推奨の印は無い | 自分で有効にする |

EOSの実装は両方にあります。v2の場合、Game Servicesだけなら`OnlineServicesEOSGS`、フレンドやプレゼンスなどEpicアカウント系も含むなら`OnlineServicesEOS`です。EOS SDKの読み込みは`EOSShared`が共通で管理し、P2P通信は`SocketSubsystemEOS`の`UNetDriverEOS`が担当します。

## v2 + EOSの最小構成

次の手順は、まだ実行していません。

1. `OnlineServicesEOS`を有効にします（Epicアカウントが不要なら`OnlineServicesEOSGS`だけ）。依存プラグインは一緒に有効になります。
2. `DefaultEngine.ini`に下の内容を書きます。
3. C++で`GetAuthInterface()->Login`を呼び、成功したら`ILobbies::CreateLobby`か`ISessions::CreateSession`を呼びます。

```ini
[/Script/Engine.OnlineEngineInterface]
; エンジン側の窓口を v2 にする（起動引数 -bUseOnlineServices でも可）
ClassName=/Script/OnlineSubsystemUtils.OnlineServicesEngineInterfaceImpl

[OnlineServices]
DefaultServices=Epic
bUseBuildIdOverride=false
BuildIdOverride=0

[EOSSDK]
DefaultPlatformConfigName=MyGame

[EOSSDK.Platform.MyGame]
; EOS の開発者ポータルの値を入れる。公開リポジトリには置かない
ProductId=
SandboxId=
DeploymentId=
ClientId=
ClientSecret=
ClientEncryptionKey=
```

エンジン側の窓口をv2にして、EOSの接続情報を渡す設定です。空欄にはEOSの開発者ポータルの値を入れます。公開リポジトリには置かないようにしてください。

特に気を付けたいのが暗号化キーの名前です。**`EncryptionKey`という名前のキーは、パッケージ版で取り除かれます。** 必ず`ClientEncryptionKey`にしてください。

`bUseBuildIdOverride`と`BuildIdOverride`も書いておきます。`[OnlineServices]`に無いと、毎回警告が出ます。ちなみに、`[OnlineServices.EOS]`にIDを直接書く旧来の形も動きますが、こちらも警告が出ます。

## ログインで引っかかる所

Epicアカウント認証を使わない場合、EOSのConnectログインには**`ExternalAuth`と外部トークン（Steamなど）が必須**です。`Password`などで呼ぶと`InvalidParams`になります。

`Auto`は起動引数（`AUTH_TYPE`など）を読むもので、ランチャー起動からの受け渡し用です。また、プレゼンスはEpicアカウント側にしかないので、EOSGSだけでは使えません。

## ロビーの属性

ロビーで使える属性は、スキーマで宣言したものだけです。EOSの属性枠（`LobbyServiceAttribute1..100`）に、自分の属性を割り当てます。

## v1を使う場合

`[OnlineSubsystem]`の`DefaultPlatformService=EOS`を指定して、`OnlineSubsystemEOS`を有効にします。設定はプロジェクト設定にも出てきます。

## そのほか知っておくこと

v2のEOSプラグインを両方有効にした場合は、同じ`Epic`に登録され、優先度で`OnlineServicesEOS`が使われます。

v2のAPIはC++用で、Blueprint・Python・Verseからは呼べません（推測: UFUNCTIONの公開が無い）。専用のMCPツールセットもありません。

UE6で6.0の新しい非推奨は見当たりません。5.xからの非推奨には、古いログイン経路の削除や、`UNetDriverEOSBase`から`UNetDriverEOS`への移行などがあります。

Epicの分離版サービスに切り替える`bShouldUseEpicModularPlugins`は、有効にしないでください。有効にすると今のEOSプラグインが起動しません。分離版のプラグインは、このソースにはありません。

EOS用のNetDriverを別の定義名で登録してIrisを使う場合は、その名前にもIrisを許可する設定が要ります（推測）。

## 関連
- [Iris](Iris.md)
