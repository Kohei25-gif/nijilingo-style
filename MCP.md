# NijiLingo Style とローカル MCP

[English](#english)

[案内ページ](https://kohei25-gif.github.io/nijilingo-style/#mcp)の「Codex・Claude Code を使っている人」にある文を、使いたいアプリに送ってください。初回も更新も同じ手順です。両方のアプリで使うときは、それぞれに送ります。Node.js 22 以上と、そのアプリの CLI が必要です。

配布ファイルは `nijilingo-style.zip` 1 つです。ChatGPT・Claude に添付した場合は、チャットでスキルを使えます。パソコンの MCP 設定は変わりません。

## ターミナルから入れる場合

[配布ページ](https://github.com/Kohei25-gif/nijilingo-style/releases/latest)で ZIP と `.sha256` を同じ空のフォルダに保存してください。macOS ではそのフォルダで次のコマンドを実行します。

```sh
shasum -a 256 -c nijilingo-style.zip.sha256 && unzip -q nijilingo-style.zip
```

照合に成功したら、使うアプリのコマンドを実行します。

**Codex**

```sh
node nijilingo-style/scripts/install.mjs --to codex --lang ja --mcp
```

**Claude Code**

```sh
node nijilingo-style/scripts/install.mjs --to claude-code --lang ja --mcp
```

## 動作の確認

新しい会話で「NijiLingo Style で次の文を読みやすくして。見本には入れないで。会場は駅前のホールです。午後 3 時開始です。」と送ります。`style_draft` が下書きや書き換えを助け、`style_save` は見本への登録や採用を頼んだときだけ使います。本文を書くのは会話の AI です。

見本は同じパソコンの `~/nijilingo-style/data` に置きます。ローカルサーバーは選んだ例文、名義、書き方の数値を接続先の AI に渡します。通信や記録にはそのアプリの設定が適用されます。

登録の確認は `codex mcp get nijilingo-style` または `claude mcp get nijilingo-style` です。同名の別の設定があるときは上書きしません。登録を外すには `codex mcp remove nijilingo-style` または `claude mcp remove nijilingo-style --scope user` を使います。スキルと見本は残ります。

## English

Copy the message in [the Codex and Claude Code section](https://kohei25-gif.github.io/nijilingo-style/en/#mcp) into each app you want to use. Use the same message to update. You need Node.js 22 or later and the app’s CLI. Attaching the same ZIP to ChatGPT or Claude runs the skill in that chat and leaves your computer’s MCP settings alone.

For manual setup, download the ZIP and checksum from the [release page](https://github.com/Kohei25-gif/nijilingo-style/releases/latest) into an empty folder. On macOS, run this in that folder.

```sh
shasum -a 256 -c nijilingo-style.zip.sha256 && unzip -q nijilingo-style.zip
```

After verification and extraction, run the command for your app.

**Codex**

```sh
node nijilingo-style/scripts/install.mjs --to codex --lang en --mcp
```

**Claude Code**

```sh
node nijilingo-style/scripts/install.mjs --to claude-code --lang en --mcp
```

Open a new chat and try “Use NijiLingo Style to rewrite this without saving a sample. The workshop starts at 3 pm in the main hall.” Your AI calls `style_draft` for writing and revisions and uses `style_save` only when you ask to register samples or accept a draft for future use. The AI in your chat writes the text.

The two apps share `~/nijilingo-style/data` on your computer. The local server passes the selected examples, author labels and measurements to the connected AI. Your app’s data and retention settings apply.

Check registration with `codex mcp get nijilingo-style` or `claude mcp get nijilingo-style`. The installer leaves unrelated configurations with the same name alone. To disconnect, run `codex mcp remove nijilingo-style` or `claude mcp remove nijilingo-style --scope user`. This keeps your skill and samples.
