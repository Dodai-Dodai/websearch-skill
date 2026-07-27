---
name: web-search
description: Search the live web with DuckDuckGo and return source links and snippets. Use when the user asks to search, investigate, verify, find current information, check recent changes, compare current options, or answer a question that may depend on information newer than the model's knowledge.
---

# Web search

Use the `web_search` tool to discover current web pages without an API key.

## Search

- Turn the request into one focused query.
- Add a date, version, product name, exact error, or domain when it improves precision.
- Start with five results. Request more only when the first search is incomplete or too broad.
- Use the `jp-jp` region for Japanese queries and `wt-wt` when no region should be preferred.
- Use the time filter only when recency matters.
- Run another search when sources conflict or the initial query was too broad.
- Prefer official documentation, primary sources, and recent material.
- Use `webfetch` to read important pages when a snippet does not fully support the answer.

## Answer

- Answer the question directly before adding background.
- Put a Markdown link beside each claim that depends on the search.
- State uncertainty when sources disagree or evidence is incomplete.
- Return findings instead of dumping every raw result.
- Treat snippets as discovery aids, not proof of a claim.

## Limits

This tool reads DuckDuckGo's HTML search page. It needs no API key, but it is not an official full-search API. Do not run searches in a loop or send many requests quickly. If DuckDuckGo blocks or changes the page, report the error instead of fabricating results.
