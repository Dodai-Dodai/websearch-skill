# OpenCode DuckDuckGo Web Search

OpenCodeにAPIキー不要のweb検索を追加します。

DuckDuckGoのHTML検索からタイトル/URL/概要を取得します。OpenCode標準の`websearch`が使えないプロバイダーでも利用できます。

## 必要なもの

* OpenCode
* macOSまたはLinux
* インターネット接続

APIキーやDuckDuckGoのアカウントは不要です。

## インストール

このリポジトリをcloneまたはdownloadして、ルートで次を実行します。

```sh
chmod +x install.sh
./install.sh
```

`~/.config/opencode`へインストールされ、すべてのプロジェクトで利用できます。

更新するときも同じコマンドを実行してください。既存の`SKILL.md`と`web_search.ts`が新しい内容に置き換わります。

インストール後はOpenCodeを再起動してください。

## 読み込み確認

次のコマンドを実行します。

```sh
opencode debug skill
```

出力に`web-search`が含まれていればskillは読み込まれています。

## 使い方

OpenCodeへ検索を依頼します。

```text
web-searchを使ってOpenCodeの最新情報を検索して
```

toolを直接指定することもできます。

```text
web_searchでさくらのAI Engineについて検索して
```

`web_search`toolは検索語のほか、取得件数/地域/期間を指定できます。通常はOpenCodeが依頼内容から自動で設定します。

## 注意点

このtoolはDuckDuckGoのHTML検索を利用しており、公式の検索APIではありません。

短時間に何度も実行するとアクセスを拒否される場合があります。また、DuckDuckGo側のHTMLが変更されると検索結果を取得できなくなる場合があります。

検索結果の概要だけで判断せず、重要な情報はリンク先も確認してください。

## ファイル

* `.opencode/skills/web-search/SKILL.md`: 検索方法と回答方法をOpenCodeへ指示します
* `.opencode/tools/web_search.ts`: DuckDuckGoへアクセスして検索結果を返します

OpenCodeのskillとcustom toolについては公式ドキュメントも確認できます。

* [Agent Skills](https://opencode.ai/docs/skills)
* [Custom Tools](https://opencode.ai/docs/custom-tools/)
